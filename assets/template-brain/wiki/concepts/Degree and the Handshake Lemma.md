---
type: "concept"
title: "Degree and the Handshake Lemma"
domain: "Logic, proofs and foundational discrete mathematics (Stevens CS 810-B, Rosen 8th ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
module: 6
rosen: "10.2"
tags:
  - "domain/logic-proofs-and-foundational-discrete-mathematics-at-the-gradua"
  - "type/concept"
  - "confidence/evidence-based"
  - "module/6"
  - "topic/graphs"
confidence: "evidence-based"
related:
  - "[[Graphs]]"
  - "[[L13 Graph Theory]]"
  - "[[Special Graph Families]]"
  - "[[Mathematical Induction]]"
  - "[[Complement Graphs]]"
  - "[[Trees]]"
source_urls:
  - "https://www.mheducation.com/highered/product/discrete-mathematics-applications-rosen/M9781259676512.html"
  - "https://scholarlycommons.pacific.edu/euler-works/53/"
---

# Degree and the Handshake Lemma

The **degree** of a vertex is the number of its neighbors, and the **Handshake Lemma** says the degrees of any graph add up to exactly twice the number of edges, because every edge is counted once from each end. It is the first theorem of graph theory most students meet, and it quietly powers edge counts for $K_n$, regular graphs, trees and complements.

> [!definition] Degree, neighborhood, Handshake Lemma (CS 810-B L13, slides 5 and 6; Rosen §10.2)
> For a vertex $v$ of a simple graph $G$, the **neighborhood** is $N(v) = \{u : (u,v) \in E\}$ and the **degree** is $\deg(v) = |N(v)|$. $\Delta(G)$ and $\delta(G)$ denote the maximum and minimum degree. A vertex of degree 0 is **isolated**; a vertex of degree 1 is a **leaf** (pendant vertex).
>
> **Handshake Lemma.** For every simple graph $G = (V, E)$: $\displaystyle\sum_{v \in V} \deg(v) = 2|E|$.
>
> **Corollary.** Every graph has an even number of vertices of odd degree.

## Intuition

Count "edge ends". Each edge has exactly two ends, so there are $2|E|$ ends in total. Each vertex $v$ holds exactly $\deg(v)$ ends. Counting the same set of ends two ways gives the lemma; this is a **double-counting** argument. Euler's Königsberg argument is the same count on a multigraph, which is why the lemma also holds there if each edge end is counted.

## Picture

![[L13-handshake-edge-ends-anim.svg]]
*Notice: each edge contributes one token to each endpoint, so the tally climbs in steps of 2 and ends at $2 + 2 + 2 + 3 + 1 = 10 = 2 \cdot 5$.*

## Worked example

**Proof by induction on $|E|$ (the course's proof, L13 slide 6).** Base: $|E| = 0$ gives all degrees 0 and $\sum \deg = 0 = 2 \cdot 0$. Step: assume the formula for all graphs with $k$ edges; given $G$ with $k+1$ edges, delete one edge $(u, v)$. The smaller graph has degree sum $2k$ by the IH, and restoring $(u,v)$ adds 1 to $\deg(u)$ and 1 to $\deg(v)$, so the sum is $2k + 2 = 2(k+1)$.

**Edge counts that follow.**
- $K_n$: every vertex has degree $n - 1$, so $|E| = n(n-1)/2$.
- A $k$-regular graph on $n$ vertices (every degree $k$): $|E| = kn/2$, so $kn$ must be even. There is no 3-regular graph on 7 vertices.
- $Q_n$: $2^n$ vertices of degree $n$, so $|E| = n\,2^{n-1}$.
- A tree on $n$ vertices has $n - 1$ edges ([[Trees]]), so its degrees sum to $2n - 2$.

**Degree under operations** (useful for [[Complement Graphs]] and HW6): in $G - v$, each neighbor of $v$ loses one degree and $|E|$ drops by $\deg(v)$. In the complement $\overline{G}$ on $n$ vertices, $v$ is adjacent to exactly the other vertices it was *not* adjacent to, so $\deg_{\overline{G}}(v) = (n - 1) - \deg_G(v)$. HW6 Q2 builds on that identity; see [[HW6 Walkthrough]].

**Degree under isomorphism:** an isomorphism $f$ satisfies $\deg(v) = \deg(f(v))$ (L16), so the sorted degree sequence is an invariant ([[Graph Isomorphism]]).

## Non-example: an even sum is not enough

Degrees $4, 3, 2, 1, 0$ sum to 10, yet no simple graph has them: on 5 vertices a degree-4 vertex is adjacent to every other vertex, including the one that should have degree 0 (L13 slide 8). The Handshake Lemma gives a **necessary** condition only. To show a sequence **is** realizable, draw a graph; to show it is not, find an obstruction: odd sum, some degree $> n - 1$, or a degree-$(n-1)$ vertex together with a degree-0 vertex.

## Proof template

```text
Claim: some degree sequence d1, ..., dn is (or is not) realizable by a simple graph.
To refute:
  1. Sum the degrees: d1 + ... + dn = ____.
  2. If odd: contradicts sum of degrees = 2|E| (Handshake Lemma). Done.
  3. Else look for: some di > n - 1, or a vertex of degree n - 1 alongside a vertex of degree 0,
     or k vertices of degree n - 1 while another vertex has degree < k.
To confirm:
  1. Draw / list an explicit edge set E = {____}.
  2. Check each vertex's degree matches.
```

## Common mistakes

> [!warning] Common mistakes
> - Stating the lemma as $\sum \deg(v) = |E|$; each edge counts **twice**.
> - Concluding existence from an even sum (see the non-example).
> - Forgetting that $\deg(v) \le n - 1$ in a simple graph.
> - Writing $\deg(v)$ for the number of incident edges in a multigraph and then using $|N(v)|$; in multigraphs these differ.

## Where it appears

- [[L13 Graph Theory]] (statement, proof, degree-sequence exercises); [[L16 Spanning Trees and MSTs]] (isomorphisms preserve degree).
- [[HW6 Walkthrough]] (regular graphs and complements, edge counting for $P_n$ and $\overline{P_n}$); [[HW7 Walkthrough]] Q3 (regular trees).
- [[Special Graph Families]] (edge counts of $K_n$, $Q_n$, $K_{m,n}$, regular graphs).

> [!exam] On the exam
> Degree-sequence existence questions and edge-count computations are fast points: state the Handshake Lemma by name, show the arithmetic, and draw a witness graph when the answer is "yes". See [[Exam Question Bank]].

## Sources

- CS 810-B L13 *Introduction to graph theory* slides, Fall 2026, slides 5 to 8; L16 slides 5 and 6.
- Rosen §10.2 (the Handshaking Theorem and its corollary on odd-degree vertices).

## Related

- [[Graphs]]
- [[L13 Graph Theory]]
- [[Special Graph Families]]
- [[Complement Graphs]]
- [[Trees]]
- [[Mathematical Induction]]
- [[Graph Isomorphism]]
- [[Misconception Catalog]]
