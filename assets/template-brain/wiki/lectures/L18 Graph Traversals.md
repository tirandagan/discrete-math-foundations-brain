---
type: "lecture"
title: "L18 Graph Traversals"
domain: "Logic, proofs and foundational discrete mathematics (Stevens CS 810-B, Rosen 8th ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
module: 6
lecture: 18
rosen: "10.4, 11.4"
tags:
  - "domain/logic-proofs-and-foundational-discrete-mathematics-at-the-gradua"
  - "type/lecture"
  - "confidence/evidence-based"
  - "module/6"
  - "topic/graphs"
  - "topic/algorithms"
confidence: "evidence-based"
related:
  - "[[Breadth-First Search]]"
  - "[[Depth-First Search]]"
  - "[[Spanning Trees]]"
  - "[[Paths, Cycles and Connectivity]]"
  - "[[L17 MST Algorithms and Correctness]]"
  - "[[L19 Combinatorics]]"
source_urls:
  - "https://www.mheducation.com/highered/product/discrete-mathematics-applications-rosen/M9781259676512.html"
  - "https://mathshistory.st-andrews.ac.uk/Biographies/Dijkstra/"
  - "https://doi.org/10.1007/BF01386390"
---

# L18 Graph Traversals

**Visit every vertex once, record who discovered whom, and the graph's structure falls out of the record.** L18 presents the two standard ways to walk through a graph: breadth-first search (BFS), which explores in rings of increasing distance using a queue, and depth-first search (DFS), which plunges as deep as it can using recursion. Each produces a traversal tree, and the edges left *out* of that tree obey strict rules: BFS non-tree edges never skip a level, DFS non-tree edges always join a vertex to an ancestor. Those rules power three applications: shortest distances (BFS), cut edges and cut vertices (DFS), and topological sorting of a directed acyclic graph (DFS).

> [!abstract] At a glance
> - **BFS** (queue): root, then all its neighbors, then their unvisited neighbors, level by level. **DFS** (stack or recursion): recursively visit each unvisited neighbor. Restart at an unvisited vertex if the graph is disconnected. Both $O(n + m)$ with adjacency lists.
> - Both produce a **traversal tree** (a spanning tree, or a spanning forest if disconnected).
> - BFS non-tree edges are **cross edges** joining vertices on the same level or adjacent levels; DFS non-tree edges are **back edges** joining a descendant to an ancestor.
> - **$d(a, v)$ equals the level of $v$ in the BFS tree rooted at $a$** (proved by induction on the level).
> - **Cut edge** (bridge): removal increases the number of components; an edge is a cut edge **iff it lies on no cycle**. DFS with lowpoints finds all cut edges and cut vertices.
> - **Topological sort** of a DAG: run DFS, record vertices as they finish, reverse.
> - Rosen §10.4 (cut edges and vertices), §11.4 (BFS, DFS). Builds on: [[L17 MST Algorithms and Correctness]], [[Spanning Trees]]. Unlocks: [[L19 Combinatorics]] (end of the graph module), [[Breadth-First Search]], [[Depth-First Search]].

## The story

Depth-first exploration is older than computers: nineteenth-century maze-solving rules (often credited to Charles Pierre Trémaux) amount to DFS with chalk marks, walking forward until stuck and then backtracking. Breadth-first search was published for computing in 1959 by Edward F. Moore, who used it to find shortest routes through mazes, the same year that Edsger Dijkstra published his shortest-path algorithm for weighted graphs, which can be seen as a weighted generalization of BFS ([Dijkstra 1959](https://doi.org/10.1007/BF01386390); [MacTutor biography of Dijkstra](https://mathshistory.st-andrews.ac.uk/Biographies/Dijkstra/)). In the early 1970s John Hopcroft and Robert Tarjan showed that DFS, with the bookkeeping this lecture calls "lowpoint", finds cut vertices and related structure in linear time. These historical attributions are background, not course content; the course states the algorithms and proofs.

## Picture it

![[L18-bfs-vs-dfs-anim.svg]]
*Notice: at each step the two searches light up different vertices: BFS finishes the whole ring $\{b, c\}$ before touching $\{d, e, g\}$, while DFS runs down a single long branch $a, b, d, f, e, c, g$.*

![[L18-traversal-tree-edges.svg]]
*Notice: every dashed BFS non-tree edge spans at most one level, and every dashed DFS non-tree edge points back up to an ancestor; $g$ is at BFS level 2, which is $d(a, g)$, but at depth 6 in the DFS tree.*

## Core ideas

### The two traversals

> [!definition] BFS and DFS (slide 5; Rosen §11.4)
> **Breadth-first search** from root $v$: make the neighbors of $v$ its children (level 1); then, level by level, give each vertex as children its neighbors not yet visited; stop when no new children appear. **Depth-first search** from $v$: for each neighbor $u$ of $v$, if $u$ is unvisited, make it a child of $v$ and recursively run DFS from $u$. In both, if unvisited vertices remain afterwards (the graph is disconnected), start again from one of them. With adjacency lists, both take $O(n + m)$ time.

> [!example] Trace on one graph (slides 6 to 30, with this note's own example graph)
> Vertices $a$ to $g$, edges $ab, ac, bd, be, ce, cg, df, ef, fg$; neighbors are taken in alphabetical order.
> - **BFS from $a$:** order $a, b, c, d, e, g, f$. Levels: $\{a\}$, $\{b, c\}$, $\{d, e, g\}$, $\{f\}$. Tree edges $ab, ac, bd, be, cg, df$; non-tree edges $ce, ef, fg$.
> - **DFS from $a$:** call stack $a \to b \to d \to f \to e \to c \to g$, so the discovery order is $a, b, d, f, e, c, g$. Tree edges $ab, bd, df, fe, ec, cg$ (a single path); non-tree edges $ac, be, fg$.
>
> Each tree has $7 - 1 = 6$ edges (a spanning tree), and each leaves $9 - 6 = 3$ non-tree edges. The deck uses its own 7-vertex graph; the method is identical.

### Structure of traversal trees

> [!theorem] Non-tree edges (slides 31 and 32)
> In a BFS tree, every non-tree edge joins two vertices whose levels differ by at most 1 (**cross edges**: siblings, cousins, nieces and nephews). In a DFS tree, every non-tree edge joins a vertex to one of its ancestors (**back edges**).

*Proof sketches.* BFS: if $v$ had a neighbor $u$ two or more levels above it, then when $u$ was processed $v$ was still unvisited (it was found later, from a lower level), so $u$ would have adopted $v$, putting $v$ one level below $u$. DFS: if $v$ had a non-tree neighbor $u$ in a different branch, then whichever of them was visited first would have discovered the other during its own recursive call, before returning, making one an ancestor of the other.

In the example: $ce$ joins levels 1 and 2, $ef$ joins 2 and 3, $fg$ joins 3 and 2, all within one level. In the DFS tree, $ac$, $be$ and $fg$ each join a vertex to an ancestor on the path $a, b, d, f, e, c, g$.

### BFS computes distances

> [!theorem] BFS levels are distances (slides 33 to 35)
> For every vertex $v$ reachable from $a$, $d(a, v)$ equals the level of $v$ in the BFS tree rooted at $a$.

*Proof (induction on $k$, proving: $v$ is on level $k$ iff $d(a,v) = k$).*
- *Base, $k = 0$:* level 0 holds only $a$, and $d(a, v) = 0$ iff $v = a$.
- *Step:* assume the claim for level $k$. If $v$ is on level $k+1$, its parent $p$ is on level $k$, so $d(a, p) = k$ by the IH; extending a shortest $(a,p)$-path by the edge $pv$ gives $d(a, v) \le k+1$. It cannot be smaller: by the IH, every vertex at distance $\le k$ sits on a level $\le k$, and $v$ is not on such a level. Conversely, if $d(a, v) = k+1$, let $q$ be the vertex before $v$ on a shortest path; then $d(a, q) = k$, so $q$ is on level $k$ (IH) and $v$ is not on any level $\le k$. When BFS processed $q$, $v$ was either already a child of some level-$k$ vertex or became $q$'s child; either way $v$ is on level $k+1$. $\blacksquare$

So for "fewest edges between $a$ and $v$", use BFS, not DFS (slide 33): in the example, DFS reaches $g$ at depth 6 although $d(a, g) = 2$.

### Cut edges and cut vertices

> [!definition] Cut edge, cut vertex (slide 36; Rosen §10.4)
> A **cut edge** (bridge) is an edge whose removal increases the number of components. A **cut vertex** (articulation point) is a vertex whose removal increases the number of components. They model single points of failure in a network.

> [!theorem] Cut edges are exactly the edges on no cycle (slides 37 and 38)
> An edge $(u,v)$ is a cut edge iff it does not lie on any cycle.

*Proof.* If $(u,v)$ lies on a cycle, $G - (u,v)$ keeps the same components: the L14 cycle lemma reroutes any path through the rest of the cycle. So it is not a cut edge. Conversely, if $(u,v)$ is not a cut edge, $u$ and $v$ are still connected in $G - (u,v)$, by some path $u = p_1, \dots, p_k = v$; adding the edge $(v,u)$ closes the cycle $p_1, \dots, p_k, p_1$, which contains $(u,v)$. Both directions are contrapositives of the statement's directions ([[Proof by Contrapositive]], [[Proving If and Only If]]). $\blacksquare$

This characterization is the key lemma for HW7 Q6 (bridges and spanning trees); see [[HW7 Walkthrough]].

> [!example] The lowpoint algorithm (slides 39 and 40)
> Run DFS recording each vertex's level. For a tree edge $(u, v)$ with $v$ the child, compute the highest level (smallest number) reachable from $v$'s subtree by tree edges down and one back edge up. If nothing in $v$'s subtree reaches above $v$, then $(u, v)$ is a cut edge (removing it strands the subtree), and $v$ is a cut vertex if it has a child (removing $v$ strands its child's subtree). If some back edge from $v$'s subtree climbs above $v$, there is an escape route, so removal disconnects nothing. The slides' pseudocode returns $\min(\text{lowpoint}, \min\{\text{level}[u] : u \in N(v)\})$ from each call.

### DAGs and topological sorting

> [!definition] DAG and topological order (slides 41 and 42)
> A **directed acyclic graph** (DAG) is a directed graph with no directed cycle; it models tasks with prerequisites. A **topological order** lists the vertices so that every edge points from left to right.

**Algorithm:** run DFS (restarting as needed), push each vertex onto a stack when its call *returns*, and output the vertices in reverse order of finishing. Why it works (slide 43): everything reachable from $v$, which is everything that must come after $v$, finishes before $v$ does, so in the reversed list $v$ precedes all of it.

![[L18-cut-edges-and-topo.svg]]
*Notice: the rose edges are exactly the edges on no cycle; on the right, reversing the DFS finishing order (belt, shoes, pants, underwear, tie, shirt, socks) makes every arrow point right.*

> [!example] Dressing in order (slide 42)
> DFS finishing order: belt, shoes, pants, underwear, tie, shirt, socks. Reversed: socks, shirt, tie, underwear, pants, shoes, belt. With the natural prerequisites (underwear before pants, pants before belt and shoes, shirt before tie and belt, socks before shoes; the slide's arrows are in its figure, so treat this edge set as a reconstruction consistent with its DFS order), every prerequisite appears earlier in the list. Slides 44 and 45 give two more DAGs to sort the same way.

## How it is tested

- **Trace BFS or DFS** from a given vertex with a stated neighbor order; give the visit order and the tree, and classify non-tree edges.
- **Choose the right traversal** and justify it (BFS for distances).
- **Prove** the cut-edge characterization or the BFS-distance theorem: induction with explicit base case, IH and step earns the "proof structure" points. HW7 Q6 needs the cut-edge lemma ([[HW7 Walkthrough]], [[Exam Question Bank]], [[Final Exam Review Pack]]).
- **Topologically sort** a small DAG by DFS finishing times.

## Common mistakes

> [!warning] Common mistakes
> 1. **Using DFS depth as distance.** Only BFS levels are distances.
> 2. **Calling BFS non-tree edges "back edges".** BFS gives cross edges (same or adjacent level); back edges are the DFS pattern.
> 3. **Topological order = discovery order.** It is the *reverse finishing* order. Discovery order can put a task before its prerequisite.
> 4. **"Cut edge iff an endpoint has degree 1."** A pendant edge is a bridge, but so is any edge joining two cycles; the test is "on no cycle".
> 5. **Forgetting to restart.** On a disconnected graph, one BFS or DFS call visits only one component; the result is a spanning forest.

## Self-check

> [!question]- Q1. Run BFS from $d$ on the example graph (alphabetical neighbors). List the levels.
> **Answer.** Level 0: $d$. Level 1: $b, f$. Level 2: $a, e$ (from $b$), $g$ (from $f$). Level 3: $c$ (from $a$). So $d(d, c) = 3$.

> [!question]- Q2. Run DFS from $g$ on the example graph (alphabetical neighbors). Give the discovery order.
> **Answer.** $g \to c \to a \to b \to d \to f \to e$, so $g, c, a, b, d, f, e$.

> [!question]- Q3. Can a BFS tree contain a non-tree edge between levels 1 and 3?
> **Answer.** No. The level-1 endpoint would have adopted the other endpoint as a level-2 child.

> [!question]- Q4. Which edges of the example graph are bridges?
> **Answer.** None. Every edge lies on a cycle (for instance $ab$ is on $a, b, e, c, a$ and $fg$ is on $c, e, f, g, c$), so no single edge removal disconnects the graph.

> [!question]- Q5. Why does reversing DFS finishing order give a topological order?
> **Answer.** For an edge $u \to v$, DFS finishes $v$ before $u$: either $v$ was already finished when $u$ looked at it, or $v$ was discovered inside $u$'s call and finishes first. ($v$ cannot be in progress, since that would mean a directed cycle.) Reversing puts $u$ before $v$.

> [!question]- Q6. How many edges does a BFS forest of a graph with $n$ vertices and $c$ components have?
> **Answer.** $n - c$: one spanning tree per component, with (vertices $- 1$) edges each. Compare HW7 Q4 in [[Trees]].

> [!question]- Q7. Is every edge of a tree a cut edge?
> **Answer.** Yes. A tree has no cycles, so no edge lies on a cycle.

## Sources

- CS 810-B L18 *Graph traversals* slides, Fall 2026 (45 slides; slides 4 to 45), and the traversal slides in the condensed L17 deck.
- Rosen §10.4 (cut vertices and cut edges), §11.4 (depth-first and breadth-first search, spanning trees).
- Dijkstra 1959, [doi:10.1007/BF01386390](https://doi.org/10.1007/BF01386390); MacTutor biography of Dijkstra. Moore (1959), Trémaux and Hopcroft-Tarjan are named for context only.

## Related

- [[Breadth-First Search]]
- [[Depth-First Search]]
- [[Spanning Trees]]
- [[Paths, Cycles and Connectivity]]
- [[Proving Algorithms Correct]]
- [[L17 MST Algorithms and Correctness]]
- [[L19 Combinatorics]]
- [[Proof Techniques Toolkit]]
- [[Misconception Catalog]]
