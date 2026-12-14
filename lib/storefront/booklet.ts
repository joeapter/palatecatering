import type { StorefrontCategory, StorefrontProduct } from "./types";

/**
 * Lays a holiday menu out as printed pages: sections kept whole, filled into
 * pages by an estimate of their height, and each section given price columns
 * when its dishes share sizes (the dips' 250 ml / 500 ml / 1 litre) or none
 * when every dish is sold its own way (fish by the six pieces, gefilte by the
 * loaf).
 *
 * The estimate only has to be close: every page also shrinks its own type in
 * the browser if it would overflow (see `Booklet`), so a long dish name can
 * never push a price off the page.
 */

export type BookletPrice = { label: string; price: number };

export type BookletRow = {
  title: string;
  /** One price per column, or null where the dish has no such size. */
  cells: (number | null)[] | null;
  /** Sizes that do not fit the columns, printed with their own labels. */
  own: BookletPrice[];
};

export type BookletSection = { name: string; columns: string[]; rows: BookletRow[] };

export type BookletMenuPage = { sections: BookletSection[] };

const norm = (label: string) => label.trim().toLowerCase();

function prices(product: StorefrontProduct): BookletPrice[] {
  const variants = product.variants.length
    ? product.variants
    : [{ label: product.soldBy || "Each", price: product.price }];
  return variants.map((variant) => ({ label: variant.label, price: Number(variant.price) }));
}

/** The size set shared by the most multi-size dishes in the section. */
function columnsFor(products: StorefrontProduct[]): string[] {
  const counts = new Map<string, { labels: string[]; count: number }>();
  for (const product of products) {
    const labels = prices(product).map((item) => item.label);
    if (labels.length < 2) continue;
    const key = labels.map(norm).join("|");
    const entry = counts.get(key) ?? { labels, count: 0 };
    entry.count += 1;
    counts.set(key, entry);
  }
  let best: { labels: string[]; count: number } | undefined;
  for (const entry of counts.values()) if (!best || entry.count > best.count) best = entry;
  return best?.labels ?? [];
}

export function toSection(category: StorefrontCategory): BookletSection {
  const columns = columnsFor(category.products);
  const keys = columns.map(norm);
  const rows = category.products.map((product): BookletRow => {
    const own = prices(product);
    const fits = columns.length > 0 && own.every((item) => keys.includes(norm(item.label)));
    if (!fits) return { title: product.title, cells: null, own };
    const cells = keys.map((key) => own.find((item) => norm(item.label) === key)?.price ?? null);
    return { title: product.title, cells, own: [] };
  });
  return { name: category.name, columns, rows };
}

/** Rough height of a section in row units: heading, column labels, rows. */
function weight(section: BookletSection) {
  const heading = 2.6 + (section.columns.length ? 0.8 : 0);
  return section.rows.reduce((sum, row) => {
    const long = row.title.length > (row.cells ? 30 : 26) ? 0.55 : 0;
    const second = !row.cells && row.own.length > 1 ? 0.9 : 0;
    return sum + 1 + long + second;
  }, heading);
}

/** How much one page holds, in the same units. */
const PAGE_CAPACITY = 19;

export function paginate(sections: BookletSection[]): BookletMenuPage[] {
  const pages: BookletMenuPage[] = [];
  let current: BookletSection[] = [];
  let used = 0;
  for (const section of sections) {
    const size = weight(section);
    if (current.length && used + size > PAGE_CAPACITY) {
      pages.push({ sections: current });
      current = [];
      used = 0;
    }
    current.push(section);
    used += size;
  }
  if (current.length) pages.push({ sections: current });
  return pages;
}
