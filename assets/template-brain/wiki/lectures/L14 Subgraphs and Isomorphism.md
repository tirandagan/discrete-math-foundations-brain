---
type: "lecture"
title: "L14 Subgraphs and Isomorphism"
domain: "Logic, proofs and foundational discrete mathematics (Stevens CS 810-B, Rosen 8th ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
module: 6
lecture: 14
rosen: "10.2, 10.3, 10.4"
tags:
  - "domain/logic-proofs-and-foundational-discrete-mathematics-at-the-gradua"
  - "type/lecture"
  - "confidence/evidence-based"
  - "module/6"
  - "topic/graphs"
confidence: "evidence-based"
related:
  - "[[Subgraphs]]"
  - "[[Paths, Cycles and Connectivity]]"
  - "[[Graph Isomorphism]]"
  - "[[Complement Graphs]]"
  - "[[L13 Graph Theory]]"
  - "[[L15 Isomorphisms and Trees]]"
source_urls:
  - "https://www.mheducation.com/highered/product/discrete-mathematics-applications-rosen/M9781259676512.html"
  - "https://mathshistory.st-andrews.ac.uk/Biographies/Cayley/"
---

# L14 Subgraphs and Isomorphism

**Graph proofs are ordinary proofs with one extra habit: name the vertices of every path you touch.** L14 is the lecture where graph theory stops being vocabulary and becomes proof. It proves that connectivity is transitive, that deleting an edge on a cycle (or a degree-1 vertex) cannot disconnect a graph, and it defines subgraphs and induced subgraphs with two short proofs about them. It closes with a warning about a seductive but broken style of graph induction, and previews isomorphism: when are two drawings "the same graph"?

> [!abstract] At a glance
> - **Proof playbook:** draw a picture; prove "connected" by exhibiting a walk; name path vertices $p_1, \dots, p_k$; prove distance bounds with an explicit path plus a "no shorter path" argument.
> - Connectivity is **transitive** (glue two paths into a walk).
> - Removing an edge on a cycle, or a vertex of degree 1, keeps a connected graph connected.
> - **Subgraph:** $V' \subseteq V$, $E' \subseteq E$. **Induced subgraph:** $V' \subseteq V$ and $E' = E \cap (V' \times V')$.
> - Induced subgraphs of $K_n$ are complete; induced subgraphs of $P_n$ need not be paths.
> - **Graph induction warning:** never "build up" from $k$ to $k+1$; start from an arbitrary $(k+1)$-object and shrink it.
> - Rosen §10.2 (subgraphs), §10.3 (isomorphism), §10.4 (connectivity). Builds on: [[L13 Graph Theory]], [[Mathematical Induction]]. Unlocks: [[Complement Graphs]], [[Graph Isomorphism]], [[L15 Isomorphisms and Trees]].

## The story

Why care whether two drawings are "the same graph"? One of the first people to need the answer was Arthur Cayley, who in the 1870s used trees to count chemical **isomers**: molecules with the same formula but different structure ([MacTutor biography of Cayley](https://mathshistory.st-andrews.ac.uk/Biographies/Cayley/)). Butane and isobutane are both $\mathrm{C_4H_{10}}$, yet their carbon skeletons are different graphs: a path $P_4$ in butane and a star $K_{1,3}$ in isobutane. Both skeletons have 4 vertices and 3 edges; the degree sequences $(2,2,1,1)$ and $(3,1,1,1)$ tell them apart. "Same counts but a different shape" is exactly the distinction that [[Graph Isomorphism]] makes precise, and the word *isomorphism* (Greek for "same form") shares its root with *isomer*.

## Picture it

![[L14-subgraph-vs-induced.svg]]
*Notice: the middle panel may drop edges 13 and 24 because a subgraph only needs $E' \subseteq E$; the induced subgraph on the same four vertices is forced to keep every edge of $G$ among them.*

![[L14-complement-p4.svg]]
*Notice: the complement (HW6's construction) keeps the vertex set and swaps edges with non-edges; redrawn, the complement of $P_4$ is again a path on four vertices, so $P_4 \cong \overline{P_4}$.*

## Core ideas

### Connectivity proofs

> [!theorem] Connectivity is transitive (slides 7 and 8)
> If $a$ is connected to $b$ and $b$ is connected to $c$, then $a$ is connected to $c$.

*Proof.* Take an $(a,b)$-path $P: a = p_0, \dots, p_k = b$ and a $(b,c)$-path $Q: b = q_0, \dots, q_j = c$. The sequence $R: p_0, \dots, p_k = q_0, \dots, q_j$ has consecutive vertices joined by edges of $P$ or $Q$, so it is an $(a,c)$-walk. A walk gives a path ([[L13 Graph Theory]]), so $a$ is connected to $c$. $\blacksquare$

Note that $R$ may repeat vertices: that is why the proof goes through "walk" rather than claiming $R$ is a path. Together with reflexivity and symmetry, this makes "is connected to" an equivalence relation whose classes are the components ([[Equivalence Relations and Classes]]).

> [!theorem] Cycle edges are safe to delete (slides 9 and 10)
> If $C$ is a cycle in a connected graph $G$ and $(u,v)$ is an edge of $C$, then $G - (u,v)$ is connected.

*Proof.* Write $C: c_1, c_2, \dots, c_k, c_1$ and, without loss of generality, let the removed edge be $(c_1, c_k)$. Take any $x, y$; $G$ is connected, so there is an $(x,y)$-path $P$ in $G$.
- *Case 1:* $P$ avoids $(c_1, c_k)$. Then $P$ is a path in $G - (c_1, c_k)$.
- *Case 2:* $P$ uses it, say $p_i = c_1$, $p_{i+1} = c_k$ (reverse $P$ if needed). Replace that one step by the long way around the cycle: $x, \dots, p_i = c_1, c_2, \dots, c_k = p_{i+1}, \dots, y$. Every step is an edge of $P$ or $C$ other than the deleted one, so this is an $(x,y)$-walk in $G - (c_1, c_k)$.

Either way $x$ and $y$ are connected, so $G - (c_1, c_k)$ is connected. $\blacksquare$ (This is a [[Proof by Cases]], and the detour trick returns in [[Spanning Trees]].)

> [!theorem] Leaves are safe to delete (slide 11)
> If $\deg(v) = 1$ in a connected graph $G$, then $G - v$ is connected.

*Proof idea.* For $x, y \ne v$ take an $(x,y)$-path in $G$. Every *interior* vertex of a path has two distinct neighbors on the path, hence degree at least 2, so $v$ cannot be interior; it is not an endpoint either. The path survives in $G - v$. This lemma powers every "remove a leaf" induction on [[Trees]].

### Subgraphs

> [!definition] Subgraph and induced subgraph (slide 12; Rosen §10.2)
> $G' = (V', E')$ is a **subgraph** of $G = (V, E)$ iff $V' \subseteq V$ and $E' \subseteq E$. It is an **induced subgraph** (the subgraph induced by $V'$) iff $V' \subseteq V$ and $E' = E \cap (V' \times V')$: it keeps *every* edge of $G$ whose endpoints both lie in $V'$.

How to prove each (slide 13): for a subgraph, prove two subset relations. For an induced subgraph, prove $V' \subseteq V$ and the edge *equality* $(u,v) \in E' \iff u, v \in V' \wedge (u,v) \in E$, which is two subset proofs ([[Subset and Set Equality Proofs]]). Full note: [[Subgraphs]].

> [!example] Every induced subgraph of $K_n$ is complete (slides 14 and 15)
> Let $G = (V', E')$ be induced in $K_n$ and let $u \ne v$ in $V'$. They are distinct vertices of $K_n$, so $(u,v) \in E(K_n)$. Since $G$ is induced and both endpoints lie in $V'$, $(u,v) \in E'$. Every pair is adjacent, so $G$ is complete.

> [!example] Not every induced subgraph of a path is a path (slide 16)
> In $P_3$ (edges $12$, $23$), delete vertex 2. The result has vertices 1 and 3 and no edge (1 and 3 were not adjacent in $P_3$), so it is induced, but it is disconnected while every path graph is connected. One counterexample settles a "not all" claim ([[Proof by Example and Counterexample]]).

### The graph induction warning

> [!warning] A false claim with a convincing "proof" (slide 17)
> **Claim:** if every vertex of $G$ has degree at least 1, then $G$ is connected. **Counterexample:** two disjoint edges ($P_2 \cup P_2$).
> **"Proof":** base case $P_2$; for the step, take a good graph on $k$ vertices, add a new vertex $v$ with at least one edge, and observe the result is connected.
> **The bug** (L15, slide 6): not every graph on $k+1$ vertices with $\delta \ge 1$ arises by adding one vertex to a smaller graph with $\delta \ge 1$. Two disjoint edges cannot be built that way, so the step proves the claim only for the graphs it happens to construct.
> **The moral:** in the inductive step, start with an *arbitrary* graph on $k+1$ vertices (or edges), remove something to get a smaller graph that satisfies the hypothesis, apply the IH, then put the piece back. The Handshaking proof in L13 and the tree proofs in L15 all follow this shrink-down shape.

### Preview: isomorphism

Two graphs are **isomorphic**, $G_1 \cong G_2$, when some bijection $f: V_1 \to V_2$ satisfies $(u,v) \in E_1 \iff (f(u), f(v)) \in E_2$. Drawings (embeddings) of the same graph can look completely different; the full treatment is in [[L15 Isomorphisms and Trees]] and [[Graph Isomorphism]].

## How it is tested

- **Connectivity proofs** with named paths and cases: the cycle-edge lemma is the template for HW7 problems about bridges and spanning trees ([[HW7 Walkthrough]]).
- **Subgraph and induced-subgraph proofs** are set-equality proofs in disguise; HW6 asks you to reason about complement graphs that share a vertex set ([[HW6 Walkthrough]], [[Complement Graphs]]).
- **"Not all" claims** need one explicit counterexample with a sentence explaining why it fails.
- **Spot the flawed induction** is a natural exam question; the scoring pattern for proofs is "proof idea" plus "fully correct" points ([[Exam Question Bank]]).

## Common mistakes

> [!warning] Common mistakes
> 1. **Glued paths called a path.** Two concatenated paths can revisit vertices; call it a walk, then invoke walk-to-path.
> 2. **Proving "induced" with one direction only.** Showing $E' \subseteq E \cap (V' \times V')$ proves only "subgraph"; you also need every edge of $G$ inside $V'$ to be in $E'$.
> 3. **Build-up induction.** Adding a vertex to a $k$-graph does not reach every $(k+1)$-graph. Shrink an arbitrary one instead.
> 4. **Forgetting to reverse the path.** In the cycle-edge proof the removed edge might be traversed as $c_k \to c_1$; say "reversing $P$ if necessary".
> 5. **Not drawing a picture.** The slides say it twice for a reason: most graph proof ideas come from a sketch.

## Self-check

> [!question]- Q1. Is $G - (u,v)$ always an induced subgraph of $G$?
> **Answer.** No. It keeps both $u$ and $v$ but drops the edge between them, so it is not induced by its vertex set (which is all of $V$). $G - v$, by contrast, is always induced by $V - \{v\}$.

> [!question]- Q2. Give a connected graph and an edge whose removal disconnects it. Why doesn't the cycle lemma apply?
> **Answer.** $P_3$ and either edge. Neither edge lies on a cycle (a path has none), so the lemma's hypothesis fails.

> [!question]- Q3. Prove that $P_i$ is an induced subgraph of $P_j$ when $i \le j$ (L15 slide 4).
> **Answer.** $V(P_i) = [i] \subseteq [j] = V(P_j)$. An edge $(k, k+1)$ of $P_i$ has $k+1 \le i \le j$, so it is an edge of $P_j$. Conversely an edge of $P_j$ with both ends in $[i]$ has the form $(k, k+1)$ with $k+1 \le i$, so it is in $P_i$. Both inclusions hold.

> [!question]- Q4. Is every subgraph of $K_n$ complete?
> **Answer.** No. $K_3$ minus one edge is a subgraph of $K_3$ (fewer edges, same vertices) and is $P_3$, not complete. Completeness is inherited only by *induced* subgraphs.

> [!question]- Q5. Why can a degree-1 vertex never be an interior vertex of a path?
> **Answer.** An interior vertex $p_i$ is adjacent to both $p_{i-1}$ and $p_{i+1}$, which are distinct because a path repeats no vertex, so $\deg(p_i) \ge 2$.

> [!question]- Q6. What exactly is wrong with the "every vertex has degree $\ge 1$ implies connected" proof?
> **Answer.** The inductive step only considers graphs obtained by adding a vertex to a smaller graph with $\delta \ge 1$. $P_2 \cup P_2$ has no vertex whose removal leaves such a graph, so the step never covers it.

## Sources

- CS 810-B L14 *Subgraphs and isomorphisms* slides, Fall 2026, plain, in-class marked and condensed versions (slides 4 to 19); L15 slides 4 to 6 for the review example and the induction moral.
- Rosen §10.2 (subgraphs), §10.3 (isomorphism), §10.4 (connectivity).
- MacTutor biography of Arthur Cayley for the isomer story.

## Related

- [[Subgraphs]]
- [[Paths, Cycles and Connectivity]]
- [[Graph Isomorphism]]
- [[Complement Graphs]]
- [[L13 Graph Theory]]
- [[L15 Isomorphisms and Trees]]
- [[Proof by Cases]]
- [[Proof Techniques Toolkit]]
- [[Misconception Catalog]]
