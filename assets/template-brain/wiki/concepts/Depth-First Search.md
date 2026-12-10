---
type: "concept"
title: "Depth-First Search"
domain: "Logic, proofs and foundational discrete mathematics (Stevens CS 810-B, Rosen 8th ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
module: 6
rosen: "10.4, 11.4"
tags:
  - "domain/logic-proofs-and-foundational-discrete-mathematics-at-the-gradua"
  - "type/concept"
  - "confidence/evidence-based"
  - "module/6"
  - "topic/graphs"
  - "topic/algorithms"
confidence: "evidence-based"
related:
  - "[[Breadth-First Search]]"
  - "[[L18 Graph Traversals]]"
  - "[[Spanning Trees]]"
  - "[[Paths, Cycles and Connectivity]]"
  - "[[Partial Orders]]"
  - "[[Trees]]"
source_urls:
  - "https://www.mheducation.com/highered/product/discrete-mathematics-applications-rosen/M9781259676512.html"
---

# Depth-First Search

**Depth-first search** (DFS) explores a graph by going as deep as possible: from the current vertex it moves to an unvisited neighbor and recurses, backing up only when stuck. It runs in $O(n + m)$, produces a DFS tree in which every non-tree edge points from a vertex to one of its ancestors (a **back edge**), and that structure lets DFS find cut edges, cut vertices and topological orders.

> [!definition] DFS (CS 810-B L18, slides 5 and 40; Rosen §11.4)
> ```
> DFS(v):
>     mark v visited
>     for each neighbor u of v:
>         if u is not visited:
>             parent[u] = v
>             DFS(u)
> ```
> The edges $(\text{parent}[u], u)$ form the **DFS tree**. Restart from any unvisited vertex until all are visited (a spanning forest). A vertex **finishes** when its call returns.

## Intuition

Explore a maze with a ball of string: always take an unexplored corridor; at a dead end, rewind the string to the last junction with an unexplored corridor. The call stack is the string. Because DFS finishes everything reachable from $v$ before $v$ itself finishes, every edge it does not use must lead back to something already on the string: an ancestor.

## Picture

![[L18-traversal-tree-edges.svg]]
*Notice: on the right, the DFS tree is one long chain $a, b, d, f, e, c, g$, and the non-tree edges $ac$, $be$, $fg$ all arc back up to ancestors; on the left, BFS's non-tree edges never skip a level.*

## Worked example

Graph: edges $ab, ac, bd, be, ce, cg, df, ef, fg$; neighbors in alphabetical order; start $a$.

Call stack growth: $a \to b \to d \to f \to e \to c \to g$. At $g$ all neighbors ($c$, $f$) are visited, so the calls return in the order $g, c, e, f, d, b, a$.
- Discovery order: $a, b, d, f, e, c, g$. Finishing order: $g, c, e, f, d, b, a$.
- Tree edges: $ab, bd, df, fe, ec, cg$. Back edges: $ac$, $be$, $fg$ (each joins a vertex to an ancestor).

**Cut edges by DFS (L18 slides 39 and 40).** For a tree edge $(u, v)$ with child $v$, if no back edge from $v$'s subtree reaches above $v$, then deleting $(u,v)$ strands the subtree, so it is a cut edge. Here every subtree has a back edge climbing above its root ($g$'s subtree uses $fg$, $c$'s uses $ac$, $e$'s uses $be$, and so on), so the graph has no cut edges, consistent with "cut edge iff on no cycle" ([[Paths, Cycles and Connectivity]]).

**Topological sort (L18 slides 41 to 45).** In a directed acyclic graph, list vertices in reverse finishing order; every edge then points forward. In the clothing example the finishing order belt, shoes, pants, underwear, tie, shirt, socks reverses to socks, shirt, tie, underwear, pants, shoes, belt. A topological order is a linear extension of the prerequisite [[Partial Orders|partial order]].

![[L18-cut-edges-and-topo.svg]]
*Notice: the rose bridges are exactly the edges on no cycle; reversing the DFS finish order lines up the DAG so every arrow points right.*

## Non-example

DFS discovery order is not a topological order: in the clothing DAG, a DFS that starts at socks would discover socks then shoes before ever seeing pants, putting shoes before their prerequisite. And DFS depth is not distance ($g$ has depth 6 but $d(a, g) = 2$); use [[Breadth-First Search]] for distances.

## Proof template (back-edge arguments)

```text
Claim: every non-tree edge (x, y) of a DFS tree joins an ancestor and a descendant.
  1. WLOG x is discovered before y.
  2. While DFS(x) is running, y is unvisited and reachable from x via the edge (x, y).
  3. DFS(x) does not return until every unvisited neighbor of x has been explored,
     so y is discovered inside DFS(x): y is a descendant of x.
Use it: a subtree with no back edge above its root is attached to the rest only through
its parent edge, so that edge (and, if the subtree's root has a child, the root) is a cut.
```

## Common mistakes

> [!warning] Common mistakes
> - Calling DFS non-tree edges "cross edges" (that is the BFS pattern in an undirected graph).
> - Using discovery order instead of reverse finishing order for topological sort.
> - Forgetting the restart loop on disconnected graphs or DAGs with several sources.
> - Using DFS depth as a distance.

## Where it appears

- [[L18 Graph Traversals]] (algorithm, back edges, lowpoint algorithm, topological sort); the condensed L17 deck (preview).
- [[Spanning Trees]] (a DFS tree is a spanning tree), [[Trees]], [[Breadth-First Search]]; [[HW7 Walkthrough]] Q6 uses the cut-edge characterization that DFS computes.

> [!exam] On the exam
> Expect a DFS trace (discovery order, tree edges, back edges) or a topological sort of a small DAG. Write the call stack as you go so the grader can follow the order. See [[Exam Question Bank]].

## Sources

- CS 810-B L18 slides 5, 15 to 32 and 36 to 45 (Fall 2026).
- Rosen §10.4 (cut vertices and edges), §11.4 (depth-first search).

## Related

- [[Breadth-First Search]]
- [[L18 Graph Traversals]]
- [[Spanning Trees]]
- [[Trees]]
- [[Paths, Cycles and Connectivity]]
- [[Partial Orders]]
- [[Proving Algorithms Correct]]
- [[Graphs]]
