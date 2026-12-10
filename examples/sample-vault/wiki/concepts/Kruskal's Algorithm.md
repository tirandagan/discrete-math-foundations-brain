---
type: "concept"
title: "Kruskal's Algorithm"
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
  - "[[Prim's Algorithm]]"
  - "[[L17 MST Algorithms and Correctness]]"
  - "[[Proving Algorithms Correct]]"
  - "[[Spanning Trees]]"
  - "[[Trees]]"
source_urls:
  - "https://doi.org/10.1090/S0002-9939-1956-0078686-7"
  - "https://www.mheducation.com/highered/product/discrete-mathematics-applications-rosen/M9781259676512.html"
---

# Kruskal's Algorithm

**Kruskal's algorithm** builds a minimum spanning tree by scanning the edges from lightest to heaviest and keeping each edge that does not close a cycle with the edges already kept. It grows a *forest* of fragments that merge until one tree remains, and it runs in $O(m \lg n)$ time.

> [!definition] Kruskal's algorithm (CS 810-B L17, slide 5; L18 slide 4; Rosen §11.5)
> Input: a connected weighted graph with $n$ vertices and $m$ edges.
> ```
> sort the edges by weight: e1, e2, ..., em
> T = empty set of edges
> for each edge e = (u, v) in sorted order:
>     if u and v are not yet connected in T:   # adding e creates no cycle
>         add e to T
>     if T has n - 1 edges: stop
> return T
> ```

## Intuition

Always buy the cheapest cable that connects two places not already connected. A cable between places already linked is pure waste (it would close a loop), so skip it. Because you go in increasing order, every cable you buy is the cheapest available way to join its two fragments, which is the cut property at work ([[Minimum Spanning Trees]]).

## Picture

![[L17-kruskal-steps-anim.svg]]
*Notice: edges are taken in weight order; $A\text{-}B$ (4) is rejected because $A$ and $B$ are already connected through $C$, and the scan stops at $B\text{-}D$, the fifth edge ($n - 1$), with total weight 13.*

## Worked example

Edges sorted: $BC\,1$, $AC\,2$, $DE\,2$, $EF\,3$, $AB\,4$, $BD\,5$, $DF\,6$, $CD\,8$, $CE\,10$.

| Edge | Fragments before | Decision | Total |
|---|---|---|---|
| $BC\,1$ | $\{A\},\{B\},\{C\},\{D\},\{E\},\{F\}$ | accept | 1 |
| $AC\,2$ | $\{B,C\}$, others single | accept | 3 |
| $DE\,2$ | $\{A,B,C\}$ | accept | 5 |
| $EF\,3$ | $\{A,B,C\},\{D,E\},\{F\}$ | accept | 8 |
| $AB\,4$ | $\{A,B,C\},\{D,E,F\}$ | **reject**: $A, B$ same fragment | 8 |
| $BD\,5$ | $\{A,B,C\},\{D,E,F\}$ | accept, now $n - 1 = 5$ edges | 13 |

The ties ($AC$ and $DE$ both weigh 2) can be processed in either order; here both are accepted, so the result does not change.

**Implementation note (slide 5).** The "already connected?" test is done with a Union-Find (disjoint-set) structure: each fragment is a set; accept $(u,v)$ iff $\text{find}(u) \ne \text{find}(v)$, then $\text{union}$ them. Sorting costs $O(m \lg m) = O(m \lg n)$, which dominates.

## Correctness in brief

1. **Output is a spanning tree** (L17 slides 13 and 14): acyclic by construction; connected because if two vertices were in different fragments at the end, some edge on a path between them in $G$ joins two fragments and would have been accepted.
2. **Output is minimum** (L17 slides 9 and 10): take an MST $M$ sharing the most edges with Kruskal's $T$; let $e$ be the first accepted edge not in $M$; $M + e$ has one cycle, which contains an edge $e' \notin T$ with $w(e') \ge w(e)$ (a lighter $e'$ would have been accepted earlier); $M + e - e'$ is an MST sharing more edges with $T$, a contradiction. Full write-up in [[L17 MST Algorithms and Correctness]]; the general technique is in [[Proving Algorithms Correct]].

## Non-example

"Add the lightest edge whose endpoints have not both been visited" is **not** Kruskal. In the table, $BD$ joins $B$ and $D$, both already touched by accepted edges, yet it must be accepted because they lie in different fragments. The test is connectivity in the current forest, not whether the endpoints have been seen.

## Proof template (Kruskal-style "never a cycle, always connected")

```text
Claim: the output T of Kruskal is a spanning tree.
  1. Acyclic: every accepted edge joins two different fragments, so it closes no cycle.
  2. Connected: suppose u, v in different fragments of T. G connected => (u,v)-path P in G.
     Some edge of P joins two different fragments of T. When Kruskal examined that edge,
     its endpoints were in different fragments (fragments only merge), so it was accepted.
     Contradiction.
  3. Spans: T uses all vertices of G. Hence T is a spanning tree.
```

## Common mistakes

> [!warning] Common mistakes
> - Rejecting an edge because both endpoints already have tree edges (see the non-example).
> - Forgetting to stop at $n - 1$ edges (harmless for correctness, wasteful in practice).
> - Assuming ties break the algorithm; ties may change *which* MST you get, never its weight.
> - Running Kruskal on a disconnected graph and calling the result a spanning tree; you get a minimum spanning *forest*.

## Where it appears

- [[L17 MST Algorithms and Correctness]] (algorithm, two correctness proofs), [[L18 Graph Traversals]] (review), [[Minimum Spanning Trees]] (cut property), [[Prim's Algorithm]] (the other greedy MST method).
- [[HW7 Walkthrough]] Q7 (lightest incident edge in some MST) uses the same kind of exchange.

> [!exam] On the exam
> Trace questions want the edges in acceptance order, each rejection with the cycle it would close, and the total weight. Proof questions want the exchange argument or the spanning-tree argument above. See [[Exam Question Bank]].

## Sources

- Canon seed: `references/canon/007-joseph-kruskal-on-the-shortest-spanning-subtree-of-a-graph-1956.md`.
- Kruskal, J. B. (1956). On the shortest spanning subtree of a graph and the traveling salesman problem. *Proc. AMS* 7(1), [doi:10.1090/S0002-9939-1956-0078686-7](https://doi.org/10.1090/S0002-9939-1956-0078686-7).
- CS 810-B L17 slides 5 and 9 to 14, L18 slide 4 (Fall 2026); Rosen §11.5.

## Related

- [[Minimum Spanning Trees]]
- [[Prim's Algorithm]]
- [[Spanning Trees]]
- [[Trees]]
- [[Proving Algorithms Correct]]
- [[L17 MST Algorithms and Correctness]]
- [[Graphs]]
- [[Misconception Catalog]]
