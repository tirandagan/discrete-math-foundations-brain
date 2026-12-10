---
type: "concept"
title: "Stars and Bars"
domain: "Logic, proofs and foundational discrete mathematics (Stevens CS 810-B, Rosen 8th ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
module: 7
rosen: "6.5"
tags:
  - "domain/logic-proofs-and-foundational-discrete-mathematics-at-the-gradua"
  - "type/concept"
  - "confidence/evidence-based"
  - "module/7"
  - "topic/counting"
confidence: "evidence-based"
related:
  - "[[Combinations]]"
  - "[[Counting]]"
  - "[[Functions]]"
  - "[[One-to-One and Onto Functions]]"
  - "[[Bijections and Inverses]]"
  - "[[L19 Combinatorics]]"
  - "[[HW7 Walkthrough]]"
source_urls:
  - "https://www.mheducation.com/highered/product/discrete-mathematics-applications-rosen/M9781259676512.html"
---

# Stars and Bars

**Choosing $n$ items from $k$ types, with repeats allowed and order ignored, is the same as arranging $n$ stars and $k-1$ bars in a row, so there are $\binom{n+k-1}{k-1}$ ways.** The same bijection counts multisets, nonnegative integer solutions of $x_1 + \dots + x_k = n$, and nondecreasing functions between finite sets.

> [!definition] Combinations with repetition (CS 810-B L19, slide 17; Rosen §6.5 Theorem 2)
> The number of multisets of size $n$ drawn from $k$ types (equivalently, solutions of $x_1 + x_2 + \dots + x_k = n$ in nonnegative integers) is
> $$\binom{n+k-1}{k-1} = \binom{n+k-1}{n}.$$

## Intuition

Write a selection as a row: stars for the items of type 1, then a bar, then stars for type 2, another bar, and so on. With $k$ types you need exactly $k - 1$ bars. For 5 balls from red, yellow, green, the string `|*|****` means 0 red, 1 yellow, 4 green. Every row of $n$ stars and $k - 1$ bars decodes to exactly one selection and every selection encodes to exactly one row, a [[Bijections and Inverses|bijection]]. So count rows: choose which $k - 1$ of the $n + k - 1$ positions hold bars.

## Picture

![[L19-stars-and-bars-anim.svg]]
*Notice: the arrow diagram, the star-bar row and the tally are three encodings of one object. Nondecreasing means arrows never cross, so only the number of arrows into each value matters.*

## Worked examples

> [!example] Balls from a jar (L19 slide 17)
> 5 balls from red, yellow and green, same-color balls identical: $n = 5$, $k = 3$, $\binom{7}{2} = 21$.

> [!example] Integer solutions
> Nonnegative solutions of $x_1 + x_2 + x_3 = 10$: $\binom{12}{2} = 66$. **Positive** solutions: first give each variable 1 (pre-place one star per type), leaving $y_1 + y_2 + y_3 = 7$ with $y_i \ge 0$: $\binom{9}{2} = 36$.

> [!example] Supply limits (L19 exercise; answer in L20 marked slide 6)
> Dollar amounts from 4 bills drawn from 3 hundreds, 3 twenties, 3 fives and 3 ones. Multisets of 4 from 4 types: $\binom{7}{3} = 35$. Stars and bars allows "four of one kind", impossible here, so subtract those 4 multisets: 31. (Different multisets give different amounts here, so 31 amounts.)

### Nondecreasing functions (parallel example, smaller than HW7)

A function $f : [4] \to [3]$ is **nondecreasing** if $x \le y$ implies $f(x) \le f(y)$ (see [[Functions]]). Such an $f$ is completely determined by **how many** inputs go to each output: once you know that two inputs map to 1, one to 2 and one to 3, nondecreasing forces $f = (1, 1, 2, 3)$. So nondecreasing functions $[4] \to [3]$ are in bijection with multisets of size 4 from $\{1, 2, 3\}$, and with rows of 4 stars and 2 bars:
$$(1,1,2,3) \leftrightarrow \texttt{**|*|*},\qquad (2,2,2,3) \leftrightarrow \texttt{|***|*},\qquad (1,1,1,1) \leftrightarrow \texttt{****||}.$$
Count: $\binom{6}{2} = 15$. Carrying this bijection out for general $[i] \to [j]$ is HW7 Q10; see [[HW7 Walkthrough]].

> [!tip] Two variations (techniques for HW7 Q11 and Q12, shown with small numbers)
> - **Every value used at least once** (an onto nondecreasing function; see [[One-to-One and Onto Functions]]): pre-place one star in every gap, then distribute the rest freely. For $[5] \to [3]$: place one star per value, leaving 2 stars and 2 bars, $\binom{4}{2} = 6$.
> - **Strictly increasing** (a one-to-one nondecreasing function): the image is a set of distinct values, and a strictly increasing function is determined by its image. For $[3] \to [5]$: choose the 3 image values, $\binom{5}{3} = 10$.
>
> Check small cases by listing; for example the 6 onto nondecreasing maps $[5] \to [3]$ are 11123, 11223, 11233, 12223, 12233, 12333.

## Non-example

Ordered selections with repetition (like 3-letter codes, $8^3$) are **not** stars and bars, because order matters. Neither are arrangements of a fixed multiset (like BOOKKEEPER), which is a [[Permutations with Repetition|multinomial]] count.

## Proof template

```
Claim: the number of ____ is C(n+k-1, k-1).
1. Encode each object as a row of n stars and k-1 bars: ____ (describe).
2. Decoding: given a row, read the star counts between bars as ____.
3. Encoding and decoding are inverses, so this is a bijection.
4. A row is determined by choosing the k-1 bar positions among n+k-1,
   giving C(n+k-1, k-1).
```

## Common mistakes

- **Using $k$ bars instead of $k - 1$.** Bars separate types; $k$ types need $k - 1$ separators.
- **Mixing up $n$ and $k$.** Stars are the items chosen (the domain size, for functions); bar count is one less than the number of types (the codomain size).
- **Forgetting supply limits** or "at least one" constraints; adjust by subtraction or pre-placing stars.
- **Dividing $k^n$ by $n!$.** Not an integer in general, and not the right idea. See [[Misconception Catalog]].

## Where it appears

- [[L19 Combinatorics]] slide 17 and the bills exercise.
- HW7 Q10 to Q12 (nondecreasing, onto and one-to-one nondecreasing functions); see [[HW7 Walkthrough]].
- Distributing identical objects into distinct boxes in Rosen §6.5.

## On the exam

> [!exam] Inferred from course patterns (confidence: practitioner)
> The final exam's format, scope and date are not in the course materials. Write down the bijection in a sentence ("each multiset corresponds to a row of ... stars and ... bars") before the formula; that sentence carries the proof idea. See [[Exam Question Bank]].

## Sources

- CS 810-B L19 Combinatorics slides 17 and 18, Fall 2026; worked answer in L20 marked slide 6. HW7 problem statements (used only to choose parallel examples).
- Rosen §6.5, Theorem 2.

## Related

- [[Combinations]] · [[Permutations with Repetition]] · [[Counting]] · [[Functions]] · [[One-to-One and Onto Functions]] · [[Bijections and Inverses]] · [[L19 Combinatorics]] · [[HW7 Walkthrough]]
