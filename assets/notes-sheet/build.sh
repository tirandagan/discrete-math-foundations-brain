#!/usr/bin/env bash
# Build "Final Notes Sheet.pdf" from index.html with the Chrome already on this Mac.
# Usage: ./build.sh            (reads index.html, writes "Final Notes Sheet.pdf")
#        SRC=other.html OUT=other.pdf ./build.sh
# Green means printable: math rendered, text face loaded, both sides fit, every
# cross-reference resolves, and the PDF is exactly two US Letter pages.
# Exit codes: 0 ok · 1 sheet check failed · 2 environment (Chrome/python) · 3 render failed.
set -euo pipefail
cd "$(dirname "$0")"

SRC="${SRC:-index.html}"
OUT="${OUT:-Final Notes Sheet.pdf}"
CHROME="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
BUDGET="${BUDGET:-15000}"      # ms of virtual time for KaTeX, fonts and the in-page check
LIMIT="${LIMIT:-90}"           # s before a hung Chrome is killed

[ -x "$CHROME" ] || { echo "FAIL: Chrome not found at: $CHROME (set CHROME=/path/to/chrome)"; exit 2; }
command -v python3 >/dev/null || { echo "FAIL: python3 not found"; exit 2; }
[ -f "$SRC" ] || { echo "FAIL: $SRC not found"; exit 2; }

WORK="$(mktemp -d)"
trap 'rm -rf "$WORK"' EXIT
URL="$(python3 -c 'import pathlib,sys; print(pathlib.Path(sys.argv[1]).resolve().as_uri())' "$SRC")"
FLAGS=(--headless=new --disable-gpu --no-first-run --no-default-browser-check
       --user-data-dir="$WORK/profile" --virtual-time-budget="$BUDGET")
run() { perl -e 'alarm shift; exec @ARGV' "$LIMIT" "$CHROME" "${FLAGS[@]}" "$@" 2>"$WORK/chrome.log"; }

t0=$(python3 -c 'import time; print(time.time())')
run --dump-dom "$URL" > "$WORK/dom.html" || { echo "FAIL: Chrome could not load $SRC"; tail -5 "$WORK/chrome.log"; exit 3; }
run --no-pdf-header-footer --print-to-pdf="$WORK/sheet.pdf" "$URL" || true
[ -s "$WORK/sheet.pdf" ] || { echo "FAIL: Chrome wrote no PDF"; tail -5 "$WORK/chrome.log"; exit 3; }

python3 - "$WORK/dom.html" "$WORK/sheet.pdf" "$OUT" "$t0" <<'PY'
import html, json, re, shutil, sys, tempfile, time, os
dom_path, pdf_path, out, t0 = sys.argv[1], sys.argv[2], sys.argv[3], float(sys.argv[4])
dom, pdf = open(dom_path, encoding="utf-8").read(), open(pdf_path, "rb").read()
title = (re.search(r"<title>(.*?)</title>", dom, re.S) or [None, ""])[1]
m = re.search(r'<pre id="build-report">(.*?)</pre>', dom, re.S)
problems = []
try:
    rep = json.loads(html.unescape(m.group(1)))
except Exception:
    rep = {"problems": [], "sides": {}}
    problems.append("the in-page check did not finish (KaTeX or font CDN unreachable? raise BUDGET=30000)")
problems += rep.get("problems", [])
if not title.startswith(("SHEET-OK", "SHEET-FAIL")) and not problems:
    problems.append("page title not set by sheet.js: the check never ran")
pages = len(re.findall(rb"/Type\s*/Page(?![a-zA-Z])", pdf))
if pages != 2: problems.append(f"PDF has {pages} pages, expected exactly 2")
boxes = set(re.findall(rb"/MediaBox\s*\[\s*0\s+0\s+([\d.]+)\s+([\d.]+)\s*\]", pdf))
if boxes != {(b"612", b"792")}: problems.append(f"page size is not US Letter: {boxes or 'no MediaBox found'}")

def side_line(name, s):
    top = sorted(s.get("sections", {}).items(), key=lambda kv: -kv[1])[:4]
    return f"  {name}: {s.get('slackRows', '?'):>5} rows spare   tallest: " + ", ".join(f"{k} {v}" for k, v in top)
for name, s in rep.get("sides", {}).items(): print(side_line(name, s))
print(f"  math: {rep.get('katexNodes', 0)} formulas · pages: {pages} · {time.time() - t0:.1f} s")
if problems:
    keep = os.path.join(tempfile.gettempdir(), "notes-sheet-FAILED.pdf")
    shutil.copy(pdf_path, keep)
    print("FAIL:"); [print("  - " + p) for p in problems]
    print(f"  (clipped render for a look: {keep}; '{out}' was not changed)")
    sys.exit(1)
shutil.copy(pdf_path, out)
print(f"OK: wrote {out}")
PY
