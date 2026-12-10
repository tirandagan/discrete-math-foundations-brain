---
type: "concept"
title: "Permutations with Repetition"
domain: "Logic, proofs and foundational discrete mathematics (Stevens CS 810-B, Rosen 8th ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
module: 7
rosen: "6.3, 6.5"
tags:
  - "domain/logic-proofs-and-foundational-discrete-mathematics-at-the-gradua"
  - "type/concept"
  - "confidence/evidence-based"
  - "module/7"
  - "topic/counting"
confidence: "evidence-based"
related:
  - "[[Permutations]]"
  - "[[Combinations]]"
  - "[[Counting]]"
  - "[[Stars and Bars]]"
  - "[[L19 Combinatorics]]"
  - "[[HW7 Walkthrough]]"
source_urls:
  - "https://www.mheducation.com/highered/product/discrete-mathematics-applications-rosen/M9781259676512.html"
---

# Permutations with Repetition

**Arranging $n$ items where $n_1$ are identical of one kind, $n_2$ of another, and so on gives $\dfrac{n!}{n_1!\,n_2!\cdots n_k!}$ distinct orders, the multinomial coefficient.** The phrase is also used for the simpler count $n^k$ of length-$k$ sequences when each position may reuse any of $n$ symbols; both appear in L19.

> [!definition] Two counts that share a name
> 1. **Sequences with repetition** (L19 slide 11, Rosen §6.3): length-$k$ sequences over $n$ symbols, any symbol reusable: $n^k$.
> 2. **Arrangements of a multiset** (Rosen §6.5, Theorem 3, "permutations with indistinguishable objects"): if $n = n_1 + n_2 + \dots + n_k$ objects come in $k$ types, with objects of the same type identical, the number of distinguishable orderings is the **multinomial coefficient**
> $$\binom{n}{n_1, n_2, \dots, n_k} = \frac{n!}{n_1!\,n_2!\cdots n_k!}.$$

This note is mostly about meaning 2, which is what problems about identical coins, letters of a word, or repeated colors need.

## Intuition

Pretend the identical items are distinguishable (paint tiny labels on them): there are $n!$ orders. Now erase the labels. Every distinguishable order was counted once for each way of shuffling the $n_1$ items of type 1 among their own positions ($n_1!$), times $n_2!$ for type 2, and so on. The overcount is uniform, so the division rule applies.

A second, equally valid view: choose positions type by type. First pick which $n_1$ of the $n$ slots hold type 1, then which $n_2$ of the remaining slots hold type 2, and so on:
$$\binom{n}{n_1}\binom{n - n_1}{n_2}\cdots\binom{n_k}{n_k} = \frac{n!}{n_1!\,n_2!\cdots n_k!}.$$

## Picture

![[L19-order-repetition-grid.svg]]
*Notice: the violet strip at the bottom is this note: order all items, then divide out shuffles of identical copies. The bottom-left cell is the other meaning, $n^k$.*

## Worked examples

> [!example] BOOKKEEPER (L19 exercise; answer in L20 marked slide 6)
> 10 letters: B, P, R once each; O and K twice; E three times. $\dfrac{10!}{2!\,2!\,3!} = \dfrac{3{,}628{,}800}{24} = 151{,}200$.

> [!example] Coins into a machine (parallel to HW7 Q9, different numbers)
> In how many orders can you insert 5 quarters, 3 dimes and 2 nickels, if coins of the same type are interchangeable? Ten coins, three types:
> $$\frac{10!}{5!\,3!\,2!} = 2520.$$
> Check by positions: choose the quarter slots $\binom{10}{5} = 252$, then the dime slots among the remaining 5, $\binom{5}{3} = 10$; the nickels fill the rest. $252 \cdot 10 = 2520$.

> [!example] Binary strings with a fixed number of 1s
> Strings of length 8 with exactly three 1s: two types, $\frac{8!}{3!\,5!} = \binom{8}{3} = 56$. A binomial coefficient is the two-type case of a multinomial.

## Non-example

Arranging 10 *different* coins (each with a unique serial number) is $10! = 3{,}628{,}800$ orders; nothing is divided out. Choosing which 3 of 10 different coins to keep (no order) is $\binom{10}{3}$. And the number of **amounts** you can pay with some quarters, dimes and nickels is a multiset question, not an arrangement question; see [[Stars and Bars]].

## Proof template

```
Claim: the number of distinguishable arrangements is n!/(n1! ... nk!).
1. Label the identical copies so all n items are distinct: n! orders.
2. Fix one distinguishable arrangement. The labeled orders that collapse
   to it are exactly those obtained by permuting labels within each type:
   n1! * n2! * ... * nk! of them (product rule).
3. Every distinguishable arrangement is hit the same number of times,
   so by the division rule the count is n! / (n1! ... nk!).
```

## Common mistakes

- Dividing by the wrong factorials: divide by $n_i!$ for **each repeated type**, including types that appear once ($1! = 1$, harmless).
- Confusing "arrangements of a multiset" (order matters) with "choosing a multiset" (order does not): BANANA's letters have 60 arrangements, but the multiset $\{A,A,A,B,N,N\}$ is one object.
- Using $n^k$ when the supply of each type is fixed. $n^k$ assumes unlimited reuse.

## Where it appears

- [[L19 Combinatorics]] (BOOKKEEPER exercise, slide 18).
- HW7 Q9 asks for the number of orders for a fixed collection of quarters, dimes and nickels, with different counts from the example above; see [[HW7 Walkthrough]].
- Multinomial counts reappear when counting lattice paths and strings with prescribed letter counts.

## On the exam

> [!exam] Inferred from course patterns (confidence: practitioner)
> The final exam's format, scope and date are not in the course materials. Show the formula with the actual factorials before simplifying, so partial credit is visible even if the arithmetic slips. See [[Exam Question Bank]] and [[Notation and Formula Sheet]].

## Sources

- CS 810-B L19 Combinatorics slides 11 and 18, Fall 2026; worked answer on L20 marked slide 6.
- Rosen §6.3 (sequences with repetition), §6.5 Theorem 3 (permutations with indistinguishable objects).

## Related

- [[Permutations]] · [[Combinations]] · [[Stars and Bars]] · [[Counting]] · [[Sum and Product Rules]] · [[L19 Combinatorics]] · [[HW7 Walkthrough]]
