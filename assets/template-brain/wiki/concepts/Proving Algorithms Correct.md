---
type: "concept"
title: "Proving Algorithms Correct"
domain: "Logic, proofs and foundational discrete mathematics (Stevens CS 810-B, Rosen 8th ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
module: 6
rosen: "11.5"
tags:
  - "domain/logic-proofs-and-foundational-discrete-mathematics-at-the-gradua"
  - "type/concept"
  - "confidence/evidence-based"
  - "module/6"
  - "topic/algorithms"
  - "topic/proof-techniques"
confidence: "evidence-based"
related:
  - "[[L17 MST Algorithms and Correctness]]"
  - "[[Mathematical Induction]]"
  - "[[Proof by Contradiction]]"
  - "[[Relations]]"
  - "[[Kruskal's Algorithm]]"
  - "[[Prim's Algorithm]]"
source_urls:
  - "https://www.mheducation.com/highered/product/discrete-mathematics-applications-rosen/M9781259676512.html"
  - "https://doi.org/10.1090/S0002-9939-1956-0078686-7"
---

# Proving Algorithms Correct

An algorithm is **correct** when it returns a valid solution for every possible input, and you prove that the same way you prove any universal statement: with induction (for loops, via **loop invariants**) and with contradiction (for optimality of greedy choices, via **exchange arguments** applied to a "maximum counterexample"). L17 introduces both on small examples and then uses them to prove Kruskal's and Prim's algorithms correct.

> [!definition] Problem, solution, correctness (CS 810-B L17, slide 6)
> A **problem** is a relation $P$ from an input set $A$ to an output set $B$ in which every $x \in A$ has at least one $y$ with $x \mathrel{P} y$. Each $x$ is an **instance**; each such $y$ is a **solution** for $x$ (solutions need not be unique). An **algorithm** computing $f$ is **correct** iff $x \mathrel{P} f(x)$ for all $x \in A$.

## Intuition

"Correct" is a $\forall$ statement over infinitely many inputs, so testing cannot prove it; a proof must cover an arbitrary input. Loops are handled by induction on the iteration count: state what is true every time the loop is about to run (the invariant), and show it survives one iteration. Greedy algorithms are handled by showing that an optimal solution can always be reshaped, one swap at a time, into the greedy one without getting worse. Problems are modeled as [[Relations]] rather than functions because of ties: an array can have two minimum positions, and a graph can have two MSTs.

## Technique 1: loop invariants

> [!example] FindMin (L17 slides 7 and 8)
> `min = 1; for i = 2 to n: if data[i] < data[min]: min = i; return min`
> - **Invariant:** before the iteration with $i = k + 1$, $\text{data}[\min] \le \text{data}[j]$ for all $1 \le j \le k$.
> - **Initialization (base):** before the first iteration $k = 1$ and $\min = 1$.
> - **Maintenance (step):** if $\text{data}[k+1] \ge \text{data}[\min]$, nothing changes and the inequality extends to $j = k + 1$; otherwise $\min$ becomes $k + 1$ and $\text{data}[k+1] < \text{data}[\min] \le \text{data}[1..k]$.
> - **Termination:** after the loop, $k = n$, so $\text{data}[\min] \le \text{data}[1..n]$: exactly the specification.

This is ordinary [[Mathematical Induction]] on $k$, with the termination step connecting the invariant to the problem relation.

## Technique 2: exchange arguments and the maximum counterexample

> [!definition] Maximum counterexample (L17 slide 9)
> A proof by contradiction that considers the *most extreme* counterexample (for MSTs: an optimal tree $M$ that agrees with the algorithm's output $T$ on as many edges as possible) and shows it can be made more extreme (a swap yields an optimal tree agreeing on *more* edges), which is impossible.

The course uses it for both MST algorithms. Kruskal: take $e$ = the first accepted edge not in $M$; $M + e$ has one cycle; it contains $e' \notin T$ with $w(e') \ge w(e)$; $M + e - e'$ is optimal and agrees more. Prim: take $e$ = the first edge chosen not in $M$; $M$'s path between its endpoints leaves Prim's current tree at some $e'$ with $w(e') \ge w(e)$; swap. See [[Kruskal's Algorithm]], [[Prim's Algorithm]] and [[Minimum Spanning Trees]] (cut property).

![[L17-exchange-argument.svg]]
*Notice: adding $e$ to $M$ closes exactly one cycle, and removing $e'$ from it gives a spanning tree no heavier than $M$ that shares one more edge with $T$, contradicting the choice of $M$.*

**Greedy stays ahead** is the companion style: show by induction that after each step the greedy partial solution is at least as good as the corresponding part of any other solution, so it is at least as good at the end. Prim's invariant "the edges chosen so far lie inside some MST" is a stays-ahead statement, proved with one exchange per step.

## Worked example (a parallel, not from the slides)

**Claim.** Given positive integers $a_1, \dots, a_n$ and a budget $B$, the algorithm "sort ascending, take items while the running total stays $\le B$" maximizes the *number* of items whose total is $\le B$.

**Proof (maximum counterexample).** Let the greedy set be the $g$ smallest items $a_{(1)} \le \dots \le a_{(g)}$. Suppose some feasible set has more than $g$ items; among the feasible sets of maximum size $s > g$, choose $S$ sharing the most items with $\{a_{(1)}, \dots, a_{(s)}\}$. If $S$ is not exactly these $s$ smallest items, it omits some $a_{(i)}$ with $i \le s$ and contains some item $x$ outside the $s$ smallest, so $x \ge a_{(i)}$. Swapping $x$ for $a_{(i)}$ keeps the size $s$ and the total $\le B$ and increases the overlap, a contradiction. So $S$ is the $s$ smallest items, which then fit in the budget; but greedy would also have taken item $a_{(g+1)}$, since $a_{(1)} + \dots + a_{(g+1)} \le a_{(1)} + \dots + a_{(s)} \le B$. Contradiction, so greedy is optimal. $\blacksquare$

## Non-example

Greedy is not always correct. For coin change with denominations $\{1, 3, 4\}$ and amount 6, "take the largest coin that fits" gives $4 + 1 + 1$ (3 coins), but $3 + 3$ uses 2. An exchange argument fails here: you cannot swap the 4 into an optimal solution without making it worse. Correctness proofs are what separate the greedy algorithms that work (Kruskal, Prim) from those that do not.

## Proof templates

```text
Loop invariant
  Invariant I(k): "before iteration k + 1, ____".
  Initialization: I holds before the first iteration because ____.
  Maintenance: assume I(k); case on the loop's branches; show I(k + 1).
  Termination: when the loop exits, I + exit condition give the specification ____.

Exchange / maximum counterexample (optimality of greedy output T)
  1. Suppose T is not optimal. Let OPT be an optimal solution agreeing with T as much as possible.
  2. Locate the first greedy choice e in T but not in OPT.
  3. Find an element e' of OPT not in T such that swapping is feasible and w(e') >= w(e)
     (justify the inequality from the greedy rule).
  4. OPT - e' + e is feasible, no worse, and agrees with T more. Contradiction.
```

## Common mistakes

> [!warning] Common mistakes
> - An invariant that is true but too weak to imply the goal at termination.
> - Skipping the feasibility check after a swap (for MSTs: is $M + e - e'$ still a spanning tree?).
> - Choosing "an" optimal solution instead of the one with maximum agreement; then the contradiction never arrives.
> - Treating correctness as "it worked on the examples". Testing is not proof.

## Where it appears

- [[L17 MST Algorithms and Correctness]] (definitions, FindMin, Kruskal and Prim proofs), [[L18 Graph Traversals]] (BFS-distance theorem by induction on levels; topological sort sketch).
- [[HW7 Walkthrough]] Q7 (an exchange-style MST argument); [[Proof by Contradiction]] and [[Proof Techniques Toolkit]].

> [!exam] On the exam
> Inferred from course patterns (confidence: practitioner): a loop-invariant proof is an induction proof and would be graded with "proof structure" points; an exchange proof is a contradiction proof graded on "proof idea" (the swap) and "fully correct" (feasibility and the inequality). See [[Final Exam Review Pack]] and [[Exam Question Bank]].

## Sources

- CS 810-B L17 slides 6 to 14 (Fall 2026).
- Rosen §11.5 (correctness of Prim's and Kruskal's algorithms).
- Kruskal 1956, [doi:10.1090/S0002-9939-1956-0078686-7](https://doi.org/10.1090/S0002-9939-1956-0078686-7).

## Related

- [[L17 MST Algorithms and Correctness]]
- [[Mathematical Induction]]
- [[Proof by Contradiction]]
- [[Relations]]
- [[Kruskal's Algorithm]]
- [[Prim's Algorithm]]
- [[Minimum Spanning Trees]]
- [[Breadth-First Search]]
- [[Proof Techniques Toolkit]]
- [[Misconception Catalog]]
