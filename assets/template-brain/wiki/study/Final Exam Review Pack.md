---
type: "study"
title: "Final Exam Review Pack"
domain: "Logic, proofs and foundational discrete mathematics (Stevens CS 810-B, Rosen 8th ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-17"
rosen: "1.1-1.8, 2.1-2.3, 2.5, 4.1, 5.1-5.2, 6.1, 6.3, 6.5, 8.1-8.2, 8.5, 9.1, 9.5, 10.1-10.4, 11.1, 11.4-11.5, 13.3-13.5"
tags:
  - "domain/logic-proofs-and-foundational-discrete-mathematics-at-the-gradua"
  - "type/study"
  - "confidence/practitioner"
  - "topic/final-exam"
confidence: "practitioner"
related:
  - "[[Practice Final Exam]]"
  - "[[Exam Intelligence]]"
  - "[[Midterm Review Pack]]"
  - "[[Exam Question Bank]]"
  - "[[Study Plan]]"
  - "[[Notes Sheet Guide]]"
source_urls:
  - "https://www.mheducation.com/highered/product/discrete-mathematics-applications-rosen/M9781259676512.html"
---

# Final Exam Review Pack

**A review of the seven skills the final tests: graph proofs, isomorphism, BFS/DFS, MSTs, counting, linear recurrences and regular languages. Computability is out.**

What is now known (updated 2026-12-17): the official practice final has **5 questions × 20 points, 150 minutes**, closed book, one page of prepared notes (double-sided). The L27 review slides list the skills the final tests and say **"NO COMPUTABILITY"**. Slide 27 gives the time as **4:15-6:15 pm on Tuesday, December 15, 2026, in Burchard 430**; L26 slide 14 had said 4:30 pm. Sit the official paper first ([[Practice Final Walkthrough]]), then the brain's mock in the same format ([[Practice Final Exam]]).

> [!warning] Inferred from course patterns
> The format and skills list are evidence; **which skills the real paper picks, and how it combines them, is still inferred** (confidence: practitioner). The practice paper tested skills 1, 2, 4, 6 and 7 and skipped BFS/DFS and counting, so prepare all seven. The heatmap below was drawn before L27 and still shows computability; ignore that column.

> [!abstract] At a glance
> - Format: 5 × 20 points, 150 minutes, one double-sided notes page ([[Notes Sheet Guide]]). Three of the practice paper's five questions were proofs, and both graph proofs required contradiction.
> - Scope (L27 slide 2): Module 6 graphs (skills 1-4), Module 7 counting and recurrences (skills 5-6), and the regular-language half of Module 8 (skill 7). **Not on the final:** computability and reductions (L26), and countability and diagonalization (L25), which are not on the list.
> - First-half topics are not listed, but their tools are everywhere: contradiction, induction, quantifiers, bijections (Part A).
> - Explicitly excluded earlier: the Master Theorem (L23).
> - Drill: [[L27 Final Exam Review]] (one worked exercise per skill), [[Exam Question Bank]] Q45-Q83, [[Module Quizzes]] 6-8.

## Picture it

![[study-final-topic-heatmap.svg]]
*Notice: each post-midterm module has one dark cell of its own (graph proof, counting/recurrence, automata), but induction stays medium-likely across graphs and recurrences. Induction is the skill that pays twice.*

## Part A: the first half, compressed

Everything in the [[Midterm Review Pack]] still counts. The five things most likely to be reused inside post-midterm questions:

1. **Formalizing and negating statements** with nested quantifiers (the pumping lemma, "connected", "tree" are all quantifier statements). [[Negating Quantified Statements]]
2. **Direct proof from definitions**, now with graph definitions instead of number definitions. [[Direct Proof]]
3. **Contradiction**, used for unique paths in trees, MST correctness, diagonalization and reductions. [[Proof by Contradiction]]
4. **Bijections**, reused as graph isomorphisms and in countability. [[Bijections and Inverses]]
5. **Induction and strong induction**, reused for handshake-type graph facts, tree edge counts, BFS distances and recurrence solutions. [[Strong Induction]]

## Part B: Module 6, graphs (L13-L18)

**Must-know definitions.** $G = (V, E)$; order $|V|$, size $|E|$; adjacent, incident; $\deg(v) = |N(v)|$, $\Delta(G)$, $\delta(G)$; walk, path, circuit, cycle; connected, component, $d(u,v)$, $\operatorname{diam}(G)$; $P_n, C_n, K_n, Q_n$; $G - v$, $G - (u,v)$, $G_1 \cup G_2$; subgraph and induced subgraph; complement $\overline{G}$; isomorphism $G_1 \cong G_2$; tree, leaf, forest, spanning tree, MST; BFS and DFS traversal trees; cut edge, cut vertex; DAG and topological sort.

**Theorems to cite.**
- Handshake Lemma: $\sum_{v} \deg(v) = 2|E|$ (proved by induction on $|E|$). [[Degree and the Handshake Lemma]]
- There is a $(u,v)$-walk iff there is a $(u,v)$-path; connectivity is transitive. [[Paths, Cycles and Connectivity]]
- Removing an edge on a cycle keeps a connected graph connected; removing a degree-1 vertex does too (L14).
- Every tree with at least 2 vertices has at least 2 leaves; a tree minus a leaf is a tree; every tree on $n$ vertices has $n - 1$ edges; any two vertices of a tree are joined by a unique path (L15-L16). [[Trees]]
- Every connected graph has a spanning tree (strong induction on the number of cycles, L16). [[Spanning Trees]]
- Kruskal's and Prim's algorithms return an MST (maximum-counterexample proofs, L17). [[Kruskal's Algorithm]] · [[Prim's Algorithm]]
- $d(a, v)$ equals the level of $v$ in a BFS tree from $a$; BFS non-tree edges join levels at most 1 apart; DFS non-tree edges join a vertex to an ancestor (L18). [[Breadth-First Search]] · [[Depth-First Search]]
- An edge is a cut edge iff it lies on no cycle (L18).

**Proof moves.** Draw a picture. Name every path's vertices. Subgraph: show $V_1 \subseteq V_2$ and $E_1 \subseteq E_2$. Isomorphism: give $f$, note it is a bijection, show edges are preserved both ways; non-isomorphism: one differing invariant. Induction on $|V|$ or $|E|$: start from an arbitrary graph of size $k + 1$ and shrink. Algorithms: loop invariant, or the most extreme counterexample. Templates: [[Proof Techniques Toolkit]] §17-18.

**Computations to rehearse.** Degree-sequence feasibility; $|V|, |E|, \Delta, \delta, \operatorname{diam}$ tables; Kruskal and Prim traces; BFS and DFS orders with alphabetical tie-breaks; topological sort by reversed DFS finishing order.

## Part C: Module 7, counting and recurrences (L19-L22)

**Must-know definitions.** Counting tree; sum, product, subtraction (complement) and division rules; $k$-permutation $P(n,k) = (n)_k = n!/(n-k)!$; combination $\binom{n}{k}$; permutations with repetition $n^k$; multinomial $n!/(n_1!\cdots n_r!)$; combinations with repetition $\binom{n+k-1}{k-1}$; inclusion-exclusion; recurrence and initial conditions; LRCC, homogeneous vs nonhomogeneous; characteristic polynomial $c(x) = x^k - c_1x^{k-1} - \dots - c_k$.

**Theorems and recipes.**
- Distinct roots $r_i$: $a_n = \sum d_i r_i^n$. Root $r$ of multiplicity $m$: $(d_1 + d_2 n + \dots + d_m n^{m-1})r^n$. [[Characteristic Equation]] · [[Linear Recurrences with Constant Coefficients]]
- Forcing $f(n) = (b_0 + \dots + b_x n^x)s^n$: add $n^m(e_0 + \dots + e_x n^x)s^n$ where $m$ is the multiplicity of $s$ as a root (0 if not a root). Generate extra initial conditions to solve for all coefficients. [[Nonhomogeneous Recurrences]]
- Check any closed form by (strong) induction, with as many base cases as the recurrence reaches back. [[Solving Recurrences by Unrolling]]

**Computations to rehearse.** Every cell of the counting grid on the formula card ([[Notation and Formula Sheet]]); "at least one" by complement; seating around a table; letters with repeats; stars and bars with lower and upper bounds; colorings by inclusion-exclusion; modelling a counting problem with a recurrence ("what happened last?"); solving second- and third-order LRCCs, including synthetic division.

## Part D: Module 8, automata (L23-L24); computability is off the final

> [!info] L27: "NO COMPUTABILITY"
> Only skill 7, "proving whether a language is regular", comes from Module 8. The countability, decidability and reduction items below are kept for completeness; skip them for the final.

**Must-know definitions.** Alphabet $\Sigma$, string, $\epsilon$, $\Sigma^*$, Kleene star and plus; DFA $\langle \Sigma, Q, \delta, q_0, Q_{acc}\rangle$ with $\delta : Q \times \Sigma \to Q$; $L(M)$; regular language; trap state; countable and uncountable; Turing machine; recognizable vs decidable; $\langle M\rangle$ encodings; $L_d$, $L_u$, $L_h$; reduction; Rice's theorem.

**Theorems to cite.**
- A DFA has exactly one final state on each input (induction on $|w|$); $\epsilon \in L(M)$ iff $q_0 \in Q_{acc}$. [[Deterministic Finite Automata]]
- $\emptyset$, $\Sigma^*$ and every finite language are regular. [[Regular Languages]]
- Pumping lemma: if $L$ is regular, there is $p$ such that every $w \in L$ with $|w| \ge p$ splits as $xyz$ with $|y| \ge 1$, $|xy| \le p$ and $xy^iz \in L$ for all $i \ge 0$. [[Pumping Lemma]]
- $\mathbb{N}$, $\mathbb{Z}$, $\mathbb{Q}$ and subsets, finite unions and finite products of countable sets are countable; $[0,1)$, $\mathbb{R}$ and $\mathcal{P}(\mathbb{N})$ are not. [[Countability]] · [[Diagonalization]]
- $L_d$ is unrecognizable; $L_u$ and $L_h$ are recognizable and undecidable; nontrivial properties of $L(M)$ are undecidable (Rice). [[Halting Problem]] · [[Problem Reductions]] · [[Computability]]

**Proof moves.** Regular: build a DFA, prove $L \subseteq L(M)$ and $L(M) \subseteq L$. Not regular: the pumping game (you pick $w$ and $i$, the adversary picks $p$ and the split). Uncountable: list, flip the diagonal. Undecidable: assume a decider, build a decider for $L_u$ or $L_h$, contradiction. Templates: [[Proof Techniques Toolkit]] §19-21.

## Top traps for the final

1. Grow-the-graph induction (M6.2 in the [[Misconception Catalog]]).
2. "Same degrees, so isomorphic" (M6.1).
3. DFS for distances (M6.6); Prim confused with Kruskal (M6.7).
4. Not deciding order and repetition before picking a formula (M7.1); overcounting "at least" (M7.3).
5. Sign errors in the characteristic polynomial (M7.6); missing the $n^m$ shift (M7.8); too few initial conditions (M7.9).
6. Choosing the split in the pumping lemma, or a $w$ not in $L$ (M8.1-M8.2).
7. Reductions in the wrong direction (M8.6).
8. And from the first half: $\neg(P \to Q)$, assuming $P(k+1)$, one-direction set equality (M1.1, M4.1, M3.4).

## Ten-question warm-up (post-midterm)

> [!question]- 1. A simple graph has degrees 4, 3, 3, 2, 2. How many edges does it have?
> **Answer.** $(4 + 3 + 3 + 2 + 2)/2 = 7$.

> [!question]- 2. How many edges does $Q_5$ have?
> **Answer.** $5 \cdot 2^4 = 80$.

> [!question]- 3. A forest has 20 vertices and 3 components. How many edges?
> **Answer.** $20 - 3 = 17$ (each tree component has one fewer edge than vertices).

> [!question]- 4. Name one invariant that distinguishes $K_{1,3}$ (a star) from $P_4$.
> **Answer.** Maximum degree: 3 versus 2. (Both have 4 vertices and 3 edges.)

> [!question]- 5. How many ways can 8 runners fill gold, silver and bronze?
> **Answer.** $P(8,3) = 336$.

> [!question]- 6. How many distinct arrangements of BANANA?
> **Answer.** $\frac{6!}{3!\,2!} = 60$.

> [!question]- 7. Solve $a_n = 4a_{n-2}$, $a_0 = 0$, $a_1 = 4$.
> **Answer.** Roots $\pm 2$: $a_n = d_1 2^n + d_2(-2)^n$, $d_1 + d_2 = 0$, $2d_1 - 2d_2 = 4$, so $d_1 = 1$, $d_2 = -1$: $a_n = 2^n - (-2)^n$.

> [!question]- 8. What is the general form for $a_n = 2a_{n-1} + 5$?
> **Answer.** $a_n = d\,2^n + e$ (forcing $5 \cdot 1^n$, and 1 is not a root of $x - 2$).

> [!question]- 9. Which $w$ and which $i$ show that $\{0^n1^n \mid n \ge 0\}$ is not regular?
> **Answer.** $w = 0^p1^p$; any split has $y = 0^j$ with $j \ge 1$; $i = 2$ (or $i = 0$) unbalances the counts.

> [!question]- 10. Is $\{\langle M\rangle \mid L(M) = \emptyset\}$ decidable?
> **Answer.** No: emptiness is a nontrivial property of $L(M)$, so Rice's theorem applies.

## Every note for Modules 6-8

- **Lectures:** [[L13 Graph Theory]] · [[L14 Subgraphs and Isomorphism]] · [[L15 Isomorphisms and Trees]] · [[L16 Spanning Trees and MSTs]] · [[L17 MST Algorithms and Correctness]] · [[L18 Graph Traversals]] · [[L19 Combinatorics]] · [[L20 Recurrences]] · [[L21 Linear Recurrences with Constant Coefficients]] · [[L22 Nonhomogeneous Recurrences]] · [[L23 Deterministic Finite Automata]] · [[L24 Regular Languages and the Pumping Lemma]] · [[L25 Countability and Diagonalization]] · [[L26 Computability and Reductions]] · [[L27 Final Exam Review]]
- **Concepts, graphs:** [[Graphs]] · [[Degree and the Handshake Lemma]] · [[Paths, Cycles and Connectivity]] · [[Special Graph Families]] · [[Subgraphs]] · [[Complement Graphs]] · [[Graph Isomorphism]] · [[Trees]] · [[Spanning Trees]] · [[Minimum Spanning Trees]] · [[Kruskal's Algorithm]] · [[Prim's Algorithm]] · [[Breadth-First Search]] · [[Depth-First Search]] · [[Proving Algorithms Correct]]
- **Concepts, counting and recurrences:** [[Counting]] · [[Counting Trees]] · [[Sum and Product Rules]] · [[Permutations]] · [[Combinations]] · [[Permutations with Repetition]] · [[Stars and Bars]] · [[Inclusion-Exclusion]] · [[Recurrences]] · [[Solving Recurrences by Unrolling]] · [[Linear Recurrences with Constant Coefficients]] · [[Characteristic Equation]] · [[Nonhomogeneous Recurrences]]
- **Concepts, machines:** [[Finite Automata]] · [[Deterministic Finite Automata]] · [[Regular Languages]] · [[Pumping Lemma]] · [[Countability]] · [[Diagonalization]] · [[Computability]] · [[Halting Problem]] · [[Problem Reductions]]
- **Homework:** [[HW6 Walkthrough]] · [[HW7 Walkthrough]] · [[Homework Hub]] · [[Grader Insights]]
- **Practice:** [[Practice Final Walkthrough]] (official) · [[Practice Final Exam]] (mock) · [[Exam Question Bank]] (Q45-Q83) · [[Module Quizzes]] (quizzes 6-8) · [[Exam Intelligence]]

## Sources

- CS 810-B L26 slide 14: final exam date, time, double-sided notes page, practice final announced for Canvas.
- CS 810-B L27 Final Exam Review slides: skills list and "NO COMPUTABILITY" (slide 2), worked exercises per skill, logistics (slide 27).
- CS 810-B Practice Final, Fall 2026, with sample solution and review-session notes: format, timing and rubric splits.
- CS 810-B L13-L26 slides (plain, short and marked): definitions, theorems, proof strategies and exercises; L23 "Not on the exam: the Master Theorem".
- CS 810-B L12 and the practice midterm (question types and rubric shapes); HW6 and HW7 statements (topic coverage only).
- Rosen 8th ed., §6.1, §6.3, §6.5, §8.1-8.2, §8.5, §10.1-10.4, §11.1, §11.4-11.5, §13.3-13.5, plus the first-half sections.

## Related

- [[Practice Final Walkthrough]] · [[Practice Final Exam]] · [[L27 Final Exam Review]] · [[Exam Question Bank]] · [[Module Quizzes]] · [[Exam Intelligence]]
- [[Midterm Review Pack]] · [[Proof Techniques Toolkit]] · [[Misconception Catalog]] · [[Notation and Formula Sheet]]
- [[Notes Sheet Guide]] · [[Study Plan]] · [[Course Map]]
