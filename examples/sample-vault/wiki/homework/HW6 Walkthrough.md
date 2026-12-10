---
type: "homework"
title: "HW6 Walkthrough"
domain: "Logic, proofs and foundational discrete mathematics (Stevens CS 810-B, Rosen 8th ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
rosen: "10.1, 10.2, 10.3, 10.4"
tags:
  - "domain/logic-proofs-and-foundational-discrete-mathematics-at-the-gradua"
  - "type/homework"
  - "confidence/practitioner"
  - "module/6"
  - "topic/graphs"
confidence: "practitioner"
related:
  - "[[Homework Hub]]"
  - "[[L13 Graph Theory]]"
  - "[[L14 Subgraphs and Isomorphism]]"
  - "[[Complement Graphs]]"
  - "[[Subgraphs]]"
  - "[[Degree and the Handshake Lemma]]"
  - "[[Paths, Cycles and Connectivity]]"
  - "[[Special Graph Families]]"
source_urls:
  - "https://www.mheducation.com/highered/product/discrete-mathematics-applications-rosen/M9781259676512.html"
  - "https://scholarlycommons.pacific.edu/euler-works/53/"
---

# HW6 Walkthrough

**HW6 is five short proofs about the complement graph $\overline{G}$: same vertices, exactly the missing edges.** Due 10/30/26. The handout does not state a choose-$k$ rule, and **no official solution has been released**, so every solution below is brain-authored. Work the hint ladder first; open the full solution only after an honest attempt. These are the kind of graph proofs most likely to appear after the midterm (see the inferred section of [[Exam Intelligence]]).

> [!abstract] At a glance
> - Definition: $\overline{G} = (V, \overline{E})$ with $\overline{E} = \{(u,v) \mid u \ne v,\ (u,v) \notin E(G)\}$ ([[Complement Graphs]]).
> - Q1 [[Subgraphs]] reverse under complement; Q2 regularity survives ([[Degree and the Handshake Lemma]]); Q3 a disconnected graph has a complement of diameter at most 2 ([[Paths, Cycles and Connectivity]]); Q4 $G \cup \overline{G} = K_n$; Q5 $P_n$ and $\overline{P_n}$ have equal edge counts only for $n = 1, 4$ ([[Special Graph Families]]).
> - Lectures: [[L13 Graph Theory]], [[L14 Subgraphs and Isomorphism]]. Rosen §10.1 to §10.4.
> - Note on notation: in the plain-text handout the overbars were lost, so "$G_2$ is a subgraph of $G_1$" in Q1 means $\overline{G_2} \subseteq \overline{G_1}$, and Q2 means "if $G$ is regular, $\overline{G}$ is regular".

![[HW6-complement-p4-anim.svg]]
*Notice: the amber edges of $\overline{P_4}$ are exactly the three pairs missing from $P_4$; together the two edge sets tile $K_4$ (3 + 3 = 6), and $\overline{P_4}$ is itself the path $c$-$a$-$d$-$b$.*

> [!tip] One move solves most of HW6
> For distinct $u, v$: **exactly one** of "$(u,v) \in E(G)$" and "$(u,v) \in E(\overline{G})$" holds. Every proof below is this fact plus a definition.

---

## Q1. If $G_1 \subseteq G_2$ with the same vertex set, then $\overline{G_2} \subseteq \overline{G_1}$

**Concepts.** [[Subgraphs]], [[Subset and Set Equality Proofs]] (contrapositive element-chasing).

**Strategy.** Vertex sets agree, so only edges matter; chase an edge of $\overline{G_2}$.

> [!hint]- Hint 1
> A subgraph needs two inclusions: vertices and edges. Which one is free here?

> [!hint]- Hint 2
> Take an arbitrary edge $(u,v)$ of $\overline{G_2}$. What does that say about $(u,v)$ and $E(G_2)$?

> [!hint]- Hint 3
> $E(G_1) \subseteq E(G_2)$ means: not in $E(G_2)$ implies not in $E(G_1)$ (contrapositive).

> [!success]- Brain-authored solution (unofficial, not instructor-verified)
> Let $V = V(G_1) = V(G_2)$. Then $V(\overline{G_2}) = V = V(\overline{G_1})$. Let $(u,v) \in E(\overline{G_2})$ be arbitrary. By definition of the complement, $u \ne v$ and $(u,v) \notin E(G_2)$. Since $G_1$ is a subgraph of $G_2$, $E(G_1) \subseteq E(G_2)$, so $(u,v) \notin E(G_1)$. With $u \ne v$ and $u, v \in V$, this means $(u,v) \in E(\overline{G_1})$. Hence $E(\overline{G_2}) \subseteq E(\overline{G_1})$, and with equal vertex sets, $\overline{G_2}$ is a subgraph of $\overline{G_1}$.

**Grader's eye (predicted).** Proof idea: complement edges are "non-edges", and inclusion reverses. Fully correct: the vertex-set equality is stated and the $u \ne v$ condition is carried along.

> [!question]- Exam twin: prove $\overline{\overline{G}} = G$.
> **Answer.** Same vertex set; for $u \ne v$, $(u,v) \in E(\overline{\overline{G}})$ iff $(u,v) \notin E(\overline{G})$ iff $(u,v) \in E(G)$.

---

## Q2. If $G$ is regular, then $\overline{G}$ is regular

**Concepts.** [[Degree and the Handshake Lemma]], neighborhoods, set difference.

> [!hint]- Hint 1
> Let $G$ be $k$-regular on $n$ vertices. What is the largest degree any vertex can have in a simple graph?

> [!hint]- Hint 2
> Write $N_{\overline{G}}(v)$ in terms of $V$, $v$ and $N_G(v)$.

> [!hint]- Hint 3
> $N_{\overline{G}}(v) = (V - \{v\}) - N_G(v)$, and $N_G(v) \subseteq V - \{v\}$. Now use the handout's hint $|A - B| = |A| - |B|$ when $B \subseteq A$.

> [!success]- Brain-authored solution (unofficial, not instructor-verified)
> Suppose $G$ is $k$-regular with $n$ vertices. Let $v \in V$ be arbitrary. A vertex $u$ is adjacent to $v$ in $\overline{G}$ iff $u \ne v$ and $u$ is not adjacent to $v$ in $G$, so $N_{\overline{G}}(v) = (V - \{v\}) - N_G(v)$. Since $G$ has no loops, $N_G(v) \subseteq V - \{v\}$, so by the hint $\deg_{\overline{G}}(v) = |V - \{v\}| - |N_G(v)| = (n - 1) - k$. This value does not depend on $v$, so every vertex of $\overline{G}$ has degree $n - 1 - k$: $\overline{G}$ is $(n-1-k)$-regular.

> [!question]- Exam twin: $C_5$ is 2-regular. What is $\overline{C_5}$?
> **Answer.** 2-regular on 5 vertices ($5 - 1 - 2 = 2$) and connected, so it is again a 5-cycle: $C_5$ is self-complementary.

---

## Q3. If $G$ is disconnected, then $d_{\overline{G}}(u,v) \le 2$ for all $u, v$

**Concepts.** [[Paths, Cycles and Connectivity]], [[Proof by Cases]].

> [!hint]- Hint 1
> Follow the handout's hint: either $u, v$ lie in different components of $G$, or in the same one.

> [!hint]- Hint 2
> If they are in different components of $G$, can $(u,v)$ be an edge of $G$?

> [!hint]- Hint 3
> If they are in the same component, use disconnectedness: there is another component. Pick a vertex $w$ there.

> [!success]- Brain-authored solution (unofficial, not instructor-verified)
> Let $G$ be disconnected and $u, v \in V$. If $u = v$, the distance is 0. Otherwise:
> - *Case 1: $u, v$ in different components of $G$.* There is no path between them in $G$, in particular no edge, so $(u,v) \in E(\overline{G})$ and $d_{\overline{G}}(u,v) = 1$.
> - *Case 2: $u, v$ in the same component $C$.* Since $G$ is disconnected, some vertex $w$ lies outside $C$. As in Case 1, $(u,w)$ and $(w,v)$ are not edges of $G$, so both are edges of $\overline{G}$, and $u, w, v$ is a path of length 2 in $\overline{G}$. So $d_{\overline{G}}(u,v) \le 2$.
>
> In all cases $d_{\overline{G}}(u,v) \le 2$. (Corollary: the complement of a disconnected graph is connected.)

> [!question]- Exam twin: prove that for every graph $G$, at least one of $G$, $\overline{G}$ is connected.
> **Answer.** If $G$ is disconnected, Q3 shows every pair is at distance at most 2 in $\overline{G}$, so $\overline{G}$ is connected.

---

## Q4. $G \cup \overline{G}$ is complete

> [!hint]- Hint 1
> Union of graphs on the same vertex set: union of the edge sets.

> [!hint]- Hint 2
> Take any two distinct vertices. Either they are adjacent in $G$ or they are not.

> [!success]- Brain-authored solution (unofficial, not instructor-verified)
> $G$ and $\overline{G}$ share the vertex set $V$, so $G \cup \overline{G} = (V, E(G) \cup E(\overline{G}))$. Let $u \ne v$ be arbitrary vertices. If $(u,v) \in E(G)$, it is in the union. If not, then since $u \ne v$, $(u,v) \in E(\overline{G})$ by definition, so again it is in the union. Every pair of distinct vertices is adjacent, so $G \cup \overline{G}$ is the complete graph $K_n$ (using the hint: a graph is complete iff every pair of vertices is adjacent).

> [!question]- Exam twin: prove $|E(G)| + |E(\overline{G})| = \binom{n}{2}$.
> **Answer.** The two edge sets are disjoint (an edge cannot be both present and absent) and their union is $E(K_n)$, which has $n(n-1)/2$ edges; apply $|A \cup B| = |A| + |B|$ for disjoint sets.

---

## Q5. If $P_n$ and $\overline{P_n}$ have the same number of edges, then $n = 1$ or $n = 4$

**Concepts.** [[Special Graph Families]] ($P_n$ = path on $n$ vertices), counting edges, Q4.

> [!hint]- Hint 1
> How many edges does $P_n$ have?

> [!hint]- Hint 2
> Use Q4's idea: $E(P_n)$ and $E(\overline{P_n})$ are disjoint and together form $E(K_n)$.

> [!hint]- Hint 3
> Set $n - 1 = \frac{n(n-1)}{2} - (n - 1)$ and factor; do not divide by $n - 1$ without considering $n = 1$.

> [!success]- Brain-authored solution (unofficial, not instructor-verified)
> $P_n$ has $n - 1$ edges. The edge sets of $P_n$ and $\overline{P_n}$ are disjoint with union $E(K_n)$, so $|E(\overline{P_n})| = \frac{n(n-1)}{2} - (n-1) = \frac{(n-1)(n-2)}{2}$. Suppose the counts are equal: $n - 1 = \frac{(n-1)(n-2)}{2}$. Then $2(n-1) = (n-1)(n-2)$, so $(n-1)(n-2-2) = 0$, i.e. $(n-1)(n-4) = 0$. Hence $n = 1$ or $n = 4$. (Both really occur: $P_1$ and its complement have 0 edges, and $\overline{P_4} \cong P_4$ as drawn above.)

> [!question]- Exam twin: for which $n$ do $C_n$ and $\overline{C_n}$ have the same number of edges?
> **Answer.** $n = \frac{n(n-1)}{2} - n$ gives $n(n-5) = 0$, so $n = 5$ (for $n \ge 3$), matching the self-complementary $C_5$.

## Common mistakes (predicted)

> [!warning] Where HW6-style proofs go wrong
> - Forgetting $u \ne v$ in the complement's definition (complements never add loops).
> - In Q2, writing $\deg_{\overline{G}}(v) = n - k$ (forgetting $v$ itself is excluded).
> - In Q3, claiming $\overline{G}$ is connected without handling the same-component case.
> - In Q5, dividing by $n - 1$ and losing the $n = 1$ solution.

## Sources

- CS 810-B HW6 handout, due 10/30/26 (no released solution; all solutions here are brain-authored and unverified by the instructor).
- CS 810-B L13 Graph Theory and L14 Subgraphs and Isomorphism slides.
- Rosen §10.1 to §10.4 (graph terminology, complements, isomorphism, connectivity).

## Related

[[Homework Hub]] · [[HW5 Walkthrough]] · [[HW7 Walkthrough]] · [[Graphs]] · [[Graph Isomorphism]] · [[Grader Insights]] · [[Exam Intelligence]] · [[Exam Question Bank]] · [[Practice Final Exam]] · [[Final Exam Review Pack]] · [[Misconception Catalog]]
