---
type: "concept"
title: "Subgraphs"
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
  - "[[L14 Subgraphs and Isomorphism]]"
  - "[[Subset and Set Equality Proofs]]"
  - "[[Complement Graphs]]"
  - "[[Spanning Trees]]"
  - "[[Special Graph Families]]"
source_urls:
  - "https://www.mheducation.com/highered/product/discrete-mathematics-applications-rosen/M9781259676512.html"
---

# Subgraphs

A **subgraph** of $G$ is any graph obtained by keeping some of $G$'s vertices and some of the edges among them; an **induced subgraph** keeps a chosen set of vertices and *all* of the edges $G$ has among them. Because both are defined by subset conditions, subgraph proofs are set proofs: two inclusions for a subgraph, and an inclusion plus an edge-set *equality* for an induced subgraph.

> [!definition] Subgraph and induced subgraph (CS 810-B L14, slides 12 and 13; Rosen §10.2)
> $G' = (V', E')$ is a **subgraph** of $G = (V, E)$ iff $V' \subseteq V$ and $E' \subseteq E$.
> $G'$ is an **induced subgraph** of $G$ (the subgraph **induced by** $V'$, written $G[V']$) iff $V' \subseteq V$ and $E' = E \cap (V' \times V') = \{(u,v) \in E : u, v \in V'\}$.
> A **spanning subgraph** has $V' = V$ (a spanning tree is a spanning subgraph that is a tree).

## Intuition

A subgraph is a "partial photocopy": you may erase vertices (and must then erase their edges), and you may erase any further edges you like. An induced subgraph is a "crop": pick a region of vertices and keep exactly what the original shows there, erasing nothing else. Operations from L13 fit in: $G - v = G[V - \{v\}]$ is always induced; $G - (u,v)$ is a spanning subgraph that is not induced, since it keeps both $u$ and $v$ but not the edge between them.

## Picture

![[L14-subgraph-vs-induced.svg]]
*Notice: both right-hand graphs use vertices $\{1,2,3,4\}$; the middle one is allowed to drop edges 13 and 24, but the induced one must keep every edge of $G$ among those four vertices.*

## Worked example

**Claim (L14 slides 14 and 15).** Every induced subgraph of $K_n$ is complete.
**Proof.** Let $G = (V', E')$ be induced in $K_n$ and let $u \ne v \in V'$. Then $u, v$ are distinct vertices of $K_n$, so $(u,v) \in E(K_n)$; since $G$ is induced and $u, v \in V'$, $(u,v) \in E'$. Every pair of distinct vertices of $G$ is adjacent, so $G$ is complete. $\blacksquare$

**Claim (L15 slide 4).** $P_i$ is an induced subgraph of $P_j$ when $i \le j$. Show $[i] \subseteq [j]$; show each edge $(k, k+1)$ of $P_i$ is an edge of $P_j$; and show each edge of $P_j$ with both ends in $[i]$ is $(k, k+1)$ with $k + 1 \le i$, hence an edge of $P_i$. The last two steps are the two inclusions of the edge equality.

**Parallel example for HW6.** With a fixed vertex set $V$, subgraphs of $G$ on the same vertex set correspond to subsets of $E$. So "subgraph with the same vertex set" is just $E_1 \subseteq E_2$, and statements about complements of such graphs become statements about complements of edge sets within all possible pairs: the same De Morgan-style reasoning as in [[Set Operations]]. (HW6 Q1 asks you to carry this out; see [[HW6 Walkthrough]].)

## Non-example

$P_3 - 2$ (vertices 1 and 3, no edge) is an induced subgraph of $P_3$ but not a path, since it is disconnected (L14 slide 16). And $K_3$ minus an edge is a subgraph of $K_3$ that is not complete, because it is not induced. Completeness passes to induced subgraphs only.

## Proof template

```text
Claim: G1 = (V1, E1) is a subgraph of G2 = (V2, E2).
  1. Let v in V1 be arbitrary. ... so v in V2.            (V1 ⊆ V2)
  2. Let (u, v) in E1 be arbitrary. ... so (u, v) in E2.  (E1 ⊆ E2)

Claim: G1 is the subgraph of G2 induced by V1.
  1. V1 ⊆ V2 as above.
  2. (⊆) Let (u, v) in E1. Show u, v in V1 and (u, v) in E2.
  3. (⊇) Let (u, v) in E2 with u, v in V1. Show (u, v) in E1.
```

## Common mistakes

> [!warning] Common mistakes
> - Proving only one inclusion of $E' = E \cap (V' \times V')$; that shows "subgraph", not "induced".
> - Keeping an edge whose endpoint was deleted; $E'$ must be pairs of vertices *in $V'$*.
> - Assuming properties pass to all subgraphs (completeness, connectivity); most pass only to some, and connectivity can fail even for induced ones.
> - Confusing "spanning" (all vertices) with "induced" (all edges among the chosen vertices).

## Where it appears

- [[L14 Subgraphs and Isomorphism]] (definitions, $K_n$ and $P_n$ exercises), [[L15 Isomorphisms and Trees]] (review example $P_i \subseteq P_j$, subtrees $T - v$), [[L16 Spanning Trees and MSTs]] (spanning subgraphs).
- [[Complement Graphs]] and [[HW6 Walkthrough]] Q1; [[Spanning Trees]] and [[HW7 Walkthrough]] Q6.

> [!exam] On the exam
> A subgraph question is a [[Subset and Set Equality Proofs|set-inclusion proof]] in graph clothing. Write the two (or three) inclusions as labeled parts so the grader sees the structure. See [[Exam Question Bank]].

## Sources

- CS 810-B L14 slides 12 to 16, L15 slide 4 (Fall 2026).
- Rosen §10.2 (subgraphs, induced subgraphs, unions of graphs).

## Related

- [[Graphs]]
- [[L14 Subgraphs and Isomorphism]]
- [[Subset and Set Equality Proofs]]
- [[Set Operations]]
- [[Complement Graphs]]
- [[Spanning Trees]]
- [[Special Graph Families]]
- [[Proof by Example and Counterexample]]
