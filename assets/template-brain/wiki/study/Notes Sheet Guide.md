---
type: "study"
title: "Notes Sheet Guide"
domain: "Logic, proofs and foundational discrete mathematics (Stevens CS 810-B, Rosen 8th ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-17"
rosen: "1.1-1.8, 2.1-2.3, 2.5, 4.1, 5.1-5.2, 6.1, 6.3, 6.5, 8.2, 8.5, 9.1, 9.5, 10.1-10.4, 11.1, 11.4-11.5, 13.3-13.5"
tags:
  - "domain/logic-proofs-and-foundational-discrete-mathematics-at-the-gradua"
  - "type/study"
  - "confidence/practitioner"
  - "topic/notes-sheet"
confidence: "practitioner"
related:
  - "[[Notation and Formula Sheet]]"
  - "[[Proof Techniques Toolkit]]"
  - "[[Midterm Review Pack]]"
  - "[[Final Exam Review Pack]]"
  - "[[Misconception Catalog]]"
  - "[[Practice Final Exam]]"
source_urls:
  - "https://www.mheducation.com/highered/product/discrete-mathematics-applications-rosen/M9781259676512.html"
---

# Notes Sheet Guide

**How to spend your one page of notes: the front holds Modules 1-5, the back holds Modules 6-8, and the biggest boxes go to the templates you must write under time pressure.**

Both exams allow one page of prepared notes. For the midterm it was one page, stapled to your exam (practice midterm instructions; L12). For the final it is one page, double-sided (CS 810-B L26 slide 14). The page cannot hold the course, so it should hold what you would otherwise reconstruct slowly: proof openers in the instructor's phrasing, the induction skeleton, the counting grid, the LRCC recipe, the pumping-lemma game. Definitions you can already recite should get one line each. The layout below is a recommendation, not an official template.

> [!exam] Confirmed in the final review session
> Hendrix: the page is double-sided, and "any definitions you want, any theorems you want", all the steps for nonhomogeneous linear recurrences with constant coefficients, worked examples, proof strategies and De Morgan's laws are "fair game". First-half material is allowed too ("as much of that as you like").

> [!tip] Updated 2026-12-17: spend the back of the page on the seven skills
> L27 slide 2 lists what the final tests (graph properties, isomorphism, BFS/DFS, MSTs, counting, linear recurrences, regular or not) and says "NO COMPUTABILITY". Drop the diagonalization and reduction templates from the Module 8 box and give the space to the recurrence recipe (with the $n^m$ multiplicity rule), the pumping-lemma game, and two proof-by-contradiction openings for graph proofs. See [[L27 Final Exam Review]] and [[Practice Final Walkthrough]].

> [!abstract] At a glance
> - Front = Modules 1-5 (the midterm sheet, refined). Back = Modules 6-8.
> - Amber boxes in the preview are fill-in templates; they earn "proof structure" and "proof idea" points.
> - Write it by hand, at least once from memory: building the sheet is half its value.
> - Content sources: [[Proof Techniques Toolkit]] (templates), [[Notation and Formula Sheet]] (symbols and formulas), [[Misconception Catalog]] (one-line traps).

## Picture it

![[study-notes-sheet-layout.svg]]
*Notice: the full-width boxes at the bottom of each side are the two longest templates (induction on the front, machines on the back). Put them where your eye lands when you flip the page.*

## Front side: Modules 1-5

| Box | What to write (compact) | Why |
|---|---|---|
| 1 Equivalences, De Morgan | $P \to Q \equiv \neg P \lor Q \equiv \neg Q \to \neg P$; $\neg(P \to Q) \equiv P \land \neg Q$; $P \leftrightarrow Q \equiv (P \to Q) \land (Q \to P)$; both De Morgan laws; distributive laws | Formal-logic question, every negation |
| 1 Quantifiers | $\neg\forall \equiv \exists\neg$, $\neg\exists \equiv \forall\neg$; "all $A$ are $B$" $= \forall x\,(A \to B)$; "some $A$ is $B$" $= \exists x\,(A \land B)$; order matters | Translation and negation parts |
| 1 Inference rules | MP, MT, HS, DS, addition, simplification, conjunction, resolution; UI, UG, EI (fresh constant, first), EG | HW2-style derivations |
| 2 Proof openers (template) | One line each: direct, example, contrapositive, contradiction ($\Rightarrow\Leftarrow$), cases, iff ($\Rightarrow$ / $\Leftarrow$) | Non-induction proof question |
| 2 Number theory | even $2k$, odd $2k+1$; $a \mid b \iff b = ak$; Division Algorithm with $0 \le r < d$; prime, composite; FTA | Every number-theory proof |
| 3 Set proof moves | $\subseteq$: arbitrary $x$; $=$: both; $\ne$: a witness; $\subset$: $\subseteq$ plus a witness; closure: two arbitrary elements; $\lvert\mathcal{P}(S)\rvert = 2^{\lvert S\rvert}$ | Set question |
| 3 Functions | 1-1: $f(x) = f(y) \Rightarrow x = y$; onto: given $y$ find $x$ in the domain; bijection = both; $\lvert A\rvert = \lvert B\rvert$ via a bijection | Function question |
| 5 Relations | R, S, A, T one-liners; equivalence = R + S + T; partial order = R + A + T; classes partition $S$ | Relation question |
| 4 Induction skeleton (template) | Base case; "Suppose $P(k)$ for some $k \ge b$, and consider $P(k+1)$"; use IH; "by induction". Strong: "for all $b \le n \le k$, some $k \ge b_{\max}$"; step reaching back $s$ needs $s$ bases | Worth 5 structure points on its own |

## Back side: Modules 6-8

| Box | What to write (compact) | Why |
|---|---|---|
| 6 Graph vocabulary | $V(G), E(G), N(v), \deg(v), \Delta, \delta, d(u,v), \operatorname{diam}$; $P_n, C_n, K_n, Q_n$ with $\lvert E\rvert$: $n-1$, $n$, $n(n-1)/2$, $n2^{n-1}$; $\overline{G}$; walk/path/cycle | Definitions inside every graph question |
| 6 Graph proof moves (template) | Name the path $p_0, \dots, p_k$; walk $\Rightarrow$ path; subgraph = two subsets; $\cong$ = bijection + edges both ways; $\not\cong$ = invariant; induct by shrinking a $(k+1)$-graph | Graph proof question |
| 6 Trees | Connected + acyclic; $n - 1$ edges; at least 2 leaves; tree minus leaf is a tree; unique paths; every connected graph has a spanning tree | Most graph proofs cite one of these |
| 6 MSTs | Kruskal: sort, add lightest non-cycle edge. Prim: grow from a vertex, lightest edge leaving the tree. Correctness: extreme counterexample and exchange | Algorithm traces and correctness |
| 6 BFS and DFS | BFS = queue, levels = distances, non-tree edges within 1 level; DFS = stack/recursion, non-tree edges to ancestors; cut edge iff on no cycle; topological sort = reverse DFS finish order | Traversal questions |
| 7 Counting grid | Order? Repeats? $\to$ $n^k$, $P(n,k)$, $\binom{n}{k}$, $\binom{n+k-1}{k-1}$; multinomial; division rule (round table $(n-1)!$); complement | Counting question |
| 7 Inclusion-exclusion | Two- and three-set formulas; "at least one" = total minus none; bounded stars and bars | Counting question |
| 7 LRCC recipe (template) | $c(x) = x^k - c_1x^{k-1} - \dots - c_k$; roots; repeated root adds $n^j$; forcing $(\text{poly})s^n$ adds $n^m(\dots)s^n$; generate extra initial conditions; verify by induction | Recurrence question |
| 8 Machines (template) | DFA 5-tuple and "prove $L = L(M)$ by two inclusions"; pumping lemma statement and game (you pick $w$, $i$); diagonal flip; reduction skeleton (assume decider, build decider for $L_u$, $\Rightarrow\Leftarrow$); $L_u$, $L_h$ recognizable not decidable; Rice | Automata and computability question |

## Rules for a sheet that actually helps

1. **Templates big, definitions small.** A template saves minutes; a definition saves seconds.
2. **Use the instructor's words.** "Let $x$ be an arbitrary ...", "By the definition of ...", "for some $k \ge b$", "by induction". Graders look for them.
3. **One worked micro-example per template**, two lines at most (for example $w = 0^p1^p$, $y = 0^j$, $i = 2$).
4. **Traps as one-liners in the margin:** the sixteen trap-map entries from the [[Misconception Catalog]] fit in a narrow column.
5. **No full homework solutions.** They are long, they are for different problems, and the exam rewards the pattern, not the instance.
6. **Rehearse with it.** Sit the [[Practice Final Exam]] using only your sheet; anything you looked for and did not find goes on the next draft.

## Sources

- CS 810-B practice midterm instructions and L12 (Midterm Review): one page of notes, stapled.
- CS 810-B L26 slide 14: one page of prepared notes, double-sided, for the final exam.
- Content drawn from L01-L26 and summarized in this brain's toolkit and formula sheet; Rosen 8th ed. sections as listed in the frontmatter.

## Related

- [[Notation and Formula Sheet]] · [[Proof Techniques Toolkit]] · [[Misconception Catalog]]
- [[Midterm Review Pack]] · [[Final Exam Review Pack]] · [[Practice Final Exam]] · [[Study Plan]] · [[Course Map]]
