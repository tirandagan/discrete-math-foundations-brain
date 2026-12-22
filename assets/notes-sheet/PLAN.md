# Plan: the final-exam notes sheet (approved after planning, critique and revision)

Planning record: `plan/CONTENT.md` (content inventory, every example checked by script), `plan/LAYOUT.md` (measured grid, type, capacity, build), `plan/CRITIQUE.md` (fit, coverage, accuracy, buildability). This file is what the build follows; where it differs from those three, this file wins. Dated 2026-12-21.

## Decisions

| Question | Decision | Why |
|---|---|---|
| Page | US Letter, two sides, 0.4 in margins, body 8 pt, examples 7.75 pt, tags 7.5 pt (floor), math 1.1 em | measured capacity about 74 rows per side (LAYOUT §3) |
| Columns | left 7 : right 5 (4.40 in : 3.14 in), gutter 0.16 in; traps under the examples, no third column | 91 / 69 characters per line measured; a third column holds only 20 |
| Side A | graphs: G1 degree sequence · G2 claim by contradiction · G3 induction on graphs · I1 isomorphic or not · I2 property transfer by contradiction · T1 BFS/DFS · T2 shortest-path count · M1 Kruskal and Prim · G9 strip (vocabulary, trees, families) | 60 of the practice paper's 100 points are graph questions (40 of them proofs); the sheet is picked up side A up |
| Side B | R1 recurrence recipe with the particular-part table (solving the constants is its step ⑤) · PL1 pumping template with the quantifier line · PL2 DFA · C2 at-least and inclusion–exclusion · C1 counting grid strip · F strip (negation, openers, induction) · A strip (algebra) | the two longest templates get full bands; foundations and algebra serve both sides and fit only here |
| Foundations strip on side B, not A | critique change 2 | side A is 7 rows over with it; the graph templates carry their key foundation line inline and point to F with arrows; the side A header says where F and A are |
| Ids and colors | one letter per area: G indigo, I violet, T blue, M teal, C amber, R rose, PL green (`data-area="P"`), F slate, A plum; trap red | single-letter prefixes drive color and icon from the id alone |
| Chips | on every band heading and on every arrow; examples carry a small numeral, traps a drawn triangle; no chip per example line | adjacency already says which template an example belongs to; chips on every line cost 3 to 5 rows |
| Legend | one row in each side's header | learnable in a minute, present wherever the eye starts |
| Traps | at most two per band, one or two rows, from the item's own traps | the 52-tip margin was never budgeted and mostly repeated the items |
| Fractions | slash form in running text; `\dfrac` and `\dbinom` only in the grid and the algebra strip | inline fractions set numerals at about 6.2 pt, under the floor |
| Text face | IBM Plex Sans Condensed (SIL OFL), static weights from Google Fonts | measured 97 characters per line against Inter Tight's 91; static files embed as real fonts, not Type3; a condensed technical face suits dense notes |
| Math | KaTeX 0.19.1 from jsdelivr with SRI hashes; auto-render on `$…$` | pinned, tamper-evident, renders 175 formulas in about 0.1 s |
| Build | `build.sh`: DOM-dump check pass plus PDF pass; a third "unchecked" page is removed only when the check passes in the printing run, so a PDF with 3 pages is a failed build | the PDF itself verifies; overflow is caught by in-page measurement, not by page count |
| Arrows | G1 → G9 · G2 → F1 · G3 → F3 · I1 → G9 · I2 → F1 · T2 → T1 · R1 ② → A · R1 ⑤ → F3 · PL1 → F2 and → PL2 · C2 → C1 and → A · G2 → F1 | the brief asked for arrows wherever one template feeds another |

## Owner decisions taken by default (change on feedback)

1. Foundations strip on side B (see above). Alternative: side A, pushing the G9 strip to side B.
2. One row of exponent and log rules stays in the A strip (the owner asked for algebra tools; no final question uses logs).
3. Ford–Fulkerson is excluded: the full L27 deck and the vault list seven skills without flows; only the short deck mentions max flow. Worth confirming with the instructor.
4. The sheet is printed, not hand-copied. If the final's instructions require handwriting, use the printed sheet as the master and apply the part B cuts.
5. The algorithm cost lines ($O(n+m)$, $O(m \log n)$) are off the sheet; they are not tested.

## Cut list

### Part A, applied before the first build (critique changes 3 to 6)

Tip margin → two traps per band · REG2 band → one quantifier line in PL1 · REC2 band → R1's right column (REC1 example 2 and the mock-Q3-solved line dropped) · CNT2 + CNT3 → one band C2 (CNT2 example 3 dropped) · G9 strip: vocabulary 3 rows, trees 2 rows, families transposed, no $W_n$, no quick rows · I1 left 6 rows · I2 generic slots, example 1 dropped · T1 left 5 rows, T2 left 4 rows · G3 left 5 rows → F3 · G1 without Havel–Hakimi · M1 without the practice-final example · F strip without sets and functions · PL1 without the ADD example, the duplicate one-liner and the sample-solution ending · R1 without the cubic sentence (→ A1), ⑤ and ⑥ merged · R2 without $b_n$ · PL2 left 4 rows · A strip trimmed to about 6 rows · all should and room items off (CNT4, CNT5, CNT6, REC4, REC5, REG4, ISO3, TRV3, MST2, GP3, FND5).

### Part B, in order, only if the measured build overflows

1. PL1 one-liners down to two · 2. T1's DFS trace line · 3. G2 example ② · 4. G9 complement line · 5. I1's $K_{3,3}$ parenthetical · 6. C1 examples line · 7. run-in headings on strips · 8. the log row (owner's call).

### What the measured builds actually took (2026-12-21)

The first build was 22 rows over on side A and 31 on side B: band height is the taller column, and the estimates had summed columns independently. Applied, in order: per-band column ratios (left-heavy bands at 8:4, example-heavy ones at 7:5), example type at the 7.5 pt floor, line height 1.15, tighter band padding; then Part B items 1, 2 and 5 and a shortened 3; the R2 band folded into R1 (rule in step ⑤, one example dropped); C2 lost the 1408 example; the R1 table lost its last row; the F strip lost the biconditional law and the pairing rule, and its quantifier example became one sentence; the A strip lost two sum identities, two log rules, three exponent rules, the binomial symmetry and the square identities; the G9 strip lost the diameter row (diameters moved to one line of text), the Q₃ line and "adjacent/incident"; T1 lost the restart line; G1 lost its "yes" example; the "general form stops after ④" note moved into R1's traps. Nothing on the never-cut list was touched.

**Review round (same day).** The reviewer recomputed every number on the sheet (211 checks, none failed) and found no mathematical error. Applied from its list: braces so that the R1 example's characteristic equation, the triple inclusion–exclusion terms, the pumping count $p+1-k$, $f:V(G)\to V(H)$ and three short equations no longer break mid-term; display-size binomials on the two formula lines meant to be copied (C1's course form, C2's case sum); the PL1 slot now reads $y=\ldots^k$; "Consider an arbitrary decomposition" (the grader's word); G3's $\deg_2$ example defines $\deg_2$ and says "put the leaf back"; I2 states the closing edge $c_kc_1$; M1, T1, I2 and C2 examples now model what their templates demand (the rejected edge's cycle, the tie rule, the onto and edge-preserving citations, "teams of 10 from"); G2's "$A$ and not $B$" arrow points at F1; side B's title shortened so the legend stays on one row. To pay for it: the R1 table lost its trivial first row and the intro line moved into step ①, F lost two short phrases, A2 one identity, C1's note one example, and the A strip was rebalanced. Not applied: a solved-constants example in R1 (no room; the procedure is step ⑤ and the review session's example is in L27). Final build: side A 0.0 rows spare, side B 0.4; any further addition needs a matching cut.

### Add-back, in order, only when measured spare exceeds the reserve plus the item

1. MST exchange skeleton (3 rows in M1) · 2. cut edge iff on no cycle; topological order (1 row in T1) · 3. bounded stars and bars (1 rule row in C1, 1 example in C2) · 4. connectivity and distance moves (GP3) · 5. ≅ is an equivalence relation.

Never cut: the seven retrieval answers (TASK.md), any template skeleton, R1 ①–④ with their points, PL1's quantifier line, I2's onto / one-to-one / edge-preserving line.

## Corrections folded in from the critique

- I1 example: $C_5$ pentagon ↦ pentagram (not "star", which is $K_{1,n}$ on this sheet).
- I1 wording: "bijection that preserves edges both ways".
- R1: a root's multiplicity is $t$, the forcing base's multiplicity is $m$.
- Points: graphs are 60 of the practice paper's 100 points, 40 of them proofs.
- `sheet.js`: MediaBox check strict; overflow tolerance 0.05 row; KaTeX fonts and every used weight and style of the text face must report loaded; the unchecked third page; example-chip rules dropped, left-chip and resolve rules kept; the punctuation glue re-tested on PL1.

## Verification

1. `./build.sh` green: 2 pages, both sides within the page, KaTeX and fonts loaded, every reference resolves.
2. Look at both sides at print size (150 dpi PNGs) after every build; fix what one look shows before looking again.
3. A fresh reviewer checks every rendered line against the vault notes and the private sample solutions (accuracy and verbatim risk), the seven retrieval lookups, grayscale, and that no line starts with punctuation.
4. Privacy grep on `index.html`, `sheet.css`, `sheet.js`, `build.sh`, `PLAN.md`, `TASK.md`: no personal date, office, `/Users/`, or email.

## Version 2 (2026-12-21, after the Impeccable critique)

The critique (`.impeccable/critique/`, score 24/36, no P0) found the copy-text set in condensed italic, indices under the floor, headings barely above the body, "…" doing three jobs, paragraph templates where the answer is written line by line, no drawings on a graph sheet, grey halftone small text, and four numbering systems. The owner chose: keep 8 pt, fix legibility, add all four drawings. Version 1 is kept whole in `v1/`.

Applied: instructor wording upright in full ink with the brain's commentary in brackets in a lighter ink; proof templates (G1, G2, G3, I2, PL1) one sentence per line, numbered, with the same numerals on the example fragments; fill-in slots as empty underlines; band headings 9.5 pt with a rule in the band's colour; run-ins semibold; all small text in solid ink; chips as letters only; "→ see" with chips in the side A pointer; PL1 shows its points; examples labelled a, b; the R1 example stacked by step; formulas braced so they no longer break mid-term. Drawings: $C_5$ drawn two ways (I1), a layered BFS tree with level numbers and dashed cross edges (T1), a labelled $w=xyz$ bar (PL1), the counting grid boxed with its two questions as axes (C1).

Paid for by: the DFS trace example (its facts moved into the BFS caption), the tree-leaves example in G2 (the fact is in G9), the cases and iff openers, PL1's tip (folded into the line asides) and its one-liner examples, shorter asides and traps, the G9 forest and spanning-tree facts, the vocabulary line "$G=(V,E)$", and the A4 line moved to balance the algebra strip. Final build: side A 0.3 rows spare, side B 0.5.

## R1 revised to the instructor's form, then simplified around $s$ and $m$ (2026-12-21, owner feedback)

Round 1: the owner found that R1 did not follow the instructor's worked examples (L22 slide 12 and the examples around it). The band became the instructor's own six-step recipe from the final review deck (char. poly, zeros, hom. gen. form, full general form, system of equations with extra initial conditions from the recurrence, solve), in the instructor's labels and symbols: $c(x)$, $h(n)$, $f(n)=(b_0+\dots+b_xn^x)s^n$, $a_n=h(n)+n^m(e_0+\dots+e_xn^x)s^n$, the $d$'s and $e$'s.

Round 2: the owner could not find $s$ and $m$ quickly in that version. Step 4 is now three labelled read-offs of the extra term, each a single line with instructor examples: **s** (the base of its exponential: $5\cdot3^n$, $2^{n+1}$, $(-2)^n$, none ⇒ $s=1$), **e** (a new polynomial of the same degree with every lower power) and **m** (how many times $s$ appears among step 2's zeros: never, once, twice ⇒ nothing, $n$, $n^2$). The letters are set in the band colour (`.key` in `sheet.css`) so the eye lands on them. Steps 1, 2, 3, 5, 6 are one line each. Right column: the L22 example $a_n=2a_{n-1}+n$, $a_0=1$ solved line for line with the step numerals, then a five-row table of instructor cases (L23 exercises and the practice-final question) giving extra term, $s$, zeros, $m$ and the part added to $h(n)$. Trap line: "$m$ = how often $s$ is a zero, not the degree · $s=1$ counts too". Dropped from round 1 to pay for it: the three stand-alone general-form examples (their facts are the table rows), the slide-12 shared-term warning, and the $a_2=c_1a_1+c_2a_0+f(2)$ formula (the example shows it). Every table row and the example re-checked by script in round 1. Build: side B 0.5 rows spare (R1 15.2 rows), side A unchanged.
