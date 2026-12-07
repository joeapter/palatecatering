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
