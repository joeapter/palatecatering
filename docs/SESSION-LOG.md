# Session log

A running record of work done on this repo, newest entries at the bottom.
Every change is committed and pushed to GitHub so it can be pulled on any machine.

## 2026-12-07 — Working from a borrowed Mac (Joe's own computer is out of action)

Setup:
- Cloned `joeapter/palatecatering` into `~/Dev/palatecatering` on the borrowed Mac (main at `029c545`).
- Repo-local git identity set: `joeapter <joeapter@users.noreply.github.com>` (repo only, not global).

To pick this work up on your own computer later:

```sh
git clone https://github.com/joeapter/palatecatering.git   # or, in an existing clone:
git checkout main && git pull
```

Decisions:
- Commits from this Mac go **straight to `main`** (Joe's choice). Note: pushing to `main` deploys the live site via Vercel.
- GitHub login on this Mac: GitHub CLI 2.106.1 at `~/Dev/.tools/gh` (outside the repo), signed in as `joeapter` via browser device code; git uses it as its credential helper.

Work log:
- 2026-12-07: Added this session log.
- 2026-12-07: Question: where is the "send a Stripe payment link" button for a hand-taken order? (No code change.)
  The button only appears on the confirmation screen *after saving* an order (new or Edit), and only when
  "How it was paid" is "Not paid yet". Storefront orders have no Edit button, so no link from there.
  Also noticed: an order whose status is `payment_link_sent` shows "new" in the orders-board status dropdown,
  because that status isn't in the dropdown's list. Possible UX fix later: a "Payment link" button on the board.
- 2026-12-07: Pesach 2027 menu prep. Reviewed a ChatGPT build prompt (advice given: build on the existing
  /holidays/pesach page and holiday-menu system in the current brand; skip the meal planner; get prices first).
  Built a private "Pesach Menu Prep Sheet" page in Joe's Claude account (live, saves as you type) holding all
  78 draft dishes: sizes, prices, open questions, on/off menu. Source: `docs/pesach-2027/prep-sheet.html`.
  Data lives in that page's database, not in this repo; it gets exported here when the menu is finalised.
  The website itself was NOT changed.
- 2026-12-07: Installed Node.js v26.14.0 (official build, checksum verified) at `~/Dev/.tools/node` on the
  borrowed Mac. Not yet on the shell PATH.
- 2026-12-09: Prep sheet: all 8 Dips & Salads set to Joe's Dill Dip sizes (250 g ₪45 / 500 ml ₪80 / 1 Liter ₪150); their open questions cleared.
- 2026-12-09: Recipes for kitchen staff. A dish can now hold several named recipes (e.g. "Poppers · Sauce"), each
  linked to its catalog item; amounts accept and show fractions (1/2, 1 1/2). Migration `0032_named_recipes.sql`
  **applied to production** (Neon, via Vercel's HTTPS SQL endpoint). The Poppers sauce Joe sent was already in the
  book (kitchen entered it in August at double quantity for 3 kg, with method), so that recipe was named "Sauce"
  rather than duplicated. Next: show a dish's recipes from the cook list.
- 2026-12-09: Recipes: "Share" button on every recipe (list row and opened recipe) makes a one-page PDF and opens
  the phone's share sheet (WhatsApp etc.); on desktop it downloads. The opened recipe shares the batch size shown.
- 2026-12-09: Recipes can exist without a catalog item (link one later via "Dish on the catalog" in the editor).
  Blank amounts now read "as needed" instead of "to taste". Migration `0033_unlinked_recipes.sql` **applied to
  production**; it adds the Poppyseed Honey Mustard Salad (from @erin.eats.mtl), unlinked.
- 2026-12-09: Added "Nish Nish Salad Dressing" (unlinked; no catalog item by that name) directly in the production recipe book.
- 2026-12-09: Added "Beef Empanadas · Filling" (linked to Chanukah item 304) in the production recipe book; method incomplete (only steps 1–2 were in the screenshot).
- 2026-12-09: Added "Mini Muffin Platter · Cinnamon Crumb Muffins" (linked to dairy item 163) in the production recipe book; yield and method not yet supplied.
- 2026-12-09: Deleted "Cinnamon Crumb Muffins" at Joe's request (a replacement is coming).
- 2026-12-09: Added "Chewy Chocolate Chip Cookies" (unlinked, 100 cookies) in the production recipe book; method incomplete (steps 1–2 only).
- 2026-12-09: Added "Mini Muffin Platter · Chocolate Chip Mini Muffins" (24 mini muffins, from allrecipes) replacing the deleted crumb muffins; method not yet supplied.
- 2026-12-09: Added "Marinated Mushrooms · Dressing" (item 12) — no lemon juice, +2 tbsp sugar per Joe; method not yet supplied.
- 2026-12-09: Added "Seed Cookies" (unlinked, 16 cookies, 180°C 12 min); chocolate chip amount unclear in original.
- 2026-12-13: Prep sheet completed by Joe (all sizes and prices in). Reviewed it, then at Joe's request: deleted Marble Cake;
  Potato Mushroom Fried Onion Kugel → ₪100 / ₪180 / ₪340; Potato & Caramelized Onion Soufflé English loaf → ₪120;
  Honey Balsamic Spatchcock → whole chicken; Schnitzelonim and Cauliflower Popcorn noted "Non-gebrokts"; size wording
  made consistent ("Half pan", "Full pan", "Whole chicken", "1 litre", "3 litres", "250 ml", dips 250 ml / 500 ml / 1 litre).
  Questions answered by these edits were cleared; all other open questions left as is (Joe's choice). Price changes vs the
  draft (meatballs ₪220/litre, Shepherd's Pie and Yapchik ₪220/₪440, Tongue ₪260/₪520) kept as entered. 77 dishes.
- 2026-12-13: **Pesach menu live** at /holidays/pesach (commit `ab5a192`). Migration `0034_pesach_menu.sql` **applied to
  production**: 77 dishes / 134 sizes from the prep sheet, tagged `pesach`, text only. One delivery: "Erev Pesach · Apr 21"
  (window 67), orders close Sun 18 April 23:59 (my default; change in admin). Pesach dishes can only be ordered for the
  Pesach date and the Pesach date only takes Pesach dishes (checkout enforces; basket flags it). Shabbos · Apr 23
  (Chol Hamoed) switched off; weekday dates 22–29 April refused. Home slide moved from Chanukah to Pesach.
  Next: the page-turning booklet + PDF, linking to /holidays/pesach.

## 2026-12-14 — Pesach 2027, delivery and Chanukah closure

Current instructions and outstanding review work are in [CLAUDE-HANDOFF.md](../CLAUDE-HANDOFF.md). The dates below supersede the December 13 entry. Code through `6538a70` was deployed to production.

- `3c824f5` introduced the WhatsApp short link `/pesach`, page-turning booklet, printable A5 PDF and cover artwork. The ordering page and booklet share the Pesach catalog, 77 dishes and 134 size options at review.
- `fffc037` retired Chanukah promotions and active links, kept the closed page and menu data, and blocked checkout of Chanukah-only items. Verified the public page and directory.
- `509cd6a` and `3f924f6` moved the Pesach deadline to **Wednesday 7 April 2027, 23:59 Israel time** and delivery start to **Wednesday 14 April**. Applied migration 0035 to production window 67 and the home slide. Updated the booklet, shop, PDF and sharing image. Later work replaced the initial notes-only request process.
- `aac88e7` added Design & content → Pesach information, stored extra topics in site settings, and added information pages, automatic contents numbering and dynamic PDF rendering at the existing download URL. The fallback PDF and WhatsApp cover are separate snapshots.
- `6add826` kept regular weekday orders through April 15 and Shabbos Hagadol delivery April 16. Preserved the ordinary April 14 cutoff for that Shabbos. Applied 0036. April 23 and 30 Shabbos deliveries are closed, weekdays resume May 2, Shabbos resumes May 7. No orders were affected. The weekday picker and API block the closure, and regular April 14 orders no longer reuse the Pesach window.
- `e17c811` added Pesach delivery pricing across the chooser, basket, server checkout, order confirmations, admin manual orders and cook planner. Applied 0037 to store the option, fee and any requested date. Pickup is free. Standard delivery is ₪120 and waived only above ₪3,500 food subtotal. A specific date adds ₪100 even above the threshold. Chol Hamoed costs a flat ₪350 with date to be arranged. Split deliveries require separate orders. Regular pricing stays unchanged.
- Published the no-cancellation policy after Rosh Chodesh Nissan ends on Thursday evening, April 8. Added fresh-frozen wording with exceptions, existing Rabbi Lewin kashrus link, shared-kitchen wording, and updated FAQ and delivery information. Joe still needs to provide the exceptions and any additional Pesach kashrus details.
- Added internal nuts or nut oils and garlic columns to the prep sheet source and CSV output. Created an editable Excel copy of the live menu with both fields Unchecked for every dish. No linked Pesach recipes or descriptions were available to verify ingredients. No exclusion lists were published. The separately hosted Claude sheet is unchanged. The customer drafts, workbook and private two-page review remain local in `exports/`.
- `6538a70` fixed a delivery selection race when reopening the order chooser with slow settings. Live mobile checks passed with an intentional delay. Verified the live PDF and the two information pages. Type checks, changed-file lint, production build and local delivery tests passed. The build emitted dependency and filesystem tracing warnings. Checkout and manual pricing used mocks, with no live payment or customer notification.
- Wrote the Claude handoff and linked it from `CLAUDE.md`. Kept local working files out of the public repository and prepared a separate private transfer bundle.
- Added the Nuts or nut oils? and Garlic? columns (Unchecked / Yes / No) to the hosted Claude prep sheet, so that it matches `docs/pesach-2027/prep-sheet.html`. Joe will now fill them in the sheet rather than the Excel workbook. The workbook was still all Unchecked with no notes, so nothing was imported. The website and database are unchanged.
- Reviewed Codex's Pesach work end to end (code review, production data, live and local tests). Live checkout refused every mismatch: Pesach date with everyday dishes or packages, everyday date with Pesach dishes, missing or invalid Pesach delivery options (Shabbos 17 April, Chol Hamoed dates), a Pesach option on a regular order, closed Shabbos 23 April, and weekday 20 April. Locally, with Stripe and email disabled, walked both flows in the browser: a Pesach dish opens the chooser on the Pesach window, delivery shows the three Pesach options and requires a date for a specific request, the basket charged ₪220 for a requested date, ₪120 standard at ₪3,120 and free at ₪3,640, and checkout showed the Pesach label and cancellation policy. An everyday dish added while holding the Pesach date reopened the chooser on Shabbos · Dec 18 with a warning; the leftover Pesach dish was flagged and checkout blocked. Regular Jerusalem delivery stayed ₪100, free from ₪1,000. No payment, order or email was created.
- Fixed: baskets rebuilt from a reminder email or "Order again" (`lib/cart-lines.ts`) lost the Pesach marker, so a recovered Pesach basket would show every dish as unavailable and block checkout. Rebuilt lines now carry `pesach` from the product's menu tags.
- Still untested: a real paid order. Every environment, development included, uses live Stripe keys and the production database, so a full payment test needs Stripe test keys or one small real order refunded afterwards.
- 2026-12-15: Print packets were missing customers' notes. Website checkout sends "Order notes" / "Delivery or pickup
  notes" as `notes` / `deliveryNotes`, but the order row only stored `allergies` (sent by manual orders only), so
  those notes reached the email and nowhere else: not print packets, order boards or cook list. New orders now store
  allergies + notes + "Delivery: …" in `orders.allergies`; print sheets/boards keep line breaks; the emailed kitchen
  PDF no longer repeats them. Backfilled 33 past orders from the notes in their saved email text.
- 2026-12-15: Every print sheet (kitchen, driver, customer order, invoice, cook list) now has the same "Allergies & notes" box under the header: order notes plus every dish note, "None" when empty. Dish notes print the same way (→ bold) on all sheets.
- 2026-12-15: Removed the @palate.catering Instagram handle from the Pesach booklet back cover (not Palate's account) and refreshed the backup PDF from the live site.
