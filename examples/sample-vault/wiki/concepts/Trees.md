---
type: "concept"
title: "Trees"
domain: "Logic, proofs and foundational discrete mathematics (Stevens CS 810-B, Rosen 8th ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
module: 6
rosen: "11.1"
tags:
  - "domain/logic-proofs-and-foundational-discrete-mathematics-at-the-gradua"
  - "type/concept"
  - "confidence/evidence-based"
  - "module/6"
  - "topic/graphs"
  - "homework/hw7"
confidence: "evidence-based"
related:
  - "[[Graphs]]"
  - "[[L15 Isomorphisms and Trees]]"
  - "[[L16 Spanning Trees and MSTs]]"
  - "[[Spanning Trees]]"
  - "[[Mathematical Induction]]"
  - "[[HW7 Walkthrough]]"
source_urls:
  - "https://www.mheducation.com/highered/product/discrete-mathematics-applications-rosen/M9781259676512.html"
  - "https://mathshistory.st-andrews.ac.uk/Biographies/Cayley/"
---

# Trees

A **tree** is a connected graph with no cycles; equivalently, a graph in which every two vertices are joined by exactly one path. Trees are the minimal connected graphs: a tree on $n$ vertices always has exactly $n - 1$ edges, deleting any edge disconnects it, and adding any edge creates exactly one cycle. A **forest** is an acyclic graph, so each of its components is a tree.

> [!definition] Tree, leaf, forest (CS 810-B L15, slide 11; HW7 Q4; Rosen §11.1)
> A **tree** is a connected **acyclic** graph. A **leaf** is a vertex of degree 1. A **forest** is an acyclic graph (each component is a tree). A **rooted tree** singles out one vertex as the root; the course works mainly with unrooted (free) trees.

## Intuition

A tree is a connected graph with no redundancy: every edge is load-bearing. That single idea explains the characterizations below. Too few edges and the graph falls apart; too many and some edge closes a loop. The count $n - 1$ is the sweet spot.

## Picture

![[L15-tree-properties.svg]]
*Notice: one 8-vertex tree, five facts: 7 edges, a unique path between any two vertices, exactly one cycle when an edge is added, two components when an edge is removed, and leaves at both ends of a longest path.*

## Characterizations

> [!theorem] For a graph $T$ with $n$ vertices, the following are equivalent (Rosen §11.1)
> 1. $T$ is connected and acyclic (a tree).
> 2. Every two vertices of $T$ are joined by a **unique** path (L16 slides 7 to 9).
> 3. $T$ is connected and has $n - 1$ edges.
> 4. $T$ is acyclic and has $n - 1$ edges.
> 5. $T$ is connected, and removing any edge disconnects it (every edge is a cut edge).
> 6. $T$ is acyclic, and adding any new edge creates exactly one cycle.
>
> Any two of {connected, acyclic, $n - 1$ edges} imply the third.

The course proves (1) ⇒ (2) and the edge count (1) ⇒ "$n - 1$ edges"; the others follow from these with the spanning-tree theorem and the cut-edge lemma ([[Spanning Trees]], [[Paths, Cycles and Connectivity]]).

> [!theorem] Leaf lemmas and the edge count (L15 slides 12 to 17)
> - Every tree with at least 2 vertices has at least 2 leaves (consider a longest path: its endpoints can have no other neighbors).
> - If $v$ is a leaf of a tree $T$ with $n \ge 2$ vertices, then $T - v$ is a tree on $n - 1$ vertices.
> - Every tree on $n \ge 1$ vertices has exactly $n - 1$ edges.
>
> **Forest fact.** A forest with $n$ vertices and $c$ components has exactly $n - c$ edges, and conversely a forest with $n - c$ edges has exactly $c$ components. These are HW7 Q4 and Q5; prove them yourself (see [[HW7 Walkthrough]]).

## Worked example

**The $n - 1$ edge theorem by induction on $n$ (L15 slide 17).** Base $n = 1$: no edges, $0 = n - 1$. Step: assume every $k$-vertex tree has $k - 1$ edges; let $T$ be an **arbitrary** tree on $k + 1 \ge 2$ vertices. It has a leaf $v$; $T - v$ is a tree on $k$ vertices with $k - 1$ edges (IH); $v$ contributed exactly one edge, so $|E(T)| = k$. $\blacksquare$

**A parallel example (not a homework problem).** *Claim:* if $T$ is a tree with $n \ge 2$ vertices and $\Delta(T) = k$, then $T$ has at least $k$ leaves. *Idea:* deleting a vertex $v$ of degree $k$ splits $T$ into $k$ subtrees, one per neighbor; each subtree either is a single vertex (a leaf of $T$) or has two leaves, at most one of which is adjacent to $v$. Count one leaf of $T$ per subtree.

**Applying the count.** A tree has degrees $3, 3, 3$ and all other vertices leaves. If there are $\ell$ leaves, $n = 3 + \ell$ and $\sum \deg = 9 + \ell = 2(n - 1) = 2(2 + \ell)$, so $\ell = 5$ and $n = 8$.

## Non-example

$C_n$ is connected with $n$ edges, one too many: it has a cycle. $K_2 \cup K_2$ (two disjoint edges) has 4 vertices and 2 edges and is acyclic, so it is a forest with $c = 2$ components and $4 - 2 = 2$ edges, consistent with the forest fact, but it is not a tree. A graph with $n - 1$ edges need not be a tree: $K_3$ plus an isolated vertex has $4 - 1 = 3$ edges but is neither connected nor acyclic.

## Proof template

```text
Claim: every tree with n vertices has property Q(n), for all n >= n0.
  Base (n = n0): check Q directly for the (few) trees on n0 vertices.
  Step: assume Q(k) for all trees on k vertices (k >= n0).
    Let T be an ARBITRARY tree on k + 1 vertices.     <- shrink, never build up
    Since k + 1 >= 2, T has a leaf v (two-leaves theorem).
    T - v is a tree on k vertices (connected: leaf removal; acyclic: subgraph of T).
    By the IH, Q holds for T - v.
    Put v and its single edge back; show Q(k + 1) holds for T.
```

For HW7 Q3 (the only regular trees are $P_1$ and $P_2$), the leaf lemma is the key fact: a tree with $\ge 2$ vertices has $\delta(T) = 1$. For Q4 and Q5, apply the tree count to each component, or induct on $c$ ([[Mathematical Induction]], [[Strong Induction]]).

## Common mistakes

> [!warning] Common mistakes
> - Taking a leaf when $n = 1$: the one-vertex tree has none; the step must have $k + 1 \ge 2$.
> - "$n - 1$ edges, so it is a tree": you also need connected or acyclic (see the non-example).
> - Forgetting to justify that $T - v$ is still connected and acyclic.
> - In the forest problems, assuming each component has the same number of vertices.

## Where it appears

- [[L15 Isomorphisms and Trees]] (definition, leaves, $n - 1$ edges), [[L16 Spanning Trees and MSTs]] (unique paths, spanning trees), [[L17 MST Algorithms and Correctness]] (MSTs are trees), [[L18 Graph Traversals]] (BFS and DFS trees).
- [[HW7 Walkthrough]] Q3 to Q7; [[Counting Trees]] (a different use of the word "tree", for organizing counts) and [[Recurrences]] later in the course.

> [!exam] On the exam
> Tree facts are ideal induction questions: "remove a leaf, apply the IH, put it back". Expect proof-structure points for the base case, IH and step, and lose points for "build-up" steps. See [[Exam Question Bank]] and [[Proof Techniques Toolkit]].

## Sources

- CS 810-B L15 slides 11 to 18, L16 slides 7 to 11 (Fall 2026); HW7 statement (definition of forest).
- Rosen §11.1 (trees, Theorem on unique paths, "a tree with $n$ vertices has $n - 1$ edges", forests).

## Related

- [[Graphs]]
- [[L15 Isomorphisms and Trees]]
- [[L16 Spanning Trees and MSTs]]
- [[Spanning Trees]]
- [[Paths, Cycles and Connectivity]]
- [[Mathematical Induction]]
- [[Strong Induction]]
- [[HW7 Walkthrough]]
- [[Misconception Catalog]]
