---
type: "concept"
title: "Combinations"
domain: "Logic, proofs and foundational discrete mathematics (Stevens CS 810-B, Rosen 8th ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
module: 7
rosen: "6.3, 6.4"
tags:
  - "domain/logic-proofs-and-foundational-discrete-mathematics-at-the-gradua"
  - "type/concept"
  - "confidence/evidence-based"
  - "module/7"
  - "topic/counting"
confidence: "evidence-based"
related:
  - "[[Counting]]"
  - "[[Permutations]]"
  - "[[Stars and Bars]]"
  - "[[Power Set]]"
  - "[[Sum and Product Rules]]"
  - "[[L19 Combinatorics]]"
source_urls:
  - "https://www.mheducation.com/highered/product/discrete-mathematics-applications-rosen/M9781259676512.html"
  - "https://mathshistory.st-andrews.ac.uk/Biographies/Pascal/"
---

# Combinations

A **combination** is an unordered selection without repeats, that is, a $k$-element subset of an $n$-element set; there are $\binom{n}{k} = \frac{n!}{k!(n-k)!}$ of them.

> [!definition] Combinations (CS 810-B L19, slide 16)
> A combination of $n$ objects taken $k$ at a time is a subset of size $k$. The number of them is
> $$\binom{n}{k} = \frac{(n)_k}{k!} = \frac{n!}{k!\,(n-k)!}\qquad(0 \le k \le n),$$
> read "$n$ choose $k$" (Rosen writes $C(n,k)$).

## Intuition

List the $k$-permutations: $(n)_k$ sequences. Each subset shows up $k!$ times, once per ordering of its elements, so the [[Sum and Product Rules|division rule]] gives $(n)_k / k!$. Slide 16 does this for $n = 5$, $k = 3$: 60 sequences, 10 subsets. Summing $\binom{n}{k}$ over all $k$ counts every subset once, so $\sum_k \binom{n}{k} = 2^n = |\mathcal{P}(S)|$ (see [[Power Set]]).

## Picture

![[L19-order-repetition-grid.svg]]
*Notice: the amber arrow from 336 to 56 is the division by $3!$ that turns ordered selections into subsets.*

## Worked examples

> [!example] Senate committee (L19 exercise, answer in L20 marked slide 6)
> 6 members, 3 from 44 Republicans and 3 from 54 Democrats. Two independent stages: $\binom{44}{3}\binom{54}{3} = 13{,}244 \cdot 24{,}804 = 328{,}504{,}176$.

> [!example] At least one
> Committees of 4 from 6 women and 5 men with at least one man: all committees minus all-women, $\binom{11}{4} - \binom{6}{4} = 330 - 15 = 315$.

> [!example] Lattice paths
> Paths from $(0,0)$ to $(5,3)$ using unit steps right (R) and up (U): every path is a string of 5 R's and 3 U's, determined by which 3 of the 8 positions are U. $\binom{8}{3} = 56$.

## Identities worth knowing

- **Symmetry**: $\binom{n}{k} = \binom{n}{n-k}$ (choose what to keep, or what to leave out).
- **Pascal's identity**: $\binom{n}{k} = \binom{n-1}{k-1} + \binom{n-1}{k}$ (a subset either contains element $n$ or it does not). This builds Pascal's triangle ([MacTutor: Pascal](https://mathshistory.st-andrews.ac.uk/Biographies/Pascal/)).
- **Binomial theorem** (Rosen §6.4): $(x+y)^n = \sum_{k=0}^{n}\binom{n}{k}x^ky^{n-k}$.

## Proof template: combinatorial (double-counting) proof

```
Claim: LHS = RHS.
1. Define a set S of objects (e.g. k-subsets of [n]).
2. Count S one way: ____ , which equals LHS.
3. Count S another way (e.g. split on whether element n is chosen):
   ____ + ____ , which equals RHS.
4. Both count the same set, so LHS = RHS.
```

Applied to Pascal's identity: $S$ = $k$-subsets of $[n]$. Directly, $|S| = \binom{n}{k}$. Splitting on whether $n \in A$: subsets containing $n$ correspond to $(k-1)$-subsets of $[n-1]$, the rest are $k$-subsets of $[n-1]$.

## Non-example

Choosing 3 donuts from 8 kinds **with** repeats allowed is not $\binom{8}{3}$: three chocolate donuts is a legal choice. That count is $\binom{10}{3} = 120$ by [[Stars and Bars]].

## Common mistakes

- Using $\binom{n}{k}$ when order matters (president, vice president, treasurer is $(n)_3$).
- Adding cases that overlap in "at least one" problems instead of using the complement.
- Treating $\binom{n}{k}$ with $k > n$ as an error; it is 0 (no such subsets), which keeps formulas valid.

## Where it appears

- [[L19 Combinatorics]] slides 16 to 18; Senate and coloring exercises.
- [[Inclusion-Exclusion]] coefficients $\binom{4}{1}, \binom{4}{2}, \dots$ in the coloring count.
- Strictly increasing functions $[i] \to [j]$ correspond to $i$-subsets of $[j]$ (relevant to HW7 Q12); see [[Stars and Bars]] and [[HW7 Walkthrough]].

## On the exam

> [!exam] Inferred from course patterns (confidence: practitioner)
> The final exam's format, scope and date are not in the course materials. You may leave answers as products of binomial coefficients unless asked for a number. See [[Notation and Formula Sheet]] and [[Exam Question Bank]].

## Sources

- CS 810-B L19 Combinatorics slides 16 and 18, Fall 2026; L20 marked slides 5 and 6.
- Rosen §6.3, §6.4. MacTutor biography of Pascal.

## Related

- [[Counting]] · [[Permutations]] · [[Stars and Bars]] · [[Power Set]] · [[Inclusion-Exclusion]] · [[Sum and Product Rules]] · [[L19 Combinatorics]]
