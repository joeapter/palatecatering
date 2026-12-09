-- Recipes get a name, and a dish can have more than one.
--
-- 0019 allowed exactly one recipe per product, which does not match how the
-- kitchen cooks: Poppers are the chicken *and* a sauce made separately, often
-- by someone else and in a different batch size. Each part is now its own
-- recipe on the same catalog item — "Poppers · Sauce", "Poppers · Chicken" —
-- so the cook list can later show every recipe behind a dish.
--
-- A blank name means "the dish itself". Two recipes on one dish cannot share a
-- name (case ignored), which keeps the one-per-dish rule for the unnamed case.
--
-- Also seeds the first recipe the owner sent: the Poppers sauce.
--
-- Re-runnable: every step checks for what it would create.

BEGIN;

ALTER TABLE recipes ADD COLUMN IF NOT EXISTS name text;

ALTER TABLE recipes DROP CONSTRAINT IF EXISTS recipes_product_id_key;

CREATE UNIQUE INDEX IF NOT EXISTS recipes_product_name_key
  ON recipes (product_id, lower(coalesce(name, '')));

-- Poppers sauce, as sent 2026-12-09. Linked to the Shabbos menu's "Poppers"
-- (the oldest active product of that exact name). Yield and method were not in
-- the message, so the yield is "1 batch" and the method is left for the
-- kitchen to fill in.
WITH dish AS (
  SELECT id FROM products
  WHERE title = 'Poppers' AND active = true
  ORDER BY id
  LIMIT 1
), created AS (
  INSERT INTO recipes (product_id, name, base_quantity, base_unit, updated_by)
  SELECT dish.id, 'Sauce', 1, 'batch', 'admin'
  FROM dish
  WHERE NOT EXISTS (
    SELECT 1 FROM recipes r
    WHERE r.product_id = dish.id AND lower(coalesce(r.name, '')) = 'sauce'
  )
  RETURNING id
)
INSERT INTO recipe_ingredients (recipe_id, name, quantity, unit, sort_order)
SELECT created.id, i.name, i.quantity, i.unit, i.sort_order
FROM created
CROSS JOIN (VALUES
  ('Sugar',              1.0 / 2, 'cup', 0),
  ('Brown sugar',        1.0 / 2, 'cup', 1),
  ('Honey',              1.0 / 2, 'cup', 2),
  ('Frank''s hot sauce', 1.0 / 3, 'cup', 3)
) AS i(name, quantity, unit, sort_order);

COMMIT;
