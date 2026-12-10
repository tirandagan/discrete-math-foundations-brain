---
type: "lecture"
title: "L16 Spanning Trees and MSTs"
domain: "Logic, proofs and foundational discrete mathematics (Stevens CS 810-B, Rosen 8th ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
module: 6
lecture: 16
rosen: "10.3, 11.1, 11.4, 11.5"
tags:
  - "domain/logic-proofs-and-foundational-discrete-mathematics-at-the-gradua"
  - "type/lecture"
  - "confidence/evidence-based"
  - "module/6"
  - "topic/graphs"
confidence: "evidence-based"
related:
  - "[[Spanning Trees]]"
  - "[[Minimum Spanning Trees]]"
  - "[[Trees]]"
  - "[[Graph Isomorphism]]"
  - "[[L15 Isomorphisms and Trees]]"
  - "[[L17 MST Algorithms and Correctness]]"
source_urls:
  - "https://www.mheducation.com/highered/product/discrete-mathematics-applications-rosen/M9781259676512.html"
  - "https://doi.org/10.1090/S0002-9939-1956-0078686-7"
---

# L16 Spanning Trees and MSTs

**Every connected graph hides a tree that reaches all of its vertices, and when edges have costs, the cheapest such tree is the skeleton worth building.** L16 finishes the isomorphism story (isomorphism is reflexive, and isomorphisms preserve degree), proves that the path between two vertices of a tree is unique (once by contradiction and once by induction), and then proves the existence of spanning trees by strong induction on the number of cycles. It ends by defining the minimum spanning tree (MST), the object that L17's algorithms compute.

> [!abstract] At a glance
> - Isomorphism is **reflexive** (the identity map); an isomorphism **preserves degree**, $\deg(v) = \deg(f(v))$.
> - In a tree, **every pair of vertices is joined by a unique path**.
> - A **spanning tree** of $G$ is a subgraph that is a tree and contains every vertex of $G$.
> - **Every connected graph has a spanning tree** (strong induction on the number of cycles: delete a cycle edge).
> - A **minimum spanning tree** of a connected weighted graph is a spanning tree of least total weight.
> - Rosen §10.3, §11.1, §11.4 (spanning trees), §11.5 (MSTs). Builds on: [[L15 Isomorphisms and Trees]], [[Strong Induction]]. Unlocks: [[Kruskal's Algorithm]], [[Prim's Algorithm]], [[L17 MST Algorithms and Correctness]].

## The story

The minimum spanning tree problem was first studied for a very practical reason: wiring a region for electricity. In 1926 the Czech mathematician Otakar Borůvka published a method for designing an economical electrical network in southern Moravia, connecting towns with the least total length of line. Three decades later Joseph Kruskal's short 1956 paper credited Borůvka's work and gave the simple "take the cheapest edge that does not close a cycle" rule now named after Kruskal ([Kruskal 1956](https://doi.org/10.1090/S0002-9939-1956-0078686-7)). The lecture's own motivating example is the same problem: a new power company must connect every customer to its plant as cheaply as possible.

## Picture it

![[L16-spanning-tree-cycle-breaking-anim.svg]]
*Notice: each deleted edge lies on a cycle at the moment it is deleted, so the graph stays connected; after $m - n + 1 = 3$ deletions no cycle remains and the survivors form a spanning tree with $n - 1 = 5$ edges.*

![[L16-mst-power-grid.svg]]
*Notice: the cheapest network that reaches every customer contains no loop, since a loop could always drop its priciest cable and stay connected; so the optimal network is a spanning tree.*

## Core ideas

### Finishing isomorphism

> [!example] Isomorphism is reflexive (slide 4)
> For any graph $G = (V,E)$ take the identity $f(v) = v$. It is onto ($f(v) = v$) and one-to-one ($f(x) = f(y)$ gives $x = y$). If $(u,v) \in E$ then $(f(u), f(v)) = (u,v) \in E$, and conversely. So $f$ is an isomorphism and $G \cong G$. Symmetry is HW7 Q1 ([[HW7 Walkthrough]]); the inverse of a bijection is the natural tool ([[Bijections and Inverses]]).

> [!theorem] Isomorphisms preserve degree (slides 5 and 6)
> If $f: V(G) \to V(H)$ is an isomorphism, then $\deg_G(v) = \deg_H(f(v))$ for every vertex $v$ of $G$.

*Proof (the formal version).* Restrict $f$ to $g: N(v) \to N(f(v))$, $g(x) = f(x)$.
- *Valid codomain:* if $u \in N(v)$ then $(u,v) \in E(G)$, so $(f(u), f(v)) \in E(H)$ and $f(u) \in N(f(v))$.
- *Onto:* for $y \in N(f(v))$, $f$ is onto, so $y = f(x)$ for some $x$; since $(f(x), f(v)) \in E(H)$ and $f$ is an isomorphism, $(x, v) \in E(G)$, so $x \in N(v)$ and $g(x) = y$.
- *One-to-one:* $g(x) = g(y)$ means $f(x) = f(y)$, so $x = y$.

So $g$ is a bijection and $|N(v)| = |N(f(v))|$ ([[Set Cardinality]]). $\blacksquare$ The in-class version proved the two inequalities $\deg(v) \le \deg(f(v))$ and $\deg(f(v)) \le \deg(v)$ directly; both are fine. This is *why* the degree sequence is an isomorphism invariant.

### Unique paths in trees

> [!theorem] Unique paths (slides 7 to 9)
> In a tree, every pair of vertices is connected by exactly one path.

*Proof by contradiction (slide 8).* Suppose $P: u = p_1, \dots, p_j = v$ and $Q: u = q_1, \dots, q_k = v$ are different. Let $i$ be the first index with $p_i \ne q_i$; then $i > 1$ and $p_{i-1} = q_{i-1}$. Both paths end at $v$, so they meet again; let $p_x = q_y$ be the first vertex after $p_{i-1}$ on $P$ that also lies on $Q$. Then $R: p_{i-1}, p_i, \dots, p_x = q_y, q_{y-1}, \dots, q_{i-1}$ uses only edges of $P$ and $Q$, so it is a closed walk; the two stretches share no vertex except their ends (by the choice of $p_x$), and each stretch repeats nothing because $P$ and $Q$ are paths. So $R$ is a cycle, contradicting that $T$ is a tree. $\blacksquare$

The slide also gives an induction proof (remove a leaf $v$; pairs inside $T - v$ use the IH, and any path to $v$ must arrive through $v$'s only neighbor). Both are good models: contradiction for "unique", induction for "every tree". See [[Proof by Contradiction]].

### Spanning trees

> [!definition] Spanning tree (slide 10; Rosen §11.4)
> A **spanning tree** of $G$ is a subgraph of $G$ that is a tree and includes every vertex of $G$.

> [!theorem] Every connected graph has a spanning tree (slides 10 and 11)
> *Proof by strong induction on the number of cycles.*
> - *Base case:* a connected graph with no cycles is already a tree, and it spans itself.
> - *Inductive step:* suppose every connected graph with at most $k$ cycles has a spanning tree, and let $G$ be connected with $k + 1$ cycles. Pick an edge $(u, v)$ on some cycle $C$. Then $G - (u,v)$ is connected (removing a cycle edge never disconnects, L14) and has at most $k$ cycles (every cycle of $G - (u,v)$ is a cycle of $G$, and $C$ is gone). By the IH it has a spanning tree $T$; $T$ contains every vertex of $G - (u,v)$, which are all the vertices of $G$, so $T$ spans $G$. $\blacksquare$

Strong induction is needed because removing one edge can destroy several cycles at once ([[Strong Induction]]). Corollary (L17 slide 4): every component of any graph has a spanning tree, so every graph has a spanning forest. More in [[Spanning Trees]].

### Minimum spanning trees

> [!definition] Minimum spanning tree (slide 12; Rosen §11.5)
> In a connected weighted graph, a **minimum spanning tree** is a spanning tree whose total edge weight is as small as possible.

Why a tree (slide 12)? We want a subgraph that spans $G$, is connected, and has least total weight. If it contained a cycle, deleting any cycle edge would keep it connected and (with positive weights) strictly lower the cost. So the cheapest connected spanning subgraph is a spanning tree. MSTs need not be unique when weights tie, which is why later proofs say "*an* MST". The structural facts (cut and cycle properties) are in [[Minimum Spanning Trees]].

## How it is tested

- **Isomorphism proofs from the definition** (reflexive here, symmetric in HW7 Q1, automorphisms in HW7 Q2).
- **Tree and spanning-tree proofs:** "every spanning tree contains every bridge" (HW7 Q6) and "some MST contains the lightest edge at $v$" (HW7 Q7) build directly on this lecture's lemmas; see [[HW7 Walkthrough]].
- **Strong induction on a graph quantity** (cycles, edges) is fair game for an induction exam question, scored with "proof structure" points ([[Exam Question Bank]], [[Final Exam Review Pack]]).

## Common mistakes

> [!warning] Common mistakes
> 1. **Ordinary induction on cycles.** Deleting one edge may remove many cycles; use strong induction ("at most $k$ cycles").
> 2. **Forgetting to say why $G - (u,v)$ stays connected.** Cite the cycle-edge lemma; that is the heart of the step.
> 3. **"The MST."** With tied weights there can be several; say "an MST" unless uniqueness is proved.
> 4. **Spanning tree = any subtree.** It must contain *every* vertex of $G$.
> 5. **In the unique-path proof, taking any common vertex.** You need the *first* place the paths meet again, or the closed walk might repeat vertices.

## Self-check

> [!question]- Q1. How many edges does every spanning tree of a connected graph with 12 vertices have?
> **Answer.** 11, since a spanning tree is a tree on all 12 vertices.

> [!question]- Q2. A connected graph has 9 vertices and 14 edges. How many edges must you delete to reach a spanning tree?
> **Answer.** $14 - 8 = 6$.

> [!question]- Q3. Why does the degree-preservation proof need $f$ to be onto?
> **Answer.** To show every neighbor $y$ of $f(v)$ comes from a neighbor of $v$: onto gives some $x$ with $f(x) = y$, and the "if" direction of the edge condition then makes $x$ adjacent to $v$.

> [!question]- Q4. Does every graph have a spanning tree?
> **Answer.** No, only connected graphs (a spanning tree is connected and contains all vertices). Every graph has a spanning *forest*: one spanning tree per component.

> [!question]- Q5. Name a graph with more than one spanning tree, and one with exactly one.
> **Answer.** $C_3$ has three (drop any one edge). Any tree has exactly one: itself, since removing any edge would disconnect it.

> [!question]- Q6. In the power-company setting, why might the cheapest connected network contain a cycle if some costs were negative?
> **Answer.** Deleting a cycle edge of negative weight would *increase* cost. The "MST is the cheapest connected spanning subgraph" argument assumes positive weights; the MST itself is still well defined for any weights.

## Sources

- CS 810-B L16 *Minimum spanning trees* slides, Fall 2026, plain and in-class marked versions (slides 4 to 12).
- Rosen §10.3 (isomorphism invariants), §11.1 (trees, unique paths), §11.4 (spanning trees), §11.5 (minimum spanning trees).
- Kruskal, J. B. (1956), "On the shortest spanning subtree of a graph and the traveling salesman problem", *Proc. AMS* 7, [doi:10.1090/S0002-9939-1956-0078686-7](https://doi.org/10.1090/S0002-9939-1956-0078686-7) (cites Borůvka's 1926 work).

## Related

- [[Spanning Trees]]
- [[Minimum Spanning Trees]]
- [[Trees]]
- [[Graph Isomorphism]]
- [[Strong Induction]]
- [[L15 Isomorphisms and Trees]]
- [[L17 MST Algorithms and Correctness]]
- [[Proof Techniques Toolkit]]
- [[Misconception Catalog]]
