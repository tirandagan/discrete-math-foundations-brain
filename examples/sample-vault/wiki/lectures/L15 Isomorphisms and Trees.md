---
type: "lecture"
title: "L15 Isomorphisms and Trees"
domain: "Logic, proofs and foundational discrete mathematics (Stevens CS 810-B, Rosen 8th ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
module: 6
lecture: 15
rosen: "10.3, 11.1"
tags:
  - "domain/logic-proofs-and-foundational-discrete-mathematics-at-the-gradua"
  - "type/lecture"
  - "confidence/evidence-based"
  - "module/6"
  - "topic/graphs"
confidence: "evidence-based"
related:
  - "[[Graph Isomorphism]]"
  - "[[Trees]]"
  - "[[Bijections and Inverses]]"
  - "[[Mathematical Induction]]"
  - "[[L14 Subgraphs and Isomorphism]]"
  - "[[L16 Spanning Trees and MSTs]]"
source_urls:
  - "https://www.mheducation.com/highered/product/discrete-mathematics-applications-rosen/M9781259676512.html"
  - "https://mathshistory.st-andrews.ac.uk/Biographies/Kirchhoff/"
  - "https://mathshistory.st-andrews.ac.uk/Biographies/Cayley/"
---

# L15 Isomorphisms and Trees

**Two graphs are "the same" exactly when you can rename the vertices of one to get the other, edges and non-edges included.** L15 makes that precise as an edge-preserving bijection, gives the recipe for proving two graphs isomorphic (exhibit the bijection) or non-isomorphic (find one invariant that differs), and then meets the most important graph family in computing: trees. The lecture proves that every tree with at least two vertices has two leaves, that removing a leaf leaves a tree, and, by induction, that every tree on $n$ vertices has exactly $n - 1$ edges.

> [!abstract] At a glance
> - $G_1 \cong G_2$ iff there is a bijection $f: V_1 \to V_2$ with $(u,v) \in E_1 \iff (f(u), f(v)) \in E_2$.
> - Prove $\cong$: exhibit $f$, note it is a bijection, check edges both ways. Prove $\not\cong$: one **invariant** differs (degree sequence, components, distances, cycles).
> - A **tree** is a connected acyclic graph; a **leaf** has degree 1.
> - Every tree with $\ge 2$ vertices has $\ge 2$ leaves (longest-path argument); $T - \text{leaf}$ is a tree.
> - **Every tree on $n \ge 1$ vertices has $n - 1$ edges** (induction on $n$, removing a leaf).
> - Rosen §10.3 (isomorphism), §11.1 (trees). Builds on: [[L14 Subgraphs and Isomorphism]], [[Bijections and Inverses]]. Unlocks: [[Spanning Trees]], [[L16 Spanning Trees and MSTs]], [[Breadth-First Search]].

## The story

Trees entered mathematics through electricity. In 1847 Gustav Kirchhoff, working out the currents in an electrical network, needed to know how many of his loop equations were independent. His answer used what we now call a spanning tree: pick a tree that reaches every junction, and each remaining wire closes exactly one independent loop, so a connected network with $n$ junctions and $m$ wires has $m - (n - 1)$ independent loops ([MacTutor biography of Kirchhoff](https://mathshistory.st-andrews.ac.uk/Biographies/Kirchhoff/)). The "$n - 1$" in that count is this lecture's main theorem. A decade later Arthur Cayley gave trees their name and began counting them, work that led to the formula $n^{n-2}$ for labeled trees on $n$ vertices ([MacTutor biography of Cayley](https://mathshistory.st-andrews.ac.uk/Biographies/Cayley/)).

## Picture it

![[L15-isomorphism-relabel-anim.svg]]
*Notice: the pentagon slides into the pentagram without any edge being created or destroyed; the bijection $1\mapsto a, 2\mapsto c, 3\mapsto e, 4\mapsto b, 5\mapsto d$ carries each of the five edges onto an edge.*

![[L15-tree-properties.svg]]
*Notice: the same 8-vertex tree has 7 edges, exactly one path between any two vertices, gains exactly one cycle when any edge is added, and falls apart when any edge is removed.*

## Core ideas

### Isomorphism

> [!definition] Graph isomorphism (slide 7; Rosen §10.3)
> Graphs $G_1 = (V_1, E_1)$ and $G_2 = (V_2, E_2)$ are **isomorphic**, written $G_1 \cong G_2$, iff there is a bijection $f: V_1 \to V_2$ such that $(u,v) \in E_1 \iff (f(u), f(v)) \in E_2$. Such an $f$ is an **isomorphism**: an edge-preserving bijection.

**Intuition.** A graph is the adjacency information, not the drawing. A drawing is an **embedding**, and one graph can have embeddings that look nothing alike. The biconditional matters: $f$ must send edges to edges *and* non-edges to non-edges.

> [!example] $C_5$ drawn two ways (slide 7)
> $G_1$: the pentagon $1\text{-}2\text{-}3\text{-}4\text{-}5\text{-}1$. $G_2$: vertices $a, \dots, e$ with edges $ac, ce, eb, bd, da$ (a five-pointed star). Let $f(1)=a$, $f(2)=c$, $f(3)=e$, $f(4)=b$, $f(5)=d$.
>
> | $(u,v)$ | $(1,2)$ | $(2,3)$ | $(3,4)$ | $(4,5)$ | $(5,1)$ |
> |---|---|---|---|---|---|
> | $(f(u), f(v))$ | $(a,c)$ | $(c,e)$ | $(e,b)$ | $(b,d)$ | $(d,a)$ |
>
> $f$ is a bijection (each letter used once), all 5 edges of $G_1$ land on edges of $G_2$, and $G_2$ has exactly 5 edges, so the images are *all* of $E_2$; hence non-edges map to non-edges too, and $G_1 \cong G_2$.

> [!tip] The three isomorphism moves (slide 8)
> - **$f$ is an isomorphism:** show $f$ is a bijection, then show $(u,v) \in E_1 \iff (f(u),f(v)) \in E_2$.
> - **$G_1 \cong G_2$:** exhibit an isomorphism (a table is fine).
> - **$G_1 \not\cong G_2$:** name one property preserved by every isomorphism that differs: number of vertices or edges, degree sequence, connectivity or number of components, distances or diameter, cycle lengths.

![[L15-invariant-checklist.svg]]
*Notice: $C_6$ and two triangles agree on vertices, edges and every degree, yet differ in components; $K_{3,3}$ and the prism agree on even more, yet only the prism has a triangle. Equal invariants never prove isomorphism.*

> [!example] Exercises from class (slides 9 and 10)
> **Pair 1.** One graph has a vertex of degree 6, the other has maximum degree 4. Isomorphisms preserve degree (proved in L16), so they are **not isomorphic**.
> **Pair 2.** Isomorphic, and the slide lists *several* valid bijections (for instance, vertex 1 may go to $b$ or to $f$). Multiple isomorphisms between the same pair reflect the graph's symmetries, which are its **automorphisms** (isomorphisms from a graph to itself); see [[Graph Isomorphism]] and HW7 Q2 in [[HW7 Walkthrough]].

Isomorphism behaves like an [[Equivalence Relations and Classes|equivalence relation]] on graphs: reflexive (identity map, proved in L16), symmetric (HW7 Q1) and transitive (compose the bijections).

### Trees

> [!definition] Tree, leaf (slide 11; Rosen §11.1)
> A **tree** is a connected **acyclic** (cycle-free) graph. A **leaf** is a vertex of degree 1. A **rooted tree** designates one vertex as the root; this course works mostly with free (unrooted) trees.

> [!theorem] Two leaves (slides 12 and 13)
> Every tree with at least two vertices has at least two leaves.

*Proof (the longest-path argument).* Suppose a tree $T$ with $\ge 2$ vertices had at most one leaf. Let $P: v_1, \dots, v_k$ be a longest path in $T$ (finitely many paths, so one is longest; $k \ge 2$ since $T$ is connected with an edge). At most one endpoint is a leaf; say $v_k$ is not (otherwise apply the same argument to $v_1$). Then $\deg(v_k) \ge 2$, so $v_k$ has a neighbor $q \ne v_{k-1}$. If $q$ were on $P$, say $q = v_i$, then $v_i, \dots, v_k, v_i$ would be a cycle, impossible in a tree. So $v_1, \dots, v_k, q$ is a longer path, contradicting the choice of $P$. $\blacksquare$

> [!example] Removing a leaf leaves a subtree (slides 14 and 15)
> Let $T$ have $n \ge 2$ vertices and let $v$ be a leaf. $T - v$ is connected (removing a degree-1 vertex never disconnects, L14) and acyclic (a cycle in $T - v$ would be a cycle in $T$). So $T - v$ is a tree on $n - 1$ vertices.

> [!theorem] A tree on $n$ vertices has $n - 1$ edges (slides 16 and 17)
> For all $n \ge 1$, every tree with $n$ vertices has exactly $n - 1$ edges.

*Proof (induction on $n$).*
- *Base case* $n = 1$: a simple graph on one vertex has $0 = n - 1$ edges.
- *Inductive step:* suppose every tree on $k$ vertices has $k - 1$ edges ($k \ge 1$), and let $T$ be an **arbitrary** tree on $k + 1 \ge 2$ vertices. By the two-leaves theorem $T$ has a leaf $v$, and $T - v$ is a tree on $k$ vertices, so it has $k - 1$ edges by the IH. Since $\deg(v) = 1$, exactly one edge of $T$ is missing from $T - v$, so $|E(T)| = (k - 1) + 1 = k$. $\blacksquare$

This is the shrink-down shape that L14 demanded: start from an arbitrary $(k+1)$-vertex tree and remove a leaf. The same move handles the forest generalization ($n - c$ edges for $c$ components), which is HW7 Q4 and Q5; see [[Trees]].

> [!example] Preview: unique paths (condensed deck, slide 18)
> Every two vertices of a tree are joined by exactly one path. The proof (by contradiction: two different paths would enclose a cycle) is worked in [[L16 Spanning Trees and MSTs]].

## How it is tested

- **Isomorphic or not?** Give an explicit bijection with an edge check, or one invariant that differs. HW7 Q1 (symmetry of $\cong$) and Q2 (automorphisms) are proofs about the definition itself ([[HW7 Walkthrough]]).
- **Tree proofs by induction on $n$** using "remove a leaf": HW7 Q3 (regular trees) and Q4/Q5 (forests) live here. Expect the rubric's "proof structure" points for base case, IH and step.
- **Longest-path arguments** (an extremal choice followed by a contradiction) recur in L17's "maximum counterexample" MST proofs. See [[Exam Question Bank]] and [[Final Exam Review Pack]].

## Common mistakes

> [!warning] Common mistakes
> 1. **"Same degree sequence, so isomorphic."** Invariants can only *refute* isomorphism. To prove it, exhibit $f$.
> 2. **Checking edges in one direction only.** You need $(u,v) \in E_1 \iff (f(u),f(v)) \in E_2$; the shortcut is "$f$ maps edges to edges and $|E_1| = |E_2|$".
> 3. **Claiming two leaves for every tree.** The single-vertex tree has none; the theorem needs $n \ge 2$, and so does "take a leaf" in the inductive step.
> 4. **Building trees up.** "Add a leaf to a $k$-tree" does not obviously produce every $(k+1)$-tree; remove a leaf from an arbitrary one instead.
> 5. **Forgetting acyclicity of $T - v$.** Say it explicitly: a cycle in $T - v$ would also be a cycle in $T$.

## Self-check

> [!question]- Q1. Are $P_4$ and $K_{1,3}$ isomorphic?
> **Answer.** No. Both have 4 vertices and 3 edges, but $K_{1,3}$ has a vertex of degree 3 and $P_4$ has maximum degree 2.

> [!question]- Q2. How many edges does a tree on 50 vertices have? What is the sum of its degrees?
> **Answer.** 49 edges, so the degree sum is $2 \cdot 49 = 98$ by Handshaking.

> [!question]- Q3. Why must the longest path in the two-leaves proof exist?
> **Answer.** A path repeats no vertex, so its length is at most $n - 1$; there are finitely many paths, so one has maximum length.

> [!question]- Q4. Show $C_6 \not\cong C_3 \cup C_3$.
> **Answer.** Same vertex count, edge count and degree sequence (all 2), but $C_6$ is connected and $C_3 \cup C_3$ has two components. Isomorphisms preserve connectivity.

> [!question]- Q5. Find all isomorphisms from $P_3$ (vertices $1, 2, 3$) to itself.
> **Answer.** The degree-2 vertex 2 must map to itself. Vertices 1 and 3 can stay or swap. So there are two: the identity and $1 \leftrightarrow 3$.

> [!question]- Q6. A graph has 10 vertices, is connected and has 9 edges. Must it be a tree?
> **Answer.** Yes. It has a spanning tree (L16), which has 9 edges, so the spanning tree uses every edge and the graph *is* that tree. See [[Trees]] for the full list of characterizations.

> [!question]- Q7. Prove: a tree with a vertex of degree $k$ has at least $k$ leaves (sketch).
> **Answer.** Removing that vertex $v$ leaves $k$ components (one per neighbor; two neighbors in one component would give a cycle through $v$). Each component is a tree; a single-vertex component is a leaf of $T$, and a larger one has $\ge 2$ leaves, at most one of which is $v$'s neighbor, so each component contributes a leaf of $T$.

## Sources

- CS 810-B L15 *Graph isomorphisms* slides, Fall 2026, plain and condensed versions (slides 4 to 18).
- Rosen §10.3 (isomorphism, invariants), §11.1 (trees, leaves, "a tree with $n$ vertices has $n - 1$ edges").
- MacTutor biographies of Kirchhoff and Cayley for the story.

## Related

- [[Graph Isomorphism]]
- [[Trees]]
- [[Bijections and Inverses]]
- [[Equivalence Relations and Classes]]
- [[Mathematical Induction]]
- [[L14 Subgraphs and Isomorphism]]
- [[L16 Spanning Trees and MSTs]]
- [[Proof by Contradiction]]
- [[Misconception Catalog]]
