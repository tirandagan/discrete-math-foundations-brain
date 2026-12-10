---
type: "concept"
title: "Set Closure"
domain: "Logic, proofs and foundational discrete mathematics (Stevens CS 810-B, Rosen 8th ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
module: 3
rosen: "2.1"
tags:
  - "domain/logic-proofs-and-foundational-discrete-mathematics-at-the-gradua"
  - "type/concept"
  - "confidence/evidence-based"
  - "module/3"
  - "topic/sets"
confidence: "evidence-based"
related:
  - "[[Sets]]"
  - "[[Power Set]]"
  - "[[L06 Sets]]"
  - "[[Practice Midterm Walkthrough]]"
  - "[[Even and Odd Integers]]"
source_urls:
  - "https://www.mheducation.com/highered/product/discrete-mathematics-applications-rosen/M9781259676512.html"
---

# Set Closure

A set is **closed** under an operation when combining any of its members always gives another member: the operation never takes you outside the club. Proving closure is a direct proof with two arbitrary elements; disproving it takes one counterexample.

> [!definition] Closure (CS 810-B L06, slide 19)
> $S$ is **closed under** a binary operation $\star$ iff $\forall a, b \in S,\ a \star b \in S$ (for a unary operation $f$: $\forall a \in S,\ f(a) \in S$). The **closure** of $S$ under $\star$ is the smallest superset of $S$ that is closed under $\star$.

## Intuition

Membership in the set is a club rule; the operation is an activity. Closure says the activity never produces a non-member. Slide 19's table is worth memorising:

| | $+$ | $-$ | $\times$ | $\div$ (nonzero divisor) |
|---|---|---|---|---|
| $\mathbb{N}$ | yes | no | yes | no |
| $\mathbb{Z}$ | yes | yes | yes | no |
| $\mathbb{Q}$, $\mathbb{R}$ | yes | yes | yes | yes |

Small sets count too: $\{1\}$ is closed under $\times$ but not $+$; $\{0, 1, 2\}$ is closed under $f(x) = x^2 - x$.

## Picture

![[L06-closure-club.svg]]
*Notice: in the first two panels the result lands back inside the club; in the third, two members of $(0,1)$ produce $1.7$, which lands outside, and one such escape is enough to disprove closure.*

## Worked example: the practice-midterm question

**Prove $S = \{x \in \mathbb{N} \mid \exists k \in \mathbb{N},\ x = 2^k\}$ is closed under multiplication** (practice midterm Q2, 25 points: proof idea 15, fully correct 10).

*Proof.* Let $x$ and $y$ be arbitrary elements of $S$. By the definition of $S$ there are natural numbers $a$ and $b$ with $x = 2^a$ and $y = 2^b$. Consider $xy$: $xy = 2^a 2^b = 2^{a+b}$. Since $a, b \in \mathbb{N}$, $a + b \in \mathbb{N}$, so $xy \in S$. Since $x$ and $y$ were arbitrary, $S$ is closed under multiplication. $\blacksquare$

The "proof idea" points are for this skeleton (two arbitrary elements, unpack with *different* exponent names, multiply, repack). The "fully correct" points are for justifying $a + b \in \mathbb{N}$ and naming the set's condition.

**Also:** evens under $+$ ($2j + 2k = 2(j+k)$, L06 slide 21); $(0,1)$ under $\times$ ($0 < xy < 1$, slide 23); $\mathcal{P}(X)$ under $\cup$ (HW4 Q4, see [[Power Set]]).

## Non-example

$(0, 1)$ is **not** closed under $+$: $0.8, 0.9 \in (0,1)$ but $1.7 \notin (0,1)$ (slide 23). Likewise $S = \{2^k\}$ is not closed under $+$: $2 + 4 = 6$ is not a power of 2.

## Proof template

```text
Claim: S is closed under ⋆.
Let a and b be arbitrary elements of S.
By the definition of S, ____ (unpack both, distinct witnesses: a = __j, b = __k).
Consider a ⋆ b = ____ = ____ (algebra into the form required by S).
Since ____ (witness is in the right set, e.g. j + k ∈ ℤ), a ⋆ b ∈ S.
Since a and b were arbitrary, S is closed under ⋆.

Not closed: "Consider a = __ and b = __. Both are in S because __, but a ⋆ b = __ ∉ S because __."
```

## Common mistakes

- Using the same letter for both witnesses ($x = 2^k$, $y = 2^k$), which proves only $x \cdot x \in S$.
- Proving closure with examples ($2 \cdot 4 = 8$). Closure is universal.
- Forgetting to check the result's witness is in the right set ($a + b \in \mathbb{N}$, $j + k \in \mathbb{Z}$).
- For intervals, forgetting one of the two bounds ($0 < xy$ *and* $xy < 1$).

## Where it appears

- [[L06 Sets]] slides 19 to 23 and [[L07 Functions and Cardinality]] slides 7 to 11 (repeated because it is exam material).
- [[HW4 Walkthrough]] Q4; [[Practice Midterm Walkthrough]] Q2.
- Later: closure properties of [[Regular Languages]] use the same word for the same idea.

## On the exam

Closure is the practice midterm's question-4 representative. Expect a set defined by an existential condition (evens, multiples of $n$, powers of 2, an interval) and one operation. See [[Exam Question Bank]] and [[L12 Midterm Review]].

## Sources

- CS 810-B L06 slides 19 to 23, L07 slides 7 to 11, Fall 2026; Practice Midterm and sample solution; HW4 sample solution.
- Rosen, 8th ed., §2.1 (closure appears in examples and exercises).

## Related

- [[Sets]] · [[Power Set]] · [[Even and Odd Integers]] · [[Direct Proof]] · [[Proof by Example and Counterexample]]
- [[L06 Sets]] · [[Practice Midterm Walkthrough]] · [[HW4 Walkthrough]] · [[Misconception Catalog]]
