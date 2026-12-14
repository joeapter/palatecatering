/**
 * The menus a product can be tagged for.
 *
 * One list, shared by the product admin, the manual order form and anything
 * else that needs to offer a choice of menu — so a new seasonal menu is added
 * in a single place rather than in whichever screens happened to remember it.
 * The tag is also what `order_windows.event_type` holds, which is how a date
 * knows which menu the kitchen is cooking that week.
 */
export type MenuTag = { tag: string; label: string };

export const CHANUKAH_OPEN = false;

export const MENUS: MenuTag[] = [
  { tag: "shabbos", label: "Shabbos" },
  { tag: "chanukah", label: "Chanukah" },
  { tag: "sukkos", label: "Sukkos" },
  { tag: "rosh-hashanah", label: "Rosh Hashanah" },
  { tag: "dairy", label: "Dairy" },
  { tag: "shavuos", label: "Shavuos" },
  { tag: "purim", label: "Purim" },
  { tag: "pesach", label: "Pesach" },
];

export const MENU_TAGS = MENUS.map((menu) => menu.tag);

export function menuLabel(tag: string) {
  return MENUS.find((menu) => menu.tag === tag)?.label || tag;
}

/**
 * Pesach is the one menu that does not mix.
 *
 * Any dish can otherwise be bought for any open date (migration 0027): erev
 * Sukkos is also erev Shabbos, and the kitchen cooks both runs together. Pesach
 * food is cooked in a kashered kitchen for a separate delivery window, so a Pesach dish can
 * only be ordered for a Pesach date, and a Pesach date only takes Pesach
 * dishes — never a Shabbos kugel or a package from the everyday menu.
 */
export const PESACH_TAG = "pesach";

export function isPesachDate(eventType: unknown) {
  return eventType === PESACH_TAG;
}

/** The message for a dish that cannot go on the chosen date, or "" if it can. */
export function pesachMismatch(pesachDate: boolean, pesachDish: boolean) {
  if (pesachDate === pesachDish) return "";
  return pesachDate
    ? "Only dishes from the Pesach menu can be ordered for Pesach."
    : "Pesach dishes can only be ordered with the Pesach delivery option.";
}

/** The Pesach menu's sections, in the order the page and the booklet print them. */
export const PESACH_SECTIONS = [
  "Dips & Salads",
  "Appetizers",
  "Fish",
  "Soups",
  "Chicken",
  "Meat",
  "Sides",
  "Kugels",
  "Cookies & Cakes",
  "Desserts",
];

/** Position of a section in a printed order; unknown sections go last. */
export function sectionRank(order: string[], name: string) {
  const index = order.indexOf(name);
  return index === -1 ? order.length : index;
}
