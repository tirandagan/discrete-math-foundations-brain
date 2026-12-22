# Final notes sheet

Current: version 2 (legibility pass with drawings). Version 1, the first printable sheet, is kept whole in `v1/`.

One page, both sides, US Letter. Templates and principles on the left in the instructor's phrasing, abbreviated examples on the right, traps under the examples, one color and icon per area.

## Edit and rebuild

1. Edit the band's `<section id="…">` in `index.html`. Math goes between `$…$` (a literal dollar sign is `$\$$`). Fill-in blanks are `<span class="slot">…</span>`; the instructor's wording is wrapped in `<span class="say">`; a cross-reference is `<span class="to">→</span><a class="ref" href="#F3">F3</a>`.
2. Run `./build.sh` (needs the Chrome at `/Applications/Google Chrome.app` and an internet connection for the font and KaTeX).
3. Open `Final Notes Sheet.pdf`. Print at 100%, two-sided, flip on the long edge.

A green build means: both sides fit, the fonts and KaTeX loaded, every chip resolves, exactly two pages. A failed build leaves the old PDF alone, prints what is wrong and how many rows a side is over, and saves the clipped render in the system temp folder for a look. When a side overflows, cut text (the order is in `PLAN.md`), never the type size.

## Files

`index.html` content · `sheet.css` look (tokens at the top) · `sheet.js` the in-page checks (not for editing) · `build.sh` · `TASK.md`, `PLAN.md` and `plan/` the planning record.
