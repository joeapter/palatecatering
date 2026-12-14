import type { Topic } from "@/lib/storefront/pesach-info";
import type { BookletMenuPage, BookletRow, BookletSection } from "@/lib/storefront/booklet";
import styles from "./booklet.module.css";

/**
 * The printed pages of a holiday menu booklet. Every size here is in `cqw`
 * (percent of the page's own width) via the stylesheet, so a page is the same
 * composition on a phone, across a desktop spread and on an A5 PDF sheet.
 */

export type BookletInfo = {
  holiday: string;
  year: string;
  delivery: string | null;
  closes: string | null;
  /** Absolute, so the link also works from inside the PDF. */
  orderUrl: string;
  orderUrlText: string;
};

const PHONE = "058-728-0062";

function money(value: number) {
  return Number.isInteger(value) ? String(value) : value.toFixed(2);
}

function Cup({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className}>
      <path d="M5 2h14v5a7 7 0 0 1-6 6.93V19h3.5v1.5h-9V19H11v-5.07A7 7 0 0 1 5 7z" />
    </svg>
  );
}

function Ornament() {
  return (
    <div className={styles.ornament} aria-hidden>
      <span />
      <Cup className={styles.cup} />
      <span />
    </div>
  );
}

/** Bottom of every page: who, page number, and the way to the shop. */
function Footer({ info, number }: { info: BookletInfo; number?: number }) {
  return (
    <footer className={styles.footer}>
      <span>Palate · {info.holiday} {info.year}</span>
      <span className={styles.folio}>{number ?? ""}</span>
      <a href={info.orderUrl} className={styles.viewSite} target="_top">
        View site →
      </a>
    </footer>
  );
}

export function CoverPage({ info }: { info: BookletInfo }) {
  return (
    <div className={`${styles.page} ${styles.cover}`}>
      <div className={styles.frame} aria-hidden />
      {/* eslint-disable-next-line @next/next/no-img-element -- static, printed at A5 */}
      <img src="/assets/logo-wordmark.png" alt="Palate Catering" className={styles.coverLogo} />
      <div className={styles.coverTitle}>
        <p className={styles.kicker}>The holiday menu</p>
        <h1>{info.holiday}</h1>
        <Ornament />
        <p className={styles.coverYear}>5787 · {info.year}</p>
      </div>
      <div className={styles.coverFoot}>
        {info.delivery && <p>Deliveries from {info.delivery}</p>}
        <p className={styles.hebrew}>כשר למהדרין</p>
      </div>
      <Footer info={info} />
    </div>
  );
}

export function IntroPage({ info, contents }: { info: BookletInfo; contents: { name: string; page: number }[] }) {
  return (
    <div className={styles.page}>
      <div className={styles.body} data-fit>
        <p className={styles.kicker}>Welcome</p>
        <h2 className={styles.introTitle}>{info.holiday}, already cooked.</h2>
        <p className={styles.lede}>
          Dips, fish, soups, chicken, meat, sides, kugels and desserts — cooked for {info.holiday} and
          brought to your door, so the kitchen is the one place you don’t need to be.
        </p>

        <div className={styles.facts}>
          {info.delivery && (
            <div>
              <p className={styles.factLabel}>Delivery</p>
              <p>From {info.delivery}. See delivery options on page 3.</p>
            </div>
          )}
          {info.closes && (
            <div>
              <p className={styles.factLabel}>Order by</p>
              <p>{info.closes}</p>
            </div>
          )}
          <div>
            <p className={styles.factLabel}>Order</p>
            <p>
              Online at <a href={info.orderUrl} target="_top">{info.orderUrlText}</a>, or by WhatsApp or
              phone on {PHONE}
            </p>
          </div>
        </div>

        <p className={styles.kicker}>On the menu</p>
        <ol className={styles.contents}>
          {contents.map((item) => (
            <li key={item.name}>
              <span>{item.name}</span>
              <span className={styles.leader} aria-hidden />
              <span>{item.page}</span>
            </li>
          ))}
        </ol>
        <p className={styles.note}>All prices are in shekels (₪).</p>
      </div>
      <Footer info={info} number={2} />
    </div>
  );
}

export function InformationPage({ topics, info, number }: { topics: Topic[]; info: BookletInfo; number: number }) {
  return (
    <div className={styles.page}>
      <div className={`${styles.body} ${styles.information}`} data-fit>
        <p className={styles.kicker}>Palate · {info.year}</p>
        <h2 className={styles.introTitle}>Pesach information</h2>
        {topics.map((topic, index) => (
          <section key={index}>
            <h3 dir="auto">{topic.heading}</h3>
            <p dir="auto">{topic.body}</p>
            {topic.kashrusLink && <a className="underline" href="https://www.palatecateringisrael.com/kashrus" target="_top">palatecateringisrael.com/kashrus</a>}
          </section>
        ))}
      </div>
      <Footer info={info} number={number} />
    </div>
  );
}

function Prices({ row }: { row: BookletRow }) {
  return (
    <>
      {row.own.map((item, index) => (
        <span key={item.label} className={styles.own}>
          {index > 0 && <span className={styles.sep}>·</span>}
          <span className={styles.ownLabel}>{item.label}</span> {money(item.price)}
        </span>
      ))}
    </>
  );
}

function Section({ section }: { section: BookletSection }) {
  const columns = section.columns.length;
  return (
    <section className={styles.section}>
      <h3 className={styles.sectionTitle}>
        <span>{section.name}</span>
      </h3>
      <div
        className={styles.table}
        style={{ gridTemplateColumns: columns ? `1fr repeat(${columns}, var(--col))` : "1fr auto" }}
      >
        {columns > 0 && (
          <>
            <span />
            {section.columns.map((label) => (
              <span key={label} className={styles.colLabel}>{label}</span>
            ))}
          </>
        )}
        {section.rows.map((row) => {
          // Several sizes that do not fit the columns: the name, then a line
          // of their own beneath it.
          if (!row.cells && row.own.length > 1) {
            return (
              <div key={row.title} className={styles.rowWide}>
                <span className={styles.dish}>{row.title}</span>
                <span className={styles.ownLine}><Prices row={row} /></span>
              </div>
            );
          }
          if (!row.cells) {
            const only = row.own[0];
            return (
              <div key={row.title} className={styles.rowSingle}>
                <span className={styles.dishCell}>
                  <span className={styles.dish}>
                    {row.title}
                    {only && <span className={styles.size}> {only.label}</span>}
                  </span>
                  <span className={styles.leader} aria-hidden />
                </span>
                <span className={styles.price}>{only ? money(only.price) : ""}</span>
              </div>
            );
          }
          return (
            <div key={row.title} className={styles.row}>
              <span className={styles.dishCell}>
                <span className={styles.dish}>{row.title}</span>
                <span className={styles.leader} aria-hidden />
              </span>
              {row.cells.map((cell, index) => (
                <span key={index} className={styles.price}>{cell == null ? "—" : money(cell)}</span>
              ))}
            </div>
          );
        })}
      </div>
    </section>
  );
}

export function MenuPage({ page, info, number }: { page: BookletMenuPage; info: BookletInfo; number: number }) {
  return (
    <div className={styles.page}>
      <div className={styles.body} data-fit data-menu-page>
        {page.sections.map((section) => (
          <Section key={section.name} section={section} />
        ))}
      </div>
      <Footer info={info} number={number} />
    </div>
  );
}

/** Keeps the back cover on a left-hand page when the menu runs to an odd count. */
export function BlankPage({ info, number }: { info: BookletInfo; number: number }) {
  return (
    <div className={`${styles.page} ${styles.blank}`}>
      <Ornament />
      <Footer info={info} number={number} />
    </div>
  );
}

export function BackPage({ info }: { info: BookletInfo }) {
  return (
    <div className={`${styles.page} ${styles.back}`}>
      <div className={styles.frame} aria-hidden />
      <div className={styles.backBody}>
        <p className={styles.kicker}>Ready when you are</p>
        <h2 className={styles.backTitle}>Order your {info.holiday} menu</h2>
        <Ornament />
        <a href={info.orderUrl} className={styles.orderButton} target="_top">
          Order online
        </a>
        <p className={styles.url}>{info.orderUrlText}</p>
        {info.closes && <p className={styles.deadline}>Orders close {info.closes}</p>}
        <div className={styles.contact}>
          <a href="tel:+972587280062">{PHONE}</a>
          <a href="https://wa.me/972587280062" target="_blank" rel="noopener noreferrer">WhatsApp</a>
          <a href="https://instagram.com/palate.catering" target="_blank" rel="noopener noreferrer">@palate.catering</a>
        </div>
        <p className={styles.hebrewSmall}>
          כשר למהדרין באישור הרב דוד משה הלוי לוין
          <br />
          מוסדות אהבת יהונתן, רמת בית שמש
        </p>
        {/* eslint-disable-next-line @next/next/no-img-element -- static, printed at A5 */}
        <img src="/assets/logo-wordmark.png" alt="Palate Catering" className={styles.backLogo} />
      </div>
      <Footer info={info} />
    </div>
  );
}
