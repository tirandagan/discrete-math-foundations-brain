---
type: "concept"
title: "Special Graph Families"
domain: "Logic, proofs and foundational discrete mathematics (Stevens CS 810-B, Rosen 8th ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
module: 6
rosen: "10.2"
tags:
  - "domain/logic-proofs-and-foundational-discrete-mathematics-at-the-gradua"
  - "type/concept"
  - "confidence/evidence-based"
  - "module/6"
  - "topic/graphs"
confidence: "evidence-based"
related:
  - "[[Graphs]]"
  - "[[L13 Graph Theory]]"
  - "[[Degree and the Handshake Lemma]]"
  - "[[Complement Graphs]]"
  - "[[Trees]]"
  - "[[Graph Isomorphism]]"
source_urls:
  - "https://www.mheducation.com/highered/product/discrete-mathematics-applications-rosen/M9781259676512.html"
---

# Special Graph Families

A handful of named families (paths $P_n$, cycles $C_n$, complete graphs $K_n$, hypercubes $Q_n$, complete bipartite graphs $K_{m,n}$, stars, and regular graphs) serve as the standard examples, counterexamples and building blocks of every graph proof in the course. Knowing their vertex counts, edge counts, degrees and diameters by heart turns many exam questions into lookups.

> [!definition] The families (CS 810-B L13, slide 9; HW6 and HW7; Rosen §10.2)
> - **Path** $P_n$: $V = [n] = \{1, \dots, n\}$, $E = \{(i, i+1) : 1 \le i < n\}$.
> - **Cycle** $C_n$ ($n \ge 3$): $P_n$ plus the edge $(1, n)$.
> - **Complete graph** $K_n$: $V = [n]$, $E = \{(u,v) : u \ne v\}$.
> - **Hypercube** $Q_n$: $V$ = binary strings of length $n$; $u \sim v$ iff they differ in exactly one bit.
> - **Bipartite graph**: $V$ splits into two sets $X, Y$ with every edge joining $X$ to $Y$. **Complete bipartite** $K_{m,n}$: $|X| = m$, $|Y| = n$, all $mn$ cross edges.
> - **Star** $K_{1,n}$: one center adjacent to $n$ leaves.
> - **$k$-regular graph**: every vertex has degree $k$ (HW6 Q2, HW7 Q3).

## Intuition

Each family pushes one parameter to an extreme. $K_n$ has every possible edge (densest, diameter 1). $P_n$ is a tree with the largest possible diameter. $C_n$ is the smallest connected graph with a cycle on $n$ vertices. $Q_n$ is the "bit-flip" graph where distance is Hamming distance. Bipartite graphs have no odd cycles. Regular graphs look the same from every vertex's point of view.

## Picture

![[L13-special-families-gallery.svg]]
*Notice: $K_{3,3}$, $Q_3$ and $C_6$ are all bipartite (two colors suffice), while $K_5$ is not; the regular ones have one degree everywhere, which makes their edge counts $kn/2$.*

## Reference table

| Family | $\lvert V\rvert$ | $\lvert E\rvert$ | $\delta$ | $\Delta$ | diam |
|---|---|---|---|---|---|
| $P_n$ ($n \ge 2$) | $n$ | $n - 1$ | 1 | 2 (for $n \ge 3$) | $n - 1$ |
| $C_n$ | $n$ | $n$ | 2 | 2 | $\lfloor n/2 \rfloor$ |
| $K_n$ | $n$ | $n(n-1)/2$ | $n - 1$ | $n - 1$ | 1 |
| $Q_n$ | $2^n$ | $n\,2^{n-1}$ | $n$ | $n$ | $n$ |
| $K_{m,n}$ ($m \le n$) | $m + n$ | $mn$ | $m$ | $n$ | 2 (if $m+n \ge 3$) |
| $K_{1,n}$ star | $n + 1$ | $n$ | 1 | $n$ | 2 ($n \ge 2$) |
| $k$-regular | $n$ | $kn/2$ | $k$ | $k$ | varies |

Regular members: $C_n$ is 2-regular, $K_n$ is $(n-1)$-regular, $Q_n$ is $n$-regular, $K_{n,n}$ is $n$-regular. Among paths, only $P_1$ (0-regular) and $P_2$ (1-regular) are regular, as HW6 notes.

## Worked example

**$Q_3$ by hand.** Vertices $000, \dots, 111$ (8 of them). Each string has 3 bits to flip, so each vertex has degree 3 and $|E| = 8 \cdot 3/2 = 12$. Distance is the number of differing bits, so $d(000, 111) = 3$ and $\operatorname{diam}(Q_3) = 3$. $Q_3$ is bipartite: put strings with an even number of 1s in $X$ and odd in $Y$; every edge flips one bit and so changes parity.

**$C_n$ is bipartite iff $n$ is even.** For even $n$, color vertices alternately. For odd $n$, walking around the cycle alternates sides, and returning to the start after an odd number of steps would put it on both sides.

## Non-example

$K_3 = C_3$ is not bipartite (odd cycle). The Petersen graph is 3-regular on 10 vertices but is none of the families above, a reminder that "regular" is a property, not a single family. A path $P_n$ with $n \ge 3$ is not regular (endpoints have degree 1, interior vertices degree 2).

## Proof template

```text
Claim: graph G belongs to family F (e.g. G is complete / is a path / is k-regular).
  1. Recall F's defining condition: ____ (e.g. every pair of distinct vertices adjacent).
  2. Let ____ be arbitrary (vertices, or a vertex for regularity).
  3. Show the condition holds for them using G's definition: ____.
Claim: G is NOT in F.
  1. Name one concrete witness violating the condition (a non-adjacent pair, a vertex of the
     wrong degree, a disconnection).
```

## Common mistakes

> [!warning] Common mistakes
> - Off-by-one with $P_n$: the subscript counts **vertices**, so $P_n$ has $n - 1$ edges (some books index by edges; the course indexes by vertices).
> - Forgetting $C_n$ needs $n \ge 3$ in a simple graph.
> - Thinking $Q_n$ has $n$ vertices; it has $2^n$.
> - Calling every graph with equal degree sums "regular"; regular means every vertex has the same degree.

## Where it appears

- [[L13 Graph Theory]] (definitions and the $K_6, P_7, C_7, Q_3$ chart), [[L14 Subgraphs and Isomorphism]] (induced subgraphs of $K_n$ and $P_n$).
- [[Complement Graphs]] and [[HW6 Walkthrough]]: $\overline{K_n}$ has no edges, $\overline{P_4} \cong P_4$, regular graphs and their complements, edge counts of $P_n$ versus $\overline{P_n}$.
- [[HW7 Walkthrough]] Q3 (which trees are regular), [[Trees]] (paths and stars are the extreme trees), [[Graph Isomorphism]] (families give quick invariants).

> [!exam] On the exam
> Expect to compute $|V|$, $|E|$, $\Delta$, $\delta$ and diameter for named families, and to use them as counterexamples ("not every induced subgraph of $P_n$ is a path"). Keep the reference table on your notes sheet. See [[Exam Question Bank]].

## Sources

- CS 810-B L13 slides 9, 14 and 15; L14 slide 5 (review); HW6 and HW7 problem statements (definitions of regular graphs), Fall 2026.
- Rosen §10.2 (complete graphs, cycles, wheels, $n$-cubes, bipartite graphs, complete bipartite graphs, regular graphs).

## Related

- [[Graphs]]
- [[L13 Graph Theory]]
- [[Degree and the Handshake Lemma]]
- [[Complement Graphs]]
- [[Trees]]
- [[Graph Isomorphism]]
- [[Subgraphs]]
- [[Misconception Catalog]]
