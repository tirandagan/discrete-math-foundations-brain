---
type: "concept"
title: "Permutations"
domain: "Logic, proofs and foundational discrete mathematics (Stevens CS 810-B, Rosen 8th ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
module: 7
rosen: "6.3"
tags:
  - "domain/logic-proofs-and-foundational-discrete-mathematics-at-the-gradua"
  - "type/concept"
  - "confidence/evidence-based"
  - "module/7"
  - "topic/counting"
confidence: "evidence-based"
related:
  - "[[Counting]]"
  - "[[Combinations]]"
  - "[[Permutations with Repetition]]"
  - "[[Sum and Product Rules]]"
  - "[[Bijections and Inverses]]"
  - "[[L19 Combinatorics]]"
source_urls:
  - "https://www.mheducation.com/highered/product/discrete-mathematics-applications-rosen/M9781259676512.html"
---

# Permutations

A **permutation** is an ordered arrangement with no repeats: there are $n!$ orderings of $n$ distinct objects, and $(n)_k = n!/(n-k)!$ ordered selections of $k$ of them.

> [!definition] Permutations and $k$-permutations (CS 810-B L19, slides 10 and 11)
> - A **permutation** of a set of $n$ objects is a sequence listing each object exactly once. There are $n! = n(n-1)\cdots 2 \cdot 1$ of them.
> - A **$k$-permutation** of $[n] = \{1, \dots, n\}$ ($k \le n$) is a sequence of $k$ distinct elements. There are
> $$(n)_k = n(n-1)\cdots(n-k+1) = \frac{n!}{(n-k)!}$$
> ("$n$ falling factorial $k$"; Rosen writes $P(n,k)$).
> - Sequences of length $k$ **with** repetition allowed: $n^k$.

## Intuition

Fill positions left to right. The first position has $n$ choices, the second $n - 1$ (anything but the first), and so on; the product rule multiplies them. A permutation of a finite set $S$ is the same thing as a bijection $S \to S$ (see [[Bijections and Inverses]]), which is why graph automorphisms in L14 and L15 are counted with permutation ideas.

## Picture

![[L19-order-repetition-grid.svg]]
*Notice: permutations live in the "order matters" column; the top cell forbids repeats, the bottom cell allows them.*

## Worked examples

> [!example] Podium finishes
> Gold, silver, bronze among 8 runners: $(8)_3 = 8 \cdot 7 \cdot 6 = 336$.

> [!example] Substring as a block (L19 slide 12)
> Permutations of ILOVEMATH (9 distinct letters) containing VOTE consecutively, in that order: treat VOTE as one super-letter. The units are VOTE, I, L, M, A, H: $6! = 720$.

> [!example] Circular arrangements (division rule)
> $n$ people around a round table where only relative order matters: $n!$ linear orders, each circle counted $n$ times (once per rotation), so $n!/n = (n-1)!$. For $n = 4$ that is 6 (L19 slide 15).

> [!example] Two constraints at once
> How many arrangements of the letters A, B, C, D, E have A before B? By symmetry, swapping A and B is a bijection between "A before B" and "B before A", so exactly half: $5!/2 = 60$.

## Non-example

Choosing a 3-person committee from 8 people is **not** a permutation problem: the committee $\{x, y, z\}$ is the same in any order. Counting $(8)_3 = 336$ lists each committee $3! = 6$ times; the right answer is $336/6 = 56$, a [[Combinations|combination]].

## Proof template: counting by positions

```
Claim: there are ____ arrangements.
1. An arrangement is a sequence (x1, ..., xk) with condition ____.
2. x1 can be chosen in ____ ways.
3. Given x1, ..., x(i-1), xi can be chosen in ____ ways (the same number
   regardless of the earlier choices).
4. By the product rule the total is ____ .
5. (If each object was listed x times) divide by x by the division rule.
```

## Common mistakes

- Using $(n)_k$ when order does not matter (use $\binom{n}{k}$).
- Using $n!$ when some objects are identical, such as the letters of BOOKKEEPER; see [[Permutations with Repetition]].
- Writing $n!/k!$ instead of $n!/(n-k)!$.
- Forgetting the block's internal order in substring problems (if the block's letters may appear in any order, multiply by the block's own permutations).

## Where it appears

- [[L19 Combinatorics]] slides 10 to 12; review in [[L20 Recurrences]] slide 4.
- Automorphism counting, HW7 Q2 context ([[Graph Isomorphism]]).
- Coin-order questions in HW7 Q8 and Q9; see [[HW7 Walkthrough]].

## On the exam

> [!exam] Inferred from course patterns (confidence: practitioner)
> The final exam's format, scope and date are not in the course materials. State whether order matters and whether repeats are allowed before writing a formula; graders reward the model. See [[Exam Question Bank]] and [[Notation and Formula Sheet]].

## Sources

- CS 810-B L19 Combinatorics slides 10 to 12 and 15, Fall 2026.
- Rosen §6.3.

## Related

- [[Counting]] · [[Combinations]] · [[Permutations with Repetition]] · [[Sum and Product Rules]] · [[Bijections and Inverses]] · [[Graph Isomorphism]] · [[L19 Combinatorics]]
