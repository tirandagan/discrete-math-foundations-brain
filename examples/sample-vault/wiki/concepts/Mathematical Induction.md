---
type: "concept"
title: "Mathematical Induction"
domain: "Logic, proofs and foundational discrete mathematics (Stevens CS 810-B, Rosen 8th ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
module: 4
rosen: "5.1, 5.2"
tags:
  - "domain/logic-proofs-and-foundational-discrete-mathematics-at-the-gradua"
  - "type/concept"
  - "confidence/evidence-based"
  - "module/4"
  - "topic/induction"
confidence: "evidence-based"
related:
  - "[[L08 Mathematical Induction]]"
  - "[[Strong Induction]]"
  - "[[L09 Strong Induction]]"
  - "[[Recurrences]]"
  - "[[HW5 Walkthrough]]"
  - "[[Practice Midterm Walkthrough]]"
source_urls:
  - "https://www.mheducation.com/highered/product/discrete-mathematics-applications-rosen/M9781259676512.html"
  - "https://plato.stanford.edu/entries/peano-arithmetic/"
---

# Mathematical Induction

**Mathematical induction** proves $\forall n \ge b,\ P(n)$ by proving the first case $P(b)$ and proving that each case implies the next, $P(k) \to P(k+1)$ for every $k \ge b$. This hub covers ordinary ("weak") induction, the graded proof structure, and routes to the variants.

> [!definition] Principle of induction (CS 810-B L08, slide 11; Rosen §5.1)
> If (1) $P(b)$ is true and (2) for every integer $k \ge b$, $P(k) \to P(k+1)$, then $P(n)$ is true for every integer $n \ge b$.
> The assumption $P(k)$ inside part (2) is the **inductive hypothesis** (IH); $P(k+1)$ is the **inductive goal**.

## Intuition

Dominoes: the base case knocks over the first; the inductive step guarantees each falling domino knocks over the next. Neither part alone does anything. Logically, induction is an axiom about $\mathbb{N}$ (Peano's; [SEP: Peano Arithmetic](https://plato.stanford.edu/entries/peano-arithmetic/)), so it is as trustworthy as the natural numbers themselves.

## Map of the induction notes

| Situation | Tool |
|---|---|
| $P(k+1)$ follows from $P(k)$ alone | weak induction (this note) |
| $P(k+1)$ needs a smaller value like $(k+1)/2$ or a factor of $k+1$ | [[Strong Induction]] |
| $P(k+1)$ needs $P(k-1)$, $P(k-2)$, ... (stamps, puzzle times) | [[Strong Induction]] with multiple base cases |
| proving a closed form for a recursive definition | induction, then [[Recurrences]] and [[Solving Recurrences by Unrolling]] |
| proving an algorithm correct | induction on input size, see [[Proving Algorithms Correct]] |

## Picture

![[L08-induction-proof-skeleton.svg]]
*Notice: the four labelled blocks (base case, IH, step, conclusion) are exactly what the "proof structure" points reward; the step is the only block that needs real ideas.*

![[L08-induction-domino-anim.svg]]
*Notice: the push on the first domino is the base case; the spacing that lets each domino reach the next is the inductive step.*

## Worked example: the practice-midterm induction question

**Claim.** If $f(i + j) = f(i) + f(j)$ for all $i, j$, then $f(n) = n f(1)$ for all $n \ge 1$. (25 points: proof structure 5, proof idea 10, fully correct 10.)

**Base case ($n = 1$).** $f(1) = 1 \cdot f(1)$.
**Inductive hypothesis.** Suppose $f(k) = k f(1)$ for some $k \ge 1$.
**Inductive step.** By the property of $f$ with $i = k$, $j = 1$: $f(k+1) = f(k) + f(1)$. By the IH this is $k f(1) + f(1) = (k+1) f(1)$.
**Conclusion.** So $f(n) = n f(1)$ for all $n \ge 1$, by induction.

More: $1 + \dots + n = n(n+1)/2$, $15 \mid 16^n - 1$, $n! > 2^n$ for $n \ge 4$ ([[L08 Mathematical Induction]]); HW5 Q1 to Q3 and Q6 ([[HW5 Walkthrough]]).

## Non-example

"Every $n$ satisfies $n = n + 1$": the step ($k = k + 1 \Rightarrow k + 1 = k + 2$) is valid, but there is no base case, so nothing is proved (L09 slide 13). And the "all horses are the same colour" step fails at $k = 1$, so the chain breaks at the first link (L09 slide 15).

## Proof template

```text
Claim: P(n) for all integers n ≥ b.
Proof. We proceed by induction on n.
(Base case: n = b) ____ shows P(b).
(Inductive step) Suppose P(k) for some integer k ≥ b.       ← IH, stated in full
   Goal: P(k+1), i.e. ____.                                  ← (scratch: substitute k+1)
   Start from one side of P(k+1): ____
   Rewrite to expose the IH (peel off the last term / add and subtract / regroup): ____
   Apply the IH: ____
   Finish the algebra to reach the goal: ____
Therefore P(n) holds for all n ≥ b by induction.            ← conclusion
```

## Common mistakes

- No stated IH, or an IH that assumes the whole claim ("suppose $P(n)$ for all $n$").
- Base case at the wrong value, or an IH bound that does not match it ($k \ge 4$ for $n! > 2^n$).
- Manipulating both sides of the goal equation as if it were known.
- An inductive step that never uses the IH, or only works for large $k$.
- Missing the conclusion sentence. See [[Misconception Catalog]].

## Where it appears

- [[L08 Mathematical Induction]], [[L09 Strong Induction]], [[L10 Strong Induction and Relations]]; review in [[L12 Midterm Review]].
- [[HW5 Walkthrough]] (all six problems); [[Practice Midterm Walkthrough]] Q4.
- Later: recurrences, tree properties ([[Trees]]), algorithm correctness.

## On the exam

Midterm question 3 is always an induction proof. Practice split: structure 5, idea 10, fully correct 10. The fastest points on the exam are the structure points: label all four parts. See [[Exam Question Bank]] and [[Proof Techniques Toolkit]].

## Sources

- CS 810-B L08 slides 11 to 18, L09 slides 4 to 9 and 13 to 15, L12 slide 14, Fall 2026; Practice Midterm Q4 and sample solution; HW5 sample solutions.
- Rosen, 8th ed., §5.1 and §5.2.
- Canon seed file: `references/canon/001-kenneth-h-rosen-discrete-mathematics-and-its-applications-8th-ed.md`

## Related

- [[Strong Induction]] · [[Recurrences]] · [[Direct Proof]] · [[Proving Algorithms Correct]] · [[Trees]]
- [[L08 Mathematical Induction]] · [[L09 Strong Induction]] · [[HW5 Walkthrough]] · [[Practice Midterm Walkthrough]] · [[Exam Question Bank]]
