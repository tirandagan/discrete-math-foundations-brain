---
type: "concept"
title: "Prim's Algorithm"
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
  - "topic/algorithms"
confidence: "evidence-based"
related:
  - "[[Minimum Spanning Trees]]"
  - "[[Kruskal's Algorithm]]"
  - "[[L17 MST Algorithms and Correctness]]"
  - "[[Proving Algorithms Correct]]"
  - "[[Breadth-First Search]]"
  - "[[Spanning Trees]]"
source_urls:
  - "https://doi.org/10.1002/j.1538-7305.1957.tb01515.x"
  - "https://doi.org/10.1007/BF01386390"
  - "https://www.mheducation.com/highered/product/discrete-mathematics-applications-rosen/M9781259676512.html"
---

# Prim's Algorithm

**Prim's algorithm** builds a minimum spanning tree by growing a single tree from a starting vertex, at each step adding the lightest edge that joins the tree to a vertex outside it. It keeps one connected tree at all times (unlike Kruskal's forest) and runs in $O(m \lg n)$ with a heap.

> [!definition] Prim's algorithm (CS 810-B L17, slide 5; L18 slide 4; Rosen §11.5)
> ```
> pick any start vertex s; C = {s}; T = empty set of edges
> while C != V:
>     let e = (x, y) be a lightest edge with x in C and y not in C
>     add e to T; add y to C
> return T
> ```
> The edges with exactly one endpoint in $C$ form the **frontier**.

## Intuition

Grow a city's network outward from the power plant: at every step, connect the nearest not-yet-connected customer to the network you already have. Each choice is the cheapest edge across the cut between "connected" and "not yet", which is exactly what the cut property says is safe ([[Minimum Spanning Trees]]). Structurally Prim looks like [[Breadth-First Search]] with a priority queue keyed by edge weight instead of a FIFO queue.

## Picture

![[L17-prim-frontier-anim.svg]]
*Notice: starting from $A$, the tree always takes the lightest dashed edge leaving it ($A\text{-}C$, $B\text{-}C$, $B\text{-}D$, $D\text{-}E$, $E\text{-}F$), which gives the same weight-13 tree as Kruskal in a different order.*

## Worked example

Edges: $AB\,4$, $AC\,2$, $BC\,1$, $BD\,5$, $CD\,8$, $CE\,10$, $DE\,2$, $DF\,6$, $EF\,3$. Start at $A$.

| Step | Tree vertices $C$ | Frontier (edge: weight) | Chosen |
|---|---|---|---|
| 1 | $\{A\}$ | $AB\,4$, $AC\,2$ | $AC\,2$ |
| 2 | $\{A, C\}$ | $AB\,4$, $BC\,1$, $CD\,8$, $CE\,10$ | $BC\,1$ |
| 3 | $\{A, B, C\}$ | $BD\,5$, $CD\,8$, $CE\,10$ | $BD\,5$ |
| 4 | $\{A, B, C, D\}$ | $CE\,10$, $DE\,2$, $DF\,6$ | $DE\,2$ |
| 5 | $\{A, \dots, E\}$ | $DF\,6$, $EF\,3$ | $EF\,3$ |

Total $2 + 1 + 5 + 2 + 3 = 13$, the same tree Kruskal finds. At step 2, $AB$ stops being a frontier edge once $B$ joins in step 3 (both ends inside $C$).

**Running time (slides 5 and L18 slide 4).** With an adjacency list and a binary heap of frontier edges (or of vertices keyed by their cheapest connection), Prim runs in $O(m \lg n)$; L18 notes it is usually the faster choice for dense graphs, where $m = \Theta(n^2)$.

## Correctness in brief (L17 slides 11 and 12)

Let $T$ be Prim's output and $M$ an MST sharing the most edges with $T$; suppose $M \ne T$. Let $e$ be the **first** edge Prim added that is not in $M$, and $C$ the tree built just before. $M$'s path between $e$'s endpoints leaves $C$ along some edge $e'$; Prim chose $e$ as the lightest edge leaving $C$, so $w(e) \le w(e')$. Then $M - e' + e$ is a spanning tree no heavier than $M$ (so an MST) sharing one more edge with $T$, a contradiction. (The slide's final line writes $T - e' \cup e$; the modified tree is $M - e' \cup e$.) See [[L17 MST Algorithms and Correctness]] and [[Proving Algorithms Correct]].

## Non-example

Picking the globally lightest unused edge at each step is Kruskal, not Prim; done inside Prim it could select $DE\,2$ at step 2, an edge not touching the tree, and the "single growing tree" invariant would break. Also, "nearest to the start vertex" (shortest-path distance) is Dijkstra's criterion, not Prim's: Prim compares single edge weights across the cut.

## Proof template (invariant form)

```text
Invariant: before each iteration, the edges T chosen so far are contained in some MST.
  Initialization: T is empty, contained in every MST.
  Maintenance: Prim adds e = lightest edge leaving C. If MST M ⊇ T lacks e, M has a path
     between e's endpoints leaving C via e' with w(e) <= w(e'); M - e' + e is an MST ⊇ T + e.
  Termination: C = V and |T| = n - 1; T lies in an MST with n - 1 edges, so T is that MST.
```

## Common mistakes

> [!warning] Common mistakes
> - Choosing an edge with both endpoints already in the tree (it would close a cycle); frontier edges have exactly one endpoint inside.
> - Comparing distances from the start (Dijkstra) instead of single edge weights.
> - Forgetting to update the frontier after each addition (new edges appear, some old ones become internal).
> - Claiming the start vertex affects the total weight; it can change *which* MST is found only when weights tie.

## Where it appears

- [[L17 MST Algorithms and Correctness]] (algorithm and proof), [[L18 Graph Traversals]] (review, density remark), [[Minimum Spanning Trees]], [[Kruskal's Algorithm]].
- [[HW7 Walkthrough]] Q7 (an MST question about the lightest edge at a vertex), whose hint suggests an edge-contraction argument.

> [!exam] On the exam
> For a trace, list the tree vertex set, the frontier and the chosen edge at each step (a table like the one above), then the total weight. See [[Exam Question Bank]].

## Sources

- Canon seed: `references/canon/008-robert-prim-shortest-connection-networks-and-some-generalization.md`.
- Prim, R. C. (1957). Shortest connection networks and some generalizations. *Bell System Technical Journal* 36(6), [doi:10.1002/j.1538-7305.1957.tb01515.x](https://doi.org/10.1002/j.1538-7305.1957.tb01515.x). Earlier discovered by Jarník (1930) and again by Dijkstra (1959), [doi:10.1007/BF01386390](https://doi.org/10.1007/BF01386390).
- CS 810-B L17 slides 5, 11 and 12, L18 slide 4 (Fall 2026); Rosen §11.5.

## Related

- [[Minimum Spanning Trees]]
- [[Kruskal's Algorithm]]
- [[Spanning Trees]]
- [[Breadth-First Search]]
- [[Proving Algorithms Correct]]
- [[L17 MST Algorithms and Correctness]]
- [[Graphs]]
- [[Misconception Catalog]]
