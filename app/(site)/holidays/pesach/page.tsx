import Link from "next/link";
import { pesachInformation } from "@/lib/storefront/pesach-info";
import { getPesachTopics } from "@/lib/site-settings";
import type { Metadata } from "next";
import { PESACH_SECTIONS, sectionRank } from "@/lib/storefront/menus";
import { formatCutoffDate, formatEventDate, getHolidayMenu, getHolidayWindow } from "@/lib/storefront/holiday";
import { HolidayMenu } from "@/components/holiday-menu";
import { OrderContextBanner } from "@/components/order-context-banner";
import { breadcrumbs, categoryItemList } from "@/lib/seo/structured-data";
import { JsonLd } from "@/components/json-ld";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Pesach holiday takeout menu",
  description:
    "Palate's Pesach takeout menu — dips, fish, soups, chicken, meat, sides, kugels, cakes and desserts. Later delivery dates available by arrangement. Mehadrin, cooked in Ramat Beit Shemesh.",
  // Evergreen URL, kept year to year so links and search equity accumulate.
  alternates: { canonical: "/holidays/pesach" },
};

export default async function PesachPage() {
  const [menu, pesachWindow, extra] = await Promise.all([
    getHolidayMenu("pesach"), getHolidayWindow("pesach"), getPesachTopics(),
  ]);
  const categories = menu.sort((a, b) => sectionRank(PESACH_SECTIONS, a.name) - sectionRank(PESACH_SECTIONS, b.name));
  const allProducts = categories.flatMap((category) => category.products);

  const delivery = pesachWindow ? formatEventDate(pesachWindow.event_date) : null;
  const closes = pesachWindow ? formatCutoffDate(pesachWindow.cutoff_at) : null;
  // Asked of the database, which also decides it at checkout.
  const ordersOpen = Boolean(pesachWindow?.open);

  const topics = pesachInformation(delivery, ordersOpen ? closes : null, extra);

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
        {topics.length > 0 && (
          <section id="information" className="mx-auto mt-8 max-w-4xl border-y border-rule py-6 text-left">
            <h2 className="display text-center text-3xl font-semibold text-pomegranate">Pesach information</h2>
            <div className="mt-5 grid gap-x-10 gap-y-5 sm:grid-cols-2">
              {topics.map((topic, index) => (
                <div key={index} className="min-w-0 [overflow-wrap:anywhere]">
                  <h3 dir="auto" className="font-bold">{topic.heading}</h3>
                  <p dir="auto" className="mt-1 text-sm leading-6 whitespace-pre-line text-ink/80">{topic.body}</p>
                  {topic.kashrusLink && <Link className="text-sm font-bold underline" href="/kashrus">Rabbi Lewin’s kashrus information</Link>}
                </div>
              ))}
            </div>
          </section>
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
