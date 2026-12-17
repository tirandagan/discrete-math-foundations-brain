---
type: "exam"
title: "Practice Final Walkthrough"
domain: "Logic, proofs and foundational discrete mathematics (Stevens CS 810-B, Rosen 8th ed.)"
status: "evergreen"
created: "2026-12-17"
updated: "2026-12-17"
rosen: "8.2, 10.3, 10.4, 11.5, 13.3, 13.4"
tags:
  - "domain/logic-proofs-and-foundational-discrete-mathematics-at-the-gradua"
  - "type/exam"
  - "confidence/evidence-based"
  - "topic/final-exam"
confidence: "evidence-based"
related:
  - "[[Exam Intelligence]]"
  - "[[L27 Final Exam Review]]"
  - "[[Final Exam Review Pack]]"
  - "[[Practice Final Exam]]"
  - "[[Pumping Lemma]]"
  - "[[Kruskal's Algorithm]]"
  - "[[Nonhomogeneous Recurrences]]"
  - "[[Graph Isomorphism]]"
source_urls:
  - "https://www.mheducation.com/highered/product/discrete-mathematics-applications-rosen/M9781259676512.html"
  - "https://doi.org/10.1090/S0002-9939-1956-0078686-7"
---

# Practice Final Walkthrough

**Five questions, twenty points each, 150 minutes: a pumping-lemma proof, an MST, the general form of a recurrence, and two graph proofs by contradiction.** This is the official CS 810-B practice final, posted with a sample solution and the notes from the review session. Below: each question restated, a solution in our own words, the rubric split, where the points go, and an exam twin to practise on. Every number was re-checked by script.

> [!abstract] At a glance
> - Cover rules: 5 questions on 5 pages; **150 minutes**; closed book, no calculators or phones; one page of prepared notes, double-sided; "you must justify all answers".
> - Q1 [[Pumping Lemma]] 20 · Q2 [[Minimum Spanning Trees|MST]] 20 · Q3 [[Nonhomogeneous Recurrences|recurrence general form]] 20 (characteristic equation 5, homogeneous 10, nonhomogeneous form 5) · Q4 [[Graph Isomorphism|isomorphism]] proof 20 (structure 5, idea 10, fully correct 5) · Q5 clique bound proof 20 (idea 10, fully correct 10).
> - **Three of five questions are proofs, and both graph proofs must be by contradiction.** The question tells you the method; using another one risks the structure points.
> - Every question is post-midterm material, matching the L27 skills list ([[L27 Final Exam Review]]). Not on this paper: BFS/DFS and counting, which L27 still lists.
> - Lecture twins: Q1 ↔ [[L24 Regular Languages and the Pumping Lemma]] · Q2 ↔ [[L17 MST Algorithms and Correctness]] · Q3 ↔ [[L22 Nonhomogeneous Recurrences]] · Q4 ↔ [[L15 Isomorphisms and Trees]] · Q5 ↔ [[L13 Graph Theory]].

![[L27-final-skills-map.svg]]
*Notice: the five questions cover four of the seven listed skills; skills 3 and 5 are the gap to fill from the [[Exam Question Bank]].*

---

## Q1. $L = \{w \in \{0,1\}^* \mid 11 \text{ appears more often in } w \text{ than } 01\}$ is not regular (20 points)

Occurrences overlap: $0111$ has one $01$ and two $11$s, so it is in $L$; $011101$ has two of each, so it is not.

> [!success]- Solution and rubric
> **Solution.** Use the pumping-lemma game: the adversary picks $p$, you pick $w$, the adversary splits $w$, you pick $i$.
>
> 1. Let $p \ge 1$ be arbitrary. Choose $w = 1^{p+2}(01)^p$. The leading block of $p+2$ ones holds $p+1$ copies of $11$; each of the $p$ blocks $01$ adds one $01$ and no $11$. So $w$ has $p+1$ elevens and $p$ zero-ones: $w \in L$ and $|w| \ge p$.
> 2. Let $w = xyz$ be any split with $|xy| \le p$ and $|y| \ge 1$. The first $p$ symbols are all ones, so $y = 1^k$ with $1 \le k \le p$.
> 3. Pump down ($i = 0$): $xz = 1^{p+2-k}(01)^p$ has $p+1-k \le p$ elevens and still $p$ zero-ones. So $xz \notin L$, and $L$ is not regular. $\blacksquare$

> [!exam]- From the review session (Q1)
> - **Write the skeleton first, in order:** for every integer $p$; there exists $w \in L$ with $|w| \ge p$; for every split $w = xyz$ with $|y| \ge 1$ and $|xy| \le p$; there exists $i$ with $xy^iz$ **not** in $L$; so $L$ is not regular. (A student wrote "in $L$" at the last step; that is the slip to avoid.)
> - **"Arbitrary" is the magic word** for a universal statement: "Let $p$ be an arbitrary integer."
> - **Choosing $w$:** start with at least $p$ copies of one character, so $y$ is forced into that block, and keep $w$ as close to the border of $L$ as you can. A string such as $(111)^p(01)^p$ is in $L$ but far from the border: it is $1^{3p}$ followed by $(01)^p$, with $3p - 1$ copies of $11$. Putting $01$ blocks first would leave many shapes for $y$ to check.
> - **You are "forced to pump down"**, because pumping up keeps the string in $L$. Then justify by counting: $11$ appears $p - |y|$ times against $p - 1$ copies of $01$ (for $w = 1^{p+1}(01)^{p-1}$), and $|y| \ge 1$ settles it.

> [!tip]- The review-session version
> In the review session the instructor used $w = 1^{p+1}(01)^{p-1}$ instead: $p$ elevens against $p-1$ zero-ones, then pumping down leaves $p - k \le p - 1$ elevens. Either string works. What matters is that the first $p$ symbols are all ones, so $y$ is forced into the block you control, and that $w$ sits **just** inside $L$, so removing one $1$ is enough to fall out.

> [!warning]- Pitfalls
> - Choosing a fixed string such as $w = 1110$: the string must depend on $p$.
> - Picking a split yourself ("let $y = 1$"). The split is arbitrary; you only know $|xy| \le p$ and $|y| \ge 1$.
> - Miscounting overlapping occurrences. $1^m$ contains $m - 1$ copies of $11$, not $m/2$.
> - Pumping up. With $y = 1^k$, pumping up adds elevens and keeps the string **in** $L$; only pumping down breaks it.

> [!question]- Exam twin: prove $L' = \{w \in \{0,1\}^* \mid 00 \text{ appears more often in } w \text{ than } 10\}$ is not regular.
> **Answer.** Take $w = 0^{p+2}(10)^p$: $p+1$ copies of $00$, $p$ of $10$, so $w \in L'$. Any $y$ with $|xy| \le p$ is $0^k$, $k \ge 1$. Then $xz = 0^{p+2-k}(10)^p$ has $p+1-k \le p$ copies of $00$, so $xz \notin L'$.

## Q2. Sketch a minimum spanning tree (20 points)

The exam shows a weighted graph with 10 unlabelled vertices and 16 edges. We label the vertices A to J (left, top-left, top-right, inner top, inner left, centre, right, inner bottom, bottom-left, bottom-right).

Edges (16): AB 14, AE 14, AI 11, BC 16, BD 9, CF 3, CG 16, DE 10, DF 8, EH 9, FG 12, FH 5, FJ 6, GJ 8, HI 6, IJ 13.

> [!success]- Solution and rubric
> ![[PF-practice-final-mst.svg]]
> *Notice: the only rejected edge before the tree is complete is ED (10). Every other edge up to weight 11 is accepted.*
>
> **Solution (Kruskal).** Sort the edges by weight and accept each one that joins two different components: CF 3, FH 5, HI 6, FJ 6, DF 8, GJ 8, BD 9, EH 9; then **ED 10 is rejected** (E and D are already joined through H and F); then AI 11 completes the tree. That gives 9 edges for 10 vertices, **total weight 65**. A brute-force check over every spanning tree confirms that this MST is unique, so Prim's algorithm from any start vertex ends at the same tree.

> [!tip]- How to bank the 20 points
> The question says "sketch", so the tree is the answer. Draw it on the given figure (thick or coloured edges, as in the sample solution), and write the acceptance order and the total weight beside it. The order is your justification ("you must justify all answers") and makes a single slip visible rather than fatal.

> [!exam]- From the review session (Q2)
> - **Kruskal:** take edges in increasing weight and **check every one for a cycle**, even early ones; tied edges may go in either order. On this graph the rejected edges are 10, 12, 13, both 14s and both 16s.
> - **Prim:** the next edge is "the lightest-weight edge that's incident on anything in your current subgraph", not just on the vertex you added last. From the left vertex: 11, 6, 5, 3, 6, 8, 8, 9, 9.
> - **Do they give the same tree?** Not necessarily; when several MSTs exist, it comes down to how you break ties.
> - **Cost:** Kruskal sorts every edge, $O(n + m \log m)$; Prim keeps a heap of vertices, $O((n + m)\log n)$. Since $m = O(n^2)$, $\log m \le 2\log n$, so the difference is only a constant factor: Kruskal is slightly slower on dense graphs.

> [!warning]- Pitfalls
> - Stopping at the wrong count. A spanning tree on $n$ vertices has exactly $n - 1$ edges (here 9).
> - Accepting ED 10 because it is the next cheapest edge. Always check for a cycle.
> - Ties. Both 6s, both 8s and both 9s are accepted here, but on another graph a tie can give two different MSTs of the same weight; either one earns full credit.

> [!question]- Exam twin: run Prim's algorithm from A on the same graph. Which edge is added first, and is the final tree the same?
> **Answer.** From A the cheapest edge is AI 11. Then from {A, I}: IH 6; then HF 5; then FC 3; then FJ 6; then DF 8 or GJ 8 (both are 8; take either, then the other); then BD 9 and EH 9. The tree has the same 9 edges and weight 65, as uniqueness predicts.

## Q3. General form of $a_n = a_{n-1} + 2a_{n-2} + (9.5 - n)2^n$, $a_0 = 1$, $a_1 = 7$ (20 points: characteristic equation 5, homogeneous 10, nonhomogeneous form 5)

Find the general form of the solution to $a_n = a_{n-1} + 2a_{n-2} + (9.5 - n)2^n$ with $a_0 = 1$, $a_1 = 7$ (you do not need to solve for the unknown constants).

> [!success]- Solution and rubric
> **Solution.**
>
> 1. **Characteristic equation** (5): $x^2 - x - 2 = (x - 2)(x + 1) = 0$, so the roots are $2$ and $-1$.
> 2. **Homogeneous general form** (10): $h_n = d_1(-1)^n + d_2 2^n$.
> 3. **Nonhomogeneous part** (5): $F(n)s^n$ with $F(n) = 9.5 - n$ (degree 1) and $s = 2$. Since $2$ is a root with multiplicity $m = 1$, the particular part is $n^1(e_0 + e_1 n)2^n$.
>
> $$a_n = d_1(-1)^n + d_2 2^n + e_0\, n2^n + e_1\, n^2 2^n.$$
>
> The question asks only for the general form, so stop there. (If you go on to solve, the initial conditions give $d_1 = \tfrac{53}{27}$, $d_2 = -\tfrac{26}{27}$, $e_0 = \tfrac{52}{9}$, $e_1 = -\tfrac{1}{3}$, checked by script against the first fifteen terms. That is a lot of exam time for zero extra points.)

> [!exam]- From the review session (Q3)
> - **Characteristic equation:** drop the nonhomogeneous part entirely, then factor; expect roots that "factor pretty cleanly", not large numbers.
> - **Copy $s^n$ exactly:** the $2^n$ in the answer is the $2^n$ from the recurrence (a $3^n$, $4^n$ or $(-2)^n$ would be copied the same way). With no exponential, $s = 1$.
> - **Replace the polynomial with an arbitrary one of the same degree:** $9.5 - n$ has degree 1, so write $e_0 + e_1 n$. The given numbers and their signs do not carry over, and the names of the constants do not matter. The slip a student made in the session was dropping the $e_1 n$ term.
> - **Signs do matter** in the characteristic polynomial and in the roots: it must be $(-1)^n$, not $1^n$.

> [!warning]- Pitfalls
> - Forgetting the extra factor of $n$. Because $s = 2$ is also a root of the characteristic equation, a guess of $(e_0 + e_1 n)2^n$ overlaps the homogeneous part and fails. This is the 5-point step.
> - Using a degree-0 guess. $F(n) = 9.5 - n$ has degree 1, so you need two unknowns, $e_0$ and $e_1$.
> - Sign slips in the characteristic equation: move every term to one side, $x^2 - x - 2$, not $x^2 + x + 2$.

> [!question]- Exam twin: general form of $b_n = 4b_{n-1} - 4b_{n-2} + (n + 1)2^n$.
> **Answer.** $x^2 - 4x + 4 = (x - 2)^2$, so $2$ is a double root: $h_n = (d_1 + d_2 n)2^n$. Here $s = 2$ has multiplicity $m = 2$ and $F$ has degree 1, so $b_n = (d_1 + d_2 n)2^n + n^2(e_0 + e_1 n)2^n$.

## Q4. If $G$ is acyclic and $G \cong H$, then $H$ is acyclic, by contradiction (20 points: proof structure 5, idea 10, fully correct 5)

Use proof by contradiction to show that if $G$ is acyclic and $G \cong H$, then $H$ is acyclic.

> [!success]- Solution and rubric
> **Solution.**
>
> *Proof.* Suppose, for contradiction, that $G$ is acyclic and $G \cong H$, but $H$ is not acyclic. Then $H$ has a cycle $C: c_1, c_2, \dots, c_k, c_1$ with $k \ge 3$ and the $c_i$ distinct. Let $f: V(G) \to V(H)$ be an isomorphism.
>
> - Because $f$ is onto, each $c_i$ has a preimage $d_i = f^{-1}(c_i)$; because $f$ is one-to-one, the $d_i$ are distinct (if $d_i = d_j$ then $c_i = f(d_i) = f(d_j) = c_j$, so $i = j$).
> - Because $f$ preserves edges in both directions, $c_i c_{i+1} \in E(H)$ gives $d_i d_{i+1} \in E(G)$, and $c_k c_1$ gives $d_k d_1$.
>
> So $d_1, d_2, \dots, d_k, d_1$ is a cycle in $G$, which contradicts the assumption that $G$ is acyclic. Hence $H$ is acyclic. $\blacksquare$

> [!tip]- Where the points are
> **Structure (5):** open with "Suppose $G$ is acyclic, $G \cong H$, and $H$ has a cycle", and end by naming the contradiction. **Idea (10):** pull the cycle back through $f^{-1}$. **Fully correct (5):** say why the preimages are distinct (one-to-one) and why the edges survive (edge-preserving). The review-session sketch skips the distinctness argument; the sample solution spends a full paragraph on it, which is where the last 5 points live.

> [!exam]- From the review session (Q4)
> - **Negating an if-then:** "if $A$ then $B$" is negated as "$A$ and not $B$", so keep both hypotheses ($G$ acyclic, $G \cong H$) and assume $H$ has a cycle. A student first tried "$G$ is cyclic or ...", which misses that the statement is an implication.
> - **Draw $G$, $H$ and the bijection, and name everything:** "let $f$ be an isomorphism", "let $C: c_1, \dots, c_k, c_1$ be the cycle in $H$", "let $b_1, \dots, b_k$ be the preimages". Pointing at "some arbitrary adjacent vertices" in $G$ is too vague; the specific vertices are the preimages.
> - **What he wants to see:** that you use the properties of the isomorphism (onto, one-to-one, edge-preserving) to produce the cycle in $G$, then name the contradiction. "I don't know that it needs to be too much more than this."

> [!warning]- Pitfalls
> - Assuming the wrong negation. "Not acyclic" means "has a cycle"; it does not mean "$G$ has a cycle".
> - Applying $f$ in the wrong direction. The cycle lives in $H$, so you need preimages; that is why both *onto* and *one-to-one* are used.
> - Forgetting that a closed walk with repeated vertices is not a cycle.

> [!question]- Exam twin: by contradiction, prove that if $G$ is connected and $G \cong H$, then $H$ is connected.
> **Answer.** Suppose $H$ is not connected: there are $x, y \in V(H)$ with no path between them. Let $f$ be an isomorphism. Since $G$ is connected, there is a path $f^{-1}(x) = u_0, u_1, \dots, u_m = f^{-1}(y)$ in $G$. Edge preservation makes $f(u_0), f(u_1), \dots, f(u_m)$ a walk from $x$ to $y$ in $H$, and every walk contains a path. Contradiction.

## Q5. $\omega(G) \le \Delta + 1$, by contradiction (20 points: idea 10, fully correct 10)

$\omega(G)$ is the size of the largest set of pairwise-adjacent vertices (the largest complete subgraph), and $\Delta$ is the maximum degree. In the example the exam draws, $\{a, b, c, d\}$ is a 4-clique and the maximum degree is 4, so $4 \le 5$.

> [!success]- Solution and rubric
> **Solution.**
>
> *Proof.* Suppose, for contradiction, that $\omega(G) > \Delta + 1$. Then $G$ has a complete subgraph $S$ with at least $\Delta + 2$ vertices. Pick any vertex $v$ of $S$. Since $S$ is complete, $v$ is adjacent to every other vertex of $S$, so $\deg(v) \ge |S| - 1 \ge \Delta + 1 > \Delta$. That contradicts $\Delta$ being the maximum degree. Hence $\omega(G) \le \Delta + 1$. $\blacksquare$

> [!exam]- From the review session (Q5)
> - **Write the chain and read off the strongest relation:** $\deg(w) \ge |W| - 1 = \omega(G) - 1 > (\Delta + 1) - 1 = \Delta$. One strict step makes the whole chain strict; "equals is only if it's equal all the way across".
> - **Any vertex of the clique works**, since they are symmetric.
> - **Do not assume the clique is the whole graph.** A student argued the clique must reach every vertex; it can be "a very small part of a much larger graph", even an isolated component. Only the degree bound is needed.
> - "The proof here didn't have to be too long."

> [!warning]- Pitfalls
> - Jumping from "$\omega > \Delta + 1$" to "$\omega = \Delta + 2$". The clique has **at least** $\Delta + 2$ vertices, and the argument needs only that.
> - Writing the degree bound as $\deg(v) \ge |S|$. A vertex is not adjacent to itself: the bound is $|S| - 1$.
> - Proving the statement for the example graph only. "For any graph" needs an arbitrary $G$.

> [!question]- Exam twin: by contradiction, prove that every tree with $n \ge 2$ vertices has at least two leaves.
> **Answer.** Suppose at most one vertex has degree 1. A connected graph with $n \ge 2$ vertices has no vertex of degree 0, so all other vertices have degree at least 2. Then $\sum \deg(v) \ge 1 + 2(n - 1) = 2n - 1$. But a tree has $n - 1$ edges, so $\sum \deg(v) = 2(n - 1) = 2n - 2$ by the handshake lemma. Contradiction.

---

## Time plan for 150 minutes (suggestion)

Five equal questions give 30 minutes each. Bank the two mechanical questions first (Q3 recurrence form, about 15 minutes; Q2 MST, about 20 minutes), then spend the saved time on the three proofs. For each proof, write the opening "Suppose, for contradiction, ..." line and the closing line first: that secures the structure points even if the middle goes wrong.

## Sources

- CS 810-B Practice Final, Fall 2026: questions, cover instructions and rubric splits; sample solution; review-session annotated copy (alternative pumping string for Q1, proof sketches for Q4 and Q5).
- CS 810-B L27 Final Exam Review slides, slide 2 (skills list) and slide 27 (exam logistics).
- CS 810-B Optional Final Exam review session, December 14, 2026 (Teams recording transcript, read in full): the instructor's walk-through of all five questions.
- Rosen 8th ed., §8.2 (linear nonhomogeneous recurrences), §10.3 (isomorphism), §10.4 (connectivity, cycles), §11.5 (minimum spanning trees), §13.3-13.4 (finite-state machines and language recognition).
- Kruskal (1956), the minimum-spanning-tree algorithm used in Q2: https://doi.org/10.1090/S0002-9939-1956-0078686-7

## Related

- [[Exam Intelligence]] · [[Final Exam Review Pack]] · [[Practice Final Exam]] · [[L27 Final Exam Review]]
- [[Pumping Lemma]] · [[Kruskal's Algorithm]] · [[Prim's Algorithm]] · [[Nonhomogeneous Recurrences]] · [[Graph Isomorphism]] · [[Trees]] · [[Proof by Contradiction]]
- [[Practice Midterm Walkthrough]] · [[Exam Question Bank]] · [[Final Exam Micro-Drills]] · [[Notes Sheet Guide]]
