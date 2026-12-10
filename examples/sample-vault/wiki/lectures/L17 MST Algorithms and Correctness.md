---
type: "lecture"
title: "L17 MST Algorithms and Correctness"
domain: "Logic, proofs and foundational discrete mathematics (Stevens CS 810-B, Rosen 8th ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
module: 6
lecture: 17
rosen: "11.5"
tags:
  - "domain/logic-proofs-and-foundational-discrete-mathematics-at-the-gradua"
  - "type/lecture"
  - "confidence/evidence-based"
  - "module/6"
  - "topic/graphs"
  - "topic/algorithms"
confidence: "evidence-based"
related:
  - "[[Kruskal's Algorithm]]"
  - "[[Prim's Algorithm]]"
  - "[[Minimum Spanning Trees]]"
  - "[[Proving Algorithms Correct]]"
  - "[[L16 Spanning Trees and MSTs]]"
  - "[[L18 Graph Traversals]]"
source_urls:
  - "https://www.mheducation.com/highered/product/discrete-mathematics-applications-rosen/M9781259676512.html"
  - "https://doi.org/10.1090/S0002-9939-1956-0078686-7"
  - "https://doi.org/10.1002/j.1538-7305.1957.tb01515.x"
  - "https://doi.org/10.1007/BF01386390"
---

# L17 MST Algorithms and Correctness

**Two greedy algorithms find a minimum spanning tree, and the interesting part is proving that greed never backfires.** L17 (the deck file is named "Traversals", but its content is MST algorithms) presents Prim's and Kruskal's algorithms, then steps back to ask what it even means for an algorithm to be *correct*. It defines problems as relations and algorithms as procedures, proves a tiny loop (FindMin) correct by induction on iterations, and then proves both MST algorithms correct with the same idea: a **maximum counterexample**, an optimal tree that agrees with the algorithm as much as possible, which an edge swap makes agree even more.

> [!abstract] At a glance
> - **Prim:** grow one tree from a start vertex, always adding the lightest edge to a new vertex. **Kruskal:** sort edges, add the lightest edge that does not create a cycle.
> - Both are greedy and run in $O(m \lg n)$ with an adjacency list, a heap and Union-Find.
> - A **problem** is a relation $P \subseteq A \times B$ in which every input has at least one solution; an algorithm is **correct** if it returns a solution for every instance.
> - **Loop invariants:** FindMin is proved correct by induction on the loop counter.
> - **Maximum counterexample:** let $M$ be the MST sharing the most edges with the algorithm's tree $T$; swap one edge to get an MST sharing more, contradiction.
> - Kruskal's output is a spanning tree (acyclic by construction, connected because $G$ is).
> - Rosen §11.5. Builds on: [[L16 Spanning Trees and MSTs]], [[Mathematical Induction]], [[Proof by Contradiction]]. Unlocks: [[L18 Graph Traversals]], [[Proving Algorithms Correct]].

## The story

Both algorithms come out of the 1950s, when telephone and computer engineers needed cheap networks. Joseph Kruskal published his edge-by-edge rule in a two-page 1956 note ([Kruskal 1956](https://doi.org/10.1090/S0002-9939-1956-0078686-7)). A year later Robert Prim, at Bell Telephone Laboratories, published the grow-one-tree method in "Shortest connection networks and some generalizations" ([Prim 1957](https://doi.org/10.1002/j.1538-7305.1957.tb01515.x)). Prim's method had in fact been found by Vojtěch Jarník in 1930, and Edsger Dijkstra described it again in his 1959 paper alongside his shortest-path algorithm ([Dijkstra 1959](https://doi.org/10.1007/BF01386390)), which is why it is sometimes called the Jarník-Prim or Prim-Dijkstra algorithm. Rosen §11.5 tells the same history.

## Picture it

![[L17-kruskal-steps-anim.svg]]
*Notice: edges are examined strictly in weight order; $A\text{-}B$ (weight 4) is rejected because $A$ and $B$ are already joined through $C$, and the algorithm can stop as soon as $n - 1 = 5$ edges are in.*

![[L17-prim-frontier-anim.svg]]
*Notice: Prim only ever looks at edges leaving the current tree (the frontier); it picks the same five edges as Kruskal, in a different order.*

## Core ideas

### The two algorithms

> [!definition] Prim's and Kruskal's algorithms (slide 5; L18 slide 4)
> **Prim:** start at any vertex; repeatedly add the lightest edge joining the tree to a vertex not yet in it; stop when every vertex is in. **Kruskal:** sort the edges by weight; repeatedly add the lightest unprocessed edge whose endpoints are not yet connected (so it creates no cycle); stop after $n - 1$ edges or when all edges are processed.

> [!example] One graph, both algorithms
> Vertices $A$ to $F$; edges $AB\,4$, $AC\,2$, $BC\,1$, $BD\,5$, $CD\,8$, $CE\,10$, $DE\,2$, $DF\,6$, $EF\,3$.
>
> | Step | Kruskal (sorted scan) | Prim from $A$ (frontier pick) |
> |---|---|---|
> | 1 | $BC\,1$ accept | $AC\,2$ (frontier: $AB\,4$, $AC\,2$) |
> | 2 | $AC\,2$ accept | $BC\,1$ |
> | 3 | $DE\,2$ accept | $BD\,5$ (frontier: $BD\,5$, $CD\,8$, $CE\,10$) |
> | 4 | $EF\,3$ accept | $DE\,2$ |
> | 5 | $AB\,4$ **reject** (cycle $A\,B\,C$) | $EF\,3$ |
> | 6 | $BD\,5$ accept: 5 edges, stop | done |
>
> Both return $\{BC, AC, DE, EF, BD\}$ with weight $1+2+2+3+5 = 13$. Details in [[Kruskal's Algorithm]] and [[Prim's Algorithm]].

Running time (slide 5): $O(m \lg n)$ for both, using an adjacency list, a heap (Prim's frontier, or Kruskal's sort) and a Union-Find structure (Kruskal's "already connected?" test). L18 adds that Prim is usually faster on dense graphs.

### What "correct" means

> [!definition] Problem, instance, algorithm, correctness (slide 6)
> A **problem** is a relation $P$ from an input set $A$ to an output set $B$ such that every $x \in A$ has at least one $y$ with $x \mathrel{P} y$. Each $x$ is an **instance**; any such $y$ is a **solution** (solutions need not be unique). An **algorithm** is a step-by-step procedure; it is **correct** if $x \mathrel{P} f(x)$ for every instance $x$, where $f(x)$ is its output.

Problems are relations, not functions, precisely because instances can have several solutions: $\min([1, 3, 1])$ could be index 1 or 3, and a graph with tied weights can have several MSTs ([[Relations]]).

> [!example] FindMin is correct (slides 7 and 8)
> ```
> min = 1
> for i = 2 to n:
>     if data[i] < data[min]: min = i
> return min
> ```
> **Invariant:** before the iteration with $i = k+1$, $\text{data}[\min] \le \text{data}[1..k]$.
> *Base:* before the first iteration ($k = 1$), $\min = 1$ and $\text{data}[1] \le \text{data}[1..1]$.
> *Step:* assume the invariant before $i = k+1$. Case 1, $\text{data}[\min] \le \text{data}[k+1]$: $\min$ is unchanged and is $\le$ everything in $\text{data}[1..k+1]$. Case 2, $\text{data}[k+1] < \text{data}[\min]$: then $\min$ becomes $k+1$, and $\text{data}[k+1] < \text{data}[\min] \le \text{data}[1..k]$, so the new minimum is $\le \text{data}[1..k+1]$.
> *Termination:* after the last iteration, $\text{data}[\min] \le \text{data}[1..n]$, which is exactly the problem's specification.

The general method (invariant, initialization, maintenance, termination) is in [[Proving Algorithms Correct]].

### Kruskal is correct

> [!theorem] Kruskal returns a spanning tree (slides 13 and 14)
> *Proof.* Kruskal never adds an edge that closes a cycle, so its output $T$ is acyclic. Suppose $T$ were not connected: some $u, v$ lie in different components of $T$. Since $G$ is connected there is a $(u,v)$-path $P$ in $G$, and some edge of $P$ must join two different components of $T$. That edge creates no cycle, so Kruskal would have accepted it when it was examined, a contradiction. Hence $T$ is a connected acyclic spanning subgraph: a spanning tree. $\blacksquare$

> [!theorem] Kruskal's tree has minimum weight (slides 9 and 10)
> *Proof (maximum counterexample).* Suppose not. Let $T$ be Kruskal's output and let $M$ be an MST with the **most edges in common with $T$**. Since $M \ne T$ and both have $n - 1$ edges, $T - M$ is nonempty; let $e$ be the **first** edge Kruskal accepted that is not in $M$ (so every edge accepted before $e$ is in $M$). Adding $e$ to the tree $M$ creates exactly one cycle. That cycle must contain an edge $e' \notin T$ (otherwise the cycle would lie inside the tree $T$), and $w(e') \ge w(e)$: if $e'$ were lighter, Kruskal would have examined it before $e$, when the forest so far consisted only of edges of $M$; $e'$ is also in $M$, so it closed no cycle with them, and Kruskal would have accepted it, contradicting $e' \notin T$. Then $M' = M + e - e'$ is connected (we removed an edge on the only cycle) and has $n - 1$ edges, so it is a spanning tree with $w(M') = w(M) + w(e) - w(e') \le w(M)$. So $M'$ is also an MST, and it shares one more edge with $T$ than $M$ does, contradicting the choice of $M$. $\blacksquare$

![[L17-exchange-argument.svg]]
*Notice: the swap $M + e - e'$ never increases weight and strictly increases agreement with the algorithm, so an optimal tree that disagrees with the algorithm "as little as possible" cannot exist.*

> [!tip] On the slide's wording
> Slide 10 takes "some $e \in T - M$" and "the heaviest edge $e'$ on this cycle". To make every step airtight, the version above takes $e$ to be the *first* such edge Kruskal accepted and picks $e'$ on the cycle but outside $T$; the weight comparison $w(e') \ge w(e)$ is what matters, and it comes from Kruskal's processing order. Choosing "first" is the same trick Prim's proof uses.

### Prim is correct

> [!theorem] Prim's tree has minimum weight (slides 11 and 12)
> *Proof sketch (maximum counterexample).* Let $T$ be Prim's output and $M$ an MST with the most edges in common with $T$; suppose $M \ne T$. Let $e$ be the **first** edge Prim chose that is not in $M$, and let $C$ be the tree Prim had built just before choosing $e$ (all of its edges are in $M$). $e$ joins $C$ to $V - C$. $M$ is connected, so the path in $M$ between $e$'s endpoints crosses from $C$ to $V - C$ along some edge $e'$. Prim picked $e$ as the lightest edge leaving $C$, so $w(e) \le w(e')$. Then $M - e' + e$ is a spanning tree of weight $\le w(M)$ with one more edge in common with $T$, a contradiction. $\blacksquare$

(The last line of slide 12 writes "$T - e' \cup e$"; it should read $M - e' \cup e$, the modified MST.) Both proofs are instances of the **cut property** in [[Minimum Spanning Trees]].

## How it is tested

- **Run the algorithm:** list the edges in the order Kruskal or Prim adds them, mark rejections, and give the total weight.
- **Correctness proofs:** the maximum-counterexample swap is the expected technique, and HW7 Q7 (the lightest edge at a vertex lies in some MST) uses the same exchange idea; see [[HW7 Walkthrough]].
- **Loop-invariant proofs** for short loops (FindMin-style) are induction proofs with base, hypothesis and step, so they earn the induction rubric's "proof structure" points ([[Exam Question Bank]], [[Final Exam Review Pack]]).

## Common mistakes

> [!warning] Common mistakes
> 1. **Prim with a global lightest edge.** Prim picks the lightest edge *leaving the current tree*, not the lightest unused edge anywhere (that is Kruskal).
> 2. **Kruskal rejecting by "both endpoints already seen".** The test is "already connected in the forest so far". Two endpoints can both be touched yet lie in different components (as with $BD$ above).
> 3. **Swapping without checking it is still a tree.** Say why $M + e - e'$ is connected (the removed edge lay on the unique cycle) and has $n - 1$ edges.
> 4. **Assuming the MST is unique.** Take $M$ to be *an* MST with maximum overlap; uniqueness is never needed.
> 5. **Stating an invariant that does not imply the goal.** At termination the invariant plus the loop's exit condition must give the specification.

## Self-check

> [!question]- Q1. In the example, what does Prim produce if it starts at $F$?
> **Answer.** $EF\,3$, $DE\,2$, $BD\,5$, $BC\,1$, $AC\,2$: the same tree, weight 13.

> [!question]- Q2. Why is "most edges in common" a legitimate choice of $M$?
> **Answer.** There are finitely many MSTs (finitely many spanning trees), and overlap is a natural number between 0 and $n-1$, so some MST attains the maximum (well-ordering).

> [!question]- Q3. Why does $M + e$ contain exactly one cycle?
> **Answer.** $M$ has a unique path between the endpoints of $e$; that path plus $e$ is a cycle, and any cycle in $M + e$ must use $e$ (since $M$ is acyclic) and hence is that path plus $e$.

> [!question]- Q4. State the FindMin invariant and its use at termination.
> **Answer.** Before iteration $i = k+1$, $\text{data}[\min] \le \text{data}[j]$ for all $j \le k$. After the loop, $k = n$, so $\text{data}[\min]$ is at most every entry: $\min$ is a valid solution.

> [!question]- Q5. A graph has all distinct weights. Can Kruskal and Prim return different trees?
> **Answer.** No. With distinct weights the MST is unique (cycle property), and both algorithms are correct, so both return it.

> [!question]- Q6. Why is the minimum problem a relation rather than a function?
> **Answer.** An array with a repeated minimum value has several correct indices; a relation allows several solutions per instance.

## Sources

- CS 810-B L17 *Algorithms for the Minimum Spanning Tree* slides, Fall 2026 (deck file "Traversals"), plain and condensed versions, slides 4 to 14; L18 slide 4 (review).
- Rosen §11.5 (Prim's and Kruskal's algorithms and their history).
- Kruskal 1956, [doi:10.1090/S0002-9939-1956-0078686-7](https://doi.org/10.1090/S0002-9939-1956-0078686-7); Prim 1957, [doi:10.1002/j.1538-7305.1957.tb01515.x](https://doi.org/10.1002/j.1538-7305.1957.tb01515.x); Dijkstra 1959, [doi:10.1007/BF01386390](https://doi.org/10.1007/BF01386390).

## Related

- [[Kruskal's Algorithm]]
- [[Prim's Algorithm]]
- [[Minimum Spanning Trees]]
- [[Proving Algorithms Correct]]
- [[Spanning Trees]]
- [[L16 Spanning Trees and MSTs]]
- [[L18 Graph Traversals]]
- [[Proof by Contradiction]]
- [[Misconception Catalog]]
