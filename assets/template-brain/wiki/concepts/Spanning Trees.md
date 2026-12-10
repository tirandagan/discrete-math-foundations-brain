---
type: "concept"
title: "Spanning Trees"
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
  - "homework/hw7"
confidence: "evidence-based"
related:
  - "[[Graphs]]"
  - "[[Trees]]"
  - "[[L16 Spanning Trees and MSTs]]"
  - "[[Minimum Spanning Trees]]"
  - "[[Breadth-First Search]]"
  - "[[Strong Induction]]"
source_urls:
  - "https://www.mheducation.com/highered/product/discrete-mathematics-applications-rosen/M9781259676512.html"
  - "https://mathshistory.st-andrews.ac.uk/Biographies/Kirchhoff/"
---

# Spanning Trees

A **spanning tree** of a graph $G$ is a subgraph that is a tree and contains every vertex of $G$: a minimal skeleton that keeps everything connected. A graph has a spanning tree exactly when it is connected, every spanning tree of a connected $n$-vertex graph has $n - 1$ edges, and BFS, DFS, Kruskal and Prim all produce one.

> [!definition] Spanning tree, spanning forest (CS 810-B L16, slide 10; L18 slide 5; Rosen §11.4)
> A **spanning tree** of $G = (V, E)$ is a subgraph $T = (V, E_T)$ with $E_T \subseteq E$ that is a tree. A **spanning forest** contains a spanning tree of each component of $G$.

> [!theorem] Existence (L16 slides 10 and 11)
> Every connected graph has a spanning tree. Corollary (L17 slide 4): every component of a graph has a spanning tree, so every graph has a spanning forest.

## Intuition

Start with a connected graph and keep deleting edges that lie on cycles. Each deletion keeps the graph connected (a cycle offers a detour), and you can never get stuck while a cycle remains. When no cycle is left, what remains is connected and acyclic: a spanning tree. Kirchhoff used exactly this structure in 1847 to count independent loops in electrical circuits: the $m - (n - 1)$ edges outside a spanning tree each close one independent cycle ([MacTutor biography of Kirchhoff](https://mathshistory.st-andrews.ac.uk/Biographies/Kirchhoff/)).

## Picture

![[L16-spanning-tree-cycle-breaking-anim.svg]]
*Notice: each deleted edge (1-5, then 2-5, then 3-6) lies on the highlighted cycle, so the graph stays connected while $|E|$ falls $8 \to 7 \to 6 \to 5 = n - 1$.*

## Worked example

**Existence by strong induction on the number of cycles (L16 slide 11).** Base: a connected graph with no cycles is its own spanning tree. Step: assume every connected graph with at most $k$ cycles has a spanning tree; let $G$ be connected with $k + 1$ cycles; pick an edge $(u,v)$ on a cycle $C$. $G - (u,v)$ is connected (cycle edges are safe to delete, L14) and has at most $k$ cycles ($C$ is destroyed and no cycle is created), so it has a spanning tree $T$ by the IH. $T$ contains all vertices of $G - (u,v)$, which are all vertices of $G$. $\blacksquare$

**Counting spanning trees of small graphs.**
- $C_n$ has exactly $n$ spanning trees: delete any one of its $n$ edges.
- $K_4$ has 16 spanning trees (Cayley's formula $n^{n-2}$ gives $4^2 = 16$ labeled trees on 4 vertices, and every labeled tree on $\{1,2,3,4\}$ is a subgraph of $K_4$).
- A tree has exactly one spanning tree, itself.

**A parallel example for HW7 Q6.** *Claim:* if $G$ is connected and has exactly $n - 1$ edges, then $G$ has exactly one spanning tree. *Proof:* any spanning tree has $n - 1$ edges, all taken from $E(G)$, which has only $n - 1$ edges, so the spanning tree is all of $G$. HW7 Q6 asks for a related but different fact about edges that lie on no cycle; combine the definition of spanning tree with the cut-edge lemma ([[Paths, Cycles and Connectivity]]) and see [[HW7 Walkthrough]].

## Non-example

A disconnected graph has no spanning tree: a tree is connected, and a spanning tree would connect every pair of vertices using edges of $G$. A subtree that misses a vertex (say, $T - v$ inside $G$) is a tree but not *spanning*.

## Proof template

```text
Claim: every spanning tree of G has property Q   (or: some spanning tree has Q).
  1. Let T be an arbitrary spanning tree of G.  (For "some": construct one, e.g. by deleting
     cycle edges, or by running BFS/DFS/Kruskal.)
  2. Use what T must satisfy: V(T) = V(G), E(T) ⊆ E(G), T connected, T acyclic, |E(T)| = n - 1.
  3. Suppose T lacks Q; derive a contradiction with one of the facts in step 2
     (typically: T would be disconnected, or T would contain a cycle).
```

## Common mistakes

> [!warning] Common mistakes
> - Ordinary induction on the number of cycles; one edge can lie on many cycles, so use strong induction ("at most $k$").
> - Forgetting that a spanning tree uses only edges of $G$ (it is a subgraph, not any tree on $V$).
> - Assuming the spanning tree is unique; most graphs have many.
> - Omitting why deleting the chosen edge keeps the graph connected.

## Where it appears

- [[L16 Spanning Trees and MSTs]] (definition and existence), [[L17 MST Algorithms and Correctness]] (Kruskal outputs a spanning tree), [[L18 Graph Traversals]] (BFS and DFS traversal trees are spanning trees or forests).
- [[Minimum Spanning Trees]], [[Breadth-First Search]], [[Depth-First Search]]; [[HW7 Walkthrough]] Q6 and Q7.

> [!exam] On the exam
> Expect "prove every connected graph has a spanning tree" or a property shared by all spanning trees; strong induction on cycles (or edges) earns structure points when the IH is stated for "at most $k$". See [[Exam Question Bank]].

## Sources

- CS 810-B L16 slides 10 and 11, L17 slide 4, L18 slide 5 (Fall 2026).
- Rosen §11.4 (spanning trees; a simple graph is connected iff it has a spanning tree).

## Related

- [[Graphs]]
- [[Trees]]
- [[Paths, Cycles and Connectivity]]
- [[L16 Spanning Trees and MSTs]]
- [[Minimum Spanning Trees]]
- [[Breadth-First Search]]
- [[Depth-First Search]]
- [[Strong Induction]]
- [[HW7 Walkthrough]]
