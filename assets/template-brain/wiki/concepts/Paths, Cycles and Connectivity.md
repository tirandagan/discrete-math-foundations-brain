---
type: "concept"
title: "Paths, Cycles and Connectivity"
domain: "Logic, proofs and foundational discrete mathematics (Stevens CS 810-B, Rosen 8th ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
module: 6
rosen: "10.4"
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
  - "[[L14 Subgraphs and Isomorphism]]"
  - "[[Equivalence Relations and Classes]]"
  - "[[Trees]]"
  - "[[Breadth-First Search]]"
source_urls:
  - "https://www.mheducation.com/highered/product/discrete-mathematics-applications-rosen/M9781259676512.html"
---

# Paths, Cycles and Connectivity

A **path** is a route through a graph that never revisits a vertex, two vertices are **connected** when some path joins them, and a **cycle** is a path that closes back on its start. These notions answer "can I get from here to there?" and "how far is it?", and the course proves almost all of its connectivity facts with one trick: build *some* walk, then cite the theorem that a walk can be trimmed to a path.

> [!definition] Walks, paths, cycles, components, distance (CS 810-B L13, slides 11 to 13; Rosen §10.4)
> - A **walk** is a sequence $w_0, w_1, \dots, w_k$ with each $(w_{i-1}, w_i) \in E$; repeats are allowed; its **length** is $k$ (the number of edges).
> - A **path** is a walk with no repeated vertex (hence no repeated edge).
> - A **circuit** (closed walk) has $w_0 = w_k$. A **cycle** is a nontrivial closed path: $w_0 = w_k$, $k \ge 3$ in a simple graph, and no other repeats.
> - $u$ and $v$ are **connected** if a $(u,v)$-path exists; $G$ is **connected** if every pair is.
> - A **component** is a maximal set of mutually connected vertices.
> - The **distance** $d(u,v)$ is the length of a shortest $(u,v)$-path (only for connected pairs); $\operatorname{diam}(G) = \max_{u,v} d(u,v)$.
> - **Cut edge** (bridge) / **cut vertex**: removal increases the number of components (L18).

## Intuition

A walk is what a tourist does; a path is what a careful tourist does. If you can wander from $u$ to $v$ at all, you can shortcut every loop you made and get a path, which is the content of the walk-path theorem. "Connected to" is an equivalence relation (reflexive via the length-0 path, symmetric by reversing, transitive by gluing), so the components are its equivalence classes and partition $V$ ([[Equivalence Relations and Classes]]).

> [!theorem] Key lemmas (L13 slide 12; L14 slides 7 to 11; L18 slide 38)
> 1. **Walk to path:** a $(u,v)$-walk exists iff a $(u,v)$-path exists.
> 2. **Transitivity:** $a \sim b$ and $b \sim c$ imply $a \sim c$.
> 3. **Cycle edges are safe:** if $(u,v)$ lies on a cycle of a connected $G$, then $G - (u,v)$ is connected.
> 4. **Leaves are safe:** if $\deg(v) = 1$ in a connected $G$, then $G - v$ is connected.
> 5. **Bridges:** $(u,v)$ is a cut edge iff it lies on no cycle.

## Picture

```mermaid
flowchart LR
    W["Have: some (u,v)-walk W"] --> R{"W repeats a vertex?"}
    R -- "no" --> P["W is a path: done"]
    R -- "yes" --> S["Take first repeated w_i and its last copy w_j; splice out w_i..w_j"]
    S --> F["Shorter walk, fewer repeats"]
    F --> R
```
*Notice: each splice removes at least one repeated vertex, so the loop terminates; that is the induction on "number of repeated vertices" from L13 slide 12.*

## Worked example

**Claim (L14 slides 9 and 10).** If $C: c_1, \dots, c_k, c_1$ is a cycle in a connected graph $G$, then $G - (c_1, c_k)$ is connected.

**Proof.** Let $x, y$ be any vertices and $P$ an $(x,y)$-path in $G$. *Case 1:* $P$ avoids the edge $(c_1, c_k)$; then $P$ survives. *Case 2:* $P$ steps from $c_1$ to $c_k$ (reversing $P$ if needed); replace that step with the detour $c_1, c_2, \dots, c_k$ around the cycle. The result is an $(x,y)$-walk in $G - (c_1, c_k)$, so $x$ and $y$ are connected by lemma 1. Since $x, y$ were arbitrary, $G - (c_1, c_k)$ is connected. $\blacksquare$

**Distance computation.** In $C_7$, $d(1, 4) = 3$ (path $1,2,3,4$; the other way round has length 4), and $\operatorname{diam}(C_7) = 3$. In general $\operatorname{diam}(C_n) = \lfloor n/2 \rfloor$ and $\operatorname{diam}(P_n) = n - 1$.

## Non-example

$a, b, c, b, d$ is a walk but not a path ($b$ repeats). $a, b, c, a$ is a cycle in $K_3$, but $a, b, a$ is not a cycle (it reuses the edge $ab$; a cycle needs at least 3 distinct vertices in a simple graph). Two vertices in different components have no distance at all, so a disconnected graph has no (finite) diameter.

## Proof template

```text
Goal: u and v are connected (or G is connected).
  1. Let x, y be arbitrary vertices (for "G connected").
  2. Obtain known paths and NAME them: P: x = p1, p2, ..., pk = ____.
  3. Build a sequence W from pieces of known paths/cycles: W: ____.
  4. Check consecutive vertices of W are adjacent (each step is an edge of ____), so W is a walk.
  5. By the walk-path theorem, an (x, y)-path exists, so x and y are connected.

Goal: d(u, v) = k.
  1. Exhibit a (u, v)-path of length k, so d(u, v) <= k.
  2. Show no shorter path exists (usually by contradiction), so d(u, v) >= k.
```

## Common mistakes

> [!warning] Common mistakes
> - Calling a glued sequence of paths a "path" without checking repeats; call it a walk.
> - Proving only $d(u,v) \le k$ when the claim is $d(u,v) = k$; you need the lower bound too.
> - "Adjacent" versus "connected": $a$ and $f$ can be connected without being adjacent (L13 slide 13).
> - Forgetting the case split on whether the removed edge lies on the path.

## Where it appears

- [[L13 Graph Theory]], [[L14 Subgraphs and Isomorphism]], [[L16 Spanning Trees and MSTs]] (spanning-tree existence uses lemma 3), [[L18 Graph Traversals]] (lemma 5, BFS distances).
- [[HW6 Walkthrough]] Q3 (distances in the complement of a disconnected graph: think about vertices in the same component versus different components); [[HW7 Walkthrough]] Q6 (bridges and spanning trees uses lemma 5).
- [[Trees]] (a tree is connected with no cycles), [[Breadth-First Search]] (computes $d(a, v)$).

> [!exam] On the exam
> Connectivity proofs reward the template: name the paths, show each step is an edge, cite walk-to-path. Graders award "proof idea" points for the right detour or gluing idea and "fully correct" points for handling every case. See [[Exam Question Bank]] and [[Proof Techniques Toolkit]].

## Sources

- CS 810-B L13 slides 11 to 15; L14 slides 6 to 11; L18 slides 36 to 38 (Fall 2026).
- Rosen §10.4 (paths, connectedness, components, cut vertices and cut edges).

## Related

- [[Graphs]]
- [[L13 Graph Theory]]
- [[L14 Subgraphs and Isomorphism]]
- [[Equivalence Relations and Classes]]
- [[Trees]]
- [[Spanning Trees]]
- [[Breadth-First Search]]
- [[Proof by Cases]]
- [[Misconception Catalog]]
