import "@fontsource/noto-sans-hebrew/hebrew-400.css";
import { informationPages, pesachInformation } from "@/lib/storefront/pesach-info";
import { getPesachTopics } from "@/lib/site-settings";
import type { Metadata, Viewport } from "next";
import { formatCutoffDate, formatEventDate, getHolidayMenu, getHolidayWindow } from "@/lib/storefront/holiday";
import { PESACH_SECTIONS, sectionRank } from "@/lib/storefront/menus";
import { paginate, toSection } from "@/lib/storefront/booklet";
import { Booklet } from "@/components/booklet/booklet";
import { BackPage, BlankPage, CoverPage, InformationPage, IntroPage, MenuPage, type BookletInfo } from "@/components/booklet/pages";
import styles from "@/components/booklet/booklet.module.css";

/**
 * The Pesach menu as a booklet: the link that is sent round on WhatsApp.
 *
 * It sits outside the shop's (site) layout on purpose — no header, footer or
 * cart, just the book — and reads the same dishes and prices as
 * /holidays/pesach, so the two cannot disagree. The PDF beside it is printed
 * from this page. scripts/booklet-pdf.sh refreshes the backup copy.
 */

export const revalidate = 300;

const ORDER_URL = "https://www.palatecateringisrael.com/holidays/pesach";
const PDF_URL = "/menus/palate-pesach-menu-2027.pdf";

export const metadata: Metadata = {
  title: "Pesach Menu 2027",
  description: "Palate's Pesach takeout menu — turn the pages, then order online for delivery before Pesach.",
  alternates: { canonical: "/holidays/pesach/menu" },
  openGraph: {
    title: "Palate · Pesach Menu 2027",
    description: "Turn the pages of our Pesach menu, then order online for delivery before Pesach.",
    url: "/holidays/pesach/menu",
    images: [{ url: "/menus/palate-pesach-menu-2027-cover.jpg", width: 1200, height: 630, alt: "Palate Pesach menu 2027" }],
  },
};

export const viewport: Viewport = { themeColor: "#18251f" };

export default async function PesachBookletPage() {
  const [menu, pesachWindow, extra] = await Promise.all([
    getHolidayMenu("pesach"), getHolidayWindow("pesach"), getPesachTopics(),
  ]);
  const sections = menu
    .sort((a, b) => sectionRank(PESACH_SECTIONS, a.name) - sectionRank(PESACH_SECTIONS, b.name))
    .map(toSection);
  const menuPages = paginate(sections);

  const info: BookletInfo = {
    holiday: "Pesach",
    year: "2027",
    delivery: pesachWindow ? formatEventDate(pesachWindow.event_date) : null,
    closes: pesachWindow?.open ? formatCutoffDate(pesachWindow.cutoff_at) : null,
    orderUrl: ORDER_URL,
    orderUrlText: "palatecateringisrael.com/holidays/pesach",
  };

  const information = informationPages(pesachInformation(info.delivery, info.closes, extra));
  const firstMenuPage = 3 + information.length;
  const contents = menuPages.flatMap((page, index) =>
    page.sections.map((section) => ({ name: section.name, page: index + firstMenuPage })),
  );

  if (information.length) contents.unshift({ name: "Pesach information", page: 3 });

  const pages = [
    <CoverPage key="cover" info={info} />,
    <IntroPage key="intro" info={info} contents={contents} />,
    ...information.map((topics, index) => (
      <InformationPage key={`info-${index}`} topics={topics} info={info} number={index + 3} />
    )),
    ...menuPages.map((page, index) => (
      <MenuPage key={`menu-${index}`} page={page} info={info} number={index + firstMenuPage} />
    )),
  ];
  // The back cover belongs on a left-hand page, so the page count must be even.
  if ((pages.length + 1) % 2 === 1) pages.push(<BlankPage key="blank" info={info} number={pages.length + 1} />);
  pages.push(<BackPage key="back" info={info} />);

  return (
    <main>
      <h1 className="sr-only">Palate Pesach menu 2027</h1>
      <Booklet pages={pages} title="Pesach Menu" orderUrl={ORDER_URL} pdfUrl={PDF_URL} />
      {/* The same pages, flat, for printing and the PDF. */}
      <div className={styles.print} data-booklet-print aria-hidden>
        {pages.map((page, index) => (
          <div key={index} className={styles.printPage}>{page}</div>
        ))}
      </div>
    </main>
  );
}
