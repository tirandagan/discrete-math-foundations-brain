---
type: "concept"
title: "Solving Recurrences by Unrolling"
domain: "Logic, proofs and foundational discrete mathematics (Stevens CS 810-B, Rosen 8th ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
module: 7
rosen: "8.1"
tags:
  - "domain/logic-proofs-and-foundational-discrete-mathematics-at-the-gradua"
  - "type/concept"
  - "confidence/evidence-based"
  - "module/7"
  - "topic/recurrences"
confidence: "evidence-based"
related:
  - "[[Recurrences]]"
  - "[[Mathematical Induction]]"
  - "[[Strong Induction]]"
  - "[[L20 Recurrences]]"
  - "[[HW5 Walkthrough]]"
  - "[[Linear Recurrences with Constant Coefficients]]"
source_urls:
  - "https://www.mheducation.com/highered/product/discrete-mathematics-applications-rosen/M9781259676512.html"
---

# Solving Recurrences by Unrolling

**Unrolling (iteration) means substituting a recurrence into itself until a pattern appears, jumping to the base case to get a closed-form guess, and then proving the guess by induction.** It works on any recurrence where the pattern is visible, including ones that are not LRCCs.

> [!definition] Guess and verify
> 1. **Unroll**: replace $a_{n-1}$ by its definition, then $a_{n-2}$, and so on, simplifying after each substitution.
> 2. **Generalize**: write the expression after $k$ substitutions, in terms of $a_{n-k}$.
> 3. **Hit the base**: choose $k$ so that $a_{n-k}$ is an initial condition, then simplify (usually a known sum).
> 4. **Verify**: prove the closed form by [[Mathematical Induction]] (or [[Strong Induction]] if the recurrence looks back more than one step).

Step 2 is a guess: "and so on" is not a proof. Step 4 turns the guess into a theorem.

## Intuition

Each substitution peels one layer off the recursion. Constant forcing terms pile up into a sum, and multiplicative coefficients pile up into a power. Recognizing the resulting sum (arithmetic, geometric, $1 + 2 + \dots + n$) is most of the work. If unrolling gets messy, tabulate $a_0, a_1, \dots, a_6$ and look for the pattern instead; both are legitimate ways to *find* a guess.

## Picture

![[L20-unrolling-ladder-anim.svg]]
*Notice: the rung labeled "pattern" is the general step $k$; the next rung picks $k = n - 1$ to reach $H_1$. The side card is the induction that makes it rigorous.*

## Worked examples

> [!example] Tower of Hanoi: $H_n = 2H_{n-1} + 1$, $H_1 = 1$
> $H_n = 2H_{n-1} + 1 = 4H_{n-2} + 2 + 1 = 8H_{n-3} + 4 + 2 + 1$. After $k$ steps: $2^kH_{n-k} + (2^{k-1} + \dots + 1) = 2^kH_{n-k} + 2^k - 1$. With $k = n - 1$: $2^{n-1} + 2^{n-1} - 1 = 2^n - 1$.

> [!example] Triangular numbers: $a_n = a_{n-1} + n$, $a_0 = 0$
> $a_n = n + (n-1) + a_{n-2} = \dots = n + (n-1) + \dots + 1 + a_0 = \dfrac{n(n+1)}{2}$.

> [!example] A geometric sum (L20 question of the day)
> $S_n = S_{n-1} + 2^{-n}$, $S_0 = 0$. Unrolled, $S_n = \tfrac12 + \tfrac14 + \dots + \tfrac1{2^n}$; the table $0, \tfrac12, \tfrac34, \tfrac78, \tfrac{15}{16}$ suggests $S_n = 1 - 2^{-n}$, which L9 proved by induction.

> [!example] Divide-and-conquer bound (parallel to HW5 Q6)
> $T(1) = 3$, $T(n) = 2T(n/2) + 4n + 1$ for $n = 2^k$. Set $S_k = T(2^k)$: $S_k = 2S_{k-1} + 4 \cdot 2^k + 1$. After $j$ substitutions, $S_k = 2^jS_{k-j} + 4j \cdot 2^k + (2^j - 1)$. With $j = k$: $S_k = 3 \cdot 2^k + 4k2^k + 2^k - 1 = 2^k(4k + 4) - 1$. Values $3, 15, 47, 127$ match the recurrence.

## Proof template (verify step)

```
Claim: a_n = g(n) for all n >= n0.
Base case(s): a_{n0} = ____ = g(n0).   [one base case per step the recurrence looks back]
Inductive hypothesis: suppose a_j = g(j) for [j = k | all n0 <= j <= k],
  for some integer k >= ____ (the last base case).
Inductive step: a_{k+1} = (recurrence) = ____      [use the recurrence first]
                       = ____                       [substitute the hypothesis]
                       = g(k+1)                     [algebra]
Conclusion: by [strong] induction, a_n = g(n) for all n >= n0.
```

For "at most" bounds (HW5 Q6 style), the step uses $\le$: the recurrence gives an upper bound in terms of smaller cases, the hypothesis bounds those, and algebra reaches the target bound.

## Non-example

Unrolling is a discovery tool, not a proof. Writing "$H_n = 2^kH_{n-k} + 2^k - 1$, so $H_n = 2^n - 1$" with no induction leaves the pattern unproved; on homework this loses the proof points. Also, unrolling is clumsy for recurrences that reach back two or more steps (Fibonacci): there the [[Characteristic Equation]] method is the right tool.

## Common mistakes

- Arithmetic drift: simplify after every substitution, and check the $k$-step formula at $k = 1$ and $k = 2$.
- Off-by-one at the base: if the base is $H_1$, stop at $k = n - 1$, not $k = n$.
- Proving the formula for the wrong starting index (base case $n = 0$ when the recurrence starts at $n = 1$).
- In the step, starting from the target and "simplifying both sides". Start from the recurrence. See [[Misconception Catalog]].

## Where it appears

- [[L20 Recurrences]] slides 12 to 16 (guess and prove; strong induction with two base cases).
- HW5 Q1 (verify a closed form for $f(n) = f(n-1) + 3n^2 - n + 1$) and Q6 (MergeSort bound); see [[HW5 Walkthrough]].
- HW7 Q13d (prove your token-recurrence solution); see [[HW7 Walkthrough]].

## On the exam

> [!exam] Inferred from course patterns (confidence: practitioner)
> The final exam's format, scope and date are not in the course materials. An induction proof on a recurrence is a natural final-exam item, scored like the midterm's induction question (proof structure, proof idea, fully correct). Make the base case(s), hypothesis and use of the recurrence explicit. See [[Exam Question Bank]].

## Sources

- CS 810-B L20 Recurrences slides 1 and 11 to 16, Fall 2026 (plain and in-class marked).
- HW5 problem statements and instructor solutions (technique only).
- Rosen §8.1 (iteration and modeling).

## Related

- [[Recurrences]] · [[Mathematical Induction]] · [[Strong Induction]] · [[Characteristic Equation]] · [[Linear Recurrences with Constant Coefficients]] · [[L20 Recurrences]] · [[HW5 Walkthrough]] · [[Proof Techniques Toolkit]]
