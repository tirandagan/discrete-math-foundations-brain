---
type: "concept"
title: "Division Algorithm"
domain: "Logic, proofs and foundational discrete mathematics (Stevens CS 810-B, Rosen 8th ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
module: 2
rosen: "4.1"
tags:
  - "domain/logic-proofs-and-foundational-discrete-mathematics-at-the-gradua"
  - "type/concept"
  - "confidence/evidence-based"
  - "module/2"
  - "topic/number-theory"
confidence: "evidence-based"
related:
  - "[[Divisibility]]"
  - "[[Even and Odd Integers]]"
  - "[[Proof by Contradiction]]"
  - "[[Proof by Cases]]"
  - "[[L04 Proof Techniques and Divisibility]]"
  - "[[L05 Indirect Proofs]]"
source_urls:
  - "https://www.mheducation.com/highered/product/discrete-mathematics-applications-rosen/M9781259676512.html"
  - "https://mathcs.clarku.edu/~djoyce/java/elements/elements.html"
---

# Division Algorithm

**For every integer $a$ and every integer $d > 0$ there are unique integers $q$ (quotient) and $r$ (remainder) with $a = qd + r$ and $0 \le r < d$.** It turns "how does $a$ sit relative to multiples of $d$?" into a finite list of cases, and its uniqueness half is the course's model proof by contradiction.

> [!theorem] The Division Algorithm (L04 slide 17)
> For all integers $a$ and $d$ with $d > 0$, there exist integers $q$ and $r$ such that
> $$a = qd + r \quad\text{and}\quad 0 \le r < d.$$
> Moreover, $q$ and $r$ are unique. $q$ is the **quotient** and $r$ the **remainder** of dividing $a$ by $d$ (Rosen writes $q = a \text{ div } d$, $r = a \bmod d$).

## Intuition

Lay the multiples of $d$ on a number line: $\dots, -2d, -d, 0, d, 2d, \dots$. Every integer $a$ falls into exactly one half-open window $[qd, (q+1)d)$. The window's left end is $qd$ and the distance from it is $r$. Because the windows tile the line without overlap, the choice is forced: that is uniqueness.

The remainder must be **non-negative**, so for negative $a$ the quotient rounds down, not toward zero.

## Picture

![[L04-division-number-line.svg]]
*Notice: $a = -23$ with $d = 6$ lands in the window starting at $-24 = (-4)\cdot 6$, so $q = -4$ and $r = 1$; the remainder is measured rightward from the window's left end and is always in $[0, d)$.*

## Worked examples

> [!example] The slide's table (L04 slide 17)
> | $a$ | $d = 6$ | $d = 15$ |
> |---|---|---|
> | $13$ | $13 = 2(6) + 1$ | $13 = 0(15) + 13$ |
> | $45$ | $45 = 7(6) + 3$ | $45 = 3(15) + 0$ |
> | $-23$ | $-23 = -4(6) + 1$ | $-23 = -2(15) + 7$ |
> Remainder 0 in the $45, 15$ cell means $15 \mid 45$ (see [[Divisibility]]).

> [!theorem] Uniqueness, by contradiction (L05 slides 17 and 18)
> *Proof.* Suppose, for contradiction, that some $a$ and $d > 0$ have two different quotient-remainder pairs $(q, r) \neq (q', r')$ with $a = qd + r = q'd + r'$, $0 \le r < d$, $0 \le r' < d$. Subtracting, $r - r' = d(q' - q)$, so $r - r'$ is an integer multiple of $d$. From the bounds, $-d < r - r' < d$, and the only multiple of $d$ strictly between $-d$ and $d$ is $0$. So $r = r'$, and then $d(q' - q) = 0$; since $d > 0$, $q' - q = 0$, so $q = q'$. This contradicts $(q, r) \neq (q', r')$. Hence the quotient and remainder are unique. $\square$

> [!example] Using the DA to split into cases (L05 slides 8 and 9)
> Dividing any $n$ by 3 gives $r \in \{0, 1, 2\}$, so $n = 3q$, $3q + 1$ or $3q + 2$. If $3 \nmid n$ only the last two remain, and squaring each gives remainder 1. See [[Proof by Cases]].

## Existence

The slides defer existence: it needs induction together with contradiction (well-ordering style: take the smallest non-negative value of $a - qd$). It returns after [[L08 Mathematical Induction]] and [[Strong Induction]]. Until then you may **cite** the DA as a theorem.

## Non-example

$-23 = -3(6) + (-5)$ is a true equation but not a DA decomposition, since $-5 < 0$. Likewise $13 = 1(6) + 7$ fails because $7 \ge 6$. Both bounds on $r$ matter, and uniqueness only holds with them.

## Proof template (uniqueness pattern)

```text
Suppose a = qd + r = q'd + r' with 0 ≤ r, r' < d and (q, r) ≠ (q', r').
Then r − r' = d(q' − q), a multiple of d.
Bounds give −d < r − r' < d, so r − r' = 0.
Then d(q' − q) = 0 and d > 0, so q = q'.  Contradiction.  □
```

## Common mistakes

> [!warning] Common mistake
> - Allowing a negative remainder for negative $a$.
> - Dropping the "moreover unique" half when a proof needs it, e.g. to show no integer is both even and odd (HW3 problem 5: remainders 0 and 1 on division by 2 cannot both hold).
> - Concluding $q - q' = 0$ from $d(q - q') = 0$ without noting $d \ne 0$.

## Where it appears

- [[L04 Proof Techniques and Divisibility]] slide 17; [[L05 Indirect Proofs]] slides 4, 8 to 10 and 17 to 18.
- HW3 problems 3, 4, 5 and 7 all speak in quotients and remainders ([[HW3 Walkthrough]]).
- Remainder classes become the standard example of [[Equivalence Relations and Classes]].

> [!exam] On the exam
> L12 says no modular arithmetic on the midterm, so phrase remainder arguments with $a = qd + r$, $0 \le r < d$, not with $\equiv$ or mod. The uniqueness proof is a model answer for a contradiction question ([[Exam Question Bank]], [[Proof Techniques Toolkit]]).

## Sources

- CS 810-B L04 Proof Techniques and L05 Indirect Proofs slides, Fall 2026, plain and in-class marked versions (L04 slide 17; L05 slides 4, 8 to 10, 17 and 18).
- Rosen §4.1 (the division algorithm, div and mod). Euclid's *Elements* Book VII develops the arithmetic of whole numbers, opening with repeated subtraction (the Euclidean algorithm) ([D. Joyce edition](https://mathcs.clarku.edu/~djoyce/java/elements/elements.html)).

## Related

- [[Divisibility]] · [[Even and Odd Integers]] · [[Proof by Contradiction]] · [[Proof by Cases]] · [[Strong Induction]]
- [[L04 Proof Techniques and Divisibility]] · [[L05 Indirect Proofs]] · [[HW3 Walkthrough]]
