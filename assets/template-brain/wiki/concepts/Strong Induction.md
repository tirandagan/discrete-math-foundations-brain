---
type: "concept"
title: "Strong Induction"
domain: "Logic, proofs and foundational discrete mathematics (Stevens CS 810-B, Rosen 8th ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
module: 4
rosen: "5.2"
tags:
  - "domain/logic-proofs-and-foundational-discrete-mathematics-at-the-gradua"
  - "type/concept"
  - "confidence/evidence-based"
  - "module/4"
  - "topic/induction"
confidence: "evidence-based"
related:
  - "[[Mathematical Induction]]"
  - "[[L09 Strong Induction]]"
  - "[[L10 Strong Induction and Relations]]"
  - "[[Primes and Prime Factorization]]"
  - "[[HW5 Walkthrough]]"
source_urls:
  - "https://www.mheducation.com/highered/product/discrete-mathematics-applications-rosen/M9781259676512.html"
---

# Strong Induction

**Strong induction** proves $\forall n \ge b,\ P(n)$ with an inductive hypothesis that assumes the claim for *every* value from $b$ up to $k$, not just $k$. With several consecutive base cases it lets the step reach back to $P(k-1)$, $P(k-2)$, and so on.

> [!definition] Strong induction (CS 810-B L08 slide 21, L09 slide 11; Rosen §5.2)
> **Base case:** prove $P(b)$. **Inductive step:** suppose $P(n)$ for all integers $n$ with $b \le n \le k$, for some $k \ge b$; prove $P(k+1)$.

> [!definition] Multiple base cases (L10 slide 10, L11 slide 4)
> **Base cases:** prove $P(b_{\min}), P(b_{\min} + 1), \dots, P(b_{\max})$. **IH:** suppose $P(n)$ for all $b_{\min} \le n \le k$, for some $k \ge b_{\max}$. Then $P(k - j)$ is available for every $j \le b_{\max} - b_{\min}$.

## Intuition

Weak induction stands on one rung; strong induction stands on all rungs below. Use it when $k+1$ naturally breaks into a piece that is smaller but not necessarily $k$: a factor of $k+1$, half of $k+1$, $k+1$ minus a fixed step, or "any split" of $k+1$. **Count the base cases by the step size:** if the step builds $P(k+1)$ from $P(k+1-s)$, prove $s$ consecutive base cases.

## Picture

![[L09-strong-induction-ladder.svg]]
*Notice: the strong ladder has every rung from $b$ to $k$ lit, so the reach-back to a factor $x$ or to $(k+1)/2$ always lands on a lit rung.*

![[L10-stamp-window-anim.svg]]
*Notice: five base cases because the step reaches back five; every later tile is supported by the tile five to its left.*

## Worked example: HW5 Q4 (14-minute Sudokus, 5-minute word searches)

**Claim.** Any flight of $n \ge 52$ minutes can be filled exactly with 14-minute and 5-minute puzzles.

**Base cases.** $52 = 3(14) + 2(5)$; $53 = 2(14) + 5(5)$; $54 = 14 + 8(5)$; $55 = 11(5)$; $56 = 4(14)$.
**IH.** Suppose every flight of $n$ minutes with $52 \le n \le k$ can be filled, for some $k \ge 56$.
**Step.** Since $k \ge 56$, $k - 4 \ge 52$, so a $(k-4)$-minute flight is filled by $x$ Sudokus and $y$ word searches. Add one word search: $(k - 4) + 5 = k + 1$ minutes.
**Conclusion.** Every flight of at least 52 minutes can be filled, by strong induction.

Why 5 base cases? The step jumps from $k - 4$ to $k + 1$, a reach of 5, so the window $52..56$ must be proved directly. The same shape: 3- and 5-cent stamps for amounts $\ge 8$ (bases 8, 9, 10; step from $k - 2$), L08 slides 29 and 30.

**Other course examples:** sum of distinct powers of 2 (reach back to $(k+1)/2$), every $n > 1$ is a product of primes (reach back to a factor), the Division Algorithm ($d$ base cases, reach back $d$), splitting stones (reach back to any split), HW5 Q5 compositions ($P(k+1) = 1 + \sum_{i=1}^{k} P(i)$).

## Non-example

"$2^n = 1$ for all $n \in \mathbb{N}$": base $2^0 = 1$; step $2^{k+1} = 2^k \cdot 2^k / 2^{k-1}$ "$= 1$ by the IH". At $k = 0$ the step uses $P(-1)$, below the base, so the IH does not apply (L09 slide 14). The fix in real proofs is either a range check or more base cases.

## Proof template

```text
Claim: P(n) for all integers n ≥ b_min.
(Base cases) P(b_min): ____   P(b_min+1): ____   ...   P(b_max): ____
(Inductive step) Suppose P(n) for all n with b_min ≤ n ≤ k, for some k ≥ b_max.
   Consider k+1. Let m = ____ (the smaller value you need, e.g. k+1-s, a factor, (k+1)/2).
   Range check: m ≥ b_min because ____ and m ≤ k because ____.
   By the IH, P(m): ____.
   Build P(k+1) from P(m): ____.
Therefore P(n) for all n ≥ b_min by strong induction.
```

## Common mistakes

- Too few base cases for the reach of the step (reach $s$ needs $s$ consecutive bases).
- IH bound "$k \ge b_{\min}$" instead of "$k \ge b_{\max}$".
- Missing range check ("$2 \le x \le k$") before invoking the IH.
- Stating a weak IH and then using smaller values.
- Forgetting values outside the chain (the "2s and 3s" claim handles 0 separately; 1 is excluded).

## Where it appears

- [[L08 Mathematical Induction]] (introduction, stamps), [[L09 Strong Induction]] (powers of 2, prime factorization, pitfalls), [[L10 Strong Induction and Relations]] (multiple base cases, Division Algorithm, stones).
- [[HW5 Walkthrough]] Q4 and Q5.
- Later: recursive definitions in [[Recurrences]] and correctness proofs in [[Proving Algorithms Correct]].

## On the exam

Midterm question 3 may require strong induction; the L12 review lists all three IH forms. Structure points still require labelled base case(s), IH, step and conclusion. See [[Exam Question Bank]] and [[L12 Midterm Review]].

## Sources

- CS 810-B L08 slides 20 to 30, L09 slides 10 to 17, L10 slides 4 to 17, L11 slide 4, L12 slide 14, Fall 2026; HW5 Q4 and Q5 sample solutions.
- Rosen, 8th ed., §5.2 (Strong Induction and Well-Ordering).

## Related

- [[Mathematical Induction]] · [[Primes and Prime Factorization]] · [[Division Algorithm]] · [[Recurrences]]
- [[L09 Strong Induction]] · [[L10 Strong Induction and Relations]] · [[HW5 Walkthrough]] · [[Proof Techniques Toolkit]] · [[Misconception Catalog]]
