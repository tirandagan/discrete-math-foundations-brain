---
type: "lecture"
title: "L13 Graph Theory"
domain: "Logic, proofs and foundational discrete mathematics (Stevens CS 810-B, Rosen 8th ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
module: 6
lecture: 13
rosen: "10.1, 10.2, 10.4"
tags:
  - "domain/logic-proofs-and-foundational-discrete-mathematics-at-the-gradua"
  - "type/lecture"
  - "confidence/evidence-based"
  - "module/6"
  - "topic/graphs"
confidence: "evidence-based"
related:
  - "[[Graphs]]"
  - "[[Degree and the Handshake Lemma]]"
  - "[[Paths, Cycles and Connectivity]]"
  - "[[Special Graph Families]]"
  - "[[L12 Midterm Review]]"
  - "[[L14 Subgraphs and Isomorphism]]"
source_urls:
  - "https://www.mheducation.com/highered/product/discrete-mathematics-applications-rosen/M9781259676512.html"
  - "https://scholarlycommons.pacific.edu/euler-works/53/"
  - "https://mathshistory.st-andrews.ac.uk/Biographies/Euler/"
---

# L13 Graph Theory

**A graph is nothing but a set of things and a set of pairs of things, and that is enough to model road maps, friendships, the internet and food webs.** L13 opens Module 6 by fixing the vocabulary (vertex, edge, degree, neighborhood, walk, path, cycle, component, distance, diameter), proving the first real theorem about graphs (the Handshaking Lemma), naming the graph families that recur all module long, and showing that "there is a walk" and "there is a path" mean the same thing. Every later graph proof in the course leans on these definitions, so precision here pays off for six lectures.

> [!abstract] At a glance
> - A graph is $G = (V, E)$: vertices $V$ and edges $E$ joining pairs of vertices. Default in this course: **simple** (no loops, no parallel edges), undirected, unweighted.
> - Order $= |V|$, size $= |E|$; $\deg(v) = |N(v)|$; $\Delta(G)$ and $\delta(G)$ are the max and min degree.
> - **Handshaking Lemma:** $\sum_{v\in V}\deg(v) = 2|E|$, proved by induction on $|E|$; corollary: the number of odd-degree vertices is even.
> - Families: $P_n$, $C_n$, $K_n$, $Q_n$; operations $G - v$, $G - (u,v)$, $G_1 \cup G_2$.
> - Walk, path, circuit, cycle; **a $(u,v)$-walk exists iff a $(u,v)$-path exists**; components, distance $d(u,v)$, diameter.
> - Rosen §10.1, §10.2, §10.4. Builds on: [[Sets]], [[Relations]], [[Mathematical Induction]]. Unlocks: [[L14 Subgraphs and Isomorphism]], [[Trees]], [[Breadth-First Search]].

## The story

In 1736 Leonhard Euler was asked about a puzzle from the Prussian city of Königsberg: the river Pregel split the town into four land masses joined by seven bridges, and residents wondered whether one could stroll through town crossing every bridge exactly once. Euler's insight was to throw the map away. Only two facts matter: which land masses there are, and which bridges join which. Each land mass has some number of bridge ends touching it, and a stroll that uses every bridge once must enter and leave every intermediate land mass in pairs. All four land masses had an odd number of bridges, so no such stroll exists. His paper is usually called the first paper in graph theory ([Euler, E53, Euler Archive](https://scholarlycommons.pacific.edu/euler-works/53/); see also the [MacTutor biography](https://mathshistory.st-andrews.ac.uk/Biographies/Euler/)). The counting of "bridge ends" in his argument is exactly the Handshaking Lemma below. Rosen tells the story in §10.1 and §10.5; the hub note [[Graphs]] has more.

## Picture it

![[L13-graph-anatomy.svg]]
*Notice: the degree of $d$ is the size of its neighborhood $N(d) = \{b, c, e\}$; adjacency relates two vertices, incidence relates a vertex and an edge, and the degree column sums to twice the number of edges.*

![[L13-handshake-edge-ends-anim.svg]]
*Notice: every edge drops exactly two "edge ends", one at each endpoint, so the running tally only ever grows by 2; the final tally is both $\sum \deg(v)$ and $2|E|$.*

![[L13-konigsberg-to-multigraph.svg]]
*Notice: the seven bridges become seven edges of a multigraph (parallel edges allowed), and every land mass has odd degree; this is why Rosen's §10.5 Euler-path theorem says no route exists.*

## Core ideas

### Vocabulary

> [!definition] Graph and its variants (CS 810-B L13, slide 4)
> A **graph** $G = (V, E)$ has a vertex set $V$ and an edge set $E$; each edge joins two vertices. A graph is **simple** if it has no self-loops and no two edges join the same pair. Variants: **multigraph** (parallel edges or loops allowed), **directed** (asymmetric relationships, edges are ordered pairs), **weighted** (each edge has a length or strength).

> [!definition] Order, size, adjacency, degree (slide 5)
> **Order** $= |V|$ and **size** $= |E|$. Vertices $u, v$ are **adjacent** if $(u,v) \in E$. A vertex and an edge are **incident** if the edge touches the vertex. The **neighborhood** $N(v)$ is the set of vertices adjacent to $v$, and the **degree** is $\deg(v) = |N(v)|$. Write $\Delta(G)$ for the maximum degree and $\delta(G)$ for the minimum.

Adjacent is vertex to vertex; incident is vertex to edge. Mixing them up is a classic lost point. In a simple graph on $n$ vertices, $0 \le \deg(v) \le n - 1$ because $v$ can be adjacent to at most every other vertex.

### The Handshaking Lemma

> [!theorem] Handshaking Lemma (slide 6; Rosen §10.2)
> For every simple graph $G = (V, E)$, $\displaystyle\sum_{v \in V} \deg(v) = 2|E|$.

**Intuition.** At a party, add up how many hands each guest shook; every handshake gets counted twice, once by each participant. Full treatment, including the double-counting proof, in [[Degree and the Handshake Lemma]].

**Proof (the course's induction on $|E|$).**
- *Base case* $|E| = 0$: every degree is 0, so $\sum \deg(v) = n \cdot 0 = 0 = 2|E|$.
- *Inductive step:* assume the formula holds for every graph with $k$ edges, $k \ge 0$. Let $G$ have $k+1$ edges and pick any edge $(u, v)$. The graph $G - (u,v)$ has $k$ edges, so its degrees $\deg'$ sum to $2k$ by the inductive hypothesis. Putting the edge back raises $\deg(u)$ and $\deg(v)$ by 1 each and changes nothing else, so $\sum \deg(v) = 2k + 2 = 2(k+1)$. $\blacksquare$

Notice the shape: the proof starts from an *arbitrary* graph with $k+1$ edges and shrinks it. L14 explains why the opposite "build-up" shape is dangerous.

> [!example] Can this degree sequence exist? (slides 7 and 8, worked in class)
> Decide whether a simple graph with the given degrees exists.
> - $5, 3, 3, 2, 2, 1, 1$: the sum is 17, odd, so **no** (Handshaking).
> - $5, 4, 3, 2, 1$: sum 15, odd, so **no**.
> - $4, 3, 2, 1, 0$: the sum is 10 (even), yet **no**: with 5 vertices, a degree-4 vertex is adjacent to everyone, including the vertex that is supposed to have degree 0.
> - $4, 3, 1, 1, 1, 1, 1$: **yes**. Join $v_1$ to $v_2, v_3, v_4, v_5$ and $v_2$ to $v_6, v_7$.
> - $5,5,5,5,5,5$: **yes**, it is $K_6$.
> - $2, 2, 1, 1, 1, 1$: **yes**, a $P_4$ plus a separate edge.
>
> To prove "yes", draw a graph. To prove "no", find an obstruction (odd sum, a degree above $n-1$, or a degree-$(n-1)$ vertex alongside a degree-0 vertex).

### Common graphs and operations

> [!definition] Path, cycle, complete graph, hypercube (slide 9)
> $P_n$: vertices $[n] = \{1, \dots, n\}$, edges $(i, i+1)$. $C_n$: $P_n$ plus the edge $(1, n)$. $K_n$: all $\binom{n}{2}$ edges between distinct vertices. $Q_n$: vertices are binary strings of length $n$, adjacent when they differ in exactly one bit.

Operations (slide 10): **vertex removal** $G - v$ deletes $v$ and every edge at $v$ (the slide's "$V' = V - E$" is a typo for $V' = V - \{v\}$); **edge removal** $G - (u, v)$ keeps all vertices and drops one edge; **union** $G_1 \cup G_2$ takes the union of the vertex sets and of the edge sets. More families (bipartite, $K_{m,n}$, regular, stars) are in [[Special Graph Families]].

> [!example] Fill in the chart (slides 14 and 15)
> | Graph | $\lvert V\rvert$ | $\lvert E\rvert$ | $\Delta$ | $\delta$ | diam |
> |---|---|---|---|---|---|
> | $K_6$ | 6 | 15 | 5 | 5 | 1 |
> | $P_7$ | 7 | 6 | 2 | 1 | 6 |
> | $C_7$ | 7 | 7 | 2 | 2 | 3 |
> | $Q_3$ | 8 | 12 | 3 | 3 | 3 |
>
> Check $Q_3$ with Handshaking: 8 vertices of degree 3 give $24 = 2 \cdot 12$.

### Walks, paths and connectivity

> [!definition] Walk, path, circuit, cycle (slide 11)
> A **walk** is a sequence of vertices with consecutive vertices adjacent (repeats allowed); its **length** is the number of edges. A **path** is a walk with no repeated vertices. A **circuit** (closed walk) starts and ends at the same vertex. A **cycle** is a nontrivial closed path: it returns to its start and repeats nothing else.

> [!theorem] Walks give paths (slide 12)
> $G$ has a $(u,v)$-path iff it has a $(u,v)$-walk.

*Proof idea.* A path is already a walk. Conversely, induct on the number of repeated vertices in a walk $W$: find the first repeated vertex $w_i$ and its last occurrence $w_j = w_i$, and splice out the loop between them. The shorter walk $u, \dots, w_i, w_{j+1}, \dots, v$ uses only edges of $W$ and has fewer repeats; the inductive hypothesis finishes. This is the engine behind every connectivity proof: *find any walk, then conclude a path exists.*

> [!definition] Connected, component, distance, diameter (slide 13)
> $u$ and $v$ are **connected** if some $(u,v)$-path exists; $G$ is connected if every pair is. A **component** is a maximal set of mutually connected vertices. The **distance** $d(u,v)$ is the length of a shortest $(u,v)$-path (defined only for connected pairs). The **diameter** $\operatorname{diam}(G)$ is the largest distance.

Distance is a metric: $d(u,v) = 0$ iff $u = v$, it is symmetric in undirected graphs, and it satisfies the triangle inequality. Being connected is an equivalence relation on $V$ (see [[Equivalence Relations and Classes]]), and its classes are the components. Details and proof templates: [[Paths, Cycles and Connectivity]].

## How it is tested

- **Degree-sequence questions** (exist or not, with proof) are quick exam fodder: one Handshaking parity argument or one drawing.
- **Terminology charts** like slide 14 test whether you can compute $|E|$, $\Delta$, $\delta$ and diameter for the named families.
- **Short proofs about connectivity** (transitivity, removing an edge on a cycle) arrive in L14 and feed [[HW6 Walkthrough]] (complement graphs: degrees, distance, connectivity in $\overline{G}$).
- The Handshaking proof is a model induction proof; on an induction question the rubric gives separate "proof structure" points for a correct base case, inductive hypothesis and step, as on the midterm. See [[Exam Question Bank]] and [[Final Exam Review Pack]].

## Common mistakes

> [!warning] Common mistakes
> 1. **"Even degree sum, so the graph exists."** Even sum is necessary, not sufficient: $4,3,2,1,0$ has an even sum and no graph. To prove existence, draw the graph.
> 2. **Confusing adjacent and incident.** Vertices are adjacent to vertices; edges are incident to vertices.
> 3. **Calling any walk a path.** A path repeats no vertex. When a proof builds a walk by gluing paths, finish with "so a path exists by the walk-path theorem".
> 4. **Taking a distance between disconnected vertices.** $d(u,v)$ is undefined there; a disconnected graph has no finite diameter.
> 5. **Forgetting edges at $v$ when deleting $v$.** $G - v$ removes $\deg(v)$ edges, so $|E(G - v)| = |E| - \deg(v)$.

## Self-check

> [!question]- Q1. What is $|E(K_n)|$ and why?
> **Answer.** $\binom{n}{2} = n(n-1)/2$: every vertex has degree $n-1$, so by Handshaking $2|E| = n(n-1)$.

> [!question]- Q2. Can a simple graph have degrees $3, 3, 3, 3, 3$?
> **Answer.** No. The sum is 15, which is odd, but $\sum \deg(v) = 2|E|$ is even.

> [!question]- Q3. Can a simple graph have degrees $3, 3, 1, 1$?
> **Answer.** No. With 4 vertices, two degree-3 vertices are each adjacent to all three others, so every vertex has degree at least 2, contradicting the 1s. (The sum is 8, so parity alone does not decide it.)

> [!question]- Q4. Give $|V|$, $|E|$, $\Delta$, $\delta$, and the diameter of $C_8$.
> **Answer.** $8, 8, 2, 2$, and diameter $4$ (opposite vertices are 4 steps apart either way around).

> [!question]- Q5. Prove: in any simple graph the number of odd-degree vertices is even.
> **Answer.** Split $\sum \deg(v) = 2|E|$ into the sum over even-degree vertices (even) plus the sum over odd-degree vertices. The second sum is then even, and a sum of odd numbers is even only when there is an even number of terms.

> [!question]- Q6. Is $a, b, a, c$ a path? A walk? (Assume $ab$ and $ac$ are edges.)
> **Answer.** It is a walk of length 3 but not a path, since $a$ repeats. The walk-path theorem extracts the path $a, c$.

> [!question]- Q7. In $Q_3$, what is $d(000, 111)$? Why?
> **Answer.** 3. Each edge flips one bit and three bits differ, so at least 3 steps are needed, and $000, 100, 110, 111$ achieves it.

## Sources

- CS 810-B L13 *Introduction to graph theory* slides, Fall 2026 (plain and condensed versions), slides 4 to 15.
- Rosen §10.1 (graphs and graph models), §10.2 (terminology, Handshaking Theorem, special graphs), §10.4 (paths and connectivity), §10.5 (Königsberg).
- Euler, *Solutio problematis ad geometriam situs pertinentis* (1736), E53 at the [Euler Archive](https://scholarlycommons.pacific.edu/euler-works/53/).

## Related

- [[Graphs]] (module hub)
- [[Degree and the Handshake Lemma]]
- [[Paths, Cycles and Connectivity]]
- [[Special Graph Families]]
- [[Mathematical Induction]]
- [[L12 Midterm Review]]
- [[L14 Subgraphs and Isomorphism]]
- [[Proof Techniques Toolkit]]
- [[Misconception Catalog]]
