---
type: "concept"
title: "Graph Isomorphism"
domain: "Logic, proofs and foundational discrete mathematics (Stevens CS 810-B, Rosen 8th ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
module: 6
rosen: "10.3"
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
  - "[[Bijections and Inverses]]"
  - "[[Equivalence Relations and Classes]]"
  - "[[HW7 Walkthrough]]"
source_urls:
  - "https://www.mheducation.com/highered/product/discrete-mathematics-applications-rosen/M9781259676512.html"
  - "https://mathshistory.st-andrews.ac.uk/Biographies/Cayley/"
---

# Graph Isomorphism

Two graphs are **isomorphic** when there is a one-to-one correspondence between their vertices that matches edges with edges and non-edges with non-edges; isomorphic graphs are the same graph with different names and drawings. To prove two graphs isomorphic you exhibit such a bijection; to prove they are not, you find one **invariant** (a property every isomorphism preserves) on which they differ. An isomorphism from a graph to itself is an **automorphism**, a symmetry of the graph.

> [!definition] Isomorphism and automorphism (CS 810-B L15, slides 7 and 8; HW7 Q2; Rosen §10.3)
> $G_1 = (V_1, E_1)$ and $G_2 = (V_2, E_2)$ are **isomorphic**, $G_1 \cong G_2$, iff there is a bijection $f: V_1 \to V_2$ with
> $$(u,v) \in E_1 \iff (f(u), f(v)) \in E_2 \quad \text{for all } u, v \in V_1.$$
> Such an $f$ is an **isomorphism**. An **automorphism** of $G$ is an isomorphism $f: V(G) \to V(G)$; the identity $f(v) = v$ is the **trivial** automorphism.

## Intuition

A graph is pure adjacency data; a drawing (an **embedding**) is just one way to display it. An isomorphism is a renaming dictionary. Because the condition is an "iff", the dictionary preserves everything defined from adjacency: degrees, neighborhoods, paths, cycles, distances, components. Those preserved quantities are the invariants. Automorphisms are dictionaries that rename a graph into itself, like rotating a regular pentagon.

## Picture

![[L15-isomorphism-relabel-anim.svg]]
*Notice: each pentagon vertex $v$ slides to the position of $f(v)$ and the pentagon becomes the pentagram; every edge $(u,v)$ lands on an edge $(f(u), f(v))$.*

![[L15-invariant-checklist.svg]]
*Notice: each pair agrees on order, size and degree sequence, yet one differing row (components, or triangles) is enough to rule out isomorphism.*

## Worked example

**$C_5$ two ways (L15 slide 7).** Pentagon $1,2,3,4,5$ and star $a,c,e,b,d$ (edges $ac, ce, eb, bd, da$). The map $1\mapsto a$, $2\mapsto c$, $3\mapsto e$, $4\mapsto b$, $5\mapsto d$ is a bijection sending the 5 edges $12, 23, 34, 45, 51$ to $ac, ce, eb, bd, da$. Both graphs have 5 edges, so the image is all of $E_2$, and non-edges also go to non-edges.

**Degree is preserved (L16 slides 5 and 6).** If $f$ is an isomorphism, then $f$ restricted to $N(v)$ is a bijection onto $N(f(v))$, so $\deg(v) = \deg(f(v))$. Consequently the sorted degree sequence is an invariant.

**Isomorphism is reflexive (L16 slide 4).** The identity map is a bijection and preserves edges trivially. HW7 Q1 asks you to prove symmetry; the natural tool is the inverse of a bijection ([[Bijections and Inverses]]). Transitivity follows by composing two isomorphisms (a composition of bijections is a bijection, and each step preserves edges in both directions). Together these make $\cong$ an equivalence relation on graphs ([[Equivalence Relations and Classes]]).

**Automorphisms, a parallel example for HW7 Q2.** In $C_5$ with vertices $0, \dots, 4$ and edges $(i, i+1 \bmod 5)$, the rotation $r(i) = i + 1 \bmod 5$ is a nontrivial automorphism: it is a bijection and $(i, i+1) \mapsto (i+1, i+2)$, again an edge; non-edges $(i, i+2)$ go to non-edges $(i+1, i+3)$. So are the four other rotations (including the identity) and the five reflections $i \mapsto -i + k$: $C_5$ has exactly 10 automorphisms. By contrast, the path $1, 2, 3$ has two (identity and the swap $1 \leftrightarrow 3$), and multiple isomorphisms between two graphs (as in L15's exercise 2, where vertex 1 could go to $b$ or $f$) always come from automorphisms. HW7 Q2 asks for a graph with a nontrivial automorphism for *every* $n \ge 2$; the hint says the right idea makes the proof short. See [[HW7 Walkthrough]].

## Invariants for proving NON-isomorphism

| Invariant | Compare |
|---|---|
| Size | $\lvert V\rvert$, $\lvert E\rvert$ |
| Degrees | sorted degree sequence; $\Delta$, $\delta$ |
| Connectivity | connected or not; number and sizes of components |
| Distances | diameter; distances between vertices of given degrees |
| Cycles | presence of triangles, 4-cycles; bipartite or not; acyclic or not |
| Local structure | degrees of each vertex's neighbors; induced subgraphs present |
| Complement | $G \cong H$ iff $\overline{G} \cong \overline{H}$ (useful for dense graphs) |

**Example.** $K_{3,3}$ and the triangular prism are both 3-regular, connected, with 6 vertices and 9 edges, but the prism contains a triangle and $K_{3,3}$ (bipartite) has no odd cycle, so they are not isomorphic. $C_6$ and $C_3 \cup C_3$ share every degree but differ in the number of components.

## Non-example

Matching invariants do **not** prove isomorphism. Two trees on 7 vertices can both have degree sequence $(3,2,2,1,1,1,1)$ and still differ: in one, the degree-3 vertex is adjacent to two leaves; in the other, to only one. Isomorphism needs an explicit $f$.

## Proof template

```text
Claim: G1 ≅ G2.
  1. Define f: V1 -> V2 by a table: f(v1) = __, f(v2) = __, ...
  2. f is a bijection: every vertex of V2 appears exactly once.
  3. Edges: for each (u, v) in E1, (f(u), f(v)) in E2 [list them].
  4. Non-edges: |E1| = |E2| and f maps E1 injectively into E2, so the images are all of E2;
     hence (f(u), f(v)) in E2 implies (u, v) in E1.
  Conclude: f is an isomorphism, so G1 ≅ G2.

Claim: G1 is not isomorphic to G2.
  1. Name an invariant I preserved by every isomorphism (cite why, e.g. degree preservation).
  2. Compute I(G1) = __ and I(G2) = __; they differ.
  Conclude: no isomorphism exists.
```

## Common mistakes

> [!warning] Common mistakes
> - Checking only that edges map to edges, with $|E_1| \ne |E_2|$ or without the counting argument.
> - Arguing "the drawings look different, so not isomorphic"; drawings carry no information.
> - Using an invariant without saying why isomorphisms preserve it (degree preservation is a theorem, L16).
> - For symmetry (HW7 Q1), forgetting to check that $f^{-1}$ also satisfies the edge condition in *both* directions.

## Where it appears

- [[L14 Subgraphs and Isomorphism]] (preview), [[L15 Isomorphisms and Trees]] (definition, proof moves, exercises), [[L16 Spanning Trees and MSTs]] (reflexivity, degree preservation).
- [[HW7 Walkthrough]] Q1 (symmetry) and Q2 (automorphisms); [[Complement Graphs]] (self-complementary graphs $P_4$, $C_5$); [[Trees]] (counting non-isomorphic trees).

> [!exam] On the exam
> "Isomorphic or not? Prove it" is a standard question: either a bijection table with an edge check, or one named invariant that differs. A correct answer without justification may get no credit, per the midterm's grading note. See [[Exam Question Bank]] and [[Final Exam Review Pack]].

## Sources

- CS 810-B L14 slide 19 (condensed deck), L15 slides 7 to 10, L16 slides 4 to 6 (Fall 2026); HW7 statement (definition of automorphism).
- Rosen §10.3 (isomorphism of graphs, invariants).

## Related

- [[Graphs]]
- [[L15 Isomorphisms and Trees]]
- [[L16 Spanning Trees and MSTs]]
- [[Bijections and Inverses]]
- [[One-to-One and Onto Functions]]
- [[Equivalence Relations and Classes]]
- [[Complement Graphs]]
- [[Degree and the Handshake Lemma]]
- [[HW7 Walkthrough]]
- [[Misconception Catalog]]
