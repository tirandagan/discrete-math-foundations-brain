---
type: "lecture"
title: "L27 Final Exam Review"
domain: "Logic, proofs and foundational discrete mathematics (Stevens CS 810-B, Rosen 8th ed.)"
status: "evergreen"
created: "2026-12-17"
updated: "2026-12-17"
module: 8
lecture: 27
rosen: "6.1, 6.3, 6.5, 8.2, 8.5, 10.2, 10.3, 11.1, 11.4, 11.5, 13.3, 13.4"
tags:
  - "domain/logic-proofs-and-foundational-discrete-mathematics-at-the-gradua"
  - "type/lecture"
  - "confidence/evidence-based"
  - "module/8"
  - "topic/final-exam"
confidence: "evidence-based"
related:
  - "[[Practice Final Walkthrough]]"
  - "[[Practice Final Exam]]"
  - "[[Final Exam Review Pack]]"
  - "[[Exam Intelligence]]"
  - "[[L26 Computability and Reductions]]"
  - "[[L12 Midterm Review]]"
  - "[[Graphs]]"
  - "[[Counting]]"
source_urls:
  - "https://www.mheducation.com/highered/product/discrete-mathematics-applications-rosen/M9781259676512.html"
  - "https://scholarlycommons.pacific.edu/euler-works/53/"
---

# L27 Final Exam Review

**The last lecture turns the second half of the course into a checklist: seven skills the final exam tests, and one topic it does not.** L27 is a survey, not new material. It lists the skills (slide 2), reviews the definitions behind each one, and works an exercise per skill. This note does the same and points each skill at the lecture that teaches it and the practice question that tests it.

> [!abstract] At a glance
> - **Graph theory:** (1) prove graph properties, including trees; (2) prove whether graphs are isomorphic; (3) use BFS or DFS to compute graph properties; (4) find an MST with Prim or Kruskal.
> - **Combinatorics:** (5) count objects with the basic principles; (6) solve linear recurrences with constant coefficients.
> - **Automata theory:** (7) prove whether a language is regular. Slide 2 then says **"NO COMPUTABILITY"**: decidability, reductions and the halting problem ([[L26 Computability and Reductions]]) are off the final. Countability and diagonalization ([[L25 Countability and Diagonalization]]) are not on the list either.
> - Logistics on slide 27: final exam **4:15-6:15 pm, Tuesday, December 15, 2026, Burchard 430**, one page of prepared notes (double-sided); optional review session Monday, December 14, 11 am. L26 had announced 4:30 pm, and the practice final's cover says 150 minutes; the slides are the later source.
> - Rosen §6.1-6.5, §8.2, §8.5, §10.2-10.3, §11.1, §11.4-11.5, §13.3-13.4. Builds on: [[L13 Graph Theory]] to [[L24 Regular Languages and the Pumping Lemma]]. Unlocks: the [[Practice Final Walkthrough]].

## The story

The largest block on the list, graph theory, traces back to a single question: could a walk through Königsberg cross each of its seven bridges exactly once? Euler's 1736 answer ([E53](https://scholarlycommons.pacific.edu/euler-works/53/)) replaced the map with points and lines and argued from degrees alone, which is exactly the move skill 1 asks for: turn a claim about a structure into a claim about degrees, paths or cycles, and prove it. The rest of the list follows the course's second half in order, from graphs to counting to machines, and stops one lecture before the end of the syllabus.

## Picture it

![[L27-final-skills-map.svg]]
*Notice: the official practice final tests skills 1, 2, 4, 6 and 7. BFS/DFS and counting did not appear on it, but they are on the list.*

## Core ideas

### Skill 1: proving graph properties

> [!definition] The vocabulary on slide 3
> Adjacent, incident, degree, neighbourhood, subgraph, induced subgraph, walk, path (no repeated vertices), cycle, connected, component, distance (shortest path length), diameter (largest distance). **Handshake lemma:** in any simple graph, $\sum_v \deg(v) = 2|E|$.

> [!example] Can these degree sequences exist? (slide 4)
> 1. $3, 2, 1$: **no**. With 3 vertices a vertex can have at most 2 neighbours.
> 2. $3, 3, 2, 2, 1, 1$: **yes** (brain-authored; the slide leaves 2 to 4 blank). Label the vertices $a$ to $f$ in that order; take edges $ab, ac, ad, bc, bd, ef$.
> 3. $3, 3, 3, 2, 2, 2, 1, 1, 1$: **yes**, for example $ab, ac, ad, bc, be, cf, df, eg, hi$.
> 4. $4, 3, 3, 2, 2, 2, 2, 1, 1$: **yes**, for example $ab, ac, ad, ae, bc, bf, cg, dg, ef, hi$.
>
> All four answers were checked with the Havel-Hakimi test by script. An even degree sum is necessary but not sufficient: $5, 5, 4, 3, 2, 1$ sums to 20 and still fails ([[Practice Final Exam]] Q5c).

> [!theorem] Tree facts (slide 6)
> A **tree** is a connected, acyclic graph. Every tree with at least 2 vertices has at least 2 leaves, and removing a leaf leaves a tree; a tree on $n$ vertices has $n - 1$ edges; any two vertices of a tree are joined by exactly one path. See [[Trees]].

> [!example] A tree identity (slides 7-9)
> Let $\deg_2(v)$ be the number of vertices at distance exactly 2 from $v$. For a tree $T = (V, E)$:
> $$\sum_{v \in V} \deg_2(v) = 2 - 2|V| + \sum_{v \in V} \deg(v)^2.$$
> **The lecture's proof** is induction on $|V|$: remove a leaf $u$ with neighbour $x$. In $T$, $u$ is at distance 2 from the other $\deg(x) - 1$ neighbours of $x$ and they from $u$, which adds $2\deg(x) - 2$ to the left side; on the right, only the terms for $u$ and $x$ change, and they add exactly the same amount.
> **A shorter count** (brain-authored): each vertex $v$ is the middle of $\binom{\deg v}{2}$ paths of length 2. In a tree, the ends of such a path are at distance exactly 2 (a shortcut edge would close a triangle), and each pair at distance 2 has exactly one middle vertex (paths are unique). So $\sum_v \deg_2(v) = 2\sum_v \binom{\deg v}{2} = \sum_v \deg(v)^2 - \sum_v \deg(v) = \sum_v \deg(v)^2 - 2(|V| - 1)$. A script confirmed the identity on every labelled tree with up to 7 vertices.

### Skill 2: isomorphic or not

> [!definition] Isomorphism (slide 10)
> $G_1 \cong G_2$ iff there is a bijection $f: V_1 \to V_2$ that preserves edges in both directions: $uv \in E_1 \iff f(u)f(v) \in E_2$. Isomorphic graphs share every structural property: degrees, distances, cycles, planarity.

To prove two graphs **are** isomorphic, give the bijection as a table and check the edges. To prove they are **not**, find one invariant that differs. The slide 11 exercise is a model: degree sequences match, so look one level deeper. In $G$ the neighbours of each degree-4 vertex form a path, while in the non-isomorphic candidate one degree-4 vertex has a neighbour adjacent to none of its other neighbours. See [[Graph Isomorphism]] and [[Practice Final Walkthrough]] Q4 for an isomorphism proof by contradiction.

### Skill 3: BFS and DFS

> [!definition] Traversals (slide 13)
> **DFS** (stack or recursion) goes as deep as possible before backtracking; its non-tree edges are all **back edges**, which makes it good for finding cycles. **BFS** (queue) explores level by level; its non-tree edges are all **cross edges** between the same or adjacent levels, which makes it good for unweighted distances.

> [!example] Counting shortest paths with BFS (slides 14-16)
> Let $sp(u, v)$ be the number of shortest paths from $u$ to $v$. In the BFS tree from $u$, with $v$ on level $k$, parent $P$ and cross-edge neighbours $C$: $sp(u, u) = 1$, and otherwise $sp(u, v) = sp(u, P) + \sum_{x \in C \cap L_{k-1}} sp(u, x)$. **Why:** a shortest path to $v$ is a shortest path to some neighbour of $v$ on level $k - 1$, followed by $v$; those neighbours are exactly the parent plus the cross-edge neighbours on level $k - 1$. Induction on the distance $d(u, v)$ makes this a proof. See [[Breadth-First Search]].

> [!exam] What Hendrix said about this proof (review session)
> - **The idea:** in a BFS tree the level of a vertex is its distance from the root. With no cross edges there is exactly one shortest path to every vertex. A cross edge within one level adds no shortest path; a cross edge from the level above does. So a shortest path to $v$ on level $k$ ends with a step from $v$'s parent or from a cross-edge neighbour on level $k - 1$.
> - **Induction is not required.** "You could probably prove this without induction, as long as you're explaining how you're counting these things and why it's always going to equal this expression." The step barely needs the inductive hypothesis, and stepping through the levels in order is acceptable reasoning.
> - **At a minimum, address both cases** of the definition ($u = v$, and otherwise) and say why each one holds; the base case "is really easy" but should be stated.
> - **Erratum:** the slide never defines $k$; it is $d(u, v)$, the level of $v$.

### Skill 4: minimum spanning trees

Prim grows one tree from a start vertex by always taking the cheapest edge leaving it; Kruskal sorts all edges and accepts each one that does not close a cycle. Both produce an MST ([[L17 MST Algorithms and Correctness]]). The official practice final asks you to sketch one: see [[Practice Final Walkthrough]] Q2, where the answer has weight 65. See [[Kruskal's Algorithm]] and [[Prim's Algorithm]].

### Skill 5: counting

> [!theorem] Basic principles (slide 17)
> **Sum rule** (disjoint options add), **product rule** (independent choices multiply), **subtraction rule** (remove the duplicates), **division rule** (divide by how many times each outcome is counted), **inclusion-exclusion**: $|P \cup Q| = |P| + |Q| - |P \cap Q|$, and in general alternate the signs over all intersections.

> [!example] Slide 19, rewritten
> 1. Softball teams of 10 from 10 men and 3 women, with at least one woman: count all teams and subtract the all-male one, $\binom{13}{10} - \binom{10}{10} = 286 - 1 = 285$.
> 2. Positive integers below 1,000,000 divisible by neither 4 nor 6: $999999 - \lfloor 999999/4 \rfloor - \lfloor 999999/6 \rfloor + \lfloor 999999/12 \rfloor = 999999 - 249999 - 166666 + 83333 = 666{,}667$. Note that the intersection is multiples of $\operatorname{lcm}(4, 6) = 12$, not 24.

### Skill 6: linear recurrences

> [!tip] The six-step recipe (slide 20)
> (1) Write the characteristic equation. (2) Find its roots. (3) For each root $r$ of multiplicity $x$, add $r^n(d_1 + d_2 n + \dots + d_x n^{x-1})$. (4) For a nonhomogeneous term $F(n)s^n$ with $F$ of degree $k$, add $n^m G(n) s^n$, where $m$ is the multiplicity of $s$ as a root (0 if it is not a root) and $G$ has degree $k$ with unknown coefficients. (5) Use the initial conditions, computing extra terms from the recurrence if needed. (6) Solve for the coefficients.

> [!example] Slide 22, checked
> 1. $a_n = 6a_{n-1} - 9a_{n-2}$, $a_0 = -1$, $a_1 = 0$: $(x - 3)^2$, so $a_n = (d_1 + d_2 n)3^n$ and $a_n = (n - 1)3^n$.
> 2. $b_n = 4b_{n-2}$, $b_0 = 0$, $b_1 = 4$: $x^2 - 4$, roots $\pm 2$, so $b_n = 2^n - (-2)^n$.
> 3. $c_n = 4c_{n-1} - 4c_{n-2} - 2^n$, $c_0 = 2$, $c_1 = 4$: $(x - 2)^2$, and $s = 2$ is a double root, so $c_n = (d_1 + d_2 n + e_1 n^2)2^n$ and $c_n = (4 + n - n^2)2^{n-1}$.
>
> All three were verified by script against the recurrences. **Erratum:** slide 22 writes the third characteristic equation as $x^2 - 4n + 4$; it is $x^2 - 4x + 4$.

### Skill 7: regular or not

> [!definition] DFA and the pumping lemma (slide 23)
> A DFA is $\langle \Sigma, Q, \delta, q_0, Q_{acc} \rangle$ with $\delta$ defined on **every** state-symbol pair. A language is regular iff some DFA accepts it. To show a language is **not** regular, win the pumping game: for every $p$ there is a $w \in L$ with $|w| \ge p$ such that every split $w = xyz$ with $|xy| \le p$, $|y| \ge 1$ has some $xy^iz \notin L$. See [[Pumping Lemma]].

> [!example] Slide 25: "at least two 1s and at least one 0" is regular
> Track the pair (ones seen, capped at 2; zero seen or not): six states $q_\varepsilon, q_1, q_{11}, q_0, q_{01}, q_{011}$, with $q_{011}$ accepting and absorbing. Reading 1 moves along a row, reading 0 drops from the "no zero" row to the "zero" row.

> [!example] Slide 26: ADD is not regular (brain-authored solution)
> Over $\Sigma = \{0, 1, +, =\}$, let ADD be the strings $x{=}y{+}z$ with $x$, $y$, $z$ binary and $x = y + z$. Given $p$, take $w = 1^p{=}1^p{+}0$, which is in ADD. Since $|xy| \le p$, $y = 1^k$ lies in the first block, $k \ge 1$. Pumping down gives $1^{p-k}{=}1^p{+}0$, whose left side ($2^{p-k} - 1$, or not a number at all if $k = p$) is not $2^p - 1$. So ADD is not regular.

## How it is tested

The official practice final uses this list directly: Q1 skill 7, Q2 skill 4, Q3 skill 6, Q4 skill 2 (with skill 1's vocabulary), Q5 skill 1 ([[Practice Final Walkthrough]]). Rubrics copy the midterm's language: "proof structure / proof idea / fully correct" for proofs, and "characteristic equation 5, homogeneous solution 10, nonhomogeneous form 5" for recurrences. The brain's own mock in the same format covers the two skills the official paper skipped ([[Practice Final Exam]]). For more of each type, use the [[Exam Question Bank]].

## Common mistakes

> [!warning] Common mistake: studying computability
> Slide 2 says "NO COMPUTABILITY". Time spent on reductions and the halting problem now is time not spent on graph proofs, which carry 40 of the practice final's 100 points.

> [!warning] Common mistake: trusting the degree sum alone
> An even degree sum is necessary, not sufficient. Check the largest degree against $n - 1$, and what two vertices of degree $n - 1$ force on everyone else.

> [!warning] Common mistake: dropping the multiplicity factor
> When $s$ is also a characteristic root, the particular part needs $n^m$. On a "general form" question this is the last 5 points.

> [!warning] Common mistake: inclusion-exclusion with the product instead of the lcm
> "Divisible by 4 and by 6" means divisible by 12.

> [!warning] Common mistake: a $p$-independent pumping string
> The string must be built from $p$ so that the split is forced into a block you control.

## Self-check

> [!question]- Q1. Which of the seven skills did the official practice final not test?
> **Answer.** Skill 3 (BFS/DFS) and skill 5 (counting). Both are still on the L27 list, so prepare them.

> [!question]- Q2. Can a simple graph have degree sequence $4, 4, 4, 1, 1$?
> **Answer.** No. With 5 vertices, three vertices of degree 4 are each adjacent to everyone, so every vertex has degree at least 3; the degree-1 vertices are impossible. (The degree sum, 14, is even, so parity alone does not decide it.)

> [!question]- Q3. In a BFS traversal tree, can a non-tree edge join levels 1 and 3?
> **Answer.** No. BFS non-tree edges join the same or adjacent levels. An edge from level 1 to level 3 would put the level-3 vertex at distance 2.

> [!question]- Q4. How many positive integers below 1000 are divisible by 6 or by 10?
> **Answer.** $\lfloor 999/6 \rfloor + \lfloor 999/10 \rfloor - \lfloor 999/30 \rfloor = 166 + 99 - 33 = 232$.

> [!question]- Q5. Give the general form for $a_n = 2a_{n-1} + 3a_{n-2} + n\,3^n$.
> **Answer.** $x^2 - 2x - 3 = (x - 3)(x + 1)$; $s = 3$ is a simple root and $F(n) = n$ has degree 1, so $a_n = d_1 3^n + d_2(-1)^n + n(e_0 + e_1 n)3^n$.

> [!question]- Q6. Verify the tree identity on the path $a - b - c - d$.
> **Answer.** Degrees $1, 2, 2, 1$, so $\sum \deg^2 = 10$ and the right side is $2 - 8 + 10 = 4$. Distance-2 pairs: $\{a, c\}$ and $\{b, d\}$, each counted from both ends, so the left side is $4$.

> [!question]- Q7. Why does pumping down, not up, break the official Q1 language?
> **Answer.** $y$ is a block of 1s. Adding 1s adds copies of $11$ and keeps the string in $L$; removing them drops the count of $11$ to at most the count of $01$.

## Sources

- CS 810-B L27 Final Exam Review slides, Fall 2026 (full and short versions): skills list (slide 2), graph vocabulary and handshake lemma (slide 3), degree-sequence exercises (slides 4-5), trees and the $\deg_2$ identity (slides 6-9), isomorphism (slides 10-12), traversals and the shortest-path count (slides 13-16), counting (slides 17-19), recurrences (slides 20-22), automata and the pumping lemma (slides 23-26), logistics (slide 27).
- CS 810-B L26 slides, slide 14 (the earlier announcement of 4:30 pm) and the official practice final cover (150 minutes).
- CS 810-B Optional Final Exam review session, December 14, 2026 (Teams recording transcript, read in full): the BFS proof without induction; what the notes page may hold.
- Rosen 8th ed., §6.1, §6.3, §6.5, §8.2, §8.5, §10.2, §10.3, §11.1, §11.4, §11.5, §13.3, §13.4.
- Euler (1736), the Königsberg bridges paper, E53: https://scholarlycommons.pacific.edu/euler-works/53/

## Related

- [[Practice Final Walkthrough]] · [[Practice Final Exam]] · [[Final Exam Review Pack]] · [[Exam Intelligence]]
- [[L12 Midterm Review]] · [[L26 Computability and Reductions]] · [[Course Map]]
- [[Graphs]] · [[Trees]] · [[Graph Isomorphism]] · [[Breadth-First Search]] · [[Counting]] · [[Inclusion-Exclusion]] · [[Characteristic Equation]] · [[Pumping Lemma]]
