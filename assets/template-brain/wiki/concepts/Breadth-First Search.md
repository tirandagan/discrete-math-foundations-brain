---
type: "concept"
title: "Breadth-First Search"
domain: "Logic, proofs and foundational discrete mathematics (Stevens CS 810-B, Rosen 8th ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
module: 6
rosen: "11.4"
tags:
  - "domain/logic-proofs-and-foundational-discrete-mathematics-at-the-gradua"
  - "type/concept"
  - "confidence/evidence-based"
  - "module/6"
  - "topic/graphs"
  - "topic/algorithms"
confidence: "evidence-based"
related:
  - "[[Depth-First Search]]"
  - "[[L18 Graph Traversals]]"
  - "[[Spanning Trees]]"
  - "[[Paths, Cycles and Connectivity]]"
  - "[[Mathematical Induction]]"
  - "[[Prim's Algorithm]]"
source_urls:
  - "https://www.mheducation.com/highered/product/discrete-mathematics-applications-rosen/M9781259676512.html"
  - "https://doi.org/10.1007/BF01386390"
---

# Breadth-First Search

**Breadth-first search** (BFS) explores a graph in rings: first the start vertex, then all of its neighbors, then all of their unvisited neighbors, and so on, using a queue. The result is a BFS tree whose levels are exactly the distances from the start, which makes BFS the standard tool for shortest paths in unweighted graphs. It runs in $O(n + m)$ time with adjacency lists.

> [!definition] BFS (CS 810-B L18, slide 5; Rosen §11.4)
> ```
> BFS(G, a):
>     mark a visited; level[a] = 0; queue Q = [a]
>     while Q is not empty:
>         x = Q.dequeue()
>         for each neighbor y of x:
>             if y is not visited:
>                 mark y visited; parent[y] = x; level[y] = level[x] + 1
>                 Q.enqueue(y)
> ```
> The edges $(\text{parent}[y], y)$ form the **BFS tree**. If vertices remain unvisited, restart from one of them to get a spanning forest.

## Intuition

Drop a stone in a pond: the ripple reaches everything at distance 1, then 2, then 3. The queue enforces this: every vertex at distance $k$ is dequeued before any vertex at distance $k + 1$, so the first time BFS reaches a vertex it has used a shortest route.

## Picture

![[L18-bfs-vs-dfs-anim.svg]]
*Notice: on the left, BFS lights up $a$, then the ring $\{b, c\}$, then $\{d, e, g\}$, then $f$; the level bands are exactly the distances from $a$.*

## Worked example

Graph: edges $ab, ac, bd, be, ce, cg, df, ef, fg$; neighbors in alphabetical order; start $a$.

| Dequeue | New vertices enqueued | Queue after |
|---|---|---|
| $a$ | $b, c$ (level 1) | $b, c$ |
| $b$ | $d, e$ (level 2) | $c, d, e$ |
| $c$ | $g$ (level 2; $e$ already seen) | $d, e, g$ |
| $d$ | $f$ (level 3) | $e, g, f$ |
| $e$, $g$, $f$ | none | empty |

Visit order $a, b, c, d, e, g, f$. Tree edges $ab, ac, bd, be, cg, df$. Non-tree edges $ce$ (levels 1-2), $ef$ (2-3), $fg$ (3-2): each joins vertices on the same or adjacent levels.

> [!theorem] BFS levels are distances (L18 slides 34 and 35)
> For every vertex $v$ reachable from $a$, $d(a, v) = \text{level}(v)$ in the BFS tree rooted at $a$.

*Proof shape.* Induction on $k$ for the statement "$v$ is on level $k$ iff $d(a, v) = k$". The parent's path plus one edge gives $d(a, v) \le k + 1$; the cross-edge rule (no non-tree edge skips a level) rules out anything shorter; and the vertex before $v$ on a shortest path sits on level $k$, so $v$ lands on level $k + 1$. Full proof in [[L18 Graph Traversals]].

## Non-example

DFS from $a$ on the same graph reaches $g$ at depth 6 (along $a, b, d, f, e, c, g$), although $d(a, g) = 2$. DFS depth is not distance; only BFS levels are. And in a *weighted* graph BFS levels count edges, not weight; weighted shortest paths need Dijkstra's algorithm ([Dijkstra 1959](https://doi.org/10.1007/BF01386390)).

## Proof template (claims about BFS levels)

```text
Claim: property about level(v) for all v, proved by induction on the level k.
  Base (k = 0): only a is on level 0, and d(a, a) = 0.
  Step: assume the claim for every vertex on level k.
    Let v be on level k + 1 with parent p on level k; apply the IH to p.
    Use: (1) tree edge p-v; (2) non-tree edges join levels differing by at most 1.
  Converse direction (if the claim is an iff): take a shortest path and its second-to-last vertex.
```

## Common mistakes

> [!warning] Common mistakes
> - Marking vertices visited when they are dequeued instead of when enqueued (vertices then enter the queue twice).
> - Calling BFS non-tree edges "back edges"; in BFS they are cross edges spanning at most one level.
> - Using BFS distances in weighted graphs.
> - Forgetting to restart on a disconnected graph.

## Where it appears

- [[L18 Graph Traversals]] (algorithm, traversal-tree structure, distance theorem); the condensed L17 deck (traversal preview).
- [[Spanning Trees]] (a BFS tree is a spanning tree of a connected graph); [[Prim's Algorithm]] (same skeleton with a priority queue); [[Depth-First Search]] (the contrasting traversal).

> [!exam] On the exam
> Expect "trace BFS from $a$ with alphabetical neighbors": give the visit order, the levels and the tree, and say why BFS (not DFS) answers distance questions. See [[Exam Question Bank]].

## Sources

- CS 810-B L18 slides 5 to 14 and 31 to 35 (Fall 2026); traversal slides in the condensed L17 deck.
- Rosen §11.4 (breadth-first search).

## Related

- [[Depth-First Search]]
- [[L18 Graph Traversals]]
- [[Spanning Trees]]
- [[Paths, Cycles and Connectivity]]
- [[Mathematical Induction]]
- [[Prim's Algorithm]]
- [[Proving Algorithms Correct]]
- [[Graphs]]
