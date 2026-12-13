import type { Metadata } from "next";
import { sql } from "@vercel/postgres";
import { getHolidayMenu } from "@/lib/storefront/holiday";
import { HolidayMenu } from "@/components/holiday-menu";
import { OrderContextBanner } from "@/components/order-context-banner";
import { breadcrumbs, categoryItemList } from "@/lib/seo/structured-data";
import { JsonLd } from "@/components/json-ld";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Pesach holiday takeout menu",
  description:
    "Palate's Pesach takeout menu — dips, fish, soups, chicken, meat, sides, kugels, cakes and desserts, delivered erev Pesach. Mehadrin, cooked in Ramat Beit Shemesh.",
  // Evergreen URL, kept year to year so links and search equity accumulate.
  alternates: { canonical: "/holidays/pesach" },
};

/** Sections in the order of the menu. */
const SECTION_ORDER = [
  "Dips & Salads",
  "Fish",
  "Soups",
  "Appetizers",
  "Chicken",
  "Meat",
  "Sides",
  "Kugels",
  "Cookies & Cakes",
  "Desserts",
];

function sectionRank(name: string) {
  const index = SECTION_ORDER.indexOf(name);
  return index === -1 ? SECTION_ORDER.length : index;
}

/**
 * The erev Pesach delivery, read from its order window so the date and the
 * deadline shown here are the ones checkout enforces — edit them in the admin
 * and this page follows.
 */
async function getPesachWindow() {
  try {
    const { rows } = await sql`
      SELECT event_date::text AS event_date, cutoff_at, cutoff_at > now() AS open
      FROM order_windows
      WHERE event_type = 'pesach' AND active = true AND COALESCE(is_custom, false) = false
      ORDER BY event_date
      LIMIT 1;
    `;
    return rows[0] as { event_date: string; cutoff_at: string; open: boolean } | undefined;
  } catch {
    return undefined;
  }
}

const IL = "Asia/Jerusalem";

export default async function PesachPage() {
  const [menu, pesachWindow] = await Promise.all([getHolidayMenu("pesach"), getPesachWindow()]);
  const categories = menu.sort((a, b) => sectionRank(a.name) - sectionRank(b.name));
  const allProducts = categories.flatMap((category) => category.products);

  // Parsed at midday so the date cannot slip a day in either direction.
  const delivery = pesachWindow
    ? new Date(`${pesachWindow.event_date}T12:00:00Z`).toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", timeZone: IL })
    : null;
  const closes = pesachWindow
    ? new Date(pesachWindow.cutoff_at).toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", timeZone: IL })
    : null;
  // Asked of the database, which also decides it at checkout.
  const ordersOpen = Boolean(pesachWindow?.open);

  return (
    <main className="bg-parchment">
      <OrderContextBanner />
      <JsonLd
        data={breadcrumbs([
          { name: "Palate", path: "/" },
          { name: "Holidays", path: "/holidays" },
          { name: "Pesach", path: "/holidays/pesach" },
        ])}
      />
      {allProducts.length > 0 && (
        <JsonLd
          data={categoryItemList({
            name: "Pesach holiday takeout menu",
            slug: "pesach",
            products: allProducts,
          })}
        />
      )}

      <section className="px-6 pt-16 pb-10 text-center lg:px-10">
        <p className="text-[11px] font-bold tracking-[.4em] text-ink/70 uppercase">
          Palate — Catering &amp; Events —
        </p>
        <h1 className="mt-6 display t-h1 font-semibold tracking-wide text-pomegranate uppercase">
          Pesach
        </h1>
        <div className="mx-auto mt-6 flex max-w-md items-center gap-4">
          <span className="h-px flex-1 bg-rule" />
          {/* A kiddush cup, drawn plainly so it reads at 16px. */}
          <svg viewBox="0 0 24 24" aria-hidden className="h-4 w-4 fill-pomegranate">
            <path d="M5 2h14v5a7 7 0 0 1-6 6.93V19h3.5v1.5h-9V19H11v-5.07A7 7 0 0 1 5 7z" />
          </svg>
          <span className="h-px flex-1 bg-rule" />
        </div>
        <p className="mt-5 text-[11px] font-bold tracking-[.4em] text-ink/70 uppercase">
          Holiday takeout menu
        </p>
        {delivery && (
          <p className="mx-auto mt-6 max-w-md text-sm leading-6 text-ink/70">
            Delivered erev Pesach, {delivery}.
            {ordersOpen && closes && <span className="block">Orders close {closes}.</span>}
          </p>
        )}
      </section>

      <section className="px-6 pb-20 lg:px-10">
        <div className="mx-auto max-w-4xl">
          {categories.length === 0 ? (
            <p className="text-center leading-7 text-ink/60">
              The Pesach menu is being finalised. Call{" "}
              <a href="tel:+972587280062" className="underline">058-728-0062</a> and we will
              take your order directly.
            </p>
          ) : (
            <HolidayMenu categories={categories} layout="labelled" sectionNotes={{}} />
          )}
        </div>
      </section>

      <section className="px-6 pb-20 lg:px-10">
        <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-center gap-x-10 gap-y-4 rounded-lg border border-pomegranate/35 px-8 py-7 text-center">
          <p className="display text-3xl font-semibold tracking-wide text-pomegranate uppercase">
            Order today!
          </p>
          <a href="tel:+972587280062" className="focus-ring text-sm font-semibold text-ink">
            058.728.0062
          </a>
          <a
            href="https://wa.me/972587280062"
            target="_blank"
            rel="noopener noreferrer"
            className="focus-ring text-sm font-semibold text-ink"
          >
            WhatsApp
          </a>
          <a
            href="https://instagram.com/palate.catering"
            target="_blank"
            rel="noopener noreferrer"
            className="focus-ring text-sm font-semibold text-ink"
          >
            @palate.catering
          </a>
        </div>

        <p className="mx-auto mt-8 max-w-md text-center text-xs leading-6 text-ink/55">
          כשר למהדרין באישור הרב דוד משה הלוי לוין
          <span className="mt-1 block">מוסדות אהבת יהונתן, רמת בית שמש</span>
        </p>
      </section>
    </main>
  );
}
