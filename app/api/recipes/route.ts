import { NextResponse } from "next/server";
import { sql } from "@vercel/postgres";
import { isAdminRequest } from "@/lib/admin-auth";
import { isKitchenRequest } from "@/lib/kitchen-session";

/**
 * Recipes, shared by the admin and the kitchen.
 *
 * Both can read and write. That is deliberate: the person who knows how a dish
 * is actually made is usually the one cooking it, and a recipe book only the
 * office can edit goes stale. Nothing here exposes pricing or customer data, so
 * kitchen access costs nothing.
 */
export const dynamic = "force-dynamic";

function allowed(request: Request) {
  return isAdminRequest(request) || isKitchenRequest(request);
}

function clean(value: unknown, max = 200) {
  return String(value ?? "").trim().slice(0, max);
}

/**
 * Empty string and a missing value both mean "no number", not zero.
 *
 * Recipes are written the way they are spoken — "1/2 cup", "1 1/2 tbsp" — so a
 * fraction or a mixed number is read as one. Without this, "1/2" failed to
 * parse and was silently saved as "to taste".
 */
function numberOrNull(value: unknown) {
  if (value === null || value === undefined) return null;
  const text = String(value).trim().replace(/\u00bd/g, " 1/2").replace(/\u00bc/g, " 1/4").replace(/\u00be/g, " 3/4").replace(/\u2153/g, " 1/3").replace(/\u2154/g, " 2/3").trim();
  if (text === "") return null;
  const mixed = text.match(/^(\d+)\s+(\d+)\s*\/\s*(\d+)$/);
  if (mixed) return Number(mixed[3]) ? Number(mixed[1]) + Number(mixed[2]) / Number(mixed[3]) : null;
  const fraction = text.match(/^(\d*\.?\d+)\s*\/\s*(\d+)$/);
  if (fraction) return Number(fraction[2]) ? Number(fraction[1]) / Number(fraction[2]) : null;
  const parsed = Number(text);
  return Number.isFinite(parsed) ? parsed : null;
}

/** Postgres unique_violation: two recipes on one dish with the same name. */
function isDuplicate(error: unknown) {
  return (error as { code?: string })?.code === "23505";
}

export async function GET(request: Request) {
  if (!allowed(request)) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const [recipes, ingredients, products] = await Promise.all([
      sql`
        SELECT r.id, r.product_id, r.name, r.base_quantity, r.base_unit, r.method, r.notes, r.updated_at,
               p.title, p.image_url, p.sold_by, c.name AS category
        FROM recipes r
        -- LEFT JOIN: a recipe need not be linked to a dish yet.
        LEFT JOIN products p ON p.id = r.product_id
        LEFT JOIN categories c ON c.id = p.category_id
        ORDER BY coalesce(p.title, r.name), r.name NULLS FIRST;
      `,
      sql`SELECT id, recipe_id, name, quantity, unit, note, sort_order FROM recipe_ingredients ORDER BY recipe_id, sort_order, id;`,
      // Every dish on the catalog can take another recipe (a sauce, a
      // marinade), so the picker offers them all.
      sql`
        SELECT p.id, p.title, p.sold_by, c.name AS category
        FROM products p
        LEFT JOIN categories c ON c.id = p.category_id
        WHERE p.active = true
        ORDER BY p.title
        LIMIT 1000;
      `,
    ]);

    const byRecipe = new Map<number, unknown[]>();
    for (const row of ingredients.rows) {
      const list = byRecipe.get(row.recipe_id) || [];
      list.push(row);
      byRecipe.set(row.recipe_id, list);
    }

    return NextResponse.json({
      recipes: recipes.rows.map((r) => ({ ...r, ingredients: byRecipe.get(r.id) || [] })),
      availableProducts: products.rows,
    });
  } catch (error) {
    console.error("Recipe load failed", error);
    return NextResponse.json({ error: "Could not load recipes." }, { status: 500 });
  }
}

export async function POST(request: Request) {
  if (!allowed(request)) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const body = await request.json();
    const who = isAdminRequest(request) ? "admin" : "kitchen";

    if (body.action === "create") {
      // No dish is fine — a recipe can be kept before it is on the menu — but
      // then its name is all it is called, so the name is required.
      const productId = Number(body.productId) || null;
      if (!productId && !clean(body.name, 80)) {
        return NextResponse.json({ error: "Give the recipe a name, or choose the dish it belongs to." }, { status: 400 });
      }
      try {
        const { rows } = await sql`
          INSERT INTO recipes (product_id, name, base_quantity, base_unit, updated_by)
          VALUES (${productId}, ${clean(body.name, 80) || null}, ${numberOrNull(body.baseQuantity) ?? 1}, ${clean(body.baseUnit, 80) || null}, ${who})
          RETURNING id;
        `;
        return NextResponse.json({ ok: true, id: rows[0].id });
      } catch (error) {
        // The unique index is the real guard against two people adding the
        // same recipe at once.
        if (isDuplicate(error)) {
          return NextResponse.json({ error: "There's already a recipe with that name for that dish. Give this one a different name, e.g. “Sauce”." }, { status: 409 });
        }
        throw error;
      }
    }

    if (body.action === "update") {
      const id = Number(body.id);
      if (!id) return NextResponse.json({ error: "Unknown recipe." }, { status: 400 });
      // Linking (or unlinking) a dish is part of an edit; an unlinked recipe
      // must keep a name.
      const productId = "productId" in body ? Number(body.productId) || null : undefined;
      if (productId === null && !clean(body.name, 80)) {
        return NextResponse.json({ error: "A recipe that isn't linked to a dish needs a name." }, { status: 400 });
      }
      try {
        if (productId !== undefined) {
          await sql`UPDATE recipes SET product_id = ${productId} WHERE id = ${id};`;
        }
        await sql`
          UPDATE recipes SET
            name = ${clean(body.name, 80) || null},
            base_quantity = COALESCE(${numberOrNull(body.baseQuantity)}, base_quantity),
            base_unit = ${clean(body.baseUnit, 80) || null},
            method = ${clean(body.method, 8000) || null},
            notes = ${clean(body.notes, 2000) || null},
            updated_at = now(),
            updated_by = ${who}
          WHERE id = ${id};
        `;
      } catch (error) {
        if (isDuplicate(error)) {
          return NextResponse.json({ error: "There's already a recipe with that name for that dish." }, { status: 409 });
        }
        throw error;
      }
      return NextResponse.json({ ok: true });
    }

    /** Ingredients are replaced wholesale — simpler and atomic than diffing rows. */
    if (body.action === "saveIngredients") {
      const id = Number(body.id);
      if (!id) return NextResponse.json({ error: "Unknown recipe." }, { status: 400 });
      const list = Array.isArray(body.ingredients) ? body.ingredients.slice(0, 100) : [];

      await sql`DELETE FROM recipe_ingredients WHERE recipe_id = ${id};`;
      let order = 0;
      for (const raw of list) {
        const name = clean(raw?.name, 160);
        if (!name) continue;
        await sql`
          INSERT INTO recipe_ingredients (recipe_id, name, quantity, unit, note, sort_order)
          VALUES (${id}, ${name}, ${numberOrNull(raw?.quantity)}, ${clean(raw?.unit, 40) || null}, ${clean(raw?.note, 200) || null}, ${order});
        `;
        order += 1;
      }
      await sql`UPDATE recipes SET updated_at = now(), updated_by = ${who} WHERE id = ${id};`;
      return NextResponse.json({ ok: true, saved: order });
    }

    if (body.action === "delete") {
      const id = Number(body.id);
      if (!id) return NextResponse.json({ error: "Unknown recipe." }, { status: 400 });
      await sql`DELETE FROM recipes WHERE id = ${id};`;
      return NextResponse.json({ ok: true });
    }

    return NextResponse.json({ error: "Unknown action." }, { status: 400 });
  } catch (error) {
    console.error("Recipe save failed", error);
    return NextResponse.json({ error: "That change could not be saved." }, { status: 500 });
  }
}
