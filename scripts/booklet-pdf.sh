#!/bin/sh
# Prints the Pesach booklet to its PDF. (The WhatsApp preview image,
# palate-pesach-menu-2027-cover.jpg, is the PDF's cover on the booklet's
# green, composed once by hand.)
#
# Run against a server showing the current menu (local `next dev`, or the live
# site), then commit public/menus/. The fallback PDF is a snapshot: re-run this after
# any price change so the download matches the booklet.
#
#   sh scripts/booklet-pdf.sh [base-url]      (default http://localhost:3100)
set -e
BASE="${1:-http://localhost:3100}"
CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
PROFILE="$(mktemp -d)"
OUT="$(cd "$(dirname "$0")/.." && pwd)/public/menus"
mkdir -p "$OUT"

"$CHROME" --headless=new --user-data-dir="$PROFILE" --disable-gpu --no-pdf-header-footer \
  --virtual-time-budget=8000 --print-to-pdf="$OUT/pesach-2027-fallback.pdf" \
  "$BASE/holidays/pesach/menu"

rm -rf "$PROFILE"
ls -la "$OUT"
