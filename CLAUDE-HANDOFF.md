# Palate Catering | Pesach 5787 handoff

Updated 14 December 2026. Production code through `6538a70` on `main` in [joeapter/palatecatering](https://github.com/joeapter/palatecatering). This is the current Pesach handoff. The August storefront rebuild in `HANDOFF.md` describes an older branch. The running history is in [docs/SESSION-LOG.md](docs/SESSION-LOG.md).

## Where to resume

The menu, booklet, PDF, checkout and admin tools are live. Joe's next content work is the dish review. **Keep the nut and garlic columns internal.** Joe wants to go through the dishes before publishing any lists. No further policy or code change is implied by this handoff.

1. Joe fills the **Nuts or nut oils?** and **Garlic?** columns in the hosted Claude prep sheet ([Pesach Menu Prep Sheet](https://claude.ai/artifact/P6nqdK16Q5ZrKJfkjk9LR8), owner-only). Each column offers Unchecked, Yes or No. They are saved as `nuts` and `garlic` in the sheet's `items` collection, and a blank value means Unchecked. Review notes go in the sheet's Internal note column. This replaces **Pesach-2027-item-details.xlsx**, which was still entirely Unchecked when the columns were added on 14 December, so nothing needed importing. Read the sheet with the artifact DB tools before relying on these answers. Check the actual Pesach recipe, oils, packaged ingredients and size differences. Record uncertainties in the notes.
2. The 14 December catalog check found no linked recipes or descriptions for those 77 products. Never infer an exclusion from the dish name, blank fields or a regular-menu recipe. The kitchen handles allergens. Preserve the shared-kitchen warning.
3. Joe will supply fresh-frozen exceptions and more specific Pesach kashrus information later. The published wording says dishes are fresh-frozen with some exceptions and points to [Rabbi Lewin’s existing information](https://www.palatecateringisrael.com/kashrus). No blanket claim about gebrokts, kitniyos, equipment or particular ingredients has been approved.
4. The Excel file, the repository's [prep sheet source](docs/pesach-2027/prep-sheet.html), the separately hosted Claude sheet and the production database are independent. The HTML source, its CSV export and the hosted Claude sheet (since 14 December) all have the two columns. No automatic spreadsheet import or public ingredient filter is in place.

### Working files

The repository is public. Keep the following working copies outside Git. They are under `exports/` on the original machine and in the separate handoff ZIP. A fresh clone alone does not include them.

| File | Purpose |
| --- | --- |
| `Pesach-2027-item-details.xlsx` | Editable dish review. Preserve Joe's edits before refreshing any data. |
| `Pesach-2027-customer-draft.pdf` and `.txt` | Standalone customer wording for review. The site renders its own copy. |
| `Pesach-2027-proposal.pdf` | Two pages. Page 2 contains the internal decision checklist. Keep the combined PDF private. |

## Live entry points

- [WhatsApp short link](https://www.palatecateringisrael.com/pesach) redirects to the [page-turning booklet](https://www.palatecateringisrael.com/holidays/pesach/menu). Desktop uses spreads, mobile uses single pages and swipes.
- [Order Pesach](https://www.palatecateringisrael.com/holidays/pesach) and [download the PDF](https://www.palatecateringisrael.com/menus/palate-pesach-menu-2027.pdf).
- [Admin → Design & content → Pesach information](https://www.palatecateringisrael.com/admin/design#pesach) adds, removes and reorders extra text topics. Publish changes to update the shop and booklet. Allow up to five minutes for the PDF.
- [Order windows](https://www.palatecateringisrael.com/admin/windows) controls dates. [Manual orders](https://www.palatecateringisrael.com/admin/orders/new) supports the same delivery options. [Delivery](https://www.palatecateringisrael.com/delivery) and [FAQ](https://www.palatecateringisrael.com/faq) distinguish Pesach rates from everyday rates.

## Confirmed 2027 schedule

All dates and times follow Israel time. The December 13 log's original April 18 deadline and single April 21 delivery were superseded.

| Date | Rule |
| --- | --- |
| Wed 7 April, 23:59 | Pesach ordering closes for every option. |
| Thu 8 April, evening | No cancellations after Rosh Chodesh Nissan ends. This is a published customer policy. Staff handle cancellations separately. |
| Wed 14 April | Pesach deliveries begin. A regular weekday order can also use this date in a separate basket. |
| Thu 15 April | Last regular weekday delivery. |
| Fri 16 April | Shabbos Hagadol delivery remains open on the normal schedule. Its cutoff is Wed 14 April at 23:59. |
| 18 April–1 May inclusive | Regular weekday deliveries paused. Shabbos deliveries on 23 and 30 April closed. Pesach fulfilment continues separately. |
| Sun 2 May / Fri 7 May | Regular weekday / Shabbos deliveries resume. |

Pesach uses **one** order window, `pesach-2027`, ID 67 in production. Its event date is the start of delivery, not a guaranteed date for every customer. Keep the Pesach-only basket and checkout checks. Regular delivery zone fees and thresholds remain unchanged.

| Pesach option | Food subtotal ≤ ₪3,500 | Food subtotal > ₪3,500 |
| --- | ---: | ---: |
| Standard | ₪120 | ₪0 |
| Specific date | ₪220 | ₪100 |
| Chol Hamoed | ₪350 | ₪350 |
| Beit Shemesh pickup | ₪0 | ₪0 |

- Compare the food subtotal **strictly above** ₪3,500 before adding delivery. The ₪100 surcharge always applies to a specific date. Chol Hamoed is a flat fee, with no standard fee added.
- Specific dates are requests pending confirmation. The selector currently offers April 14–16 and April 18–21, excluding Shabbos. A free-text note alone cannot reserve a date.
- Chol Hamoed is **date to be arranged**. There is no fixed Monday. Staff need to agree the date with the customer. Pre-Pesach and Chol Hamoed deliveries require separate orders.
- Chanukah is closed. Its data remains available. The holiday directory, promotional links and direct page reflect closure. Checkout refuses Chanukah-only items left in old baskets.

## Implementation map

| Work | Files and behavior |
| --- | --- |
| Catalog and schedule | `lib/storefront/holiday.ts`, `menus.ts`, `weekday-closures.ts`, `app/api/storefront/custom-date/route.ts`. The shop and booklet use active Pesach products and the same order window. |
| Public content | `app/(site)/holidays/pesach/page.tsx`, `app/(booklet)/holidays/pesach/menu/page.tsx`, `lib/storefront/pesach-info.ts`. Built-in policies live in code. Extra topics use `site_settings.pesach_2027_information` via `lib/site-settings.ts` and `app/api/admin/design/route.ts`. |
| Admin text | `components/admin/design-manager.tsx` and `pesach-editor.tsx`. Up to 30 topics, 60 characters per heading, 600 per body, with a print-height check. |
| Booklet | `components/booklet/{booklet.tsx,pages.tsx,booklet.module.css}`, `lib/storefront/booklet.ts`. Print and interactive views share pages. Contents and page numbers depend on the number of information pages. |
| Delivery | `lib/storefront/pesach-delivery.ts` owns fees, allowed dates, labels, validation and saved records. `components/pesach-delivery-options.tsx` is shared by storefront and manual orders. `components/storefront-provider.tsx` saves the choice and estimates totals. |
| Payment and orders | `components/checkout-form.tsx` includes the option in the payment basis. `app/api/checkout/intent/route.ts` recalculates from database prices in agorot. `lib/checkout/complete.ts` passes the stored payload to `api/send-order-email.js`. The label shows the selection and fee. `orders.pesach_delivery` holds JSON with kind, fee and optional date. |
| Operations | `components/admin/manual-order.tsx`, `app/api/admin/manual-order/route.ts`, `app/api/cook-list/{route.ts,sources/route.ts}`. Manual edits reprice. Requested dates follow the order into the planner. Chol Hamoed has a blank event date pending arrangement. |

**Changing dates later** requires checking more than the admin window. The preset request dates, standard label, cancellation text, regular-order closure, homepage slide and share artwork have date-specific values. Review all of them together.

### Database and publishing

Migrations 0034–0037 have already been applied to production. 0034 seeded the catalog and original window, 0035 revised the cutoff, start and home slide, 0036 closed the regular fortnight, and 0037 added nullable `orders.pesach_delivery`. Replaying 0034 alone can restore old schedule values. Check the current database before making further changes.

The PDF route `app/menus/palate-pesach-menu-2027.pdf/route.ts` prints the booklet using Puppeteer and Chromium. Successful renders cache at the edge for 300 seconds. In production mode the renderer uses the public site. Development uses localhost and the Mac Chrome path. The bundled backup is `public/menus/pesach-2027-fallback.pdf`. A successful download can still be the backup, so inspect the content. After material changes, refresh the backup with `sh scripts/booklet-pdf.sh http://localhost:3100` against a current working server, or supply the live origin after deployment. The WhatsApp image `public/menus/palate-pesach-menu-2027-cover.jpg` is a separate static asset.

### Verification and development

- Read `AGENTS.md` and the relevant guide in `node_modules/next/dist/docs/` before writing Next.js code. Run `git status -sb` and check for newer commits. Pushing `main` triggers Vercel production deployment.
- Use the lockfile for dependencies. Keep environment files, credentials and private working documents out of Git. Live catalog rendering needs database access.
- Run `node --test tests/pesach-delivery.test.mjs` with a Node version supporting direct TypeScript imports, `npx tsc --noEmit`, lint the changed files, and run `npm run build`. The last build succeeded with warnings about optional undici resolution and dynamic filesystem tracing.
- Checked local and live mobile checkout selection, including a delayed settings response, and the 12-page PDF with information on pages 3–4. The chooser fix in `6538a70` prevents a late response overwriting a new choice.
- Mocked checkout and manual order creation passed below, at and above the threshold. Also checked pickup, regular rates and invalid dates. No real payment, customer email or end-to-end paid fulfilment was performed. The temporary integration harness was local. The fee and date regression tests are committed.
- For further checks, use test payment credentials and test data. Verify checkout amount, order label, stored fee/date, receipt and cook planner together. Inspect the PDF contents, links, page fit and backup after each substantial content change.

See [the session log](docs/SESSION-LOG.md) for commit references and earlier history.
