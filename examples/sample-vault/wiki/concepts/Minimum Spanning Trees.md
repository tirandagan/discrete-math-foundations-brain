---
type: "concept"
title: "Minimum Spanning Trees"
domain: "Logic, proofs and foundational discrete mathematics (Stevens CS 810-B, Rosen 8th ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
module: 6
rosen: "11.5"
tags:
  - "domain/logic-proofs-and-foundational-discrete-mathematics-at-the-gradua"
  - "type/concept"
  - "confidence/evidence-based"
  - "module/6"
  - "topic/graphs"
  - "homework/hw7"
confidence: "evidence-based"
related:
  - "[[Spanning Trees]]"
  - "[[Kruskal's Algorithm]]"
  - "[[Prim's Algorithm]]"
  - "[[L16 Spanning Trees and MSTs]]"
  - "[[L17 MST Algorithms and Correctness]]"
  - "[[Proving Algorithms Correct]]"
source_urls:
  - "https://www.mheducation.com/highered/product/discrete-mathematics-applications-rosen/M9781259676512.html"
  - "https://doi.org/10.1090/S0002-9939-1956-0078686-7"
  - "https://doi.org/10.1002/j.1538-7305.1957.tb01515.x"
---

# Minimum Spanning Trees

A **minimum spanning tree** (MST) of a connected weighted graph is a spanning tree whose total edge weight is as small as possible: the cheapest way to connect every vertex. Two structural facts explain why greedy algorithms find one: the **cut property** (the lightest edge crossing any split of the vertices belongs to some MST) and the **cycle property** (the strictly heaviest edge on any cycle belongs to no MST).

> [!definition] Minimum spanning tree (CS 810-B L16, slide 12; Rosen §11.5)
> Let $G = (V, E, w)$ be connected with edge weights $w: E \to \mathbb{R}$. For a spanning tree $T$, $w(T) = \sum_{e \in E(T)} w(e)$. $T$ is a **minimum spanning tree** if $w(T) \le w(T')$ for every spanning tree $T'$ of $G$.

## Intuition

You want the cheapest network that reaches everyone (the lecture's power-company example). With positive costs the cheapest connected network can never contain a loop, since dropping the priciest cable on the loop would keep everyone connected for less, so the answer is a spanning tree. Among spanning trees, the cut and cycle properties say which edges are always safe to buy and which are never needed.

## Picture

![[L16-mst-power-grid.svg]]
*Notice: the teal network reaches the plant and all 7 customers with $8 - 1 = 7$ cables and no cycle, for a total of 31; expensive routes such as $c\text{-}e$ (12) and $e\text{-}f$ (13) are never built.*

![[L16-cut-property.svg]]
*Notice: of the three amber edges crossing from $S = \{A, B, C\}$ to $\{D, E, F\}$ (weights 5, 8, 10), the lightest, $B\text{-}D$, is in the MST; the side panel shows why swapping it in never makes a tree heavier.*

## The two properties

> [!theorem] Cut property
> Let $S$ be a nonempty proper subset of $V$, and let $e$ be an edge of minimum weight among the edges with one endpoint in $S$ and one in $V - S$. Then some MST contains $e$. (If $e$ is the *unique* lightest crossing edge, every MST contains it.)

*Proof (exchange argument).* Let $M$ be any MST. If $e \in M$, done. Otherwise, write $e = (x, y)$ with $x \in S$, $y \notin S$. $M$ contains a unique $(x,y)$-path; since it starts in $S$ and ends outside, some edge $e'$ on it crosses the cut. By the choice of $e$, $w(e) \le w(e')$. The graph $M' = M - e' + e$ is connected (removing $e'$ splits $M$ into two pieces, one containing $x$ and the other $y$, and $e$ rejoins them) and has $n - 1$ edges, so it is a spanning tree with $w(M') = w(M) - w(e') + w(e) \le w(M)$. Thus $M'$ is an MST containing $e$. $\blacksquare$

> [!theorem] Cycle property
> If $e$ is the strictly heaviest edge on some cycle $C$ of $G$, then no MST contains $e$.

*Proof sketch.* If an MST $M$ contained $e$, removing $e$ splits $M$ into two pieces; the rest of $C$ is a path between $e$'s endpoints, so some other edge $f$ of $C$ crosses between the pieces. $M - e + f$ is a spanning tree that is strictly lighter, contradicting minimality.

Consequences: with **distinct** weights the MST is unique. Prim's algorithm applies the cut property with $S$ = the current tree; Kruskal's applies it with $S$ = the component containing one endpoint of the accepted edge ([[Prim's Algorithm]], [[Kruskal's Algorithm]]). The course's own correctness proofs (L17) inline this exchange inside a "maximum counterexample".

## Worked example

Graph: $AB\,4$, $AC\,2$, $BC\,1$, $BD\,5$, $CD\,8$, $CE\,10$, $DE\,2$, $DF\,6$, $EF\,3$.
- **Cycle property** removes $AB$ (heaviest on $A, B, C$), $DF$ (heaviest on $D, E, F$), $CD$ (heaviest on $B, C, D$) and $CE$ (heaviest on $B, C, D, E$, weights 1, 5, 2, 10).
- The remaining five edges $BC, AC, DE, EF, BD$ form a spanning tree of weight 13, so it is the (unique) MST.
- **Cut property check:** for $S = \{A, B\}$ the crossing edges are $AC\,2$, $BC\,1$, $BD\,5$, and the lightest, $BC$, is in the tree; for $S = \{A, B, C\}$ it is $BD\,5$. Both are in the MST.

HW7 Q7 asks you to prove that the lightest edge incident on a vertex is in some MST, and its hint suggests an edge contraction. You may find it instructive to compare that route with an exchange argument like the one above; see [[HW7 Walkthrough]].

## Non-example

A shortest-path tree is not an MST. In a triangle with $AB = 2$, $BC = 2$, $AC = 3$, the shortest paths from $A$ use $AB$ and $AC$ (weight 5), while the MST is $AB, BC$ (weight 4). Minimizing total weight is a different goal from minimizing distances from one root.

## Proof template (exchange argument)

```text
Claim: some optimal tree contains edge e (or: the algorithm's tree T is optimal).
  1. Let M be an MST [with the most edges in common with T].
  2. If e in M, done. Otherwise M + e contains exactly one cycle C.
  3. Find e' on C (crossing the relevant cut / not in T) with w(e') >= w(e). Justify by ____.
  4. M' = M + e - e' is a spanning tree: connected (e' was on the only cycle) and n - 1 edges.
  5. w(M') = w(M) + w(e) - w(e') <= w(M), so M' is an MST containing e
     [and sharing more edges with T: contradiction with the choice of M].
```

## Common mistakes

> [!warning] Common mistakes
> - Saying "the MST" when weights tie; there may be several.
> - In an exchange, removing an edge that does not lie on the cycle created by $e$ (the result may be disconnected).
> - Applying the cycle property to an edge that is only tied for heaviest; then it may still be in some MST.
> - Confusing MSTs with shortest-path trees (see the non-example).

## Where it appears

- [[L16 Spanning Trees and MSTs]] (definition, motivation), [[L17 MST Algorithms and Correctness]] (algorithms and proofs), [[L18 Graph Traversals]] (review).
- [[HW7 Walkthrough]] Q7; [[Proving Algorithms Correct]] (exchange arguments in general).

> [!exam] On the exam
> Expect to compute an MST and its weight, or to justify why a given edge must or cannot be in an MST. A one-sentence citation of the cut or cycle property, with the cut or cycle named, is the efficient justification. See [[Exam Question Bank]] and [[Final Exam Review Pack]].

## Sources

- CS 810-B L16 slide 12, L17 slides 4 to 14 (Fall 2026).
- Rosen §11.5 (minimum spanning trees, Prim's and Kruskal's algorithms).
- Kruskal 1956, [doi:10.1090/S0002-9939-1956-0078686-7](https://doi.org/10.1090/S0002-9939-1956-0078686-7); Prim 1957, [doi:10.1002/j.1538-7305.1957.tb01515.x](https://doi.org/10.1002/j.1538-7305.1957.tb01515.x).

## Related

- [[Spanning Trees]]
- [[Trees]]
- [[Kruskal's Algorithm]]
- [[Prim's Algorithm]]
- [[Proving Algorithms Correct]]
- [[L16 Spanning Trees and MSTs]]
- [[L17 MST Algorithms and Correctness]]
- [[Graphs]]
- [[HW7 Walkthrough]]
