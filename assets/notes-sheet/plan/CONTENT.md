# CONTENT.md: content inventory for the final-exam notes sheet

Content planner: worker `content-miner`. Read-only pass over the vault (`assets/template-brain/wiki/`) and the private practice-final material. Every number, count, root, closed form, DFA and pumping string below was re-checked by the throwaway scripts `check_all.py` and `check_extra.py` in this worker folder (73,625 assertions, brute force where possible). "checked by script" marks each verified example.

## How to read this file

- **Item ids** (`GV1`, `ISO2`, ...) are proposed stable section ids for `index.html`; the margin tips reference them.
- **Tiers.** **must** = on the official practice final or named in L27 · **should** = on the L27 list or in HW6/HW7, not on the practice paper · **room** = useful but cuttable.
- **Fields.** `left` = the template or principle exactly as it should print (blanks `___`); `right` = one or two worked examples; `traps` = margin one-liners; `source` = vault note(s); `lines` = estimated printed lines at about 8 pt, left column about 4.3 in (about 80 characters per line), right column about 3.1 in (about 55 characters per line). **Strips** span the full width (about 7.7 in, about 140 characters per line); their lines are counted once, as full-width lines.
- **Scope used.** L27 slide 2 (full deck): seven skills, "NO COMPUTABILITY". Practice final: Q1 skill 7, Q2 skill 4, Q3 skill 6, Q4 skill 2, Q5 skill 1. Skills 3 (BFS/DFS) and 5 (counting) are on the L27 list but not on the practice paper, so their templates are **must** only where L27 works an exercise.
- **Suggested split (for the layout planner, not binding).** Side A = graphs (skills 1 to 4; 60 of the practice paper's 100 points) + graph reference strip + foundations strip. Side B = counting, recurrences, regular-or-not + counting grid strip + algebra strip.

---

## 1. Graph vocabulary and families (reference strip) `GV`

### GV1. Vocabulary one-liners · tier **must** (L27 slide 3)
**left (strip text):**
- $G=(V,E)$; order $n=|V|$, size $m=|E|$. **Adjacent** = vertex–vertex; **incident** = vertex–edge. $N(v)$ = neighbours; $\deg v=|N(v)|$, $0\le\deg v\le n-1$; $\Delta$ = max degree, $\delta$ = min degree.
- **Walk**: consecutive vertices adjacent (repeats allowed). **Path**: walk, no repeated vertex. **Cycle**: closed path, $\ge 3$ distinct vertices. Every $(u,v)$-walk contains a $(u,v)$-path.
- **Connected**: a path between every pair. **Component**: maximal connected set. $d(u,v)$ = length of a **shortest** path. **diam** = greatest distance (undefined if disconnected).
- **Subgraph**: $V'\subseteq V$, $E'\subseteq E$. **Induced**: also keeps every edge of $G$ with both ends in $V'$. $G-v$ deletes $v$ and its $\deg v$ edges; $G-(u,v)$ keeps all vertices.
- **Handshake lemma**: $\sum_v \deg v = 2|E|$, so the number of odd-degree vertices is even.
- **Complement** $\overline G$: same $V$; $u\ne v$ adjacent iff not adjacent in $G$. $|E(\overline G)|=\binom n2-|E(G)|$; $\deg_{\overline G}v=n-1-\deg_G v$; $G\cong H\iff \overline G\cong\overline H$; $G$ disconnected $\Rightarrow$ $\overline G$ connected with diam $\le 2$.
**right:** none (strip).
**traps:** adjacent ≠ incident · a disconnected graph has no finite diameter.
**source:** L27 Final Exam Review (slide 3), L13 Graph Theory, L14 Subgraphs and Isomorphism, Notation and Formula Sheet §6, Complement Graphs, HW6 Walkthrough.
**checks:** complement edge count, complement degree, "disconnected ⇒ complement diam ≤ 2" on 50 random graphs (checked by script).
**lines:** strip 6.

### GV2. Graph families table · tier **must** for $P_n, C_n, K_n, Q_n$ (L13 chart, bank Q46); **should** for $K_{m,n}$, star; **room** for $W_n$ (not used in this course)
**left (strip table):**

| Family | $\lvert V\rvert$ | $\lvert E\rvert$ | degrees | diam | bipartite |
|---|---|---|---|---|---|
| path $P_n$ ($n$ = vertices) | $n$ | $n-1$ | ends 1, inside 2 | $n-1$ | yes |
| cycle $C_n$ ($n\ge 3$) | $n$ | $n$ | all 2 | $\lfloor n/2\rfloor$ | iff $n$ even |
| complete $K_n$ | $n$ | $\binom n2=\frac{n(n-1)}2$ | all $n-1$ | 1 | only $n\le 2$ |
| complete bipartite $K_{m,n}$ | $m+n$ | $mn$ | $m$-side: $n$; $n$-side: $m$ | 2 ($m+n\ge3$) | yes |
| star $K_{1,n}$ | $n+1$ | $n$ | centre $n$, leaves 1 | 2 ($n\ge2$) | yes |
| hypercube $Q_n$ | $2^n$ | $n\,2^{n-1}$ | all $n$ | $n$ | yes |
| wheel $W_n$ (room) | $n+1$ | $2n$ | hub $n$, rim 3 | 2 ($n\ge4$) | no |
| $k$-regular | $n$ | $kn/2$ | all $k$ | varies | – |

Quick rows (L13 chart, checked): $K_6$: 6, 15, 5, 5, diam 1 · $P_7$: 7, 6, $\Delta$ 2, $\delta$ 1, diam 6 · $C_7$: 7, 7, 2, 2, diam 3 · $Q_3$: 8, 12, 3, 3, diam 3 · $Q_4$: 16, 32 · $Q_5$: 80 edges.
**traps:** $P_n$ counts vertices, so $n-1$ edges · $Q_n$ has $2^n$ vertices, not $n$ · self-complementary: $P_4$, $C_5$.
**source:** Special Graph Families, L13 Graph Theory (slides 9, 14 to 15), Exam Question Bank Q46, Notation and Formula Sheet §6, Complement Graphs.
**checks:** every row brute-forced for small $n$ ($P_2..P_8$, $C_3..C_9$, $K_2..K_7$, $K_{m,n}$ up to $4\times5$, $Q_1..Q_5$, $W_3..W_8$), including diameter and bipartiteness (checked by script). $W_3=K_4$ has diameter 1, hence "$n\ge4$".
**lines:** strip 9 (8 with $W_n$ cut).

### GV3. Trees · tier **must** (L27 slide 6, practice final Q4/Q5 twins)
**left (strip text):**
- **Tree** = connected + acyclic. Any two of {connected, acyclic, $n-1$ edges} ⇒ tree. Unique path between any two vertices.
- $n\ge 2$ ⇒ at least 2 leaves (leaf: $\deg 1$); tree minus a leaf is a tree; $n$ vertices ⇒ $n-1$ edges; every edge is a cut edge; adding an edge makes exactly one cycle.
- **Forest** with $c$ components: $n-c$ edges. Connected $G$ has a spanning tree ($n-1$ edges). A vertex of degree $k$ ⇒ at least $k$ leaves.
- L27 identity: $\deg_2(v)$ = # vertices at distance exactly 2; for a tree $\sum_v \deg_2(v) = 2-2|V|+\sum_v \deg(v)^2$.
**traps:** "$n-1$ edges" alone is not a tree ($K_3$ + isolated vertex) · a 1-vertex tree has no leaf.
**source:** L27 (slides 6 to 9), Trees, L15 Isomorphisms and Trees, L16 Spanning Trees and MSTs, HW7 Walkthrough Q3 to Q5.
**checks:** on all 18,248 labelled trees with 2 to 7 vertices: $n-1$ edges, $\ge2$ leaves, $\ge\Delta$ leaves, and the $\deg_2$ identity (checked by script); forest 40 vertices 33 edges ⇒ 7 trees.
**lines:** strip 4.

---

## 2. Graph proof templates (skill 1) `GP`

### GP1. Degree sequence: can it exist? · tier **must** (L27 slide 4; mock Q5c)
**left:**
> **Yes:** label $v_1,\dots,v_n$ and list edges (a drawing is the proof).
> **No (by contradiction):** Suppose a simple graph $G$ has degree sequence ___. Then $G$ has $n=$ ___ vertices. Find one obstruction:
> (1) odd degree sum, contradicting $\sum\deg v=2|E|$; (2) some degree $> n-1$;
> (3) $j$ vertices of degree $n-1$ are adjacent to everyone, so every other vertex has degree $\ge j$ (or: a degree-0 vertex cannot coexist with degree $n-1$).
> ___ contradicts ___. So no such graph exists. ∎ *Even sum is necessary, not sufficient.*
> *(room) Check tool: Havel–Hakimi: delete the largest $d$, subtract 1 from the next $d$ degrees, repeat; graphical iff you reach all zeros.*
**right:**
1. $5,5,4,3,2,1$ (mock Q5c): sum 20 is even (the trap). $n=6$: the two degree-5 vertices touch all others, so every other vertex has degree $\ge 2$; but one has degree 1. ⇒⇐ (checked by script)
2. L27: $3,2,1$: no ($n=3$, max degree 2). $3,3,2,2,1,1$: yes, $ab,ac,ad,bc,bd,ef$. $4,4,4,1,1$: no (sum 14 even). (checked by script)
**traps:** even sum ≠ exists · two vertices of degree $n-1$ force $\delta\ge2$.
**source:** L27 (slides 4 to 5 and self-check Q2), Practice Final Exam Q5c, L13 Graph Theory (slides 7 to 8), Exam Question Bank Q45.
**lines:** left 6 (+1 room), right 4.

### GP2. Graph claim by contradiction (property / bound) · tier **must** (practice final Q5)
**left:**
> Suppose, for contradiction, that ___ [for "if $A$ then $B$": $A$ **and not** $B$].
> Then there is ___ [a clique $W$ with **at least** ___ vertices / a vertex / a path $p_0,\dots,p_k$]. **Name everything.**
> Let $w\in W$ be arbitrary [all members are symmetric]. By the definition of ___, $\deg w\ \ge$ ___ .
> Chain: $\deg w \ge |W|-1 = \ldots > \ldots = \Delta$. One strict link ⇒ strict overall.
> This contradicts ___ [$\Delta$ is the maximum degree]. Hence ___. ∎
**right:**
1. PF Q5, $\omega(G)\le\Delta+1$: Suppose $\omega(G)>\Delta+1$. Let $W$ be $\omega(G)$ pairwise-adjacent vertices, $w\in W$ arbitrary. $\deg w\ge |W|-1=\omega(G)-1>(\Delta+1)-1=\Delta$. ⇒⇐ ($\Delta$ is max). ∎
2. Tree, $n\ge2$, has $\ge2$ leaves: suppose at most one leaf; connected ⇒ no degree 0, so $\sum\deg\ge 1+2(n-1)=2n-1$, but $\sum\deg=2(n-1)$. ⇒⇐
**traps:** "$\omega>\Delta+1$" means at least $\Delta+2$, not exactly · a vertex is not adjacent to itself: bound is $|S|-1$ · the clique may be a tiny part of $G$ · prove for an arbitrary $G$, not the drawn example.
**source:** Practice Final Walkthrough Q5 (and its exam twin), private review notes for Q5 (chain reading), Final Exam Micro-Drills D14, HW7 Walkthrough Q3.
**lines:** left 6, right 5.

### GP3. Connectivity and distance (complement claims) · tier **should** (HW6)
**left:**
> Connected: name the path $P: u=p_0,p_1,\dots,p_k=v$; glue or detour paths into a $(u,v)$-walk; "every walk contains a path", so $u,v$ are connected.
> Distance $d(u,v)=k$: show a path of length $k$ ($\le$) **and** that no shorter path exists ($\ge$).
> Cases on $u,v$: (Case 1) different components of $G$ / adjacent or not; (Case 2) same component; in every case ___.
**right:**
$G$ disconnected ⇒ $\overline G$ connected (HW6 Q3): let $u\ne v$ be arbitrary. (Case 1) different components of $G$: $uv\notin E(G)$, so $uv\in E(\overline G)$. (Case 2) same component $C$: pick $w\notin C$; $uw,wv\notin E(G)$, so $u,w,v$ is a path in $\overline G$. So $d_{\overline G}(u,v)\le2$. ∎ (checked by script on random graphs)
**traps:** complement never adds loops ($u\ne v$), so degrees use $n-1$ · glued paths are a walk, not a path.
**source:** HW6 Walkthrough Q3, L14 Subgraphs and Isomorphism, Complement Graphs, Proof Techniques Toolkit §17.
**lines:** left 4, right 4.

### GP4. Induction on graphs (remove a leaf / vertex / edge) · tier **must** (L27 slides 7 to 9; tree facts)
**left:**
> (Base case: $n=$ ___) [check the one small graph].
> (Inductive step) Suppose every [tree] with $k$ vertices has ___, for some $k\ge$ ___. Let $T$ be an **arbitrary** [tree] with $k+1$ vertices.
> Remove [a leaf $v$ (exists since $k+1\ge2$) / an edge on a cycle]: $T-v$ is a tree on $k$ vertices (connected: a leaf is never inside a path; acyclic: a subgraph of $T$).
> By the induction hypothesis, ___ holds for $T-v$. Put $v$ and its one edge back: ___.
> Therefore ___ for every tree by induction. ∎ *Shrink an arbitrary $(k+1)$-graph; never build up from a $k$-graph.*
**right:**
1. $n-1$ edges: base $n=1$, 0 edges. Step: $T$ on $k+1\ge2$ vertices has a leaf $v$; $T-v$ has $k-1$ edges (IH); $v$ adds one: $k$. ∎
2. L27 $\deg_2$ identity: remove leaf $u$, neighbour $x$, $d=\deg_T x$: left side gains $2(d-1)$ ($u$ ↔ the other $d-1$ neighbours of $x$); right side gains $-2+1+(d^2-(d-1)^2)=2d-2$. Equal. ∎ (Direct count: $\sum\deg_2=2\sum\binom{\deg v}2$.) (checked by script, all trees $\le7$ vertices)
**traps:** "add a vertex to a $k$-graph" misses graphs (L14 false proof) · say why $T-v$ is still connected and acyclic.
**source:** L27 (slides 7 to 9), L15 Isomorphisms and Trees (slides 14 to 17), L14 (graph induction warning), Trees, Misconception Catalog M6.2.
**lines:** left 7, right 5.

---

## 3. Isomorphism (skill 2) `ISO`

### ISO1. Definition, invariants, and how to present either answer · tier **must** (L27 slides 10 to 12; retrieval test 4)
**left:**
> $G_1\cong G_2$ iff there is a **bijection** $f:V_1\to V_2$ that is **edge-preserving**: $(u,v)\in E_1$ **iff** $(f(u),f(v))\in E_2$. (It renames the vertices; it preserves degrees, distances, cycles, connectivity.)
> **Not isomorphic:** check first (1) $|V|$ and $|E|$; (2) degree sequence; (3) connected / number of components; then cycles (triangle? odd cycle ⇒ not bipartite), diameter, degrees of each vertex's neighbours, complements. "Isomorphisms preserve ___ ; ___$(G_1)$ = ___ but ___$(G_2)$ = ___, so $G_1\not\cong G_2$."
> **Isomorphic:** name $f$ as a table ($f(1)=$ ___, …); every vertex of $V_2$ used once ⇒ bijection; check each edge $uv\in E_1$ ↦ $f(u)f(v)\in E_2$; with $|E_1|=|E_2|$ the images are all of $E_2$, so non-edges ↦ non-edges.
**right:**
1. $C_5$ two ways: pentagon $1..5$ ↦ star $a..e$ by $1,2,3,4,5\mapsto a,c,e,b,d$: edges $12,23,34,45,51\mapsto ac,ce,eb,bd,da$ = all 5 edges ⇒ $\cong$. (checked by script)
2. $C_6$ vs two triangles: both 6 vertices, 6 edges, all degree 2; $C_6$ connected, the other not ⇒ $\not\cong$. ($K_{3,3}$ vs prism: prism has a triangle, $K_{3,3}$ is bipartite.) (checked by script)
**traps:** equal invariants never prove $\cong$; give $f$ · check the edge condition both ways (or count) · drawings carry no information.
**source:** L27 (slides 10 to 12), Graph Isomorphism, L15 Isomorphisms and Trees (slides 7 to 10), L16 (degree preservation), Exam Question Bank Q51, Q87.
**lines:** left 8, right 5.

### ISO2. Property transfers through $f$, by contradiction · tier **must** (practice final Q4: structure 5 / idea 10 / fully correct 5)
**left:**
> Suppose, for contradiction, that $G$ is ___ and $G\cong H$, but $H$ is not ___. [negate "if $A$ then $B$" as $A$ and not $B$]
> Let $f:V(G)\to V(H)$ be an isomorphism. Let ___ be the [cycle $C: c_1,\dots,c_k,c_1$ / pair $x,y$ with no path] in $H$.
> Since $f$ is **onto**, each $c_i$ has a preimage $d_i=f^{-1}(c_i)$. Since $f$ is **one-to-one**, the $d_i$ are distinct ($d_i=d_j\Rightarrow c_i=c_j\Rightarrow i=j$).
> Since $f$ is **edge-preserving**, $c_ic_{i+1}\in E(H)\Rightarrow d_id_{i+1}\in E(G)$ (and $c_kc_1\Rightarrow d_kd_1$).
> So $d_1,\dots,d_k,d_1$ is a ___ in $G$, which contradicts $G$ being ___. Hence $H$ is ___. ∎
**right:**
1. PF Q4, acyclic: $H$ has cycle $c_1..c_k,c_1$; preimages $d_i$ exist (onto), distinct (1-1), adjacent in order (edge-preserving) ⇒ cycle in $G$ ⇒⇐.
2. Mock Q4, connected: suppose $x,y\in V(H)$ have no path. $G$ connected ⇒ path $f^{-1}(x)=u_0,\dots,u_m=f^{-1}(y)$; then $f(u_0),\dots,f(u_m)$ is an $x$–$y$ walk in $H$, which contains a path. ⇒⇐
**traps:** "not acyclic" = "$H$ has a cycle", not "$G$ has a cycle" · the cycle lives in $H$, so pull back through $f^{-1}$ · the last 5 points are citing onto, one-to-one, edge-preserving.
**source:** Practice Final Walkthrough Q4 (and twin), Practice Final Exam Q4, Final Exam Micro-Drills D13, private sample solution and review notes for Q4.
**lines:** left 7, right 5.

### ISO3. $\cong$ is an equivalence relation · tier **should** (HW7 Q1; bank Q49)
**left:**
> Reflexive: identity map. Symmetric: $f^{-1}$ is a bijection and $(f^{-1}(x),f^{-1}(y))\in E_1\iff(x,y)\in E_2$. Transitive: $g\circ f$ is a bijection; chain the two "iff"s.
**right:** none (one-liners suffice).
**traps:** for $f^{-1}$, show the edge condition, not only bijectivity.
**source:** HW7 Walkthrough Q1, Exam Question Bank Q49, L16 Spanning Trees and MSTs.
**lines:** left 2, right 0.

---

## 4. BFS and DFS (skill 3) `TRV`

### TRV1. Queue vs stack, levels, non-tree edges, what a trace shows · tier **must** (L27 slide 13; retrieval test 5)
**left:**
> **BFS** = queue: visit all neighbours, then neighbours of neighbours. **Level of $v$ = $d(\text{root},v)$**. Non-tree edges are **cross edges**: same or adjacent level (never skip a level). Use for unweighted distance / shortest paths.
> **DFS** = stack or recursion: go as deep as possible, then backtrack. Non-tree edges are **back edges** (to an ancestor). Use for cycles, cut edges, topological order.
> Both $O(n+m)$; the traversal tree has $n-1$ edges (restart on unvisited vertices: a forest with $n-c$ edges).
> **A trace shows:** the tie rule ("alphabetical"), the visiting order, each vertex's level (= distance) for BFS, the tree edges, and the type of each non-tree edge if asked.
**right:**
Edges $ab,ac,bd,be,ce,cg,df,ef,fg$, alphabetical, from $a$:
BFS: $a,b,c,d,e,g,f$; levels $\{a\},\{b,c\},\{d,e,g\},\{f\}$; tree $ab,ac,bd,be,cg,df$; cross $ce,ef,fg$.
DFS: $a,b,d,f,e,c,g$; tree $ab,bd,df,fe,ec,cg$; back $ac,be,fg$. (DFS reaches $g$ at depth 6; $d(a,g)=2$.) (checked by script)
**traps:** DFS depth is not distance · BFS non-tree edges are cross, not back · forgetting to restart on a disconnected graph.
**source:** L27 (slide 13), L18 Graph Traversals (slides 5 to 35), Breadth-First Search, Depth-First Search, Practice Final Exam Q2b, Exam Question Bank Q54.
**lines:** left 7, right 5.

### TRV2. Counting shortest paths by BFS levels · tier **must** (L27 slides 14 to 16 exercise)
**left:**
> $sp(u,v)$ = number of shortest $u$–$v$ paths. In the BFS tree from $u$, $v$ on level $k=d(u,v)$, parent $P$, cross-edge neighbours $C$:
> $sp(u,v)=1$ if $u=v$; otherwise $sp(u,v)=sp(u,P)+\sum_{x\in C\cap L_{k-1}} sp(u,x)$.
> **Proof (induction optional; address both cases).** Case $v=u$: only the length-0 path. Case $v\ne u$: the vertex $w$ before $v$ on a shortest path has $d(u,w)=k-1$ (closer would shorten the path; farther would lengthen it), so $w$ is a neighbour of $v$ on $L_{k-1}$: the parent or a cross-edge neighbour on $L_{k-1}$. Same-level cross edges add nothing. Each shortest path is a shortest path to exactly one such $w$, plus $wv$; sum rule. ∎
**right:**
Edges $ua,ub,ab,ac,bc,bd,cv,dv$: $L_0=\{u\}$, $L_1=\{a,b\}$, $L_2=\{c,d\}$, $L_3=\{v\}$. $sp(a)=sp(b)=1$ ($ab$ same level: ignored); $sp(c)=sp(a)+sp(b)=2$; $sp(d)=1$; $sp(v)=sp(c)+sp(d)=3$: $uacv,ubcv,ubdv$. (checked by script)
**traps:** the slide never defines $k$: it is $d(u,v)$ · state the base case even though it is easy.
**source:** L27 (slides 14 to 16 and review-session box), Final Exam Micro-Drills D15, private review notes (BFS exercise).
**lines:** left 7, right 4.

### TRV3. Cut edges and topological order · tier **should** (L18; Final Exam Review Pack)
**left:**
> **Cut edge** (bridge): removal increases the number of components; an edge is a cut edge **iff it lies on no cycle** (so every tree edge is one). Cut vertex: same, for a vertex.
> **Topological order** of a DAG: run DFS, record each vertex when its call returns; output the **reverse finishing order**.
> *(room) BFS levels differ by $\le1$ across every edge: if $u$ were 2+ levels above a neighbour $v$, processing $u$ would have made $v$ its child.*
**right:**
DAG $a\to b$, $a\to c$, $b\to d$, $c\to d$ (alphabetical DFS from $a$): finishing order $d,b,c,a$; topological order $a,c,b,d$. (checked by script)
**traps:** topological order is reverse finishing, not discovery order · a pendant edge is a bridge, but so is any edge joining two cycles.
**source:** L18 Graph Traversals (slides 36 to 43), Final Exam Review Pack Part B, Exam Question Bank Q84, Q85.
**lines:** left 3 (+1 room), right 2.

---

## 5. Minimum spanning trees (skill 4) `MST`

### MST1. Kruskal and Prim in two lines each, ties, what to write · tier **must** (practice final Q2; L27; retrieval test 3)
**left:**
> **Kruskal:** sort all edges by weight; take the lightest unprocessed edge and **accept it unless its ends are already connected** (it would close a cycle). Check every edge for a cycle, even early ones. Stop at $n-1$ edges.
> **Prim:** start at any vertex; repeatedly add **the lightest edge incident on anything in the current tree** (one end in, one end out), not just on the last vertex added. Stop when all $n$ vertices are in.
> **Ties:** take tied edges in either order; a different tie-break can give a different MST of the same weight (either earns full credit).
> **"Sketch / find the MST":** draw the tree on the figure (thick edges) **and** list edges in the order accepted with weights, name each rejected edge and the cycle it closes, confirm $n-1$ edges, give the total weight. The order is the justification.
**right:**
1. Kruskal on $AB2,BC3,AC4,CD5,BD6,DE7,EF8,CE9,DF10$: accept $AB2,BC3$; reject $AC4$ ($A$–$B$–$C$); accept $CD5$; reject $BD6$ ($B$–$C$–$D$); accept $DE7,EF8$: 5 edges, stop. Total 25. (checked by script)
2. Prim from $A$ on $AB2,BC3,AD4,DE5,EF6,BE8,CD9,CE10,CF11$: $AB2$, $BC3$, then $AD4$ (not $CD9$ from the newest vertex $C$), $DE5$, $EF6$. Total 20. (checked by script)
3. (optional) Practice final Q2, Kruskal: $3,5,6,6,8,8,9,9$, reject 10, then 11: 9 edges, total 65; Prim from the left vertex: $11,6,5,3,6,8,8,9,9$, same tree (unique). (checked by script)
**traps:** Prim ≠ "lightest edge anywhere" (that is Kruskal) · "both ends already seen" ≠ "already connected" · stop at $n-1$ edges · say "an MST" when weights tie.
**source:** Practice Final Walkthrough Q2 (and twin), private review notes for Q2, L17 MST Algorithms and Correctness, Final Exam Micro-Drills D5 to D7, Kruskal's Algorithm, Prim's Algorithm.
**lines:** left 8, right 6 (4 without example 3).

### MST2. Correctness: the exchange (maximum-counterexample) argument · tier **should** (L17; HW7 Q7)
**left:**
> Suppose the output $T$ is not an MST. Among all MSTs pick $M$ sharing the **most** edges with $T$. Let $e$ be the **first** edge the algorithm chose with $e\notin M$.
> $M+e$ has exactly one cycle; it contains an edge $e'\notin T$ with $w(e')\ge w(e)$ [Kruskal: a lighter $e'$ would have been examined first and accepted; Prim: $e$ was the lightest edge leaving the current tree, and the cycle crosses that cut at $e'$].
> $M'=M+e-e'$: $n-1$ edges, connected ($e'$ was on the only cycle), so a spanning tree with $w(M')\le w(M)$: an MST sharing more edges with $T$. ⇒⇐ ∎
**right:**
HW7 Q7: the lightest edge $e_v$ at $v$ is in some MST: if not in MST $T$, swap it with the first edge $e'$ of $T$'s path from $v$ to $e_v$'s other end; $w(e_v)\le w(e')$, so $T+e_v-e'$ is an MST. Distinct weights ⇒ unique MST.
**traps:** say why $M+e-e'$ is still a spanning tree · never assume the MST is unique.
**source:** L17 MST Algorithms and Correctness (slides 9 to 14), HW7 Walkthrough Q6 to Q7, Proof Techniques Toolkit §18, Minimum Spanning Trees.
**lines:** left 6, right 3.

---

## 6. Counting (skill 5) `CNT`

### CNT1. Counting grid and basic rules (reference strip) · tier **must** (L27 slide 17; retrieval test 6)
**left (strip):** choose $k$ from $n$ types or objects. Ask two questions first: does order matter? are repeats allowed?

| | repeats allowed | no repeats |
|---|---|---|
| **ordered** | $n^k$ | $P(n,k)=\dfrac{n!}{(n-k)!}$ |
| **unordered** | $\dbinom{n+k-1}{k}=\dbinom{n+k-1}{n-1}$ ($k$ stars, $n-1$ bars) | $\dbinom nk=\dfrac{n!}{k!\,(n-k)!}$ |

- **Sum rule:** disjoint options add. **Product rule:** independent stages multiply. **Subtraction / complement:** total − unwanted. **Division rule:** each outcome counted $d$ times ⇒ divide by $d$ (round table $n!/n=(n-1)!$).
- **Multinomial** (identical copies): $\dfrac{n!}{n_1!\,n_2!\cdots n_r!}$. **Inclusion–exclusion:** see CNT3.
**right (strip examples, one line each):** podium from 8: $P(8,3)=336$ (not $\binom83=56$) · 4-digit PIN: $10^4$ · $\binom{10}3=120$ · 5 balls, 3 colours: $\binom{7}{2}=21$ · BOOKKEEPER: $\frac{10!}{2!\,2!\,3!}=151{,}200$ · 4 people round a table: $24/4=6$. (all checked by script)
**traps:** the course writes stars and bars as "$r$ objects into $k$ kinds: $\binom{r+k-1}{k-1}$"; same count, roles swapped; test on a tiny case.
**source:** L27 (slide 17), Notation and Formula Sheet §7, L19 Combinatorics, Stars and Bars, Misconception Catalog M7.1, M7.4.
**lines:** strip 7.

### CNT2. "At least" teams and committees · tier **must** (L27 slide 19; mock Q5a)
**left:**
> "At least $j$ of type A": **complement** (total − exactly 0 − … − exactly $j-1$) **or** disjoint cases $\sum_{i\ge j}\binom{a}{i}\binom{b}{k-i}$.
> Never "choose the required $j$ first, then fill freely": a team with more than $j$ is counted several times.
**right:**
1. L27 softball, 10 from 10 men + 3 women, $\ge1$ woman: $\binom{13}{10}-\binom{10}{10}=286-1=285$. (checked by script)
2. Mock Q5a, 6 from 8 men + 5 women, $\ge2$ women: $\binom{13}6-\binom86-\binom51\binom85=1716-28-280=1408$. (brute force, checked by script)
3. Overcount: 5 from 8 + 5, $\ge2$ of the 5: wrong $\binom52\binom{11}3=1650$; right 881. (checked by script)
**traps:** "pick 2 then fill" overcounts (M7.3) · "or" of disjoint cases adds, not multiplies.
**source:** L27 (slide 19), Practice Final Exam Q5a, Final Exam Micro-Drills D8, Exam Question Bank Q60.
**lines:** left 3, right 5.

### CNT3. Inclusion–exclusion · tier **must** (L27 slides 17, 19; mock Q5b)
**left:**
> $|A\cup B|=|A|+|B|-|A\cap B|$
> $|A\cup B\cup C|=|A|+|B|+|C|-|A\cap B|-|A\cap C|-|B\cap C|+|A\cap B\cap C|$; in general alternate signs over all intersections.
> "None of them" $=N-|A\cup B\cup C|$. Multiples of $k$ in $1..N$: $\lfloor N/k\rfloor$. "Divisible by $a$ **and** $b$" = divisible by $\operatorname{lcm}(a,b)$.
**right:**
1. L27: below 1,000,000, divisible by neither 4 nor 6: $999999-249999-166666+83333=666{,}667$ ($\operatorname{lcm}=12$, not 24). (checked by script)
2. Mock Q5b: $1..10000$, none of 3, 5, 7: $10000-(3333+2000+1428)+(666+476+285)-95=4571$. (checked by script)
**traps:** subtract every pairwise overlap, add the triple back (M7.5) · lcm, not the product.
**source:** L27 (slide 19 and self-check Q4), Practice Final Exam Q5b, Inclusion-Exclusion, Final Exam Micro-Drills D9.
**lines:** left 4, right 4.

### CNT4. Stars and bars with bounds · tier **should** (HW7 Q10 to Q12; L19)
**left:**
> Solutions of $x_1+\dots+x_n=k$ in nonnegative integers: $\binom{k+n-1}{n-1}$.
> Lower bounds $x_i\ge a_i$: set $y_i=x_i-a_i\ge0$, new total $k-\sum a_i$. Upper bounds $x_i\le b$: inclusion–exclusion on "$x_i\ge b+1$" (give $b+1$ first).
> Nondecreasing $f:[i]\to[j]$: $\binom{i+j-1}{j-1}$; onto: $\binom{i-1}{j-1}$; one-to-one (strictly increasing): $\binom ji$.
**right:**
1. $x_1+\dots+x_4=12$: $\binom{15}3=455$; each $\ge2$: $\binom73=35$. (checked by script)
2. 10 candies, 4 children, each $\le4$: $\binom{13}3-4\binom83+\binom42=286-224+6=68$. (checked by script)
**traps:** supply limits break plain stars and bars (L19 bills: $35-4=31$).
**source:** HW7 Walkthrough Q10 to Q12, Stars and Bars, L19 Combinatorics, Exam Question Bank Q61, Q71.
**lines:** left 4, right 3.

### CNT5. Arrangements: blocks, round tables, repeated letters, counting trees · tier **should** (L19; HW7 Q8, Q9)
**left:**
> Must sit together: glue into one block, then × orders inside the block. Round table (rotations equal): $(n-1)!$. Identical items: divide by $n_1!\,n_2!\cdots$.
> Choices that depend on earlier ones: counting tree (count leaves) or a recurrence "split on the last step" (see REC4).
**right:**
6 people round a table: $5!=120$; two particular people together: $2\cdot4!=48$; apart: $120-48=72$. MISSISSIPPI: $\frac{11!}{4!\,4!\,2!}=34{,}650$. (checked by script)
**traps:** identical objects are not distinct ($10!$ ≠ BOOKKEEPER).
**source:** L19 Combinatorics, Exam Question Bank Q59, Q63, HW7 Walkthrough Q8 to Q9.
**lines:** left 3, right 2.

### CNT6. Pigeonhole and binomial theorem · tier **room** (pigeonhole appears only inside the pumping-lemma proof; the binomial theorem is not taught in this course)
**left:** Pigeonhole: $n$ objects in $k$ boxes ⇒ some box holds $\ge\lceil n/k\rceil$. Binomial theorem: $(x+y)^n=\sum_{k=0}^n\binom nk x^ky^{n-k}$; Pascal $\binom nk=\binom{n-1}{k-1}+\binom{n-1}{k}$; $\sum_k\binom nk=2^n$.
**right:** none.
**source:** L24 (pigeonhole in the lemma's proof); standard mathematics (checked by script).
**lines:** left 2 (better placed in the ALG strip).

---

## 7. Recurrences (skill 6) `REC`

### REC1. The LRCC recipe in rubric order (5 / 10 / 5) · tier **must** (practice final Q3; L27 slide 20; retrieval test 2)
**left:**
> Recurrence $a_n=c_1a_{n-1}+\dots+c_ka_{n-k}+F(n)\,s^n$.
> **① Characteristic equation (5).** Drop $F(n)s^n$. $x^k-c_1x^{k-1}-\dots-c_k=0$: every $c_i$ changes sign; a missing term gets $0$.
> **② Roots.** Factor (exam roots factor cleanly). Cubic: test divisors of the constant, divide synthetically; multiply back to check.
> **③ Homogeneous general form (10).** Each root $r$ of multiplicity $x$ gives $r^n(d_1+d_2n+\dots+d_xn^{x-1})$. Keep signs: $(-1)^n$, not $1^n$.
> **④ Nonhomogeneous general form (5).** **Copy $s^n$ exactly** (no exponential ⇒ $s=1$). **Replace $F$ by an arbitrary polynomial of the same degree**, $e_0+e_1n+\dots+e_jn^j$ (all lower powers; the given numbers and signs do not carry over). **Multiply by $n^m$**, $m$ = multiplicity of $s$ as a root ($m=0$ if not a root). Check: no term repeats one in $h_n$.
> **⑤ Initial conditions.** One equation per unknown; compute extra terms from the recurrence if needed.
> **⑥ Solve** for all $d$'s and $e$'s together (on the full form). Check $a_2$ or $a_3$; verify by strong induction if asked.
> *A "general form" question stops after ④: solving earns nothing extra.*
**right:**
1. PF Q3, $a_n=a_{n-1}+2a_{n-2}+(9.5-n)2^n$: ① $x^2-x-2=(x-2)(x+1)$; ② $2,-1$; ③ $h_n=d_1(-1)^n+d_22^n$; ④ $s=2$, $m=1$, degree 1: $a_n=d_1(-1)^n+d_22^n+n(e_0+e_1n)2^n$. (form fits the sequence, and fails without the factor $n$: checked by script)
2. L27, $c_n=4c_{n-1}-4c_{n-2}-2^n$, $c_0=2$, $c_1=4$: $(x-2)^2$; $s=2$, $m=2$, degree 0: $c_n=(d_1+d_2n+e_0n^2)2^n$; $c_2=4$ gives $c_n=(4+n-n^2)2^{n-1}$. (checked by script)
**traps:** sign flip (M7.6) · repeated root needs $(d_1+d_2n)r^n$ (M7.7) · forgot $n^m$ (M7.8) · dropped the $e_1n$ term (session slip) · too few equations (M7.9).
**source:** L27 (slides 20 to 22), Practice Final Walkthrough Q3, private sample solution and review notes for Q3, L22 Nonhomogeneous Recurrences, Notation and Formula Sheet §8, Nonhomogeneous Recurrences.
**lines:** left 13, right 6.

### REC2. Particular-part quick table · tier **must** (L27 slide 20 rule; micro-drills D11, D12)
**left:** (table, prints in the left column)

| forcing term | char. roots | $s$, $m$ | particular part |
|---|---|---|---|
| $5$ | $2$ | $s=1$, $m=0$ | $e_0$ |
| $4n+1$ | $1,2$ | $s=1$, $m=1$ | $n(e_0+e_1n)$ |
| $(2n-1)3^n$ | $2,3$ | $s=3$, $m=1$ | $n(e_0+e_1n)3^n$ |
| $(2-5n)3^n$ | $3,3$ | $s=3$, $m=2$ | $n^2(e_0+e_1n)3^n$ |
| $(5n^2-7)(-2)^n$ | $1,3$ | $s=-2$, $m=0$ | $(e_0+e_1n+e_2n^2)(-2)^n$ |

**right:** mock Q3 solved: $a_n=5a_{n-1}-6a_{n-2}+(2n-1)3^n$, $a_0=1$, $a_1=4$ ⇒ $a_n=-28\cdot2^n+(3n^2-12n+29)3^n$. (checked by script)
**traps:** "don't forget $n^m$ when $s=1$" (L22).
**source:** Final Exam Micro-Drills D10 to D12, Practice Final Exam Q3, L22 Nonhomogeneous Recurrences, Exam Question Bank Q70.
**lines:** left 6, right 2.

### REC3. Solving for the constants · tier **must** (L27 slide 22 says "solve")
**left:**
> Plug $n=0,1,\dots$ into the **full** general form, one equation per unknown; get missing values from the recurrence first. Shortcut for the $e$'s: substitute the particular part alone into the recurrence and match coefficients of $n^j$.
**right:**
1. L27: $a_n=6a_{n-1}-9a_{n-2}$, $a_0=-1$, $a_1=0$: $(x-3)^2$, $a_n=(d_1+d_2n)3^n$, $d_1=-1$, $d_2=1$: $a_n=(n-1)3^n$.
2. L27: $b_n=4b_{n-2}$, $b_0=0$, $b_1=4$: roots $\pm2$, $d_1+d_2=0$, $2d_1-2d_2=4$: $b_n=2^n-(-2)^n$.
3. L22: $a_n=2a_{n-1}+n$, $a_0=1$: $d2^n+e_0+e_1n$; $a_1=3$, $a_2=8$ ⇒ $a_n=3\cdot2^n-n-2$. (all checked by script)
**traps:** solve on the full form, not on $h_n$ alone · use the indices of the given conditions.
**source:** L27 (slide 22), L21 Linear Recurrences with Constant Coefficients, L22 Nonhomogeneous Recurrences (slides 13 to 14).
**lines:** left 3, right 5.

### REC4. Model a recurrence; verify a closed form by strong induction · tier **should** (HW7 Q13)
**left:**
> **Model:** classify by the last step: $T_n=\sum_j(\#\text{ choices for a last step of size } j)\,T_{n-j}$; $T_0=1$ (the empty way); state the range of $n$.
> **Verify:** (Base cases $n=0,\dots,k-1$) compute both sides. (Inductive step) Suppose the formula holds for all $0\le j\le k$, for some $k\ge$ [last base case]; expand $a_{k+1}$ by the recurrence, substitute, simplify to the formula at $k+1$. By strong induction. ∎
**right:**
HW7 Q13: tokens worth 1 (1 kind), 2 (5 kinds), 3 (3 kinds): $T_n=T_{n-1}+5T_{n-2}+3T_{n-3}$, $T_0,T_1,T_2=1,1,6$; $c(x)=(x-3)(x+1)^2$; $T_n=\frac{3^{n+2}+(4n+7)(-1)^n}{16}$. (checked by script for $n<30$)
**traps:** a recurrence reaching back $k$ steps needs $k$ base cases.
**source:** HW7 Walkthrough Q13, L20 Recurrences, L22 (counting recurrence with repeated root), Exam Question Bank Q66 to Q67.
**lines:** left 4, right 3.

### REC5. Common closed forms · tier **room**
**left:** $a_n=a_{n-1}+d$: $a_0+dn$ · $a_n=ra_{n-1}$: $a_0r^n$ · Hanoi $H_n=2H_{n-1}+1$, $H_0=0$: $2^n-1$ · Fibonacci $F_0=0,F_1=1$: $\frac{1}{\sqrt5}\big(\varphi^n-\psi^n\big)$, $\varphi,\psi=\frac{1\pm\sqrt5}{2}$. Divide-and-conquer (Master Theorem): **not on the exam** (L23), so leave it off.
**source:** Notation and Formula Sheet §8, L20, L21 (checked by script).
**lines:** left 2.

---

## 8. Regular or not (skill 7) `REG`

### REG1. DFA: definition and how to present one · tier **must** (L27 slides 23, 25; mock Q1a)
**left:**
> DFA $M=\langle\Sigma,Q,\delta,q_0,Q_{acc}\rangle$, $\delta:Q\times\Sigma\to Q$ **defined for every state and symbol** (send "reject forever" to a trap state). $M$ accepts $w$ iff the state after the last symbol is in $Q_{acc}$; $\varepsilon\in L(M)$ iff $q_0\in Q_{acc}$. $L$ is **regular** iff $L=L(M)$ for some DFA.
> **Answer format:** what each state remembers; transition table (or a diagram with every arrow); start state; accepting states. **Prove $L=L(M)$:** ($\subseteq$) $w\in L$ ⇒ run ends in an accepting state; ($\supseteq$) $w\notin L$ ⇒ run ends in a rejecting state.
> $\emptyset$, $\Sigma^*$ and every finite language are regular.
**right:**
1. L27: "at least two 1s and at least one 0": state = (number of 1s, capped at 2; 0 seen?): 6 states; on 1 raise the count (cap 2), on 0 set "seen"; accept only (2, seen), which is absorbing. (checked by script, all strings up to length 11)
2. Ends in 01: $s_0$: 0→$s_1$, 1→$s_0$; $s_1$: 0→$s_1$, 1→$s_2$; $s_2$: 0→$s_1$, 1→$s_0$; start $s_0$; accept $\{s_2\}$. (checked by script)
**traps:** missing arrows · passing through an accept state mid-string means nothing · prove both inclusions · the pumping lemma cannot prove regularity; build a DFA.
**source:** L27 (slides 23, 25), L23 Deterministic Finite Automata, L24 Regular Languages and the Pumping Lemma, Exam Question Bank Q74 to Q75, Practice Final Exam Q1a.
**lines:** left 6, right 5.

### REG2. Pumping lemma in quantifier order · tier **must** (practice final Q1; L27 slide 23)
**left:**
> **Lemma.** If $L$ is regular, then **∃** $p$ such that **∀** $w\in L$ with $|w|\ge p$ **∃** a split $w=xyz$ with $|y|\ge1$, $|xy|\le p$ such that **∀** $i\ge0$: $xy^iz\in L$.
> **What you prove (contrapositive):** for every $p$ there is $w\in L$, $|w|\ge p$, such that for every split $w=xyz$ with $|y|\ge1$, $|xy|\le p$ there is some $i$ with $xy^iz$ **not** in $L$; then $L$ is not regular.
> Game: the adversary picks $p$ and the split; **you pick $w$ and $i$**. The side conditions $|y|\ge1$, $|xy|\le p$ do not flip.
**right:** none (REG3 holds the examples).
**traps:** the final line says NOT in $L$ (session slip) · the quantifier order is half the logic credit.
**source:** L24 (slide 13), Practice Final Walkthrough Q1 review box, private review notes for Q1, Pumping Lemma, Exam Question Bank Q78.
**lines:** left 5.

### REG3. The pumping template and the choice of $w$ · tier **must** (practice final Q1; retrieval test 1)
**left:**
> Language: $L=$ ___. Suppose $L$ is regular. Then there is a pumping length $p$ for $L$ [nothing is known about $p$: treat it as **arbitrary**].
> Choose $w=$ ___ with $|w|\ge p$ and $w\in L$ [count: ___].
> Consider **any** decomposition $w=xyz$ with $|xy|\le p$ and $|y|\ge1$. Since the first $p$ symbols of $w$ are all ___, $y=$ ___$^k$ with $1\le k\le p$.
> Pick $i=$ ___ [2 = pump up, 0 = pump down]; $xy^iz=$ ___, which has ___, so $xy^iz\notin L$.
> Contradiction, so $L$ is not regular. ∎ [sample-solution ending: "Therefore $L$ is not regular by the Pumping Lemma."]
> **Choosing $w$:** start with at least $p$ copies of one character, so $y$ is forced into that block; keep $w$ **just inside** $L$, so changing $k\ge1$ symbols pushes it out. If pumping up stays in $L$, pump down (and vice versa).
**right:**
1. $\{0^n1^n\}$: $w=0^p1^p$; $y=0^k$; $xy^2z=0^{p+k}1^p$ has more 0s than 1s ⇒ $\notin L$ ($i=0$ works too). (checked by script)
2. PF Q1, "11 appears more often than 01" (overlaps count): $w=1^{p+2}(01)^p$: $p+1$ copies of 11, $p$ of 01 ⇒ $w\in L$. $y=1^k$. Pump down: $xz=1^{p+2-k}(01)^p$ has $p+1-k\le p$ copies of 11 vs $p$ of 01 ⇒ $\notin L$. (Session version: $w=1^{p+1}(01)^{p-1}$.) (checked by script, $p\le8$, every split)
3. One-liners (all checked by script, $p\le8$, every split): equal 0s and 1s: $0^p1^p$, $i=2$ · more 0s than 1s: $0^{p+1}1^p$, $i=0$ (up stays in) · mock Q1b, more 0s than 1s: $1^p0^{p+1}$, $i=2$ (down stays in) · palindromes: $0^p10^p$, $i=2$ · $\{0^{n^2}\}$: $w=0^{p^2}$, $i=2$: $p^2<p^2+k\le p^2+p<(p+1)^2$ · $\{0^n1^{2n}\}$: $0^p1^{2p}$, $i=2$.
4. (L27 slide 26, ADD $=\{x{=}y{+}z\}$): $w=1^p{=}1^p{+}0$; $y=1^k$ in the first block; $i=0$: left side $2^{p-k}-1\ne2^p-1$ (or empty).
**traps:** choosing $p$ or the split yourself (M8.1) · a fixed $w$ such as $1110$ (M8.2) · $1^m$ holds $m-1$ copies of 11, not $m/2$; check block boundaries · $w$ far from the border (e.g. $1^{3p}(01)^p$) does not fall out.
**source:** Practice Final Walkthrough Q1 (and twin), Practice Final Exam Q1b, private sample solution and review notes for Q1, L24 (slide 16), L25 (pumping examples), Pumping Lemma, Final Exam Micro-Drills D1 to D4, L27 (slide 26), TASK.md (owner's template wording).
**lines:** left 9, right 10 (6 without items 3 and 4).

### REG4. Regular by characterisation (mock Q1a) · tier **room**
**left:** Find a simple description of $L$, prove it in one sentence, then give a DFA or a regular expression.
**right:** $\#ab=\#ba$ ⇔ $w=\varepsilon$ or first letter = last letter; DFA: $q_0$ (start, accept); $A_=,B_=$ accept; $A_{\ne},B_{\ne}$ reject; from $A_\cdot$: $a\to A_=$, $b\to A_{\ne}$; from $B_\cdot$: $b\to B_=$, $a\to B_{\ne}$. (checked by script, all strings up to length 12)
**source:** Practice Final Exam Q1a.
**lines:** left 1, right 3.

---

## 9. Foundations strip `FND`

### FND1. Equivalences and De Morgan · tier **must** (review session: De Morgan on the page; PF Q4 negation)
**left (strip):** $P\to Q\equiv\neg P\lor Q\equiv\neg Q\to\neg P$ (contrapositive) · converse $Q\to P$ and inverse $\neg P\to\neg Q$ are **not** equivalent · $\neg(P\to Q)\equiv P\land\neg Q$ ("$A$ and not $B$") · $\neg(P\land Q)\equiv\neg P\lor\neg Q$ · $\neg(P\lor Q)\equiv\neg P\land\neg Q$ · $P\leftrightarrow Q\equiv(P\to Q)\land(Q\to P)$ · $\neg(P\leftrightarrow Q)\equiv P\leftrightarrow\neg Q$ · "$P$ only if $Q$" is $P\to Q$ · $P\land(Q\lor R)\equiv(P\land Q)\lor(P\land R)$.
**source:** L01 Propositional Logic (slides 14 to 16), Notation and Formula Sheet §1, Misconception Catalog M1.1, M1.3, M2.3 (truth tables checked by script).
**lines:** strip 2.

### FND2. Quantifiers · tier **must** (retrieval test 7; pumping-lemma negation)
**left (strip):** $\neg\forall x\,P(x)\equiv\exists x\,\neg P(x)$ · $\neg\exists x\,P(x)\equiv\forall x\,\neg P(x)$ · $\forall$ pairs with $\to$, $\exists$ with $\land$ · order matters: $\forall x\,\exists y\ne\exists y\,\forall x$ · to negate: flip every quantifier, then negate the inside.
**right (strip example):** "Every tree with $n$ vertices has $n-1$ edges" $=\forall T\,(\mathrm{tree}_n(T)\to|E(T)|=n-1)$; negation: some tree with $n$ vertices does not have $n-1$ edges, $\exists T\,(\mathrm{tree}_n(T)\land|E(T)|\ne n-1)$.
**source:** L02 Predicate Logic and Inference (slide 5), Negating Quantified Statements, TASK.md retrieval test 7.
**lines:** strip 2.

### FND3. Proof openers, one line each · tier **must** (rubric "proof structure")
**left (strip):**
- **Universal:** "Let $x$ be an arbitrary ___." (the magic word is *arbitrary*)
- **Direct:** "Let $x$ be arbitrary with $P(x)$. By the definition of ___, … Therefore $Q(x)$."
- **Contrapositive:** "We prove the contrapositive: if $\neg Q$ then $\neg P$. Suppose $\neg Q$ …"
- **Contradiction:** "Suppose, for contradiction, that ___ [for $P\to Q$: $P$ and $\neg Q$]. … This contradicts ___ ⇒⇐. Hence ___."
- **Cases:** "$x$ falls in one of the cases ___ (they cover everything). (Case 1) … (Case 2) … In every case ___."
- **Iff:** "(⇒) Suppose $P$ … so $Q$. (⇐) Suppose $Q$ … so $P$."
- **Existence / counterexample:** "Consider $x=$ ___; it satisfies ___." One counterexample refutes a ∀. **Uniqueness:** suppose $x,y$ both work; show $x=y$.
**source:** Proof Techniques Toolkit §1 to §6, L03 Introduction to Proofs (slide 9), Grader Insights §2, private review notes ("arbitrary").
**lines:** strip 4.

### FND4. Induction skeletons · tier **must** (graph induction, recurrence verification)
**left (strip):**
- **Induction:** "(Base case: $n=b$) … (Inductive step) Suppose $P(k)$ for some $k\ge b$, and consider $P(k+1)$. … by the induction hypothesis … Therefore $P(n)$ for all $n\ge b$ by induction."
- **Strong induction:** "(Base cases: $n=b,\dots,b+s-1$) (Inductive step) Suppose $P(j)$ for all $b\le j\le k$, for some $k\ge b+s-1$; consider $P(k+1)$ … by strong induction." A step reaching back $s$ values needs $s$ base cases.
- Graphs: shrink an arbitrary $(k+1)$-graph (GP4). Structure alone is worth 5 points.
**source:** Proof Techniques Toolkit §14 to §15, L08 Mathematical Induction (slide 12), L09 Strong Induction, Grader Insights §1 to §2.
**lines:** strip 3.

### FND5. Sets and functions, tiny · tier **should** (isomorphism uses bijections)
**left (strip):** $A\subseteq B$: let $x\in A$ be arbitrary, show $x\in B$; $A=B$: both directions · one-to-one: $f(x)=f(y)\Rightarrow x=y$ · onto: for arbitrary $y$ find $x$ with $f(x)=y$ · bijection = both; has $f^{-1}$.
**source:** Notes Sheet Guide (front side), Proof Techniques Toolkit §7 to §12.
**lines:** strip 1.

---

## 10. Algebra and arithmetic tools (reference strip) `ALG`

All standard mathematics, stated from own knowledge and checked by script (`check_all.py`, "algebra" section).

### ALG1. Factoring and roots · tier **should** (characteristic equations: "factor pretty cleanly")
- Monic quadratic: $x^2+bx+c=(x-r)(x-s)$ with $r+s=-b$, $rs=c$. For a characteristic equation $x^2-c_1x-c_2$: roots add to $c_1$, multiply to $-c_2$. Ex: $x^2-x-2$: $2+(-1)=1$, $2\cdot(-1)=-2$ ⇒ $(x-2)(x+1)$.
- **AC method** for $ax^2+bx+c$: find $p,q$ with $pq=ac$ and $p+q=b$; split $bx=px+qx$; group. Ex: $6x^2+11x-10$: $ac=-60=15\cdot(-4)$, $15-4=11$: $6x^2+15x-4x-10=3x(2x+5)-2(2x+5)=(3x-2)(2x+5)$.
- **Quadratic formula** $x=\dfrac{-b\pm\sqrt{b^2-4ac}}{2a}$. Ex: $x^2-x-1$: $\frac{1\pm\sqrt5}{2}$.
- $a^2-b^2=(a-b)(a+b)$ · $(a\pm b)^2=a^2\pm2ab+b^2$ · $a^3-b^3=(a-b)(a^2+ab+b^2)$ · $a^3+b^3=(a+b)(a^2-ab+b^2)$.
- **Cubic:** integer roots divide the constant term; synthetic division. Ex: $x^3-7x+6$, try 1: $1\,|\,1\ 0\ {-7}\ 6\to1\ 1\ {-6}\ 0$, so $(x-1)(x^2+x-6)=(x-1)(x-2)(x+3)$. Write $0$ for a missing power.
**source:** L21 (synthetic division, slides 7 to 8), standard mathematics.
**lines:** strip 5.

### ALG2. Exponents and logs · tier **should**
$a^ma^n=a^{m+n}$ · $a^m/a^n=a^{m-n}$ · $(a^m)^n=a^{mn}$ · $(ab)^n=a^nb^n$ · $a^0=1$ · $a^{-n}=1/a^n$ · $2\cdot2^n=2^{n+1}$, $2^{n+1}-2^n=2^n$ · $(-2)^n\ne-2^n$ ($(-2)^2=4$, $-2^2=-4$) · $\log(xy)=\log x+\log y$ · $\log(x/y)=\log x-\log y$ · $\log x^r=r\log x$ · $\log_bx=\frac{\log x}{\log b}$ · $b^{\log_bx}=x$.
**lines:** strip 2.

### ALG3. Sums · tier **should** (unrolling, induction checks)
$\sum_{i=1}^n i=\frac{n(n+1)}2$ · $\sum_{i=1}^n(2i-1)=n^2$ · $\sum_{i=1}^n i^2=\frac{n(n+1)(2n+1)}6$ · $\sum_{i=1}^n i^3=\big(\frac{n(n+1)}2\big)^2$ · $\sum_{i=0}^n r^i=\frac{r^{n+1}-1}{r-1}$ ($r\ne1$) · $\sum_{i=0}^n2^i=2^{n+1}-1$ · $\sum_{i=1}^n2^{-i}=1-2^{-n}$ · $\sum_{i=0}^n i\,2^i=(n-1)2^{n+1}+2$ (room).
**lines:** strip 2.

### ALG4. Floor, ceiling, factorials, binomials · tier **should** (inclusion–exclusion counts) / **room** (binomial theorem)
$\lfloor N/k\rfloor$ = number of multiples of $k$ in $1..N$ · $\lceil x\rceil=-\lfloor-x\rfloor$ · $\lfloor n/2\rfloor+\lceil n/2\rceil=n$ · $0!=1$; $n!$: 1, 1, 2, 6, 24, 120, 720, 5040 · $n!>2^n$ for $n\ge4$ · $\binom nk=\binom n{n-k}$ · $\binom n2=\frac{n(n-1)}2$ · Pascal $\binom nk=\binom{n-1}{k-1}+\binom{n-1}k$ · $\sum_k\binom nk=2^n$ · (room) $(x+y)^n=\sum_k\binom nk x^ky^{n-k}$ · $2^{10}=1024$.
**lines:** strip 2.

Modular arithmetic: **cut** (excluded from the midterm per L12, not on the L27 list).

---

## 11. Tips and tricks margin `TIP`

One-liners, tagged with the item they sit beside. Tier in brackets. Sources: Misconception Catalog (M-numbers), Grader Insights (GI), private review-session notes (RS), Practice Final Walkthrough (PFW), Final Exam Micro-Drills (D).

**Graphs (GP, GV)**
1. [GP1] Even degree sum is necessary, not sufficient (L27). **must**
2. [GP1] Two vertices of degree $n-1$ ⇒ every other degree $\ge2$ (mock Q5c). **must**
3. [GP2] "$>\Delta+1$" means **at least** $\Delta+2$; argue with $\ge$ (PFW Q5). **must**
4. [GP2] A vertex is not its own neighbour: bound $|S|-1$ (PFW Q5). **must**
5. [GP2] The clique can be a small part of a big graph (RS Q5). **should**
6. [GP2] Chain $\ge,=,>,=$ ⇒ $>$ overall; "=" only if equal all the way (RS Q5). **must**
7. [GP] Draw a picture; name every vertex, path, set (L13, RS Q4). **must**
8. [GP4] Shrink an arbitrary $(k+1)$-graph; never build up (M6.2). **must**
9. [GV1] Glued paths are a walk; "a walk contains a path" (M6.3). **should**
10. [GV3] "$n-1$ edges" alone ≠ tree; also need connected or acyclic. **should**

**Isomorphism (ISO)**
11. [ISO1] Same degree sequence ≠ isomorphic ($C_6$ vs $2C_3$) (M6.1). **must**
12. [ISO2] Negate "if $A$ then $B$" as "$A$ and not $B$": keep $G$ acyclic and $G\cong H$ (RS Q4). **must**
13. [ISO2] Cite onto (preimages exist), one-to-one (distinct), edge-preserving (edges) (PFW Q4). **must**

**BFS/DFS (TRV)**
14. [TRV1] BFS level = distance; DFS depth is not (M6.6). **must**
15. [TRV1] BFS non-tree = cross (levels differ ≤1); DFS non-tree = back (L27). **must**
16. [TRV2] Proof: handle both cases; induction optional; $k=d(u,v)$ (RS BFS). **must**
17. [TRV3] Topological order = reverse finishing order. **should**

**MST**
18. [MST1] Kruskal: check every edge for a cycle, even cheap ones (RS Q2). **must**
19. [MST1] Prim: lightest edge touching ANY tree vertex (RS Q2, M6.7). **must**
20. [MST1] Stop at $n-1$ edges; ties ⇒ maybe a different MST, same weight (M6.8). **must**
21. [MST1] Show order + total weight: the order is your justification (PFW Q2). **must**

**Counting (CNT)**
22. [CNT1] Decide "order? repeats?" before any formula (M7.1). **must**
23. [CNT1] "Or" of disjoint options adds; independent stages multiply (M7.2). **should**
24. [CNT2] "At least": complement or disjoint cases, never "pick then fill" (M7.3). **must**
25. [CNT3] "And" = lcm, not product; subtract all pairs, add triple back (M7.5, L27). **must**
26. [CNT1] Stars and bars: test the formula on a tiny case (M7.4). **should**
27. [CNT4] Supply limits break stars and bars (L19 bills). **room**

**Recurrences (REC)**
28. [REC1] Signs flip: $a_n=a_{n-1}-6a_{n-2}$ ⇒ $x^2-x+6$ (M7.6). **must**
29. [REC1] Repeated root: $(d_1+d_2n)r^n$, not $d_1r^n+d_2r^n$ (M7.7). **must**
30. [REC1] $s$ a root ⇒ × $n^m$; no exponential ⇒ $s=1$ (M7.8, L22). **must**
31. [REC1] Degree-1 $F$ needs $e_0+e_1n$ (session slip: dropped $e_1n$) (RS Q3). **must**
32. [REC1] Copy $s^n$ with its sign: $(-2)^n$; roots keep signs: $(-1)^n$ (RS Q3). **must**
33. [REC3] Unknowns > conditions ⇒ generate terms from the recurrence (M7.9). **should**
34. [REC1] "General form only": stop; constants earn no extra points (PFW Q3). **must**
35. [REC1] Missing term ⇒ $0$ coefficient; multiply your factorisation back (L20, L21). **should**

**Regular (REG)**
36. [REG3] $p$ and the split are the adversary's; you choose only $w$ and $i$ (M8.1). **must**
37. [REG3] $w$ is built from $p$, is in $L$, and $|w|\ge p$: say all three (M8.2). **must**
38. [REG2] Last line: $xy^iz$ is NOT in $L$ (RS Q1). **must**
39. [REG3] $1^m$ holds $m-1$ overlapping 11s; check block boundaries (D1). **must**
40. [REG3] Pumping up stays in? pump down (and vice versa) (RS Q1, D3). **must**
41. [REG1] Pumping never proves regular; build a DFA; infinite ≠ nonregular (M8.3, M8.4). **should**
42. [REG1] Every state needs an arrow for every symbol (L23). **should**

**Foundations (FND)**
43. [FND1] $\neg(P\to Q)\equiv P\land\neg Q$: never another "if" (M1.1). **must**
44. [FND1] Contrapositive $\neg Q\to\neg P$; the inverse is not equivalent (M2.3). **should**
45. [FND2] Negating: flip each quantifier, then negate inside (M1.5). **must**
46. [FND3] Examples prove only "there exists"; "for all" needs arbitrary (M2.1). **must**
47. [FND3] Name the contradiction explicitly (M2.4). **must**
48. [FND4] Assume $P(k)$ for some $k\ge b$, never $P(k+1)$; state the base case (M4.1, M4.2). **should**
49. [FND3] One new letter per witness ($x=2j$, $y=2k$) (M2.2). **room**

**Exam craft**
50. [all] Write the opening and closing lines of each proof first: they secure the structure points (PFW time plan). **must**
51. [all] Bank the mechanical questions first: recurrence form (about 15 min), MST (about 20 min) (PFW time plan). **should**
52. [all] "Justify all answers": an answer without work may get no credit (GI). **must**

Margin length: about 52 one-liners; at about 1.3 printed lines each in a narrow margin, about 68 margin lines (must only: 37 items, about 50 lines).

---

## 12. Summary: lines per area and tier

Column lines are at about 8 pt (left about 80, right about 55 characters per line). Strip lines are full width and use one line of **both** columns on their side. Room-tier lines inside a must item are counted under room.

| Area | Item | Tier | Left | Right | Strip |
|---|---|---|---|---|---|
| Graph vocabulary | GV1 | must | | | 6 |
| | GV2 | must 7 · should 2 ($K_{m,n}$, star) · room 1 ($W_n$) | | | 10 |
| | GV3 | must | | | 4 |
| Graph proofs | GP1 | must (+1 room line) | 6 | 4 | |
| | GP2 | must | 6 | 5 | |
| | GP3 | should | 4 | 4 | |
| | GP4 | must | 7 | 5 | |
| Isomorphism | ISO1 | must | 8 | 5 | |
| | ISO2 | must | 7 | 5 | |
| | ISO3 | should | 2 | 0 | |
| BFS/DFS | TRV1 | must | 7 | 5 | |
| | TRV2 | must | 7 | 4 | |
| | TRV3 | should (+1 room line) | 3 | 2 | |
| MST | MST1 | must (+2 room lines: example 3) | 8 | 4 | |
| | MST2 | should | 6 | 3 | |
| Counting | CNT1 | must | | | 7 |
| | CNT2 | must | 3 | 5 | |
| | CNT3 | must | 4 | 4 | |
| | CNT4 | should | 4 | 3 | |
| | CNT5 | should | 3 | 2 | |
| | CNT6 | room | 2 | 0 | |
| Recurrences | REC1 | must | 13 | 6 | |
| | REC2 | must | 6 | 2 | |
| | REC3 | must | 3 | 5 | |
| | REC4 | should | 4 | 3 | |
| | REC5 | room | 2 | 0 | |
| Regular | REG1 | must | 6 | 5 | |
| | REG2 | must | 5 | 0 | |
| | REG3 | must (+4 room lines: examples 3 and 4) | 9 | 6 | |
| | REG4 | room | 1 | 3 | |
| Foundations | FND1 to FND4 | must | | | 11 |
| | FND5 | should | | | 1 |
| Algebra | ALG1 to ALG4 | should (a few room bits inside) | | | 11 |
| Tips | TIP 1 to 52 | must 37 · should 13 · room 2 | about 68 margin lines (must only: about 50) | | |

**Totals by tier**

| Tier | Left | Right | Strip (full width) |
|---|---|---|---|
| must | 105 | 70 | 35 |
| should | 26 | 17 | 14 |
| room | 7 | 9 | 1 |
| **all** | **138** | **96** | **50** |

**Fit check** (about 70 lines per column per side, so 140 per column over two sides; section headers and the side-A print footer cost about 10 lines per side, 20 in all):

- **Must only:** strips take 35, headers 20, leaving about **85** lines per column. Left needs **105** (about 20 over); right needs **70** (about 15 spare). In total, 175 lines of column content against 170 available: must-only content fits only if the left column is relieved, and only if the traps live inside the items rather than in a separate margin.
- **Must + should:** strips 49 leave about **71** per column; left needs 131, right 87. About **75 lines over**. Not every should item can go on the sheet as written.
- **Tips:** a separate margin column would cost width the templates need. Cheaper: print each item's 1 to 3 traps as one small line under its right-column example (about 16 lines for the must items, which uses the right column's spare 15).
- **The load is left-heavy.** Ways to rebalance, best first: (a) move REC2 (a table) and the REG3 one-liner list into full-width strips or into the right column; (b) let the longest templates (REC1 13 lines, REG3 9, ISO1 8, MST1 8) start in the left column and finish under their example on the right; (c) shorten ISO1 by moving the invariants list to the GV strip; (d) cut in the order below.

**Suggested cut order (first to go):** $W_n$ row → CNT6 → REC5 → REG4 → GP1 Havel–Hakimi line → TRV3 BFS-level proof line → ALG room bits ($\sum i2^i$, binomial theorem) → ISO3 → MST1 example 3 → REG3 example 4 (ADD) → CNT5 → MST2 right column → GP3 → room-tier tips.

---

## 13. Out of scope (do not print)

- **Computability** (L26: decidability, reductions, Rice, halting): L27 slide 2 says "NO COMPUTABILITY".
- **Countability and diagonalization** (L25): not on the L27 list.
- **Master Theorem**: shown in L23 and labelled not on the exam.
- **Network flows / Ford–Fulkerson**: see Doubts 1.
- **Modular arithmetic, relations, partial orders, inference-rule tables**: first-half topics not on the L27 list; only their proof moves survive (FND strip).
- **Closure properties of regular languages, NFAs, regular-expression algebra**: not taught in this course.
- The third-party cheat sheets were used only as a topic checklist; the items they include that this course does not teach (wheels, planarity, Euler/Hamilton circuits, colouring theorems, generating functions, probability) are left out, except $W_n$ as a room row.

---

## 14. Doubts

1. **Ford–Fulkerson on the skills list.** The private *short* L27 deck lists five graph skills including "Ford-Fulkerson max flow / min cut" and a "Combinatorics and Probability" heading; the *full* L27 deck and the vault (L27 note, Exam Intelligence, Final Exam Review Pack) list seven skills with no flows. The vault wins, so no flow content above. The short deck looks like a carried-over version (its logistics slide also disagrees with the full deck); the owner may want to confirm with the instructor.
2. **Stars-and-bars notation in the grid.** The vault (Notation and Formula Sheet, L19, M7.4) writes $\binom{n+k-1}{k-1}$ for "$n$ objects into $k$ kinds". The brief's grid lists it next to $n^k$, $P(n,k)$, $\binom nk$, where $n$ is the pool and $k$ the number chosen; in that naming the correct cell is $\binom{n+k-1}{k}=\binom{n+k-1}{n-1}$. CNT1 above uses the consistent naming and notes the course's form. Copying $\binom{n+k-1}{k-1}$ into a grid whose other cells use "choose $k$ from $n$" would be a wrong line. Not a vault error, a naming hazard.
3. **Pumping template wording.** TASK.md's template opens "Suppose $L$ is regular. Then there is a pumping length $p$"; the official sample solution and the Proof Techniques Toolkit open "Let $p$ be an arbitrary positive integer" and close "by the Pumping Lemma, $L$ is not regular". Both are valid; the review session stressed the word "arbitrary". REG3 keeps the owner's wording and adds "[treat $p$ as arbitrary]" plus the sample-solution ending in brackets. The critic should decide whether one version is enough.
4. **Practice-final MST labels.** The vault's A–J labels for the practice-final MST graph are the brain's own (the exam figure is unlabelled). Reusing that example on the sheet without its 16-edge list is unreadable, so MST1 uses two small drill graphs and keeps the practice-final result as optional example 3.
5. **Algorithm costs.** Notation and Formula Sheet gives $O(m\lg n)$ for both MST algorithms; the review session gives Kruskal $O(n+m\log m)$ and Prim $O((n+m)\log n)$, the same up to a constant since $\log m\le2\log n$. Consistent; costs are left off the sheet (not tested).
6. **$K_{m,n}$ degrees.** Special Graph Families lists $\delta=m$, $\Delta=n$ for $m\le n$; correct. GV2 states it per side ($m$-side vertices have degree $n$) to avoid the common swap.
7. **Wheel $W_n$.** Not used anywhere in the course (no lecture, homework or exam); kept as a room row only because the brief named it. Checked: $W_n$ has $n+1$ vertices, $2n$ edges, hub degree $n$, rim degree 3, diameter 2 for $n\ge4$ (1 for $n=3$, since $W_3=K_4$), not bipartite.
8. **Binomial theorem, Pascal, pigeonhole.** The course never teaches the binomial theorem or Pascal's rule; pigeonhole appears only inside the pumping lemma's proof. Kept as room lines in ALG4/CNT6.
9. No vault note was found to be mathematically wrong in anything used here. The vault already records the slide errata this file relies on (L27 slide 22 "$x^2-4n+4$" should be $x^2-4x+4$; the BFS slide never defines $k$).
