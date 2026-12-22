# Task: the final-exam notes sheet (one letter page, both sides)

**Owner:** the student (the user). **Built by:** the orchestrator with a planning team, then a designer pass with the `impeccable` and `frontend-design` skills, then an accuracy review.
**Status:** task written 2026-12-21; plan, critique, design and review follow in that order.

## Why

The CS 810-B final allows one page of prepared notes, double-sided (practice-final cover, L26 slide 14, confirmed in the December 14 review session: "any definitions you want, any theorems you want", worked examples, proof strategies, De Morgan, all the steps for nonhomogeneous recurrences). The exam is 5 questions × 20 points, 150 minutes, closed book, "justify all answers". The scope is L27's seven skills (graph properties incl. trees, isomorphic or not, BFS/DFS, Prim or Kruskal, counting, linear recurrences with constant coefficients, regular or not) and **no computability**. First-half tools (logic, proof openers, induction, sets, functions) are not topics but every proof uses them.

The sheet is a **retrieval tool for use under time pressure, not learning material**. The student needs to glance at it, find the matching template in seconds, and copy its wording and structure in the instructor's phrasing, because the rubrics pay for structure and wording ("proof structure / proof idea / fully correct"; "characteristic equation 5 / homogeneous 10 / nonhomogeneous form 5").

## The brief, in the owner's words (paraphrased)

- One straight sheet of paper, not a trifold. Two columns per side with a **consistent approach**: the **left column (wider) holds templates and principles** to refer to; the **right column holds one or two abbreviated examples** per template.
- Cross-references with **icons and colors** so a template, its examples and its traps are found instantly.
- Example of the left-side template style (pumping lemma): state the language; "Suppose $L$ is regular. Then there is a pumping length $p$ for $L$. Choose $w = \ldots$ with $|w| \ge p$ and $w \in L$. Consider any decomposition $w = xyz$ with $|xy| \le p$ and $|y| \ge 1$. Then $y = \ldots$; pick $i = \ldots$; $xy^iz = \ldots \notin L$. Contradiction, so $L$ is not regular." The right side shows the filled-in version for one or two languages.
- Mine all the learning material in the brain for **tips and tricks**, shown very briefly and in abbreviated form, so it is quick to tell whether a trick applies to the problem at hand.
- Include basics too: **algebra tools** (for example the AC method for factoring, the quadratic formula, exponent and log rules, sums) with examples on the right, and **graph families** with their vertex and edge counts.
- Check the scope against the **practice exams for the final** and the materials that will be on it.
- Beautiful, **easy to update** (the owner will give feedback repeatedly), and **easily converted to a printable PDF**. Color, arrows, references, ease of use.

## Deliverable

`assets/notes-sheet/` in this repository:

| File | Purpose |
|---|---|
| `TASK.md` | this document |
| `PLAN.md` | the approved plan after planning, critique and the orchestrator's revisions |
| `index.html` | the sheet: one HTML file, content in semantic sections, one section per template, each with a stable id; edit here |
| `sheet.css` | print design tokens (page size, margins, column grid, type scale, the color and icon system) |
| `build.sh` | renders `index.html` to `Final Notes Sheet.pdf` with headless Chrome (US Letter, both sides) and reports if either side overflows |
| `Final Notes Sheet.pdf` | the printable result; regenerate after every edit |

This sheet is a new, owner-driven layout (templates left, examples right). The vault's `Notes Sheet Guide` describes a different, module-ordered layout; it is **not** changed by this task. Once the sheet is final, a one-line pointer from that guide to the PDF is a separate, optional follow-up.

The vault's existing notes stay the source of truth for the content: `Notes Sheet Guide`, `Notation and Formula Sheet`, `Proof Techniques Toolkit`, `Misconception Catalog`, `Final Exam Review Pack`, `L27 Final Exam Review`, `Practice Final Walkthrough`, `Practice Final Exam`, `Final Exam Micro-Drills`, `Exam Question Bank`, `Grader Insights`, lectures L13 to L24 and the concept cards. Where a note disagrees with the sheet, the sheet is wrong.

## Constraints

1. **Two sides of US Letter, nothing spills.** Margins at least 0.3 in, body type no smaller than 7.5 pt, math no smaller than the body. If the content does not fit, cut content; never shrink below these floors.
2. **Instructor's phrasing wins.** Templates use the wording from the course's sample solutions and the review session ("Let $x$ be arbitrary", "for some $k \ge b$", "by induction", quantifier order in the pumping lemma, "$A$ and not $B$" for negating an implication).
3. **Accuracy over coverage.** Every formula, count and template line is checked against the vault note it comes from; a wrong line on an exam sheet costs more than a missing one.
4. **Paraphrase course materials; copy no commercial cheat sheets.** The private folder also holds third-party cheat sheets; they may be used only as a checklist of topics, never as a source of wording or layout.
5. **Privacy.** No student or classmate names, no personal exam date or location, no local file paths, no email, in any shipped file. (The owner's own sitting lives in the plugin's gitignored `data.json` only.)
6. **No build toolchain.** Plain HTML and CSS, math via KaTeX from a pinned CDN version (or inline HTML/Unicode where KaTeX is overkill), PDF via the Chrome already on the machine. Editing a line of the sheet must need nothing but a text editor and `./build.sh`.
7. **Licenses.** Any font or icon embedded or linked must be open (SIL OFL, MIT, ISC) and recorded in `THIRD_PARTY_NOTICES.md` if committed.
8. **Blocks that are not template-plus-example** (graph families table, equivalence laws, counting grid, algebra formulas) are allowed as full-width **reference strips** that span both columns, with the same color and icon tags. The two-column rule applies to every template; it is not forced on pure reference tables.
9. **Print instructions travel with the sheet.** A one-line footer on side A: print at 100% (no "fit to page"), two-sided, flip on the long edge. Printer-safe margins: 0.4 in on the outer edges even if the design allows 0.3 in.
10. **The build fails loudly.** `build.sh` exits non-zero if KaTeX did not load (no rendered math nodes), if either side overflows its page, or if the PDF has more than two pages. A green build means a printable sheet.

## Approach

1. **Plan (team, in parallel).**
   - *Content inventory:* a worker reads the vault notes and the paraphrased practice final and lists, per skill and per foundation area, the template (left), the one or two examples (right), the traps and tricks (margin), each with a priority tier (must / should / if room) and an estimated line count at the sheet's type size.
   - *Layout plan:* a worker designs the page architecture (side A and side B contents, the two-column grid and its widths, the type scale, the color and icon system for cross-references, the id scheme, how KaTeX and print CSS work, the build script, the overflow check), and estimates the line budget per column.
2. **Critique (team).** A critic reviews both documents against this task: does it fit, is anything on the final missing, is anything off the final taking space, is it retrievable in seconds, is the phrasing the instructor's, is it accurate. Required changes, not suggestions.
3. **Revise.** The orchestrator folds the critique into `PLAN.md` and reports the decisions to the owner.
4. **Design.** The orchestrator builds `index.html`, `sheet.css`, `build.sh` using the `impeccable` and `frontend-design` skills, renders the PDF, and looks at both sides at print size.
5. **Review.** A fresh worker checks every line of the rendered sheet against the vault notes (math, counts, wording) and checks fit, contrast when printed in grayscale, and that every cross-reference resolves. Fixes, re-render, repeat once.

## How success is verified

- Both sides render to one PDF page each at US Letter; `build.sh` fails loudly if a side overflows.
- Every L27 skill has at least one template and one example; the five practice-final question types are each answerable from the sheet alone.
- A retrieval test the owner runs (ten seconds per lookup, sheet only): (1) the pumping-lemma opening and the $w$ to choose for $\{0^n1^n\}$; (2) the multiplicity rule when the forcing base $s$ is a characteristic root; (3) Prim's rule for the next edge, and what to do on ties; (4) the three isomorphism invariants to check first and the bijection-plus-edges-both-ways wording; (5) the BFS level fact for shortest paths; (6) the counting grid cell for "unordered, repeats allowed"; (7) how to negate "if $A$ then $B$" and "every tree with $n$ vertices has $n-1$ edges". Anything not found in ten seconds goes on the next revision.
- A checked-in list of what was **cut** and why (`PLAN.md`, "Cut list"), so feedback like "where is X?" has an answer and a place to restore from.
- The reviewer finds no mathematical error on the final render.
- Privacy grep on the shipped files for the personal date, the office, `/Users/`, and the owner's email returns nothing.
- Grayscale print test: every color-coded tag is still distinguishable by its icon or label.

## Risks and open questions

- **Density vs legibility.** A full course on two sides tempts 6 pt type. The floors above are hard; the critic must cut, not shrink.
- **The sheet becomes a textbook.** Each template should be the skeleton plus the one trick that earns points; the examples are two to five lines, not full solutions.
- **Rendering drift.** Headless Chrome, KaTeX and print CSS can shift line breaks between builds; the overflow check and a visual look at every build guard this.
- **Handwriting rule.** Nothing in the course materials requires the page to be handwritten; the practice-final cover says "prepared notes". If the instructor's final instructions require handwriting, the printed sheet becomes the master to copy from. The owner decides.
- **Verbatim risk.** Templates in "the instructor's phrasing" must still be the brain's paraphrase of a pattern, never a pasted sample-solution paragraph; the reviewer checks the examples against the private sample solutions for copying as well as for correctness.
- **Owner decisions:** which side gets the heavier skills (graph theory carries 40 of 100 practice points); whether the first-half material (logic, induction) gets a full column or a strip; whether to spend space on computability (no: L27 says no).

## Out of scope

- Any change to the vault's notes, the plugin or the release pipeline.
- A trifold, a landscape layout, or more than one sheet.
- Full homework or practice-final solutions.
