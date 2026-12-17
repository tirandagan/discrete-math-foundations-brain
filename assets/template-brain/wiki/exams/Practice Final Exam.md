---
type: "exam"
title: "Practice Final Exam"
domain: "Logic, proofs and foundational discrete mathematics (Stevens CS 810-B, Rosen 8th ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-17"
rosen: "6.3, 6.5, 8.2, 8.5, 10.2, 10.3, 11.4, 11.5, 13.3, 13.4"
tags:
  - "domain/logic-proofs-and-foundational-discrete-mathematics-at-the-gradua"
  - "type/exam"
  - "confidence/practitioner"
  - "topic/final-exam"
confidence: "practitioner"
related:
  - "[[Practice Final Walkthrough]]"
  - "[[L27 Final Exam Review]]"
  - "[[Exam Question Bank]]"
  - "[[Final Exam Review Pack]]"
  - "[[Exam Intelligence]]"
  - "[[Notes Sheet Guide]]"
source_urls:
  - "https://www.mheducation.com/highered/product/discrete-mathematics-applications-rosen/M9781259676512.html"
---

# Practice Final Exam

**A second, original practice final in the official format: five questions, twenty points each, 150 minutes, built only from the seven skills L27 lists.** Sit the official paper first ([[Practice Final Walkthrough]]), then this one as a fresh rehearsal. It mirrors the official question types and fills the two skills the official paper left out: BFS/DFS (skill 3) and counting (skill 5).

> [!info] What is known and what is not
> **Known** from the official practice final and L27: 5 questions × 20 points, 150 minutes, closed book, one page of prepared notes (double-sided), "you must justify all answers", and the skills list on L27 slide 2, which ends "NO COMPUTABILITY". **Not known:** the actual questions. Which skills appear, and how they are combined, is **inferred from course patterns** (confidence: practitioner). This paper is brain-authored and unofficial. All numeric answers were checked by script, including a brute-force check that the Q2 MST is unique.

> [!abstract] At a glance
> - 5 questions, 100 points, 150 minutes. One page of notes, double-sided ([[Notes Sheet Guide]]).
> - Q1 regular or not (skill 7) · Q2 Kruskal + BFS (skills 4 and 3) · Q3 recurrence general form (skill 6) · Q4 isomorphism proof by contradiction (skill 2) · Q5 counting + a degree-sequence proof (skills 5 and 1).
> - Rubric language copies the official paper: characteristic equation / homogeneous / nonhomogeneous form; proof structure / proof idea / fully correct.
> - After grading, route each lost point: [[Proof Techniques Toolkit]], [[Misconception Catalog]], [[Exam Question Bank]].

---

## The exam

*Instructions. Five questions. You have 150 minutes. Closed book; no calculators or phones. One page of prepared notes (double-sided). You must justify all answers.*

**1. Regular or not (20 points).**
- (a) Let $L_A = \{w \in \{a, b\}^* \mid ab \text{ and } ba \text{ appear the same number of times in } w\}$ (occurrences may overlap, so $aba$ has one of each). Prove that $L_A$ is regular. (8 points)
- (b) Prove that $L_B = \{w \in \{0, 1\}^* \mid w \text{ has more 0s than 1s}\}$ is not regular. (12 points)

**2. Graph algorithms (20 points).** Use the graph below (edge list: AB 4, AC 7, BC 3, BD 6, CE 5, DE 4, DF 9, EF 8, EG 6, FH 2, GH 7, GI 5, HI 3, CG 10, BF 11).

![[PF-mock-final-graph.svg]]

- (a) Run Kruskal's algorithm. List the edges in the order they are accepted, name every edge you reject before the tree is complete, and give the MST's total weight. (12 points)
- (b) Run breadth-first search from $A$, visiting neighbours in alphabetical order. Give the visiting order, the distance of each vertex from $A$, and the BFS tree edges. (8 points)

**3. Recurrences (20 points: characteristic equation 5, homogeneous solution 10, nonhomogeneous general form 5).** Find the general form of the solution to
$$a_n = 5a_{n-1} - 6a_{n-2} + (2n - 1)3^n, \qquad a_0 = 1,\ a_1 = 4.$$

**4. Isomorphism (20 points: proof structure 5, proof idea 10, fully correct 5).** Use proof by contradiction to show that if $G$ is connected and $G \cong H$, then $H$ is connected.

**5. Counting and degrees (20 points).** Show your work.
- (a) A committee of 6 is chosen from 8 men and 5 women. How many committees have at least two women? (6 points)
- (b) How many integers from 1 to 10,000 are divisible by none of 3, 5 and 7? (6 points)
- (c) Use proof by contradiction to show that no simple graph has degree sequence $5, 5, 4, 3, 2, 1$. (8 points: proof idea 4, fully correct 4)

---

## Solutions and rubric

> [!success]- Q1 solution (20 points)
> **(a)** Claim: for $w \ne \varepsilon$, the counts of $ab$ and $ba$ are equal exactly when $w$ starts and ends with the same letter. Reading left to right, the letters change at each $ab$ or $ba$, and the changes alternate between the two kinds. So the counts differ by at most one, and they are equal exactly when the first and last letters agree. (A script confirmed this for every string of length up to 12.) So $L_A = \{\varepsilon\} \cup a\{a,b\}^*a \cup b\{a,b\}^*b \cup \{a, b\}$, which is regular. A DFA proves it: states $q_0$ (start, accepting), $A_=$ and $B_=$ (accepting: "started with $a$ / $b$, last letter matches"), $A_{\ne}$ and $B_{\ne}$ (rejecting: "last letter differs"). From $q_0$: $a \to A_=$, $b \to B_=$. From $A_=$ or $A_{\ne}$: $a \to A_=$, $b \to A_{\ne}$. From $B_=$ or $B_{\ne}$: $b \to B_=$, $a \to B_{\ne}$.
> *Rubric:* a correct characterization 3; a complete DFA (every state has both transitions) or a regular expression 4; one sentence of justification 1.
>
> **(b)** Let $p$ be arbitrary; take $w = 1^p 0^{p+1}$, which is in $L_B$ with $|w| \ge p$. Any split with $|xy| \le p$, $|y| \ge 1$ has $y = 1^k$, $1 \le k \le p$. **Pump up**: $xy^2z = 1^{p+k}0^{p+1}$ has $p + 1 \le p + k$ zeros, which is not more than the number of ones, so $xy^2z \notin L_B$. By the pumping lemma, $L_B$ is not regular. $\blacksquare$
> *Rubric:* $w$ depends on $p$ and is in $L_B$ 4; arbitrary split, $y$ located 4; a correct $i$ with the count 4. (Pumping **down** fails here: removing ones keeps the string in $L_B$.)

> [!success]- Q2 solution (20 points)
> **(a)** Accept FH 2, BC 3, HI 3, AB 4, DE 4, CE 5, GI 5; **reject BD 6** (B and D are already joined through C and E); accept EG 6. That is 8 edges for 9 vertices, total weight $2 + 3 + 3 + 4 + 4 + 5 + 5 + 6 = 32$. The MST is unique (brute-force check over all spanning trees).
> *Rubric:* order of acceptance 6; the rejection named 2; stopping at $n - 1 = 8$ edges 2; total weight 2.
>
> **(b)** Queue order: A, B, C, D, F, E, G, H, I. Distances: $d(B) = d(C) = 1$; $d(D) = d(E) = d(F) = d(G) = 2$; $d(H) = d(I) = 3$. Tree edges: AB, AC, BD, BF, CE, CG, FH, GI. Every non-tree edge (for example BC or DE) joins vertices on the same or adjacent levels: these are the cross-edges L27 describes.
> *Rubric:* order 3; distances 3; tree edges 2.

> [!success]- Q3 solution (20 points)
> Characteristic equation $x^2 - 5x + 6 = (x - 2)(x - 3) = 0$, roots $2, 3$ (5). Homogeneous form $h_n = d_1 2^n + d_2 3^n$ (10). Nonhomogeneous part: $F(n) = 2n - 1$ has degree 1 and $s = 3$ is a root with multiplicity 1, so the particular part is $n(e_0 + e_1 n)3^n$ (5):
> $$a_n = d_1 2^n + d_2 3^n + e_0\, n3^n + e_1\, n^2 3^n.$$
> Optional (no extra points): the initial conditions give $d_1 = -28$, $d_2 = 29$, $e_0 = -12$, $e_1 = 3$, so $a_n = -28 \cdot 2^n + (3n^2 - 12n + 29)3^n$; check: $a_0 = -28 + 29 = 1$ and $a_1 = -56 + 20 \cdot 3 = 4$.

> [!success]- Q4 solution (20 points)
> *Proof.* Suppose $G$ is connected and $G \cong H$, but $H$ is not connected. Then there are vertices $x, y$ of $H$ with no path between them. Let $f$ be an isomorphism from $G$ to $H$; since $f$ is a bijection, $u = f^{-1}(x)$ and $v = f^{-1}(y)$ exist. Since $G$ is connected, there is a path $u = u_0, u_1, \dots, u_m = v$. Since $f$ is edge-preserving, each $f(u_{i})f(u_{i+1})$ is an edge of $H$, so $x = f(u_0), \dots, f(u_m) = y$ is a walk from $x$ to $y$ in $H$, and every walk contains a path. This contradicts the choice of $x$ and $y$, so $H$ is connected. $\blacksquare$
> *Rubric:* structure 5 (the contradiction assumption and the named contradiction); idea 10 (map a $G$-path forward through $f$); fully correct 5 (preimages exist because $f$ is onto; edges survive because $f$ preserves them; a walk contains a path).

> [!success]- Q5 solution (20 points)
> **(a)** Complement: $\binom{13}{6} - \binom{8}{6} - \binom{5}{1}\binom{8}{5} = 1716 - 28 - 280 = 1408$. (Brute force over all 1716 committees agrees.)
>
> **(b)** Inclusion-exclusion: $10000 - (3333 + 2000 + 1428) + (666 + 476 + 285) - 95 = 4571$, where each term is $\lfloor 10000/k \rfloor$ for $k = 3, 5, 7, 15, 21, 35, 105$.
>
> **(c)** *Proof.* Suppose a simple graph $G$ has degree sequence $5, 5, 4, 3, 2, 1$. It has 6 vertices, so a vertex of degree 5 is adjacent to all 5 others. There are **two** such vertices, $u$ and $v$, so every vertex other than $u$ and $v$ is adjacent to both and has degree at least 2. But one vertex has degree 1. Contradiction. $\blacksquare$ Note that the degree sum is $20$, which is even, so the handshake lemma alone does **not** rule this sequence out; that is the trap.
> *Rubric (c):* idea 4 (two vertices of degree $n - 1$ force minimum degree 2); fully correct 4.

## After you grade it

| Score | What it suggests | Next step |
|---|---|---|
| 85-100 | Ready; keep it warm | Re-sit one official question per day from [[Practice Final Walkthrough]], timed at 30 minutes |
| 65-84 | Solid core, leaks in one or two skills | Work the matching section of [[L27 Final Exam Review]] and the bank questions for that skill in [[Exam Question Bank]] |
| below 65 | Templates not yet automatic | Rebuild the proof openings from [[Proof Techniques Toolkit]], then redo Q4 and Q5(c) from a blank page |

## Sources

- CS 810-B Practice Final, Fall 2026 (official): format, timing, cover rules and rubric language that this paper copies.
- CS 810-B L27 Final Exam Review slides: skills list (slide 2), BFS cross-edges (slide 13), counting rules (slide 17), recurrence recipe (slide 20), DFA and pumping lemma review (slides 23-26).
- Lecture exercises that each question imitates: L13 (degree sequences), L15 (isomorphism invariants), L16-L18 (MSTs, BFS), L19 (counting), L22 (nonhomogeneous recurrences), L23-L24 (DFAs, pumping lemma).
- Rosen 8th ed., §6.3, §6.5, §8.2, §8.5, §10.2, §10.3, §11.4, §11.5, §13.3-13.4.

## Related

- [[Practice Final Walkthrough]] · [[L27 Final Exam Review]] · [[Final Exam Review Pack]] · [[Exam Intelligence]]
- [[L16 Spanning Trees and MSTs]] · [[L18 Graph Traversals]] · [[L19 Combinatorics]] · [[L22 Nonhomogeneous Recurrences]] · [[L24 Regular Languages and the Pumping Lemma]]
- [[Exam Question Bank]] · [[Notes Sheet Guide]] · [[Course Map]]
