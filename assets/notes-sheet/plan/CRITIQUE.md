# CRITIQUE: content inventory and layout plan for the final notes sheet

Critic pass over `CONTENT.md` (content-miner) and `LAYOUT.md` (layout-planner, with `proto-page-1.png` and `proto-page-2.png`), judged against `TASK.md`, L27 Final Exam Review, Practice Final Walkthrough, Practice Final Exam, Exam Intelligence ("The final exam (evidence)"), Notes Sheet Guide and Grader Insights. Arithmetic in the must tier was recomputed by hand; nothing was written to the repository.

## Verdict

**Build after the changes below.** Both plans are sound in substance: coverage is complete, the math is correct, and the build is well tested. But **the must tier does not fit as written.** About 184 rows of must content are planned against 149 rows of capacity, and 197 once the algebra strip the owner asked for is added. Both fit checks missed this, because neither charges a template band for the space wasted beside its shorter column. The fix is to merge and trim, not to shrink type. Changes 1 to 6 bring the estimate to about 142 of 149 rows, and the first measured build settles the rest.

---

## 1. Fit (question 1)

### Why the inventory's fit check is wrong

`CONTENT.md` §12 adds the left lines (105) and the right lines (70) as if each column filled up on its own. In the layout, each template is a horizontal **band**: `0.6 frame + max(1 heading + left, right + traps)` (LAYOUT §1, "Cost of one template section"). The shorter column's leftover space next to each template is lost. Since the load is left-heavy, the left column sets the height, and the 70 right lines mostly sit in space the band already pays for.

### Re-estimates at the layout's measured 91 / 69 characters per line (five-plus samples)

| Item | Planner | Critic | Why it differs |
|---|---|---|---|
| REC1 left | 13 | **15** | Eight short paragraphs (①–⑥, the recurrence line, the closing note). Each paragraph ends on a partial row, which costs about half a row apiece. |
| REG3 left | 9 | **10–11** | About 700 rendered characters in 6 paragraphs, including the 3-row "Choosing $w$" tip. |
| ISO1 left | 8 | **9** | Paragraphs of 175, 330 and 230 characters take 2 + 4 + 3 rows. |
| CNT2 right | 5 | **6.5** | Three examples of about 100 characters each are 2 rows apiece, plus inline $\binom{}{}$, which adds about 0.25 row per line (LAYOUT §3, measured). Each example line also starts with a chip about 7 characters wide. |
| TRV1 right | 5 | **5** | Matches. |
| GV2 strip | 9 | **7** transposed, **10** as written | Families as columns and $\lvert V\rvert,\lvert E\rvert$, degrees, diam, bipartite as rows. The layout budgets only **5** rows because the prototype printed just two of those rows. |

**Net:** the planner is roughly right on short items and **10–15 % low on the long templates**. That is where the space goes.

### Band arithmetic, must tier, as planned

| Side | Bands + strips + header/footer | Capacity (LAYOUT, measured) | Result |
|---|---|---|---|
| A (GP1, GP2, GP4, ISO1, ISO2, TRV1, TRV2, MST1 · GV1+GV2+GV3 strip · FND strip) | 69.8 + 17.6 + 12.6 + 2.2 = **102** | 73.9 | **28 over** (31 with the 2.9 reserve) |
| B (REC1, REC2, REC3, REG1, REG2, REG3, CNT2, CNT3 · CNT1 grid) | 71.3 + 9.6 + 1.2 = **82** | 75.2 | **7 over**; **20 over** with the ALG strip the owner asked for |

### After the required changes below (estimate; the first build measures it)

| Side | Contents | Rows | Spare |
|---|---|---|---|
| A | G1 6.6 · G2 7.6 · G3 6.6 · I1 7.6 · I2 7.6 · T1 7.6 · T2 5.6 · M1 7.6 · G9 strip 12.6 · header + footer 2.2 | **71.6** | 2.3 (reserve 2.9: tight) |
| B | R1 13.6 · R2 4.6 · PL1 11.6 · PL2 5.6 · C1 grid strip 8.6 · C2 7.6 · F strip 9.6 · A strip 7.6 · header 1.2 | **70.0** | 5.2 |

The estimates carry about ±10 % error. The orchestrator must therefore build **must-tier only first**, read `build.sh`'s spare rows, and then either cut (Cut list, part B) or add back (Add-back list) in order.

---

## Required changes

Each change gives: what · why (evidence) · which document · the replacement.

**1. One id scheme: the layout's single-letter prefixes.** · *Why:* the two documents use different ids (CONTENT `GP/GV/ISO/TRV/MST/CNT/REC/REG/FND/ALG`, LAYOUT `G/I/T/M/C/R/PL/F/A`) and split templates differently (LAYOUT I1 "isomorphic" / I2 "not" vs CONTENT ISO1 both / ISO2 property transfer). CONTENT's ids would also break the color rule: `.ref[href^="#R"]` cannot tell `REC` from `REG`. · *Docs:* both. · *Mapping to use:*

| Sheet id | Holds (CONTENT items) | Side |
|---|---|---|
| G1 | GP1 degree sequence | A |
| G2 | GP2 graph claim by contradiction (Q5) | A |
| G3 | GP4 tree / graph induction | A |
| G9 (strip) | GV1 vocabulary (trimmed) + GV3 tree facts + GV2 families table | A |
| I1 | ISO1 definition, invariant ladder, presenting $f$ | A |
| I2 | ISO2 property transfer by contradiction (Q4) | A |
| T1 | TRV1 BFS/DFS, levels, edge types, trace | A |
| T2 | TRV2 shortest-path count | A |
| M1 | MST1 Kruskal / Prim / ties / sketch format | A |
| R1 | REC1 recipe, with REC2's table as its right column | B |
| R2 | REC3 solving for the constants | B |
| PL1 | REG3 pumping template + REG2's quantifier order as its first line | B |
| PL2 | REG1 DFA | B |
| C1 (strip) | CNT1 grid and rules | B |
| C2 | CNT2 "at least" + CNT3 inclusion–exclusion, one band | B |
| F (strip) | F1 = FND1 + FND2 negation · F2 = FND3 openers (contradiction included) · F3 = FND4 induction | B |
| A (strip) | ALG1 to ALG4, trimmed | B |

**2. Move the foundations strip (F) to side B.** · *Why:* side A is about 7 rows over even after changes 3 to 6. Side B has about 15 spare rows before F and 5 after it. The graph templates that use F already carry its key line inline (I2 and G2 open with "$A$ and not $B$"), and induction (R verification) and contradiction are used on side B too. Moving graph content off side A would break the "graphs = side A" model the retrieval test relies on. · *Docs:* LAYOUT §1. · *Replacement:* side A order is G1, G2, G3, I1, I2, T1, T2, M1, G9 strip, footer. Side B order is R1, R2, PL1, PL2, C2, C1 strip, F strip, A strip. The side A header adds "Foundations (F) and algebra (A): side B". *(If the owner rejects this, see Owner decision 1.)*

**3. Merge and trim side A templates.** · *Why:* fit (§1). · *Docs:* CONTENT §1 to §5. · *Replacements:*
- **G9 strip** = one heading, GV1 cut to 3 rows (handshake + "odd-degree count even"; $0\le\deg\le n-1$; walk/path/cycle and "a walk contains a path"; $d$, diam; induced subgraph; complement $\binom n2-|E|$, $n-1-\deg$, "disconnected ⇒ $\overline G$ connected, diam ≤ 2"), GV3 cut to 2 rows, and GV2 **transposed** (columns $P_n, C_n, K_n, K_{m,n}, Q_n$; rows $|V|,|E|$, degrees, diam, bipartite), with one footnote: "star $=K_{1,n}$ · $k$-regular: $kn/2$ edges". **Drop $W_n$** (used nowhere in the course, CONTENT Doubt 7) and the quick-rows line. LAYOUT §1's G9 list ("$K_n, C_n, W_n, K_{m,n}, Q_n$") must become "$P_n, C_n, K_n, K_{m,n}, Q_n$". The prototype also omits $P_n$.
- **I1** left to 6 rows (definition 1, invariant ladder 2, "isomorphic" presentation 2). **I2** left to 6 rows, made generic: "Let $f$ be an isomorphism; let ___ be the [cycle / non-connected pair] in $H$; onto ⇒ preimages exist; one-to-one ⇒ distinct; edge-preserving ⇒ edges in $G$; ⇒ ___ in $G$, contradicting ___." **Cut I2's right example 1.** It repeats the template, which is already filled with the Q4 cycle; keep the mock Q4 "connected" example.
- **T1** left to 5 rows (drop $O(n+m)$ and the restart parenthetical). **T2** left to 4 rows: formula 2 rows, then "Proof: case $v=u$; case $v\ne u$: the step into $v$ comes from level $k-1$ (parent or cross-edge neighbour); same-level edges add nothing; sum rule".
- **G3** left to 5 rows plus **→ F3** (the base/step wording lives in F3; keep "arbitrary tree with $k+1$ vertices", "remove a leaf", "why $T-v$ is still a tree").
- **G1** drops Havel–Hakimi. **M1** drops example 3. **G2** keeps both examples, with traps down to 1 row.

**4. Merge and trim side B templates.** · *Why:* fit; the Notes Sheet Guide rule "one worked micro-example per template, two lines at most". · *Docs:* CONTENT §6 to §8. · *Replacements:*
- **R1:** REC2's particular-part table becomes R1's right column, under the PF Q3 example. Cut REC1 example 2 (the table's row 4 shows the $m=2$ case) and REC2's "mock Q3 solved" line. On the left, drop the cubic sentence from ② and add "→ A1" for factoring and synthetic division; merge ⑤ and ⑥ into one line.
- **R2** (REC3) keeps L27 $(n-1)3^n$ and the L22 $3\cdot2^n-n-2$ examples; cut $b_n$.
- **PL1** = REG3 with REG2 cut to its first line: "Prove: **∀** $p$ **∃** $w\in L$, $|w|\ge p$, **∀** $w=xyz$ with $|y|\ge1$, $|xy|\le p$, **∃** $i$: $xy^iz\notin L$. You choose only $w$ and $i$." Cut the bracketed sample-solution ending, REG3 example 4 (ADD), and the duplicate "more 0s than 1s" one-liner (keep the mock's $1^p0^{p+1}$, $i=2$).
- **C2** = CNT2 + CNT3 in one band (left 5 rows; right: softball, mock Q5a, L27 4-and-6, mock Q5b). Cut CNT2 example 3 (its trap line says the same).

**5. Traps: no separate margin, two per band at most, and no repeats.** · *Why:* `CONTENT.md` §11 lists 52 tips (about 68 printed lines), and most repeat an item's own `traps` field. LAYOUT §2 already rejects a third column. · *Docs:* CONTENT §11. · *Replacement:* each band prints at most 2 traps, joined by " · " on one or two 7.5 pt rows. Pick them from the tip list's **must** entries for that id. Tips 50 and 52 ("write the opening and closing lines first"; "justify all answers") go in the side A header line, which costs no extra row.

**6. Room and should tier: off the first build.** · *Why:* fit. · *Docs:* CONTENT §12. · Cut now: CNT6, REC5, REG4, ISO3, TRV3, MST2, GP3, CNT4, CNT5, REC4, FND5, and the room bits inside ALG ($\sum i2^i$, the binomial theorem, $2^{10}$, the $n!$ list). Restore them only through the Add-back list, after a measured build.

**7. Fix the ambiguous isomorphism example (accuracy).** · *Why:* CONTENT ISO1 example 1 maps a pentagon to a "star $a..e$". On this sheet, "star" is $K_{1,n}$ (G9), and $K_{1,4}\not\cong C_5$. Read that way, the line is false. · *Doc:* CONTENT §3. · *Replacement:* "$C_5$ drawn two ways: pentagon $1..5$ ↦ pentagram on $a..e$ (edges $ac,ce,eb,bd,da$) by $1,2,3,4,5\mapsto a,c,e,b,d$; edges $12,23,34,45,51\mapsto ac,ce,eb,bd,da$, all 5 ⇒ $\cong$."

**8. Say "edges both ways" in I1.** · *Why:* retrieval test 4 asks for the "bijection plus edges both ways" wording, and the Notes Sheet Guide box uses exactly that phrase. CONTENT has "edge-preserving: … iff …", which is correct but not the phrase being looked up. · *Doc:* CONTENT ISO1. · *Replacement:* "$G_1\cong G_2$ iff there is a **bijection** $f:V_1\to V_2$ that preserves **edges both ways**: $uv\in E_1 \iff f(u)f(v)\in E_2$."

**9. Use two different letters for the two multiplicities.** · *Why:* CONTENT REC1 ③ calls a root's multiplicity $x$, which is also the characteristic variable. The prototype's R1 uses $m$ both for a root's multiplicity and for $s$'s, and on retrieval test 2 that is exactly the line read under time pressure. · *Docs:* CONTENT REC1, prototype R1. · *Replacement:* "③ a root $r$ of multiplicity $t$ gives $r^n(d_1+d_2n+\dots+d_tn^{t-1})$ · ④ … × $n^m$, $m$ = multiplicity of $s$ as a root (0 if not a root)."

**10. Correct the points claim in LAYOUT.** · *Why:* graph theory is Q2 + Q4 + Q5 = **60** of the practice paper's 100 points. The 40 in L27 counts only the graph *proofs*. · *Doc:* LAYOUT §1. · *Replacement:* "graphs (60 of the 100 practice-final points; 40 of them graph proofs)".

**11. Keep fractions and binomials at a readable size.** · *Why:* inline `\frac`, `\tfrac` and `\binom` set their numerals at script size, about 70 % of 8.8 pt, or **about 6.2 pt, under the 7.5 pt floor**. The prototype shows it: C2 grid "$n!/(n-k)!$" and the A3 sums print tiny on `proto-page-2.png`. · *Docs:* LAYOUT §3. · *Replacement rule:* in running text, write fractions with a slash ($n(n-1)/2$, $n!/(n-k)!$). In the C1 grid and the A strip, use `\dfrac` / `\dbinom` (about 0.25 row extra per row, already in the estimates). Inline `\binom` is allowed for short numbers only ($\binom{13}{6}$), and the reviewer checks it at print size.

**12. Make the printed PDF verify itself (buildability).** · *Why:* `build.sh` runs Chrome twice. All the checks run on the `--dump-dom` pass, and the PDF comes from a **second, unchecked** pass. If the CDN or a font fails only in the second run, KaTeX is missing from the PDF and the build is still green. · *Doc:* LAYOUT §7. · *Replacement:*
- In `index.html`, after side B: `<article class="side" id="unchecked"><h1>BUILD CHECK DID NOT RUN OR FAILED</h1></article>`.
- In `sheet.js`, iterate `.side:not(#unchecked)` for the fit checks, and on `problems.length === 0` call `document.getElementById("unchecked").remove()` before setting the title.
- The PDF then has 3 pages unless the check passed **in the printing run itself**, and the existing "exactly 2 pages" test catches it.

**13. Close the build's other silent passes.** · *Doc:* LAYOUT §7. ·
- (a) The MediaBox test passes when no box matches. Replace `if boxes and boxes != {…}` with `if boxes != {(b"612", b"792")}`.
- (b) The overflow tolerance `room < -0.5` lets 4.8 pt of content run into the 0.4 in printer-safe margin (TASK constraint 9). Use `room < -0.05`.
- (c) KaTeX's own fonts are not checked. If its CSS loads but the woff2 files do not, math renders in a fallback face with different widths. Add: `["KaTeX_Main","KaTeX_Math"].forEach(f => { if (![...document.fonts].some(x => x.family.replace(/"/g,"") === f && x.status === "loaded")) problems.push(f + " not loaded"); })`.
- (d) The text-face check passes if any one Inter Tight face loaded. Instructor wording is italic (`.say`) and headings are 700, so require a loaded face for each (weight, style) the CSS uses: 400 normal, 400 italic, 600, 700.

**14. Re-check the punctuation fix.** · *Why:* `proto-page-2.png`, PL1, line 4 starts with ". Then $y=$…", which is the very case LAYOUT §9.8 says is fixed. Either the PNG predates the fix or the fix misses formulas inside `.say`. · *Doc:* LAYOUT §7 `sheet.js`. · *Action:* reproduce it on the PL1 template and fix it. Add to the review checklist: no rendered line starts with `.`, `,` or `;`.

**15. Put the legend on both sides, and drop the per-example chips.** · *Why:* side B's prototype header has no legend, and the footer legend is on side A only. Each example and trap line in the prototype starts with a chip about 0.3 in wide, roughly 10 % of the right column. Inside a band that chip only repeats what adjacency already shows, and it pushes lines to wrap (about 3–5 rows across the sheet). · *Docs:* LAYOUT §4, §7. · *Replacement:*
- Every side header carries one legend row ("G graphs · I iso · T BFS/DFS · M MST · ▲ trap · → feeds" / "R recurrences · PL regular? · C counting · F foundations · A algebra").
- The chip with its icon appears on the band heading and on every cross-reference arrow.
- Examples start with a small numeral in the area color (①, ②); traps start with ▲ only.
- `sheet.js` drops the "example lacks its chip" and "trap names no id" rules and keeps "every `a.ref` resolves".

**16. Add the missing arrows.** · *Why:* the brief asks for arrows where one template feeds another. LAYOUT lists four, and CONTENT's cross-references ("see CNT3", "(GP4)") are prose. · *Doc:* LAYOUT §4. · *Arrows to add* (F ids as in change 1):
- G2 → F2 (contradiction opener)
- I2 → F1 ("$A$ and not $B$")
- G3 → F3
- R1 ② → A1 (factoring, synthetic division)
- R1 ⑥ "verify" → F3
- R1 ④ → its own table, right column
- PL1 → PL2 ("regular? build a DFA instead")
- I1 "not ≅: compare counts" → G9
- G1 "handshake" → G9
- C2 → C1 (grid) and → A4 (floor)
- T2 → T1 (levels = distances)

**17. Every example at most two printed rows in the right column; none a full solution.** · *Why:* Notes Sheet Guide rule 3 and TASK risk "the sheet becomes a textbook". After changes 3 and 4, only PL1's PF Q1 example needs 3 rows (it carries the overlap count, which is the trick). That is acceptable; nothing else may exceed 2.

---

## Coverage (question 2)

| Exam item | Template (left) | Example (right) | Status |
|---|---|---|---|
| PF Q1 pumping lemma (skill 7) | PL1 (+ quantifier line) | $0^n1^n$; PF Q1 $1^{p+2}(01)^p$, pump down | covered |
| PF Q2 MST sketch (skill 4) | M1 (+ "sketch" format) | Kruskal 25, Prim 20 drills | covered |
| PF Q3 recurrence form (skill 6) | R1 ①–④ + table | PF Q3 form with $n(e_0+e_1n)2^n$ | covered |
| PF Q4 isomorphism transfer (skill 2) | I2 | mock Q4 connected | covered |
| PF Q5 clique bound (skill 1) | G2 | PF Q5 chain; tree ≥ 2 leaves | covered |
| Skill 1 graph properties incl. trees | G1, G2, G3, G9 | degree sequences; $n-1$ edges; $\deg_2$ identity | covered |
| Skill 2 isomorphic or not | I1, I2 | $C_5$ two drawings; $C_6$ vs $2C_3$ | covered |
| Skill 3 BFS/DFS | T1, T2 | BFS/DFS trace; $sp=3$ | covered |
| Skill 4 Prim or Kruskal | M1 | as above | covered |
| Skill 5 counting | C1 grid, C2 | softball, 4-and-6, mock Q5a/b | covered |
| Skill 6 LRCC | R1, R2 | PF Q3; L27 and L22 solved | covered |
| Skill 7 regular or not | PL1, PL2 | pumping set; 6-state DFA, "ends in 01" | covered |

**No blocking gap.** Nothing off the final is on the sheet: computability, countability, the Master Theorem and modular arithmetic are all excluded (CONTENT §13). The remaining off-course items ($W_n$, the binomial theorem, Pascal, pigeonhole) are cut by changes 3 and 6.

## Retrieval (question 3), under the revised plan

| Lookup | Where | One glance? |
|---|---|---|
| 1 Pumping opening + $w$ for $0^n1^n$ | Side B, third band **PL1**: left top line and template; right ① | yes |
| 2 Multiplicity rule when $s$ is a root | Side B, top band **R1** step ④ (left) + table (right) + trap "forgot $n^m$" | yes (after change 9) |
| 3 Prim's rule and ties | Side A, last template band **M1**, left lines 2–3 | yes |
| 4 Three invariants + "edges both ways" | Side A, band 4 **I1**, left lines 1–3 | yes (after change 8) |
| 5 BFS level fact | Side A, band 6 **T1**, left line 1 | yes |
| 6 Grid cell "unordered, repeats allowed" | Side B, **C1** strip, under C2; the cell sits at row "unordered" × column "repeats allowed" | yes, if the row and column headers say exactly those words |
| 7 Negate "if $A$ then $B$" + the tree statement | Side B, **F** strip, F1 | yes, given the side A header pointer (change 2) |

The id, color and icon system is learnable in a minute **with** the one-row legend on each side (change 15). The letters are initials. The icons are too small at chip size to carry meaning on their own and work as decoration; the letter does the work, which is enough for grayscale.

## Phrasing (question 4)

The CONTENT templates follow the course's wording well: "Let ___ be arbitrary" (G2, F2), "for some $k\ge$ ___" (G3, F3), "$A$ and not $B$" (G2, I2, F1), naming $f$ and the onto / one-to-one / edge-preserving citations (I2), "copy $s^n$ exactly" and "arbitrary polynomial of the same degree" (R1 ④), and the pumping quantifier order (REG2).

The only wording losses are the missing "edges both ways" (change 8) and the double-meaning multiplicity letter (change 9). **CONTENT Doubt 3** is settled: keep the owner's opening, with "[$p$ is arbitrary]", and drop the alternative sample-solution ending (change 4).

## Accuracy (question 5)

Every must-tier number was recomputed:
- degree sequences;
- the BFS/DFS trace and the $sp$ counts;
- Kruskal 25 and Prim 20, PF Q2 total 65;
- 285, 666,667, 1408, 4571 and 881;
- 151,200, 34,650, 455, 35 and 68;
- the PF Q3 form, $(4+n-n^2)2^{n-1}$, $(n-1)3^n$, $2^n-(-2)^n$, $3\cdot2^n-n-2$, the mock Q3 closed form, and $T_n=(3^{n+2}+(4n+7)(-1)^n)/16$;
- every pumping string and every split;
- the family-table rows and the $\deg_2$ step;
- the AC and synthetic-division examples.

**No arithmetic error was found.** The accuracy items are the ambiguous "star" (change 7), the 40-vs-60 points claim (change 10), and the prototype's multiplicity letter (change 9). The prototype's own example content is unreviewed (LAYOUT says so) and must not be copied.

## Density and legibility (question 6)

- **Floors:** respected in the type scale (8 / 7.75 / 7.5 pt, math at 1.1 em), but broken by script-size numerals in inline fractions and binomials (change 11).
- **Line counts:** realistic for text with subscripts (measured), optimistic for lines with fractions or binomials. The C2, C1 and A estimates above add the 0.25 row.
- **Grayscale:** holds through the white-on-dark labels and the ▲ glyph.

## Buildability (question 7)

What is good:
- KaTeX failure, the three-page PDF and DOM-measured overflow are all tested and fail loudly.
- The two-check design (in-page fit check plus page count) is right.

What can pass silently:
- the PDF comes from an unchecked second run (change 12);
- an empty MediaBox match (change 13a);
- half a row of overflow into the margin (13b);
- KaTeX fonts not loading (13c);
- the italic or bold faces of Inter Tight not loading (13d).

## Scope creep (question 8)

- The 52-tip margin list (change 5).
- Per-example chips, and the `sheet.js` rules that enforce them (change 15).
- The $W_n$ row (change 3).
- Patrick Hand titles (LAYOUT §3 option): drop them.

All other machinery (`sheet.js` reference checks, drawn icons) is cheap and earns its place.

## Verbatim risk (question 9)

The reviewer must diff these against the private sample solutions:
- **I2 left.** The "since onto … since one-to-one … ($d_i=d_j\Rightarrow c_i=c_j\Rightarrow i=j$)" sentence follows the sample solution's paragraph structure. Change 3 makes it generic slots.
- **G2 right ①.** This is the PF Q5 answer, essentially the review session's chain. It is math, not prose, and is acceptable as a 2-row abbreviation.
- **PL1 right ②.** This is the PF Q1 answer. It is the brain's string, not the session's, so the risk is low.
- **The REG3 bracket quoting the sample-solution closing sentence.** Cut (change 4).

---

## Cut list (first to go first)

### Part A: cut now (changes 3 to 6), with estimated savings in rows

| # | Cut | Saves |
|---|---|---|
| 1 | Separate tip margin → 2 traps per band (TIP 1–52 deduplicated) | about 40 lines of margin, never budgeted in LAYOUT |
| 2 | REG2 as its own band → one line in PL1 | 5.6 |
| 3 | REC2 as its own band → R1's right column (+ cut REC1 example 2 and the mock-Q3-solved line) | 11 |
| 4 | CNT2 + CNT3 → one band C2; cut CNT2 example 3 | 6.6 |
| 5 | GV1 to 3 rows, GV3 to 2, GV2 transposed; drop $W_n$, star row, $k$-regular row, quick rows | 5 |
| 6 | I1 left 9 → 6; I2 right example 1 | 3 + 1 |
| 7 | T2 proof 7 → 4; T1 left 7 → 5 | 3 + 2 |
| 8 | G3 left 7 → 5 (→ F3) | 2 |
| 9 | M1 example 3; G1 Havel–Hakimi | 2 + 1 |
| 10 | F strip 11 → 8 (FND5 cut; openers in 2 columns) | 3 |
| 11 | REG3 example 4 (ADD), the duplicate one-liner, the sample-solution ending | 2.5 |
| 12 | R1: cubic sentence → A1, merge ⑤⑥ | 2 |
| 13 | R2 example $b_n$; REG1 left 6 → 4 | 1 + 2 |
| 14 | Room / should items: CNT6 2, REC5 2, REG4 4.6, ISO3 2.6, TRV3 4.6, MST2 7.6, GP3 5.6, CNT4 5.6, CNT5 3.6, REC4 5.6, ALG room bits 1 | 45 (never budgeted in LAYOUT) |
| 15 | ALG strip trimmed to 6 rows: roots by sum/product + AC + quadratic formula (2), cubic / synthetic division (1), exponents + logs (1), sums (1), floor / $\binom nk$ facts (1) | 5 |

### Part B: if the first measured build still overflows, cut in this order

| # | Cut | Saves |
|---|---|---|
| 1 | PL1 one-liner list down to two ("more 0s than 1s, pump up"; $\{0^{n^2}\}$) | 1 |
| 2 | T1's DFS trace line (keep the BFS trace) | 1–2 |
| 3 | G2 right ② (tree ≥ 2 leaves; the fact stays in G9) | 2 |
| 4 | G9 complement line | 1 |
| 5 | I1 parenthetical "$K_{3,3}$ vs prism" | 1 |
| 6 | C1 strip examples line | 1 |
| 7 | Run-in headings **on strips only** (5 strips) | about 5 |
| 8 | Log-rule row of the A strip (only with the owner's agreement: they asked for it) | 1 |

**Never cut:** the seven retrieval answers, any template skeleton, R1 ①–④ with their rubric points, PL1's quantifier line, or I2's onto / one-to-one / edge-preserving line.

### Add-back list (only when measured spare exceeds the reserve plus the item)

| # | Add back | Costs |
|---|---|---|
| 1 | MST2 exchange skeleton, 3 rows, left only, inside M1. Exam Intelligence names "MST exchange arguments" among the likely graph proofs. | +3 |
| 2 | TRV3: "cut edge iff on no cycle; topological order = reverse finishing order", one row in T1 | +1 |
| 3 | CNT4 bounded stars and bars, one rule row in C1 + one example in C2 | +2 |
| 4 | GP3 connectivity / distance moves (HW6) | +3 |
| 5 | ISO3 (≅ is an equivalence relation) | +1 |

## Suggestions (optional)

- **Vendor Inter Tight as static files now** rather than later. Google Fonts CSS cannot carry SRI, so a font update can silently shift line breaks between builds; vendoring also removes the Type3 embedding.
- **Put the C1 grid in C2's left column** instead of a strip. A 2×2 grid fits in 4.3 in, and the heading row would be shared, saving about 1.6 rows.
- **Order the grid's columns "repeats allowed | no repeats"** as in CONTENT, and label the cells exactly as retrieval test 6 phrases them.
- **Side headers could list band titles in order** as a one-row mini-index, if the legend leaves room.

## Open owner decisions

1. **Where the foundations strip goes.** Side B (recommended, change 2), or side A, which would push the G9 families-and-vocabulary strip to side B.
2. **Log rules in the algebra strip.** No final question uses logs, but the owner asked for them. Keep one row (default) or cut.
3. **Ford–Fulkerson.** The private short L27 deck lists max flow; the full deck and the vault do not (CONTENT Doubt 1). Excluded for now. Worth one question to the instructor.
4. **Handwriting.** If the final's instructions require a handwritten page, this density is too high to copy by hand. The printed sheet becomes the master, and a hand copy needs Part B cuts and more.
5. **Example chips vs adjacency** (change 15). If the owner wants a chip on every example line anyway, expect about 3–5 more rows of cuts from Part B.
