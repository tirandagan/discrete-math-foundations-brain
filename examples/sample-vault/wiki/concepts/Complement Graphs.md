---
type: "concept"
title: "Complement Graphs"
domain: "Logic, proofs and foundational discrete mathematics (Stevens CS 810-B, Rosen 8th ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
module: 6
rosen: "10.2, 10.3"
tags:
  - "domain/logic-proofs-and-foundational-discrete-mathematics-at-the-gradua"
  - "type/concept"
  - "confidence/evidence-based"
  - "module/6"
  - "topic/graphs"
  - "homework/hw6"
confidence: "evidence-based"
related:
  - "[[Graphs]]"
  - "[[Subgraphs]]"
  - "[[Degree and the Handshake Lemma]]"
  - "[[Special Graph Families]]"
  - "[[HW6 Walkthrough]]"
  - "[[Set Operations]]"
source_urls:
  - "https://www.mheducation.com/highered/product/discrete-mathematics-applications-rosen/M9781259676512.html"
---

# Complement Graphs

The **complement** $\overline{G}$ of a simple graph $G$ has the same vertices as $G$, and two distinct vertices are adjacent in $\overline{G}$ exactly when they are *not* adjacent in $G$. It is the graph-theory version of a set complement, taken inside the set of all possible edges, and it is the topic of all five problems on HW6.

> [!definition] Complement graph (HW6 statement; Rosen §10.2 exercises)
> For a simple graph $G = (V, E)$, $\overline{G} = (V', E')$ where $V' = V$ and
> $$E' = \{(u,v) : u \ne v \ \wedge\ (u,v) \in (V' \times V') \setminus E\}.$$
> Equivalently, $E' = E(K_n) \setminus E$, where $K_n$ is the complete graph on the same $n$ vertices.

## Intuition

Picture all $\binom{n}{2}$ possible edges on $V$ as one big set $U = E(K_n)$. The graph $G$ colors some of them; $\overline{G}$ is the uncolored rest. Everything you know about set complements relative to a universe applies: $E$ and $\overline{E}$ are disjoint, together they fill $U$, complementing twice returns the original, and complementing reverses inclusions ([[Set Operations]], [[De Morgan's Laws]]).

## Picture

![[L14-complement-p4.svg]]
*Notice: on the same four vertex positions, the three missing edges of $P_4$ become the three edges of $\overline{P_4}$, and redrawing them as $3, 1, 4, 2$ shows a path again: $P_4$ is self-complementary.*

## Lemmas you will need

> [!theorem] Basic facts about $\overline{G}$ (for a simple graph on $n$ vertices)
> 1. **Involution:** $\overline{\overline{G}} = G$.
> 2. **Edge count:** $|E(\overline{G})| = \dfrac{n(n-1)}{2} - |E(G)|$, since $E(G)$ and $E(\overline{G})$ are disjoint subsets of $E(K_n)$ whose union is $E(K_n)$, and $|E(K_n)| = n(n-1)/2$.
> 3. **Degree:** $\deg_{\overline{G}}(v) = (n - 1) - \deg_G(v)$, since each of the other $n - 1$ vertices is a neighbor of $v$ in exactly one of $G$, $\overline{G}$.
> 4. **Isomorphism passes to complements:** $G \cong H$ iff $\overline{G} \cong \overline{H}$ (the same bijection works, because it preserves non-edges too).

Facts 2 and 3 are the identities the HW6 hints point at ("$|A - B| = |A| - |B|$ when $B \subseteq A$" and "$|A \cup B| = |A| + |B|$ for disjoint sets"). They are tools, not answers: HW6 asks you to combine them with definitions in specific ways; see [[HW6 Walkthrough]].

## Worked example (a proof that is not on HW6)

**Claim.** $\overline{\overline{G}} = G$ for every simple graph $G$.

**Proof.** Both graphs have vertex set $V$. For distinct $u, v \in V$: $(u,v) \in E(\overline{\overline{G}})$ iff $(u,v) \notin E(\overline{G})$ iff $\neg\big((u,v) \notin E(G)\big)$ iff $(u,v) \in E(G)$. So the edge sets are equal, and $\overline{\overline{G}} = G$. $\blacksquare$

Notice the shape: a chain of "iff"s that unfolds the definition twice. Most complement proofs are this kind of definition-chasing plus one counting fact.

## More parallel examples

- $\overline{K_n}$ is the empty graph on $n$ vertices (no edges), and vice versa.
- $\overline{C_5} \cong C_5$: in the pentagon $1,2,3,4,5$, the non-edges are the five "diagonals", which form the pentagram $1,3,5,2,4,1$, again a 5-cycle. So $C_5$ is self-complementary, like $P_4$.
- $\overline{K_{1,3}}$ (complement of a star with three leaves) is a triangle on the leaves plus an isolated center.
- $\overline{K_2 \cup K_2}$ (two disjoint edges $12$, $34$) has edges $13, 14, 23, 24$: the 4-cycle $1, 3, 2, 4, 1$, which is connected with diameter 2. Compare this with HW6 Q3, which asks for a general statement about complements of disconnected graphs.
- Edge counts: $|E(P_n)| = n - 1$ and $|E(\overline{P_n})| = n(n-1)/2 - (n-1) = (n-1)(n-2)/2$. For $n = 4$ both equal 3, matching the picture. HW6 Q5 asks when they can be equal.

## Non-example

The complement is defined only relative to a fixed vertex set. "The complement of $P_4$" means within its own 4 vertices; if $P_4$ is viewed as a subgraph of a 5-vertex graph, its complement there is a different graph. Also, $\overline{G}$ is **not** "$G$ with edges reversed" (that is the converse of a directed graph).

## Proof template

```text
Claim about complement graphs.
  1. Fix the vertex set V with |V| = n; recall E(Gbar) = {(u,v) : u != v, (u,v) not in E(G)}.
  2. Unfold membership: (u,v) in E(Gbar) iff u != v and (u,v) not in E(G).
  3. Edge or degree counting: use E(G) and E(Gbar) disjoint with union E(K_n):
       |E(Gbar)| = n(n-1)/2 - |E(G)|;  deg_Gbar(v) = (n-1) - deg_G(v).
  4. Distances/connectivity: name vertices u, v and split into cases
       (adjacent in G or not; same component of G or not); exhibit a short path in Gbar.
```

## Common mistakes

> [!warning] Common mistakes
> - Including loops $(v,v)$ in $\overline{G}$: the definition requires $u \ne v$, which is why degrees use $n - 1$, not $n$.
> - Forgetting that $\overline{G}$ has the **same** vertex set, including isolated vertices.
> - Treating "$G$ and $\overline{G}$ have the same number of edges" as automatic; it forces $|E(G)| = n(n-1)/4$.
> - Claiming a distance bound in $\overline{G}$ without exhibiting a path.

## Where it appears

- [[HW6 Walkthrough]] (all five problems: subgraph reversal, regularity, distances, unions, $P_n$ versus $\overline{P_n}$).
- [[Subgraphs]] (inclusion of edge sets), [[Degree and the Handshake Lemma]] (degree identity), [[Graph Isomorphism]] (self-complementary graphs, complements as an invariant check), [[Special Graph Families]].

> [!exam] On the exam
> Inferred from course patterns (confidence: practitioner): a complement problem is a compact way to test definitions, set reasoning and graph proof structure at once, so a short complement proof is a plausible final-exam item. See [[Final Exam Review Pack]] and [[Exam Question Bank]].

## Sources

- CS 810-B HW6 problem statement (definition of $\overline{G}$, the $P_4$ example, hints), due 10/30/26.
- Rosen §10.2 (complementary graphs appear in the exercises), §10.3 (self-complementary graphs in the exercises).

## Related

- [[Graphs]]
- [[Subgraphs]]
- [[Degree and the Handshake Lemma]]
- [[Special Graph Families]]
- [[Graph Isomorphism]]
- [[Set Operations]]
- [[De Morgan's Laws]]
- [[HW6 Walkthrough]]
- [[Misconception Catalog]]
