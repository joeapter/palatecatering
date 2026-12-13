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
