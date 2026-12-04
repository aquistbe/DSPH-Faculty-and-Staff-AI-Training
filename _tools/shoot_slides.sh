#!/usr/bin/env bash
# Screenshot slides from an HTML deck at 2x (2560x1440), for build_w2_pptx.js.
# Usage: _tools/shoot_slides.sh slides/workshop2.html OUTDIR 5 6 7 11 16 17 18 19
# Writes OUTDIR/sN.png for each slide number N (1-based). Needs Google Chrome.
set -euo pipefail

deck="$1"; out="$2"; shift 2
chrome="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
[ -x "$chrome" ] || { echo "Chrome not found; set CHROME=/path/to/chrome" >&2; exit 1; }

mkdir -p "$out"
deck_abs="$(cd "$(dirname "$deck")" && pwd)/$(basename "$deck")"
tmp="$(mktemp -d)"
trap 'rm -rf "$tmp"' EXIT

# Copy the deck, point relative links back at its folder, and hide the
# navigation hint, page counter, progress bar, and click zones.
python3 - "$deck_abs" "$tmp/deck.html" <<'PY'
import sys, pathlib
src, dst = sys.argv[1], sys.argv[2]
html = pathlib.Path(src).read_text()
base = pathlib.Path(src).parent.as_uri() + "/"
inject = (f'<base href="{base}">'
          '<style>#hint,#hud,#bar,.nav{display:none!important}</style>')
html = html.replace("</head>", inject + "</head>", 1)
pathlib.Path(dst).write_text(html)
PY

for n in "$@"; do
  "$chrome" --headless=new --disable-gpu --hide-scrollbars \
    --window-size=1280,720 --force-device-scale-factor=2 \
    --virtual-time-budget=3000 \
    --screenshot="$out/s$n.png" "file://$tmp/deck.html#$n" >/dev/null 2>&1
  echo "wrote $out/s$n.png"
done
