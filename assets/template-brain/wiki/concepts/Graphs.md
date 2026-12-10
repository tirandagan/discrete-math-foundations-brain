---
type: "concept"
title: "Graphs"
domain: "Logic, proofs and foundational discrete mathematics (Stevens CS 810-B, Rosen 8th ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
module: 6
rosen: "10.1, 10.2, 10.3, 10.4, 11.1, 11.4, 11.5"
tags:
  - "domain/logic-proofs-and-foundational-discrete-mathematics-at-the-gradua"
  - "type/concept"
  - "confidence/evidence-based"
  - "module/6"
  - "topic/graphs"
  - "hub"
confidence: "evidence-based"
related:
  - "[[L13 Graph Theory]]"
  - "[[Degree and the Handshake Lemma]]"
  - "[[Paths, Cycles and Connectivity]]"
  - "[[Graph Isomorphism]]"
  - "[[Trees]]"
  - "[[Minimum Spanning Trees]]"
  - "[[Breadth-First Search]]"
source_urls:
  - "https://www.mheducation.com/highered/product/discrete-mathematics-applications-rosen/M9781259676512.html"
  - "https://scholarlycommons.pacific.edu/euler-works/53/"
  - "https://mathshistory.st-andrews.ac.uk/Biographies/Euler/"
---

# Graphs

A **graph** $G = (V, E)$ is a set $V$ of vertices together with a set $E$ of edges, each edge joining a pair of vertices; it is the mathematical abstraction of a network of relationships. Module 6 of CS 810-B (lectures L13 to L18) builds a toolkit on this one definition: vocabulary and the Handshaking Lemma, connectivity proofs, subgraphs and complements, isomorphism, trees, spanning trees, minimum spanning trees and their algorithms, and traversals. This note is the hub: it gives the core definition, Euler's founding story, and a route map to every finer concept.

> [!definition] Graph (CS 810-B L13, slide 4; Rosen §10.1)
> A graph is a pair $G = (V, E)$ where $V$ is a nonempty set of **vertices** and $E$ is a set of **edges**, each edge an unordered pair $\{u, v\}$ (written $(u,v)$ in the course) of vertices. Unless stated otherwise the course's graphs are **simple** (no loops $(v,v)$, no repeated edges), **undirected** and **unweighted**. Variants: multigraphs, directed graphs (edges are ordered pairs), weighted graphs (a weight $w(e)$ on each edge).

A simple undirected graph is the same thing as a symmetric, irreflexive [[Relations|relation]] on $V$: $u \mathrel{E} v$ iff $u$ and $v$ are adjacent. A directed graph is an arbitrary relation, which is why Module 5's relation diagrams look like graphs.

## The story: Königsberg, 1736

> [!story] Throwing the map away
> Königsberg (now Kaliningrad) sat on the river Pregel, which split the city into four land masses joined by seven bridges. The puzzle: can you take a walk that crosses every bridge exactly once? Leonhard Euler answered it in 1736 by discarding everything except *which land masses are joined by which bridges*. He observed that a walk using every bridge once must pass through each intermediate land mass in matched pairs (in on one bridge, out on another), so at most two land masses (the start and the end) can touch an odd number of bridges. In Königsberg all four touch an odd number (5, 3, 3 and 3), so no such walk exists. In modern terms he drew a multigraph and looked at degrees, and his paper is generally regarded as the beginning of graph theory ([Euler, E53, Euler Archive](https://scholarlycommons.pacific.edu/euler-works/53/); [MacTutor biography](https://mathshistory.st-andrews.ac.uk/Biographies/Euler/); Rosen §10.1 and §10.5).

![[L13-konigsberg-to-multigraph.svg]]
*Notice: the map becomes four vertices and seven edges, two of them parallel pairs, so the Königsberg graph is a multigraph rather than a simple graph; every vertex has odd degree.*

## Intuition

Graphs model anything with "things" and "connections": people and friendships, web pages and links, cities and roads, tasks and prerequisites. Asking a question about the network (Is everyone reachable? What is the cheapest wiring? Are these two networks secretly the same?) becomes a question about $V$ and $E$ that can be proved. Almost every proof in the module uses three habits from the slides: **draw a picture**, **name the vertices of every path** ($p_1, \dots, p_k$), and **induct by shrinking** an arbitrary graph (remove a vertex, edge or leaf), never by building up.

![[L13-special-families-gallery.svg]]
*Notice: each family is defined by a rule, not a drawing; the edge counts follow from the Handshaking Lemma (for example, $Q_3$ has 8 vertices of degree 3, so $8 \cdot 3 / 2 = 12$ edges).*

## Route map of Module 6

```mermaid
flowchart TD
    G["Graphs (this hub)"] --> D["Degree and the Handshake Lemma"]
    G --> P["Paths, Cycles and Connectivity"]
    G --> F["Special Graph Families"]
    G --> S["Subgraphs"]
    S --> C["Complement Graphs (HW6)"]
    G --> I["Graph Isomorphism (HW7 Q1-Q2)"]
    P --> T["Trees (HW7 Q3-Q5)"]
    T --> ST["Spanning Trees (HW7 Q6)"]
    ST --> M["Minimum Spanning Trees (HW7 Q7)"]
    M --> K["Kruskal's Algorithm"]
    M --> PR["Prim's Algorithm"]
    ST --> B["Breadth-First Search"]
    ST --> DF["Depth-First Search"]
    K --> PC["Proving Algorithms Correct"]
    PR --> PC
```

| Lecture | Main ideas | Concept notes |
|---|---|---|
| [[L13 Graph Theory]] | vocabulary, Handshaking Lemma, $P_n, C_n, K_n, Q_n$, walks and paths, distance | [[Degree and the Handshake Lemma]], [[Paths, Cycles and Connectivity]], [[Special Graph Families]] |
| [[L14 Subgraphs and Isomorphism]] | connectivity proofs, subgraphs, induced subgraphs, induction warning | [[Subgraphs]], [[Complement Graphs]] |
| [[L15 Isomorphisms and Trees]] | isomorphism and invariants, trees, two leaves, $n-1$ edges | [[Graph Isomorphism]], [[Trees]] |
| [[L16 Spanning Trees and MSTs]] | degree preservation, unique paths, spanning trees exist, MST definition | [[Spanning Trees]], [[Minimum Spanning Trees]] |
| [[L17 MST Algorithms and Correctness]] | Prim, Kruskal, problems as relations, loop invariants, exchange proofs | [[Kruskal's Algorithm]], [[Prim's Algorithm]], [[Proving Algorithms Correct]] |
| [[L18 Graph Traversals]] | BFS, DFS, traversal trees, distances, cut edges, topological sort | [[Breadth-First Search]], [[Depth-First Search]] |

## Worked example

Let $V = \{a, b, c, d\}$ and $E = \{ab, bc, cd, da, ac\}$ (a 4-cycle with one chord).
- Degrees: $a{:}3, b{:}2, c{:}3, d{:}2$; the sum is $10 = 2 \cdot 5$ (Handshaking).
- Connected, with diameter 2 ($d(b, d) = 2$; every other pair is adjacent).
- Cycles: $a, b, c, a$ and $a, c, d, a$ (triangles) and $a, b, c, d, a$.
- Spanning trees: any 3 edges that avoid a cycle, for example $ab, bc, cd$; every spanning tree has $n - 1 = 3$ edges.
- Complement: the only non-edge is $bd$, so $\overline{G}$ is a single edge plus two isolated vertices.

## Non-example

The Königsberg diagram is **not a simple graph**: two pairs of land masses are joined by two bridges each. The course's theorems are stated for simple graphs; the Handshaking Lemma survives in multigraphs (count each edge end), but definitions such as $\deg(v) = |N(v)|$ do not (a vertex with two parallel edges to one neighbor has $|N(v)| = 1$ but two edge ends).

## Common mistakes

> [!warning] Common mistakes
> - Treating a drawing as the graph: crossings, lengths and positions carry no meaning; only adjacency does ([[Graph Isomorphism]]).
> - Using a theorem for simple graphs on a multigraph or directed graph without checking it still holds.
> - Writing "path" where the object built is only a walk ([[Paths, Cycles and Connectivity]]).
> - Inducting by adding a vertex to a smaller graph (see the warning in [[L14 Subgraphs and Isomorphism]]).

## Where it appears

- Lectures L13 to L18 (Module 6); relations as digraphs in [[Relations]]; counting trees and recursion trees later in [[Counting]] and [[Recurrences]]; state diagrams of [[Deterministic Finite Automata]] are directed, labeled multigraphs.
- Homework: [[HW6 Walkthrough]] (complement graphs) and [[HW7 Walkthrough]] Q1 to Q7 (isomorphism, trees, forests, spanning trees, MSTs).

> [!exam] On the exam
> Inferred from course patterns (confidence: practitioner). The final exam's format is not in the course materials. Module 6 supplies natural proof questions: a non-induction graph proof (connectivity, subgraphs, isomorphism or not), an induction proof on trees or graphs (shrink an arbitrary object), and algorithm questions (trace Kruskal, Prim, BFS or DFS). See [[Final Exam Review Pack]], [[Exam Question Bank]] and [[Proof Techniques Toolkit]].

## Sources

- Canon seed file: `references/canon/006-leonhard-euler-solutio-problematis-ad-geometriam-situs-pertinent.md`
- CS 810-B lecture slides L13 to L18, Fall 2026.
- Rosen §10.1 to §10.5, §11.1, §11.4, §11.5.
- Euler, *Solutio problematis ad geometriam situs pertinentis* (1736), E53, [Euler Archive](https://scholarlycommons.pacific.edu/euler-works/53/).

## Related

- [[L13 Graph Theory]]
- [[Degree and the Handshake Lemma]]
- [[Paths, Cycles and Connectivity]]
- [[Special Graph Families]]
- [[Subgraphs]]
- [[Complement Graphs]]
- [[Graph Isomorphism]]
- [[Trees]]
- [[Spanning Trees]]
- [[Minimum Spanning Trees]]
- [[Kruskal's Algorithm]]
- [[Prim's Algorithm]]
- [[Breadth-First Search]]
- [[Depth-First Search]]
- [[Proving Algorithms Correct]]
- [[Relations]]
- [[Start Here]]
