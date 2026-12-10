---
type: "homework"
title: "HW7 Walkthrough"
domain: "Logic, proofs and foundational discrete mathematics (Stevens CS 810-B, Rosen 8th ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
rosen: "10.3, 11.1, 11.4, 11.5, 6.1, 6.3, 6.5, 8.1, 8.2"
tags:
  - "domain/logic-proofs-and-foundational-discrete-mathematics-at-the-gradua"
  - "type/homework"
  - "confidence/practitioner"
  - "module/7"
  - "topic/graphs-counting-recurrences"
confidence: "practitioner"
related:
  - "[[Homework Hub]]"
  - "[[L15 Isomorphisms and Trees]]"
  - "[[L16 Spanning Trees and MSTs]]"
  - "[[L19 Combinatorics]]"
  - "[[L21 Linear Recurrences with Constant Coefficients]]"
  - "[[Graph Isomorphism]]"
  - "[[Trees]]"
  - "[[Minimum Spanning Trees]]"
  - "[[Stars and Bars]]"
source_urls:
  - "https://www.mheducation.com/highered/product/discrete-mathematics-applications-rosen/M9781259676512.html"
  - "https://doi.org/10.1090/S0002-9939-1956-0078686-7"
---

# HW7 Walkthrough

**HW7 is the post-midterm sampler: isomorphism and automorphisms, trees and forests, spanning-tree and MST exchange arguments, counting with trees, multinomials and stars and bars, and a recurrence you model, solve and then verify by induction.** Due 11/24/26; the handout states no choose-$k$ rule and **no official solution has been released**. Every answer below is brain-authored, and every counting answer was verified by brute force in Python. Use the hint ladders before opening a solution.

> [!abstract] At a glance
> - Q1, Q2: [[Graph Isomorphism]] (symmetry; automorphisms). Q3 to Q5: [[Trees]] and forests ($|E| = n - c$). Q6, Q7: [[Spanning Trees]], [[Minimum Spanning Trees]] (exchange argument).
> - Q8 to Q12: [[Counting Trees]], [[Permutations with Repetition]], [[Stars and Bars]], [[Combinations]]. Q13: [[Recurrences]] solved by the [[Characteristic Equation]] and checked by [[Strong Induction]].
> - Answers at a glance: Q8 **15** orderings; Q9 **13,860**; Q10 $\binom{i+j-1}{i}$; Q11 $\binom{i-1}{j-1}$; Q12 $\binom{j}{i}$; Q13 $T_0, T_1, T_2 = 1, 1, 6$, $T_n = T_{n-1} + 5T_{n-2} + 3T_{n-3}$, $T_n = \frac{3^{n+2} + (4n+7)(-1)^n}{16}$.
> - Lectures: [[L14 Subgraphs and Isomorphism]], [[L15 Isomorphisms and Trees]], [[L16 Spanning Trees and MSTs]], [[L17 MST Algorithms and Correctness]], [[L19 Combinatorics]], [[L20 Recurrences]], [[L21 Linear Recurrences with Constant Coefficients]].

---

## Q1. Graph isomorphism is symmetric

> [!hint]- Hint 1
> Write out what "$G \cong H$" means: a function, two properties.

> [!hint]- Hint 2
> A bijection has an inverse that is also a bijection.

> [!hint]- Hint 3
> To check $f^{-1}$ preserves adjacency, take $x, y \in V(H)$ and write $x = f(f^{-1}(x))$.

> [!success]- Brain-authored solution (unofficial, not instructor-verified)
> Suppose $G \cong H$ via a bijection $f : V(G) \to V(H)$ with $(u,v) \in E(G) \iff (f(u), f(v)) \in E(H)$ for all $u, v \in V(G)$. Since $f$ is a bijection, $f^{-1} : V(H) \to V(G)$ exists and is a bijection. Let $x, y \in V(H)$ and put $u = f^{-1}(x)$, $v = f^{-1}(y)$. Then $(f^{-1}(x), f^{-1}(y)) \in E(G) \iff (u,v) \in E(G) \iff (f(u), f(v)) \in E(H) \iff (x, y) \in E(H)$. So $f^{-1}$ is an isomorphism from $H$ to $G$, and $H \cong G$.

> [!question]- Exam twin: prove isomorphism is transitive.
> **Answer.** If $f : G \to H$ and $g : H \to K$ are isomorphisms, $g \circ f$ is a bijection and $(u,v) \in E(G) \iff (f(u), f(v)) \in E(H) \iff (g(f(u)), g(f(v))) \in E(K)$.

---

## Q2. For every $n \ge 2$ some $n$-vertex graph has a nontrivial automorphism

> [!hint]- Hint 1
> The handout says: no induction. Look for a graph so symmetric that any relabelling works.

> [!hint]- Hint 2
> In $K_n$ every pair of distinct vertices is adjacent. What does that make true of *every* bijection?

> [!hint]- Hint 3
> Try the bijection that swaps two vertices and fixes the rest.

> [!success]- Brain-authored solution (unofficial, not instructor-verified)
> Let $n \ge 2$ and $G = K_n$ with vertices $v_1, \dots, v_n$. Define $f$ by $f(v_1) = v_2$, $f(v_2) = v_1$ and $f(v_i) = v_i$ for $i \ge 3$. $f$ is its own inverse, so it is a bijection. For any $u, w$: $(u,w) \in E(K_n) \iff u \ne w \iff f(u) \ne f(w)$ (as $f$ is one-to-one) $\iff (f(u), f(w)) \in E(K_n)$. So $f$ is an automorphism, and it is nontrivial because $f(v_1) = v_2 \ne v_1$. (The edgeless graph on $n$ vertices works the same way; $n \ge 2$ is needed to have two vertices to swap.)

> [!question]- Exam twin: how many automorphisms does $P_4$ have?
> **Answer.** Two: the identity and the reversal $a \leftrightarrow d$, $b \leftrightarrow c$ (an automorphism must send the two leaves to leaves and preserve the path order).

---

## Q3. The only regular trees are $P_1$ and $P_2$

> [!hint]- Hint 1
> A tree on $n$ vertices has $n - 1$ edges. What does the handshake lemma say about a $k$-regular graph?

> [!hint]- Hint 2
> Equate: $nk = 2(n - 1)$.

> [!hint]- Hint 3
> Solve for $k$: $k = 2 - \frac{2}{n}$ must be an integer. Do not forget the easy direction (that $P_1$, $P_2$ are regular trees).

> [!success]- Brain-authored solution (unofficial, not instructor-verified)
> $P_1$ (one vertex, degree 0) and $P_2$ (two vertices, degree 1) are trees and are regular. Conversely, let $T$ be a $k$-regular tree on $n$ vertices. A tree has $n - 1$ edges, so by the [[Degree and the Handshake Lemma|handshake lemma]] $nk = 2(n-1)$, i.e. $k = 2 - \frac{2}{n}$. Since $k$ is an integer, $n \mid 2$, so $n = 1$ or $n = 2$. The only tree on one vertex is $P_1$ and the only tree on two vertices is $P_2$. (Alternative: every tree with $n \ge 2$ has a leaf, so $k = 1$; then $n = 2n - 2$ gives $n = 2$.)

> [!question]- Exam twin: prove a tree with $n \ge 2$ vertices has at least two leaves.
> **Answer.** Degrees sum to $2n - 2$; if at most one vertex had degree 1 (and none degree 0, since the tree is connected), the sum would be at least $1 + 2(n-1) = 2n - 1$.

---

## Q4. A forest with $c$ components has $n - c$ edges

> [!hint]- Hint 1
> Each component of a forest is a tree.

> [!hint]- Hint 2
> If component $i$ has $n_i$ vertices, how many edges does it have?

> [!hint]- Hint 3
> Sum over components, or induct on $c$ (the handout's "for all $c \ge 1$" suggests induction).

> [!success]- Brain-authored solution (unofficial, not instructor-verified)
> Induction on $c$. *Base $c = 1$:* a forest with one component is connected and acyclic, i.e. a tree, so it has $n - 1$ edges. *Step:* suppose every forest with $k$ components has (vertices $- \,k$) edges, for some $k \ge 1$, and let $F$ be a forest with $n$ vertices and $k + 1$ components. Pick one component $T$, a tree with $m$ vertices and $m - 1$ edges. Removing $T$ leaves a forest $F'$ with $n - m$ vertices and $k$ components, so by the IH it has $n - m - k$ edges. No edge joins $T$ to $F'$ (they are different components), so $|E(F)| = (m - 1) + (n - m - k) = n - (k + 1)$. By induction the claim holds for all $c \ge 1$. (Direct version: $\sum_{i=1}^{c} (n_i - 1) = n - c$.)

> [!question]- Exam twin: a forest has 40 vertices and 33 edges. How many trees does it contain?
> **Answer.** $c = n - |E| = 7$.

---

## Q5. A forest with $n - c$ edges has exactly $c$ components

> [!hint]- Hint 1
> This is the converse of Q4. Name the actual number of components.

> [!hint]- Hint 2
> Apply Q4 to the actual number $c'$ and compare the two edge counts.

> [!success]- Brain-authored solution (unofficial, not instructor-verified)
> Let $F$ be a forest on $n$ vertices with $n - c$ edges, and let $c'$ be its number of components ($c' \ge 1$). By Q4, $F$ has $n - c'$ edges. So $n - c = n - c'$, giving $c' = c$.

> [!question]- Exam twin: prove an acyclic graph with $n$ vertices and $n - 1$ edges is a tree.
> **Answer.** It is a forest with $n - 1$ edges, so by Q5 it has exactly 1 component: connected and acyclic.

---

## Q6. An edge on no cycle lies in every spanning tree

> [!hint]- Hint 1
> Argue by contradiction: suppose some spanning tree $T$ misses $(u,v)$.

> [!hint]- Hint 2
> $T$ spans $G$ and is connected. What does $T$ contain between $u$ and $v$?

> [!hint]- Hint 3
> That path plus the edge $(u,v)$ is a closed walk in $G$. Is it a cycle?

> [!success]- Brain-authored solution (unofficial, not instructor-verified)
> Suppose, for contradiction, that some spanning tree $T$ of $G$ does not contain $e = (u,v)$. $T$ is connected and contains every vertex, so it has a simple path $u = x_0, x_1, \dots, x_m = v$. This path does not use $e$, and since the graph is simple and $e \notin T$, $m \ge 2$. Adding $e$ closes the path into the cycle $u, x_1, \dots, x_{m-1}, v, u$ in $G$, which contains $e$. This contradicts the assumption that $e$ lies on no cycle. $\Rightarrow\Leftarrow$ So every spanning tree contains $e$.

> [!question]- Exam twin: prove that if $e$ lies on a cycle of connected $G$, then $G - e$ is still connected.
> **Answer.** Any walk using $e = (u,v)$ can detour around the rest of the cycle from $u$ to $v$.

---

## Q7. Some MST contains $e_v$, a minimum-weight edge at $v$

> [!hint]- Hint 1
> Start from any MST $T$. If $e_v \in T$ you are done. Otherwise add $e_v$ to $T$.

> [!hint]- Hint 2
> $T + e_v$ contains exactly one cycle, and that cycle passes through $v$.

> [!hint]- Hint 3
> The cycle uses a second edge $e'$ at $v$. Compare $w(e_v)$ and $w(e')$, then swap.

> [!hint]- Hint 4
> Check that $T + e_v - e'$ is a spanning tree and that its weight is at most $w(T)$.

> [!success]- Brain-authored solution (unofficial, not instructor-verified)
> Let $T$ be an MST of $G$ and $e_v = (v, w)$. If $e_v \in T$, done. Otherwise $T$ contains a unique path from $v$ to $w$; let $e' = (v, x)$ be its first edge. Then $e' \ne e_v$ (since $e_v \notin T$) and $e'$ is incident on $v$, so $w(e_v) \le w(e')$ by the choice of $e_v$. The path plus $e_v$ forms a cycle containing $e'$. Let $T' = T + e_v - e'$. Removing an edge of the only cycle in $T + e_v$ keeps it connected, and $T'$ has $n - 1$ edges, so $T'$ is a spanning tree. Its weight is $w(T) + w(e_v) - w(e') \le w(T)$; since $T$ is minimum, equality holds and $T'$ is an MST containing $e_v$.
>
> *Remark on the handout's hint.* The contraction $G \cdot (u,v)$ suggests a second route (Borůvka style): contract $e_v$, take an MST of the contracted graph, and expand; one must then argue that weights and spanning-ness transfer. The exchange argument above is shorter and is the pattern of [[L17 MST Algorithms and Correctness]] ([[Proving Algorithms Correct]]).

> [!question]- Exam twin: if all edge weights are distinct, prove every minimum-weight edge at $v$ is in **every** MST.
> **Answer.** If an MST $T$ missed $e_v$, the swap above gives $w(T') = w(T) + w(e_v) - w(e') < w(T)$ (strict, as weights are distinct), contradicting minimality.

---

## Q8. Counting tree: ordered ways to pay 30 cents with nickels, dimes and quarters

![[HW7-counting-tree-30c.svg]]
*Notice: each root-to-leaf path is one ordered payment; branches end exactly when the amount owed reaches 0, and the subtree under each node depends only on the amount still owed.*

> [!hint]- Hint 1
> Root = 30 cents owed. Each child = which coin is inserted next (only coins that do not overshoot).

> [!hint]- Hint 2
> Label each node by the amount still owed; a node labelled 0 is a leaf (complete payment).

> [!hint]- Hint 3
> Count with $f(m) = f(m - 5) + f(m - 10) + f(m - 25)$, $f(0) = 1$, $f(\text{negative}) = 0$.

> [!success]- Brain-authored solution (unofficial, not instructor-verified)
> The tree above has **15 leaves**. Via the recursion: $f(5) = 1$, $f(10) = 2$, $f(15) = 3$, $f(20) = 5$, $f(25) = f(20) + f(15) + f(0) = 9$, $f(30) = f(25) + f(20) + f(5) = 9 + 5 + 1 = 15$. The 15 sequences: QN, NQ; DDD; the 6 arrangements of NNDD; the 5 arrangements of NNNND; NNNNNN. Python enumeration of all ordered coin sequences summing to 30 confirms 15.

> [!question]- Exam twin: how many ordered ways to pay 20 cents with nickels and dimes?
> **Answer.** Compositions of 4 into parts 1 and 2: $F_5 = 5$ (DD, DNN, NDN, NND, NNNN).

---

## Q9. Orders of inserting 6 quarters, 4 dimes, 2 nickels

> [!hint]- Hint 1
> Coins of the same type are interchangeable; only the sequence of types matters.

> [!hint]- Hint 2
> Choose which of the 12 slots hold quarters, then which of the remaining hold dimes.

> [!success]- Brain-authored solution (unofficial, not instructor-verified)
> This is a [[Permutations with Repetition|permutation with repetition]]: $\binom{12}{6}\binom{6}{4}\binom{2}{2} = 924 \cdot 15 \cdot 1 = 13{,}860$, equivalently $\frac{12!}{6!\,4!\,2!} = 13{,}860$. (Confirmed by a dynamic-programming count of distinct sequences.)

> [!question]- Exam twin: how many distinct arrangements of the letters of MISSISSIPPI?
> **Answer.** $\frac{11!}{1!\,4!\,4!\,2!} = 34{,}650$.

---

## Q10 to Q12. Nondecreasing functions $f : [i] \to [j]$

![[HW7-stars-and-bars.svg]]
*Notice: the function is fully recorded by how many inputs land on each output, which is exactly a row of $i$ stars cut by $j - 1$ bars; onto means no empty bin, one-to-one means at most one star per bin.*

> [!hint]- Hint 1 (Q10)
> List the nondecreasing $f : [5] \to [3]$ by their value sequences, like $(1,1,2,3,3)$. What information determines the sequence?

> [!hint]- Hint 2 (Q10)
> Only the counts $c_1, \dots, c_j \ge 0$ of inputs mapped to each output matter, with $c_1 + \dots + c_j = i$.

> [!hint]- Hint 3 (Q11)
> Onto means every $c_k \ge 1$. Subtract 1 from each.

> [!hint]- Hint 4 (Q12)
> A nondecreasing one-to-one function is strictly increasing. It is determined by its image.

> [!success]- Brain-authored solution (unofficial, not instructor-verified)
> **Q10.** A nondecreasing $f$ lists its values in sorted order, so it is determined by the counts $c_k = |f^{-1}(k)|$, and any nonnegative counts summing to $i$ give a nondecreasing $f$ (write $c_1$ ones, then $c_2$ twos, and so on). This bijection to solutions of $c_1 + \dots + c_j = i$ gives, by [[Stars and Bars]], $\binom{i + j - 1}{j - 1} = \binom{i + j - 1}{i}$ functions. For $[5] \to [3]$: $\binom{7}{5} = 21$.
>
> **Q11.** Onto means every $c_k \ge 1$. Setting $c_k' = c_k - 1 \ge 0$ gives $c_1' + \dots + c_j' = i - j$, so there are $\binom{i - 1}{j - 1}$ onto nondecreasing functions (0 when $i < j$). For $[5] \to [3]$: $\binom{4}{2} = 6$.
>
> **Q12.** One-to-one means every $c_k \le 1$, i.e. $f$ is strictly increasing and is determined by its image, an $i$-element subset of $[j]$ (any such subset, listed in increasing order, gives one). So there are $\binom{j}{i}$ (0 when $i > j$). For $[5] \to [3]$: 0; for $[3] \to [5]$: 10.
>
> All three formulas match a brute-force enumeration of nondecreasing functions for every $1 \le i, j \le 6$.

> [!question]- Exam twin: how many solutions in nonnegative integers to $a + b + c + d = 10$? With every variable at least 2?
> **Answer.** $\binom{13}{3} = 286$; with each $\ge 2$, substitute to get sum 2: $\binom{5}{3} = 10$.

---

## Q13. Sillyland tokens: 1 white (value 1), 5 colors (value 2), 3 metals (value 3)

> [!hint]- Hint 1 (a)
> Cost 0: the empty payment. Cost 2: two whites, or one of the five 2-tokens.

> [!hint]- Hint 2 (b)
> Classify payments of $n$ by the **last** token: value 1 (1 kind), value 2 (5 kinds), value 3 (3 kinds).

> [!hint]- Hint 3 (c)
> Characteristic polynomial $r^3 - r^2 - 5r - 3$. Try $r = -1$ and $r = 3$; one root is repeated.

> [!hint]- Hint 4 (d)
> Strong induction with three base cases ($n = 0, 1, 2$); split the algebra into the $3^n$ part and the $(-1)^n$ part.

> [!success]- Brain-authored solution (unofficial, not instructor-verified)
> **(a)** $T_0 = 1$ (pay nothing), $T_1 = 1$ (one white), $T_2 = 6$ (white-white, or any of 5 two-tokens).
>
> **(b)** If the last token is worth 1, the rest is a payment of $n - 1$; worth 2 (5 choices), the rest pays $n - 2$; worth 3 (3 choices), the rest pays $n - 3$. By the sum and product rules,
> $$T_n = T_{n-1} + 5T_{n-2} + 3T_{n-3} \quad (n \ge 3),\qquad T_0 = 1,\ T_1 = 1,\ T_2 = 6.$$
> (Equivalently for $n \ge 1$ with $T_m = 0$ for $m < 0$.) Next values: 14, 47, 135, 412, 1228.
>
> **(c)** Characteristic equation $r^3 - r^2 - 5r - 3 = (r - 3)(r + 1)^2 = 0$, roots $3$ and $-1$ (double). So $T_n = A\,3^n + (B + Cn)(-1)^n$. From $T_0 = 1$: $A + B = 1$. From $T_1 = 1$: $3A - B - C = 1$. From $T_2 = 6$: $9A + B + 2C = 6$. Solving: $A = \frac{9}{16}$, $B = \frac{7}{16}$, $C = \frac14$:
> $$T_n = \frac{3^{n+2} + (4n + 7)(-1)^n}{16}.$$
>
> **(d)** *Bases:* $n = 0$: $(9 + 7)/16 = 1$. $n = 1$: $(27 - 11)/16 = 1$. $n = 2$: $(81 + 15)/16 = 6$. *Step:* suppose the formula holds for all $0 \le m \le k$, for some $k \ge 2$. Then
> $$16\,T_{k+1} = 16(T_k + 5T_{k-1} + 3T_{k-2}) = \big(3^{k+2} + 5 \cdot 3^{k+1} + 3 \cdot 3^{k}\big) + (-1)^k\big[(4k + 7) - 5(4k + 3) + 3(4k - 1)\big].$$
> The first bracket is $3^k(9 + 15 + 3) = 3^{k+3}$. The second is $(-1)^k(-4k - 11) = (-1)^{k+1}\big(4(k+1) + 7\big)$. So $T_{k+1} = \frac{3^{(k+1)+2} + (4(k+1) + 7)(-1)^{k+1}}{16}$, and the formula holds for all $n \ge 0$ by strong induction. (Numerically checked against the recurrence and a brute-force count of ordered token sequences for $n \le 40$.)

> [!question]- Exam twin: tiles of length 1 (2 colors) and length 2 (3 colors) cover a $1 \times n$ strip. Find and solve the recurrence.
> **Answer.** $a_n = 2a_{n-1} + 3a_{n-2}$, $a_0 = 1$, $a_1 = 2$. Roots $3, -1$: $a_n = \frac{3^{n+1} + (-1)^n}{4}$ (check: $a_2 = 7 = 4 + 3$).

## Common mistakes (predicted)

> [!warning] Where HW7-style answers go wrong
> - Q1: proving only that $f^{-1}$ is a bijection, not that it preserves adjacency in both directions.
> - Q7: swapping out an edge that is not on the cycle (the result may be disconnected).
> - Q8 and Q9: mixing up "order matters" (sequences) with "how many of each coin" (multisets).
> - Q10: using $\binom{i+j-1}{j}$ instead of $\binom{i+j-1}{j-1}$; test on $[1] \to [j]$, which must give $j$.
> - Q13: forgetting the repeated root needs the $n(-1)^n$ term, or using only one base case for a third-order recurrence.

## Sources

- CS 810-B HW7 handout, due 11/24/26 (no released solution; all solutions here are brain-authored and unverified by the instructor).
- CS 810-B L14 to L17 (isomorphism, trees, spanning trees, MSTs), L19 (combinatorics), L20 to L21 (recurrences) slides.
- Rosen §10.3, §11.1, §11.4, §11.5, §6.1, §6.3, §6.5, §8.1, §8.2. Kruskal (1956) for the MST context.
- Python brute force: coin sequences for 30 cents, multiset orderings, nondecreasing functions for $i, j \le 6$, Sillyland recurrence vs direct enumeration.

## Related

[[Homework Hub]] · [[HW6 Walkthrough]] · [[HW5 Walkthrough]] · [[Grader Insights]] · [[Exam Intelligence]] · [[Exam Question Bank]] · [[Practice Final Exam]] · [[Final Exam Review Pack]] · [[Misconception Catalog]] · [[Counting]] · [[Nonhomogeneous Recurrences]]
