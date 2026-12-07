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
