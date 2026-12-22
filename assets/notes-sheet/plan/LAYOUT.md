# LAYOUT: page architecture and build for the final notes sheet

Worker: layout-planner. Every count of rows, characters and seconds below comes from a headless-Chrome run of the prototype in this worker folder (`proto.html`, `measure.html`, `sheet.css`, `sheet.js`, `build.sh`; renders `proto.pdf`, `proto-page-1.png`, `proto-page-2.png`). The prototype's content is illustrative only, for measuring and for the look. It has not been checked for accuracy and must not be copied into the sheet unreviewed. The content inventory decides what goes in.

**Unit used throughout: a row** = one body line = 8 pt × 1.2 = **9.6 pt** (12.8 px).

## 0. Summary of decisions

| Item | Decision | Measured basis |
|---|---|---|
| Page | US Letter, `@page { size: letter; margin: 0 }`; each side is a fixed 8.5 × 11 in box with 0.4 in padding on all four edges | Screen layout = print layout, so the DOM check measures the printed page |
| Columns | left : right = **7 : 5** (4.40 in : 3.14 in), gutter 0.16 in | left holds **91** characters per line, right **69** |
| Traps | inline, under the examples in the right column (grid area `traps`), not a third column | A 1 in third column holds about 20 characters at 7.5 pt |
| Text face | **Inter Tight** (SIL OFL, Google Fonts), 400/600/700 + italic | the brain's infographics use Inter; Tight fits 10 % more per line (91 vs 83) |
| Sizes | template 8 pt, example 7.75 pt, chips/traps/footer 7.5 pt (floor), heads 8.5 pt bold, math 1.1 em | — |
| Capacity | **side A 73.9 rows** (header + print footer), **side B 75.2 rows** (header only) | sum of section heights + measured slack |
| Math | inline everywhere; display math only where the layout of the formula is the point | display costs 1.26 to 2.2 rows vs 1 inline |
| KaTeX | **0.19.1** from jsdelivr with SRI, auto-render | 175 formulas render in a 70 to 160 ms in-page pass |
| Build | `build.sh`: DOM dump (checks) + PDF, about **1.3 to 1.7 s** per build | 7 test pages, each failure caught |

## 1. Side plan

**Reading order on both sides:** top to bottom, one template per horizontal band, its examples beside it on the right, its traps under the examples. Full-width reference strips sit at the bottom of each side, where they do not break the template bands.

### Side A: graphs (40 of the 100 practice-final points) plus foundations

Graphs go on side A because the sheet is picked up side-A-up and three of the seven skills, and 40 points, are graph theory. The foundations strip goes at the bottom of side A because the graph proofs (Q4 isomorphism by contradiction, Q5 clique bound by contradiction, tree induction) are the main users of openers, negation and the induction skeleton.

| Order | Area (ids) | Budget (rows) | Holds |
|---|---|---|---|
| 1 | **G** graph properties and trees (G1 to G3) | 21 | proof openers for graph claims, handshake, degree-sequence test, tree facts, the leaf-removal induction |
| 2 | **I** isomorphism (I1, I2) | 12 | bijection plus edges both ways; the invariant ladder; contradiction wording |
| 3 | **T** BFS/DFS (T1, T2) | 10 | levels = distances, cross/back edges, shortest-path count |
| 4 | **M** MST (M1, M2 if needed) | 9 | Prim's rule, Kruskal's rule, ties, the sketch format |
| 5 | strip **G9** graph families | 5 | $K_n, C_n, W_n, K_{m,n}, Q_n$, trees: vertices, edges, degrees |
| 6 | strip **F** foundations (F1 to F4) | 14 | negation laws ($A \wedge \neg B$), quantifier negation, openers, induction skeleton, contradiction and contrapositive |
| | reserve for render drift | 2.9 | |
| | **total** | **73.9** | |

### Side B: recurrences (20) and regularity (20), then counting and algebra

| Order | Area (ids) | Budget (rows) | Holds |
|---|---|---|---|
| 1 | **R** recurrences (R1, R2, R3) | 22 | the six steps with the 5/10/5 rubric marked, multiplicity rule for roots and for $s$, initial conditions, verification by induction → F3 |
| 2 | **PL** regular or not (PL1, PL2) | 18 | the pumping-lemma paragraph in full (the longest template), quantifier order, choosing $w$ and $i$; the DFA route for "regular" |
| 3 | **C** counting (C1, C3) + strip **C2** choose-$k$ grid | 16 | sum/product/subtraction/division, complement, inclusion-exclusion with lcm, the 2 × 2 ordered/unordered × repeats grid |
| 4 | strip **A** algebra (A1 to A3) | 11 | quadratic formula, AC method, exponent and log rules, arithmetic and geometric sums |
| | unassigned ("if room" tier, or graph overflow from side A) | 6.2 | |
| | reserve for render drift | 2 | |
| | **total** | **75.2** | |

Recurrences go first on side B because the rubric pays for structure (5/10/5), so the steps must be found in seconds. R and PL are the two longest templates and each gets a full-width band with the most rows. The prototype's R1 alone took 11.0 rows and PL1 took 9.1. Algebra goes last because it only serves recurrence algebra and is consulted mid-calculation, not at the start of a question.

### Prototype usage, for calibration (rows, measured)

Side A: G1 7.8 · G2 6.1 · I1 5.2 · I2 6.3 · T1 6.3 · T2 3.6 · M1 5.8 · G9 strip 5.2 · F strip 6.0 = 52.3 used, 21.6 spare.
Side B: R1 11.0 · PL1 9.1 · PL2 3.8 · C1 5.9 · C2 strip 5.4 · A strip 5.1 = 40.4 used, 34.9 spare.

**Cost of one template section = 0.6 rows of frame (rule and padding) + 1 heading row + its tallest column.** For example, T2 is a 1-row heading plus 2 text rows, so 3.6 rows. With roughly 18 template sections and 5 strips, framing and headings cost about 29 rows of the 149 on the sheet.

### Cut order when the inventory is over budget

Cut in this order; never go below the type floors.

1. **"If room" tier** items, everywhere.
2. **Second examples** where the first already shows the pattern. Keep exactly one example per template, starting with the areas that did not appear on the practice paper (T, C), then G/I/M, never R or PL.
3. **Display math → inline.** Each conversion saves 0.3 to 1.2 rows (§3).
4. **Algebra items** that no recurrence or counting example uses (log rules first; keep the quadratic formula, AC and the geometric sum).
5. **"Should" tips** in T and C, then in G, I and M.
6. **Layout lever, still no shrinking:** run-in headings (the title starts the first template line). This saves 1 row per section, about 18 rows on the sheet, but makes scanning slower, so it is the last lever before cutting must-tier content.
7. **Never cut:** any template skeleton; the rubric-worded steps; the multiplicity trap (R); the quantifier order (PL); or anything the owner's seven-item retrieval test asks for. In order, the retrieval items are PL1, R1 step 3 and its trap, M1, I1/I2, T1, the C2 cell, and F1 + G2.

## 2. Grid

| Quantity | Inches | CSS |
|---|---|---|
| Page | 8.5 × 11 | `@page { size: letter; margin: 0 }` · `.side { width: 8.5in; height: 11in }` |
| Margins | 0.4 on every edge (one loose sheet, no binding edge) | `.side { padding: 0.4in }` |
| Content box | 7.7 × 10.2 (554.4 × 734.4 pt) | — |
| Side header | about 1.2 rows | `.side > header` |
| Print footer (side A) | 1 row at 7.5 pt | `.side > footer { margin-top: auto }` |
| Gutter | 0.16 | `--gutter: 0.16in` |
| Left column | 4.40 (text measure 4.33 after its 2 pt color bar and 3 pt padding) | `--col-left: 7fr` |
| Right column | 3.14 | `--col-right: 5fr` |
| Template grid | — | `grid-template-columns: minmax(0, 7fr) minmax(0, 5fr); grid-template-areas: "left right" "left traps"; grid-template-rows: auto 1fr` |
| Strips | full 7.7 | `<section class="strip">` sits outside the grid; inner `.cols` uses `repeat(var(--n,3), minmax(0,1fr))`, or a `<table>` |

**Why 7 : 5.** Templates are prose skeletons. The pumping-lemma paragraph is about 330 characters, which fits in 4 lines at 91 characters per line; examples are abbreviated, and a typical one fits in 1 or 2 lines at 69. In the prototype, left columns ran about 1.6 times the rows of right columns, so a wider left column evens out the band heights and wastes the least white space beside a template. At 1 : 1 the left measure would drop to about 78 characters and the templates would gain lines.

**Why `minmax(0, …)`.** Measured: with plain `7fr 5fr`, one long display formula silently widened its column and squeezed the template beside it. `minmax(0, …)` keeps the ratio fixed and lets the build's overflow check catch the formula.

**Traps location.** Traps sit inline under the examples, each with a ▲ glyph and the id chip of the template they belong to. A narrow third column was rejected because at 7.5 pt a 1 in column holds about 20 characters: every trap would wrap to 3 or 4 lines, and the column would take width from templates on every row, including rows with no trap.

## 3. Type (measured)

**Faces.** Text: **Inter Tight** (SIL OFL), loaded from Google Fonts with `display=block`, so print never uses a fallback face. Math: KaTeX's own fonts (MIT). Patrick Hand stays out of the body; it is too wide and too irregular at 8 pt. If wanted, it can be used only in the 9 pt side titles.

| Role | Size / line height | Notes |
|---|---|---|
| Template lines (left) | 8 pt / 1.2 → 9.6 pt rows | instructor wording in italic (`.say`), fill-ins as dotted underlines (`.slot`), tips with ▸ |
| Example lines (right) | 7.75 pt / 1.2 | each starts with the template's id chip |
| Chips, traps, captions, footer | **7.5 pt** (the floor) | chips are 700 weight, white on the area color |
| Section heads | 8.5 pt bold, area color | chip + title; rubric points right-aligned (`.pts`, 7.5 pt) |
| Side title | 9 pt bold | one header row per side |
| Math | `.katex { font-size: 1.1em }` → 8.8 pt in templates, 8.5 pt in examples | never smaller than the surrounding text; KaTeX's default is 1.2 em |

**Characters per line before wrapping** (`measure.html`; template text at 8 pt in the left column, example text at 7.75 pt in the right):

| Face | Left (4.40 in) | Right (3.14 in) | Notes |
|---|---|---|---|
| **Inter Tight** (chosen) | **91** | **69** | matches the brain's Inter; large x-height |
| IBM Plex Sans Condensed | 97 | 71 | density lever: +6 % per line, static font (no Type3) |
| Source Sans 3 | 95 | 71 | |
| Helvetica Neue (local) | 89 | 62 | fallback |
| Inter | 83 | 62 | |
| Avenir Next Condensed (local) | 112 | 83 | dense but hard to read at 8 pt |

**Rows per side.** 74.0 rows in an empty side with a header and a footer (`measure.html`); 73.9 on side A and 75.2 on side B in the composed prototype.

**Inline vs display math** (rows, measured):

| Case | Rows |
|---|---|
| 5-line paragraph, plain vs with 8 inline formulas (subscripts, superscripts, relations) | 5.00 vs **5.03**: inline math is free |
| 3-line paragraph with inline $\binom{13}{10}$, $\frac{n(n-1)}{2}$, $\lfloor\frac{999}{6}\rfloor$ | **3.25**: tall inline math adds about 0.25 rows per affected line |
| Display, one line: $a_n = d_13^n + d_2(-1)^n + n(e_0+e_1n)3^n$ | **1.26** |
| Display with limits: $\sum_{v\in V}\deg(v) = 2\lvert E\rvert$ | **2.17** |
| Display with a fraction or binomial | **2.20** |
| Adding one display formula to the T2 example column | 3.6 → 5.2 rows (+1.6) |

Rule: use inline math everywhere. Use `\tbinom` and `\tfrac` when a fraction sits in running text. Use display math only for the one or two formulas whose shape is the content (the recurrence's general form, the choose-$k$ grid).

## 4. Cross-reference system

### Ids

| Area | Prefix | Ids (planned) | Color | Icon (drawn, 24-unit grid) |
|---|---|---|---|---|
| Graph properties, trees | **G** | G1 to G3; G9 = families strip | `--c-G: #4338ca` (indigo) · 7.9:1 | three nodes in a triangle |
| Isomorphism | **I** | I1 isomorphic, I2 not | `--c-I: #7e22ce` (violet) · 7.0:1 | two opposed arrows ⇄ |
| BFS/DFS | **T** | T1 BFS, T2 DFS | `--c-T: #0369a1` (blue) · 5.9:1 | three widening level bars |
| MST | **M** | M1 Prim/Kruskal, M2 correctness | `--c-M: #0f766e` (teal) · 5.5:1 | Y-shaped branching tree |
| Counting | **C** | C1 principles, C2 grid strip, C3 inclusion-exclusion | `--c-C: #b45309` (amber) · 5.0:1 | hash grid # |
| Recurrences | **R** | R1 recipe, R2 nonhomogeneous form, R3 prove by induction | `--c-R: #be123c` (rose) · 6.3:1 | circular arrow ↻ |
| Regular or not | **PL** | PL1 pumping lemma, PL2 DFA | `--c-P: #15803d` (green) · 5.0:1 | state circle with a self-loop |
| Foundations | **F** | F1 negation, F2 openers, F3 induction, F4 contradiction; F = strip | `--c-F: #334155` (slate) · 10.4:1 | ∀ |
| Algebra | **A** | A1 quadratics, A2 exponents and logs, A3 sums; A = strip | `--c-A: #a21caf` (plum) · 6.3:1 | ± |
| Trap | ▲ | — | `--c-trap: #b91c1c` · 6.5:1 | filled warning triangle with ! |
| Neutral ink | — | — | `--ink #111827` 17.7:1 · `--ink-2 #374151` 10.3:1 · `--muted #4b5563` 7.6:1 | — |

All ratios are against white (WCAG relative luminance, computed). Every area color passes 4.5:1, so it works as text and as a fill under white chip text. The colors derive from the brain's infographic palette (indigo `#4F46E5`, teal `#0D9488`, rose `#E11D48`, violet `#7C3AED`, amber `#D97706`, ink `#1F2937`), darkened to pass on paper.

### Rules (enforced by `sheet.js`; the build fails on a violation)

- Every template is `<section class="tpl" id="R1" data-area="R">` and has its id chip in `.left`.
- **Every example** (`.right > p`) contains the chip of its own template.
- **Every trap** (`.traps > li`) contains a chip.
- A chip is a link: `<a class="ref" href="#R1">R1</a>`. Its text must equal its target, and **every target must exist**. Color and icon come from the first letter of the href (`.ref[href^="#R"]`), so the HTML never repeats color information.
- **Arrows** mark one template feeding another: `<span class="to-arrow">→</span> <a class="ref" href="#F3">F3</a>`. For example, R3's final step → F3 (induction skeleton); G1's induction → F3; I2's contradiction → F4; PL1's opening → F4.

### Grayscale

Measured gray levels of the nine area colors are 66 to 111 out of 255; seven of them fall between 82 and 111, so **color alone does not survive a grayscale print**. Identity is carried by two things that do:

1. **The label**: white bold id text on a dark chip, at least 5:1 in any print.
2. **The icon shape**: nine distinct silhouettes, plus a filled triangle for traps that differs from every chip icon.

In the grayscale render (`pdftoppm -gray`), R1, PL1, PL2 and C1 chips and the ▲ traps all stayed distinct. The 2 pt left color bar on each template becomes a neutral gray bar; it marks the band but not the area, which is intended.

## 5. HTML structure

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>CS 810-B final notes sheet</title>
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter+Tight:ital,wght@0,400;0,600;0,700;1,400&display=block">
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/katex@0.19.1/dist/katex.min.css"
        integrity="sha384-WwGtaC6ywCHxA5cstpj/3+xIZvTez8dq2IcBQaXRkenHZ7FVVq1ZROtURwfbtTlG" crossorigin="anonymous">
  <script defer src="https://cdn.jsdelivr.net/npm/katex@0.19.1/dist/katex.min.js"
          integrity="sha384-a1WQdjRj162i159OYq041X6I4K8NenkrI09LlPmiHg0YOb7CR+wJOraXwK9abpnE" crossorigin="anonymous"></script>
  <script defer src="https://cdn.jsdelivr.net/npm/katex@0.19.1/dist/contrib/auto-render.min.js"
          integrity="sha384-bjyGPfbij8/NDKJhSGZNP/khQVgtHUE5exjm4Ydllo42FwIgYsdLO2lXGmRBf5Mz" crossorigin="anonymous"></script>
  <link rel="stylesheet" href="sheet.css">
  <script defer src="sheet.js"></script>   <!-- renders math + checks; must come after the two KaTeX scripts -->
</head>
<body>
  <article class="side" id="side-a">
    <header><h1>CS 810-B Final · A · Graphs</h1> <span>…legend…</span></header>
    <div class="flow">
      <section class="tpl" id="G1" data-area="G"> … </section>
      …
      <section class="strip" id="G9" data-area="G"> <h2>…</h2> <table>…</table> </section>
      <section class="strip" id="F" data-area="F" style="--n:3"> <h2>…</h2> <div class="cols">
        <div id="F1">…</div> <div id="F2">…</div> <div id="F3">…</div> </div> </section>
    </div>
    <footer>Print at 100% (no "fit to page"), two-sided, flip on the long edge.</footer>
  </article>
  <article class="side" id="side-b"> <header>…</header> <div class="flow"> … </div> </article>
  <pre id="build-report">pending</pre>   <!-- filled by sheet.js, read by build.sh, never printed -->
</body>
</html>
```

Each side is `.side`, a fixed page box with `break-after: page`. The sections inside `.flow` stack in source order. To edit one template, the owner edits only its `<section>`; moving a section means moving the block, with no layout numbers to touch.

### A complete template section (pumping lemma), as built in the prototype

```html
<section class="tpl" id="PL1" data-area="P">
  <div class="left">
    <h2><a class="ref" href="#PL1">PL1</a> Not regular: pumping lemma</h2>
    <p>Let $L = $ <span class="slot">…</span>. <span class="say">Suppose $L$ is regular. Then there is a pumping
      length $p$ for $L$. Choose $w = $ <span class="slot">…</span> with $|w| \ge p$ and $w \in L$. Consider any
      decomposition $w = xyz$ with $|xy| \le p$ and $|y| \ge 1$. Then $y = $ <span class="slot">…</span>;
      pick $i = $ <span class="slot">…</span>; $xy^iz = $ <span class="slot">…</span> $\notin L$.
      Contradiction, so $L$ is not regular.</span> <span class="to-arrow">→</span> <a class="ref" href="#F4">F4</a></p>
    <p class="tip">Build $w$ from $p$ so the first $p$ symbols are one block: then $y$ is forced into it.</p>
    <p class="tip">Order: for all $p$, exists $w$, for all splits, exists $i$. You choose $w$ and $i$ only.</p>
    <p class="tip">If pumping up stays in $L$, try $i = 0$.</p>
  </div>
  <div class="right">
    <p><a class="ref" href="#PL1">PL1</a> $\{0^n1^n\}$: $w = 0^p1^p$, $y = 0^k$ ($k \ge 1$), $i = 2$: $0^{p+k}1^p \notin L$.</p>
    <p><a class="ref" href="#PL1">PL1</a> ADD: $w = 1^p{=}1^p{+}0$, $y = 1^k$ in the first block, $i = 0$: $1^{p-k}{=}1^p{+}0 \notin$ ADD.</p>
  </div>
  <ul class="traps">
    <li><a class="ref" href="#PL1">PL1</a> $w$ must depend on $p$ ($0^51^5$ fails)</li>
    <li><a class="ref" href="#PL1">PL1</a> you may not choose the split</li>
  </ul>
</section>
```

`data-area` takes the single-letter area (`P` for PL, so that `href^="#P"` and `[data-area="P"]` share one letter); the id and the chip text read `PL1`.

**Rendered look** (`proto-page-2.png`, 150 dpi crops checked):

- The band opens with a green chip (state-loop icon, white "PL1") and the green bold title "Not regular: pumping lemma". A 2 pt green bar runs down the left edge of the template.
- The template paragraph is in italic Inter Tight with KaTeX math. Each fill-in shows as "…" over a dotted green underline.
- Three ▸ tips follow on their own lines.
- On the right, two example lines each start with the green PL1 chip. Under them sit two red ▲ trap lines, each with its PL1 chip.
- The whole band is 9.1 rows tall.

## 6. KaTeX and offline

- **Pinned:** KaTeX **0.19.1** (npm release of 2026-10-23, two months old) from `cdn.jsdelivr.net/npm/katex@0.19.1/dist/`, with SRI `sha384` hashes on all three files (above). A tampered or changed file is refused by the browser, and the build then fails with "KaTeX did not load".
- **Auto-render:** delimiters `$$…$$` (display) and `$…$` (inline); `throwOnError: false` with an `errorCallback`, so a TeX error becomes a build failure instead of red text. Write a literal dollar sign as `$\$$`, because a bare `$` in text fails the stray-TeX check.
- **Detection** (in `sheet.js`, read by `build.sh` from the DOM dump):
  - `katex` and `renderMathInElement` must exist;
  - the count of `.katex` nodes must be above 0 (175 in the prototype);
  - there must be no `.katex-error`;
  - there must be no leftover `$…` in the visible text;
  - the text face must report as loaded.

  If the in-page check never finishes (CDN unreachable, budget too short), the title is never set and the build fails with "the in-page check did not finish".
- **Version note found while prototyping:** 0.19 renamed internal classes (`.base` → `.katex-base`, `.strut` → `.katex-strut`). `sheet.js` therefore measures `.katex-html > *`, not class names, and stays version-agnostic.
- **Vendoring later (not now):**
  1. Copy `dist/katex.min.css`, `dist/katex.min.js`, `dist/contrib/auto-render.min.js` and `dist/fonts/*.woff2` from the same version into `assets/notes-sheet/vendor/katex-0.19.1/`.
  2. Point the three tags at the relative paths (the CSS finds `fonts/` relative to itself) and keep the SRI attributes.
  3. Add KaTeX's MIT license to `THIRD_PARTY_NOTICES.md`.

  Inter Tight can be vendored the same way from its OFL release as **static** TTF/WOFF2 files, which would also fix the Type3 embedding noted in §9. **Licenses to record even without vendoring:** the committed PDF embeds subsets of Inter Tight (OFL) and the KaTeX fonts (MIT). Under TASK constraint 7, both go in `THIRD_PARTY_NOTICES.md` when the PDF is committed. The icons are drawn for this sheet (CSS mask data-URIs in `sheet.css`), so they carry no third-party license.

## 7. `build.sh` and `sheet.js`

**Design.**

1. Check the environment: Chrome, python3 and `index.html` exist.
2. Run headless Chrome **twice** with a fresh temporary profile. `--dump-dom` runs the page and `sheet.js`, and the dump carries the report. `--print-to-pdf` writes the PDF into a temporary folder. The two cannot be combined in one Chrome call.
3. A python3 block reads the title and the `#build-report` JSON from the dump. It counts PDF pages with a regex on `/Type /Page` (exactly 2) and checks the MediaBox (612 × 792 pt).
4. It prints per side the spare rows and the four tallest sections, plus the formula count and the time.
5. **On success** it copies the PDF to `Final Notes Sheet.pdf`. **On failure** it lists every problem, leaves the existing PDF untouched, saves the clipped render to the system temp folder for a look, and exits 1.

**Why both checks.** `.side` is `overflow: hidden`. Measured: a side overflowing by 9 rows still produced a 2-page PDF, with the bottom clipped. **The page count alone does not catch overflow**; the in-page measurement does. The page count still catches anything placed outside the two sides (tested: a stray third `.side` → 3 pages → FAIL).

**Tests run against `build.sh` (all from the prototype):**

| Test page | Result |
|---|---|
| `proto.html` | OK, side A 21.6 rows spare, side B 34.9, 175 formulas, 1.3 to 1.7 s |
| `t-overflow` (4 extra R sections) | FAIL "side-b overflows by 9.0 rows" (PDF still 2 pages) |
| `t-wide` (long display formula in the right column) | FAIL "T2 formula sticks out of its column by 121px" |
| `t-nokatex` (bad script URL) | FAIL "KaTeX did not load", "no rendered math", first 5 raw `$…` |
| `t-nofont` (font family misspelled) | FAIL "text face Inter Tight not loaded" (the fallback changed G1 from 7.8 to 10.8 rows) |
| `t-refs` (broken ref, example without chip, unbalanced brace) | FAIL on all three |
| `t-3pages` (extra side) | FAIL "PDF has 3 pages, expected exactly 2" |

### `build.sh` (copy verbatim into `assets/notes-sheet/`)

```bash
#!/usr/bin/env bash
# Build "Final Notes Sheet.pdf" from index.html with the Chrome already on this Mac.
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
if boxes and boxes != {(b"612", b"792")}: problems.append(f"page size is not US Letter: {boxes}")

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
```

Sample green output (prototype):

```
  side-a:  21.6 rows spare   tallest: G1 7.8, I2 6.3, T1 6.3, G2 6.1
  side-b:  34.9 rows spare   tallest: R1 11, PL1 9.1, C1 5.9, C2 5.4
  math: 175 formulas · pages: 2 · 1.7 s
OK: wrote proto.pdf
```

### `sheet.js` (copy verbatim; a fourth file next to `sheet.css`, which the owner never edits)

```js
// Renders the math, then checks the sheet and writes a report the build reads from the DOM dump.
// Result: document.title becomes "SHEET-OK …" or "SHEET-FAIL …"; details in <pre id="build-report">.
document.addEventListener("DOMContentLoaded", async () => {
  const problems = [], notes = [];
  const t0 = performance.now();

  // 1. KaTeX
  if (typeof katex === "undefined" || typeof renderMathInElement !== "function") {
    problems.push("KaTeX did not load (katex or auto-render missing)");
  } else {
    renderMathInElement(document.body, {
      delimiters: [{ left: "$$", right: "$$", display: true }, { left: "$", right: "$", display: false }],
      ignoredClasses: ["no-math"], throwOnError: false,
      errorCallback: (msg, err) => problems.push("KaTeX: " + String(err).slice(0, 140)) });
  }
  // keep "$x$." together: a line may not start with the punctuation after a formula
  document.querySelectorAll(".katex").forEach(k => {
    const p = k.parentElement;   // auto-render wraps each formula in a bare <span>
    const host = p.classList.contains("katex-display") ? null : (p.tagName === "SPAN" && !p.className ? p : k), next = host && host.nextSibling;
    if (next && next.nodeType === 3 && /^[.,;:)!?]/.test(next.data)) {
      const m = next.data.match(/^[.,;:)!?]+/)[0], wrap = document.createElement("span");
      wrap.className = "nobr"; host.replaceWith(wrap); wrap.append(host, m); next.data = next.data.slice(m.length);
    }
  });
  await document.fonts.ready;
  const katexNodes = document.querySelectorAll(".katex").length;
  const katexErrors = [...document.querySelectorAll(".katex-error")].map(e => e.getAttribute("title") || e.textContent);
  if (katexNodes === 0) problems.push("no rendered math (.katex nodes = 0)");
  katexErrors.forEach(e => problems.push("KaTeX error: " + e.slice(0, 120)));
  // a stray $ leaves raw TeX on the page
  const raw = [...document.querySelectorAll(".side")].flatMap(s => (s.innerText.match(/\$[^$\s][^$]{0,40}/g) || []));
  raw.slice(0, 5).forEach(r => problems.push("unrendered TeX: " + r.replace(/\s+/g, " ")));
  if (raw.length > 5) problems.push(`… and ${raw.length - 5} more unrendered $…$`);

  // 2. Fonts: the line budget assumes the text face is really used
  const face = getComputedStyle(document.body).getPropertyValue("--font-text").split(",")[0].trim();
  if (!document.fonts.check(`8pt ${face}`) || ![...document.fonts].some(f => f.family.replace(/"/g, "") === face.replace(/"/g, "") && f.status === "loaded"))
    problems.push(`text face ${face} not loaded (layout would differ from the budget)`);

  // 3. Fit: vertical and horizontal, per side
  const row = parseFloat(getComputedStyle(document.body).lineHeight);   // px per body row
  const sides = {};
  document.querySelectorAll(".side").forEach(side => {
    const box = side.getBoundingClientRect(), pad = parseFloat(getComputedStyle(side).paddingBottom);
    const limit = box.bottom - pad;
    const footer = side.querySelector(":scope > footer");
    const used = Math.max(...[...side.querySelectorAll(".flow > *")].map(e => e.getBoundingClientRect().bottom));
    const room = (footer ? footer.getBoundingClientRect().top : limit) - used;
    const slackRows = room / row;
    const sections = Object.fromEntries([...side.querySelectorAll(".flow > [id]")].map(e => [e.id, +(e.getBoundingClientRect().height / row).toFixed(1)]));
    sides[side.id] = { slackRows: +slackRows.toFixed(1), sections };
    if (room < -0.5 || side.scrollHeight > side.clientHeight + 1)
      problems.push(`${side.id} overflows by ${(-slackRows).toFixed(1)} rows`);
    // horizontal: every formula, table and figure must sit inside its own cell or column
    side.querySelectorAll(".katex, table, svg, img").forEach(el => {
      const cell = el.parentElement.closest("td, th, .cols > *, .left, .right, .traps, .strip, .flow > *");
      if (!cell) return;
      let r = el.getBoundingClientRect();
      if (el.classList.contains("katex")) {        // a display formula's box is the column; measure its ink instead
        const bases = [...el.querySelectorAll(".katex-html > *")].map(b => b.getBoundingClientRect());
        if (bases.length) r = { left: Math.min(...bases.map(b => b.left)), right: Math.max(...bases.map(b => b.right)) };
      }
      const c = cell.getBoundingClientRect();
      if (r.left < c.left - 1 || r.right > c.right + 1)
        problems.push(`${side.id}: ${el.closest("[id]")?.id || "?"} ${el.classList.contains("katex") ? "formula" : el.tagName.toLowerCase()} sticks out of its column by ${Math.round(Math.max(c.left - r.left, r.right - c.right))}px`);
    });
  });

  // 4. Cross-references: every chip resolves; every template has an id, an area, an example chip
  const ids = new Set([...document.querySelectorAll("[id]")].map(e => e.id));
  document.querySelectorAll("a.ref").forEach(a => {
    const t = a.getAttribute("href").slice(1);
    if (!ids.has(t)) problems.push(`broken ref ${a.textContent} → #${t}`);
    if (a.textContent.trim() !== t) problems.push(`chip text ${a.textContent} ≠ href #${t}`);
  });
  document.querySelectorAll("section.tpl").forEach(s => {
    if (!s.id || !s.dataset.area) problems.push(`template without id or data-area: ${s.id || s.outerHTML.slice(0, 60)}`);
    if (!s.querySelector(`.left a.ref[href="#${s.id}"]`)) problems.push(`${s.id}: no id chip on the left`);
    const right = s.querySelector(".right");
    if (!right) problems.push(`${s.id}: no examples (.right)`);
    else right.querySelectorAll(":scope > p, :scope > li").forEach((p, i) => {
      if (!p.querySelector(`a.ref[href="#${s.id}"]`)) problems.push(`${s.id}: example ${i + 1} lacks its ${s.id} chip`);
    });
    s.querySelectorAll(".traps > li").forEach((li, i) => {
      if (!li.querySelector("a.ref")) problems.push(`${s.id}: trap ${i + 1} names no id`);
    });
  });

  const report = { ok: problems.length === 0, problems, notes, katexNodes, sides,
                   pages: document.querySelectorAll(".side").length, checkMs: Math.round(performance.now() - t0) };
  document.getElementById("build-report").textContent = JSON.stringify(report);
  document.title = (report.ok ? "SHEET-OK" : "SHEET-FAIL") + " " + Object.entries(sides).map(([k, v]) => `${k}:${v.slackRows}`).join(" ");
});
```

(Identical to the worker folder's `sheet.js`, which the final test builds ran.)

### `sheet.css`

Use the worker folder's `sheet.css` as the starting point; it is the measured one. It holds:

- the page box;
- the tokens from §2 to §4;
- the nine area rules (`[data-area="X"]` sets `--c` and `--icon`);
- the chip rules (`.ref[href^="#X"]`);
- the mask-icon data-URIs;
- the trap glyph;
- the strip grid;
- `.katex { font-size: 1.1em }`;
- `print-color-adjust: exact`, which is required: without it, Chrome drops the chip fills when printing.

The design pass may restyle freely. It must keep:

- `@page { margin: 0 }` with `.side` padding;
- fixed `.side` dimensions;
- `minmax(0, …)` columns;
- `print-color-adjust`;
- `#build-report { display: none }`;
- the `--font-text` custom property, which `sheet.js` reads to know which face must be loaded.

## 8. Editing workflow (for the owner)

1. Edit the template's `<section id="…">` in `index.html` (math between `$…$`).
2. Run `./build.sh`.
3. Open `Final Notes Sheet.pdf` and look at both pages.

**If a side overflows:** the build names the side, the number of rows it is over, and its four tallest sections. Cut in the order of §1, and write what you cut into `PLAN.md`'s cut list:

1. "if room" lines;
2. second examples;
3. display math → inline;
4. unused algebra;
5. "should" tips in T/C, then G/I/M;
6. last, run-in headings.

Side B has about 6 unassigned rows, so moving one graph template (or the G9 strip) to side B is a layout option before cutting content. Never lower a font size.

## 9. Risks found while prototyping

1. **Page count does not detect overflow.** `.side` clips, so a 9-row overflow still gave a 2-page PDF. The in-page check is the guard; the page count only catches content outside the sides.
2. **Without `--virtual-time-budget` the dump comes back before the check runs.** The PDF still had fonts and math (print waits for `load`), but `--dump-dom` returned with the title unchanged. `build.sh` treats a missing report as a failure. The budget is 15 s of virtual time; the real wall time stays about 1.5 s because virtual time ends when the page goes idle.
3. **A missing web font changes the budget silently.** With Inter Tight unavailable, Helvetica Neue took over and G1 grew from 7.8 to 10.8 rows. The build now fails if the face is not loaded. Offline builds fail loudly for the same reason, which is the intended behavior until vendoring (§6).
4. **Inter Tight embeds as a Type3 font** (Google serves a variable font; Skia embeds variable fonts as Type3). It prints as vector outlines and its text still extracts (pypdf test). Static OFL files (vendoring) or IBM Plex Sans Condensed (static on Google) would avoid it if a print shop objects.
5. **Glyph fallback:** ▲, ▸ and → are not in Inter Tight's Latin subset. Chrome took them from Lucida Grande and Arial (seen in the PDF font list). They look fine; for stricter control, draw them as SVG masks like the chips.
6. **A long display formula widens its grid column** with plain `fr` tracks (min-content). Fixed with `minmax(0, …)`. Centered display math then spills to the **left**, which `scrollWidth` misses. The check therefore compares each formula's ink box to its column (test: 121 px caught).
7. **KaTeX internal class names changed in 0.19** (`.katex-base`, `.katex-strut`). Any check that depends on class names breaks on upgrade. `sheet.js` uses structure (`.katex-html > *`). Bump the version only together with new SRI hashes and a green build.
8. **Punctuation after a formula wrapped to the start of the next line** (". Then y = …"). `sheet.js` glues trailing punctuation to the formula (`.nobr`); verified in the render.
9. **Backgrounds** print only with `print-color-adjust: exact`. Chips have fills, so keep it.
10. **Math is not extractable from the PDF** (KaTeX glyph fonts). The accuracy reviewer must read the rendered page images, not `extract_text` output.
11. **Render time:**
    - first cold run 1.43 s;
    - `--dump-dom` 0.65 to 0.79 s (one outlier 2.04 s);
    - `--print-to-pdf` 0.48 to 0.60 s;
    - full `build.sh` 1.3 to 1.7 s;
    - in-page check 70 to 164 ms.

    No timeout was hit; `LIMIT=90` kills a hung Chrome.
12. **A literal `$` in text** is flagged as unrendered TeX. Write `$\$$`.

DONE layout-planner: LAYOUT.md written with measured grid, type, capacity (73.9 / 75.2 rows), cross-reference system, tested build.sh and sheet.js.
