---
type: "lecture"
title: "L09 Strong Induction"
domain: "Logic, proofs and foundational discrete mathematics (Stevens CS 810-B, Rosen 8th ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
module: 4
lecture: 9
rosen: "5.1, 5.2"
tags:
  - "domain/logic-proofs-and-foundational-discrete-mathematics-at-the-gradua"
  - "type/lecture"
  - "confidence/evidence-based"
  - "module/4"
  - "topic/induction"
confidence: "evidence-based"
related:
  - "[[Strong Induction]]"
  - "[[Mathematical Induction]]"
  - "[[Primes and Prime Factorization]]"
  - "[[L08 Mathematical Induction]]"
  - "[[L10 Strong Induction and Relations]]"
  - "[[HW5 Walkthrough]]"
source_urls:
  - "https://www.mheducation.com/highered/product/discrete-mathematics-applications-rosen/M9781259676512.html"
  - "https://mathcs.clarku.edu/~djoyce/java/elements/elements.html"
  - "https://mathshistory.st-andrews.ac.uk/Biographies/Euclid/"
---

# L09 Strong Induction

**Strong induction lets the climber stand on every rung below, not just the last one, which is exactly what you need when $k+1$ breaks into pieces much smaller than $k$.**

Lecture 9 consolidates weak induction with three more practice proofs, then returns to the "distinct powers of 2" claim that weak induction could not finish and solves it with strong induction. It spends a full section on how induction proofs go wrong (no base case, ignoring the lower bound $b$, an inductive step that fails for small $k$) and ends with the course's flagship strong-induction proof: the existence half of the Fundamental Theorem of Arithmetic.

> [!abstract] At a glance
> - Review: induction proves $\forall n \ge b,\ P(n)$; IH "suppose $P(k)$ for an arbitrary $k \ge b$"; goal $P(k+1)$ (slide 4).
> - Practice: $\tfrac12 + \tfrac14 + \dots + \tfrac1{2^n} = 1 - \tfrac1{2^n}$; $n^2 - 1000n + 1 > 0$ for $n \ge 1000$; odd sums equal $n^2$ (slides 5 to 9).
> - Strong IH: suppose $P(n)$ for **all** $b \le n \le k$, for some $k \ge b$ (slide 11).
> - Three classic failures: no base case, forgetting "$n \ge b$", horses all the same colour (slides 13 to 15).
> - Every integer $n > 1$ is a product of primes, by strong induction (slides 16 and 17).
> - Rosen §5.1, §5.2. Builds on: [[L08 Mathematical Induction]], [[Primes and Prime Factorization]]. Unlocks: [[L10 Strong Induction and Relations]], [[Recurrences]].

## The story

The fact that every whole number greater than 1 breaks into primes is ancient. Euclid's *Elements* (Book VII, around 300 BCE) proves that every composite number is measured by some prime, by an argument that keeps descending to smaller and smaller factors until it must stop ([Euclid's Elements, D. Joyce](https://mathcs.clarku.edu/~djoyce/java/elements/elements.html); [MacTutor: Euclid](https://mathshistory.st-andrews.ac.uk/Biographies/Euclid/)). That descent is strong induction run backwards: if every smaller number has a prime factorisation, so does the next one. The full statement with *uniqueness* was first proved carefully much later, by Gauss in 1801. L09 proves the existence half.

## Picture it

![[L09-strong-induction-ladder.svg]]
*Notice: on the weak ladder only rung $k$ is lit; on the strong ladder every rung from $b$ to $k$ is lit, so a factor $x$ of $k+1$ (somewhere between 2 and $k$) or the half $(k+1)/2$ is always a rung you are already standing on.*

## Core ideas

### Weak induction practice

> [!example] A geometric sum (slides 5 and 6)
> Claim: $\frac12 + \frac14 + \dots + \frac1{2^n} = 1 - \frac1{2^n}$ for $n \ge 1$.
> **Base.** $n = 1$: both sides are $\frac12$.
> **IH.** Suppose the identity holds for some $k \ge 1$.
> **Step.** $\left(\frac12 + \dots + \frac1{2^k}\right) + \frac1{2^{k+1}} = 1 - \frac{2}{2^{k+1}} + \frac1{2^{k+1}} = 1 - \frac1{2^{k+1}}$.

> [!example] A late base case (slides 7 and 8)
> Claim: $n^2 - 1000n + 1 > 0$ for all $n \ge 1000$.
> **Base.** $1000^2 - 1000\cdot 1000 + 1 = 1 > 0$.
> **IH.** Suppose $k^2 - 1000k + 1 > 0$ for some $k \ge 1000$.
> **Step.** $(k+1)^2 - 1000(k+1) + 1 = (k^2 - 1000k + 1) + (2k - 999) > 2k - 999 \ge 1001 > 0$.

The step regroups the $k+1$ expression as "IH expression + leftover" and then bounds the leftover using $k \ge 1000$. (The marked slide's IH says "for an arbitrary $k \ge 1$"; it should be $k \ge 1000$, and the bound $2k - 999 \ge 1001$ needs it.)

> [!example] Sum of odd numbers (slide 9)
> $1 + 3 + \dots + (2k-1) + (2k+1) = k^2 + 2k + 1 = (k+1)^2$, with base case $1 = 1^2$.

### Strong induction

> [!definition] Strong induction (slide 11)
> **Base case:** prove $P(b)$. **Inductive step:** suppose $P(n)$ holds for all integers $n$ with $b \le n \le k$, for some $k \ge b$; prove $P(k+1)$. Conclude $P(n)$ for all $n \ge b$.

It proves the same kind of claim as weak induction and could always replace it (the strong IH includes $P(k)$). It pays off when $k+1$ is related to a value *far* below $k$: half of it, a factor of it, or $k+1$ minus a fixed amount.

> [!example] Every positive integer is a sum of distinct powers of 2 (slide 12)
> **Base.** $1 = 2^0$.
> **IH.** Suppose every integer from 1 to $k$ is a sum of distinct powers of 2, for some $k \ge 1$.
> **Step.** Write $k = 2^{p_1} + \dots + 2^{p_m}$ with $p_1 < \dots < p_m$.
> - *Case $p_1 \ne 0$:* $k + 1 = 2^0 + 2^{p_1} + \dots + 2^{p_m}$, all distinct.
> - *Case $p_1 = 0$:* $k$ is odd, so $k+1 = 2x$ with $x = (k+1)/2$. Since $k \ge 1$, $1 \le x \le k$, so by the IH $x = 2^{q_1} + \dots + 2^{q_j}$ with distinct $q_i$. Then $k + 1 = 2^{q_1 + 1} + \dots + 2^{q_j+1}$, still distinct.
>
> **Conclusion.** True for all $n \ge 1$ by strong induction.

The critical sentence is the *range check*: "$1 \le x \le k$". The strong IH only covers values from $b$ to $k$, so you must prove the value you call on lies in that window.

> [!theorem] Fundamental Theorem of Arithmetic, existence (slides 16 and 17)
> Every integer $n > 1$ can be written as a product of primes.

> [!example] Proof
> **Base ($n = 2$).** 2 is prime, a product of one prime.
> **IH.** Suppose every integer from 2 to $k$ is a product of primes, for some $k \ge 2$. Consider $k+1$.
> - *Case 1: $k+1$ prime.* It is a product of itself.
> - *Case 2: $k+1$ composite.* Let $f$ be its smallest factor greater than 1; by the L06 warm-up (proof by contradiction) $f$ is prime. Write $k + 1 = f x$. Since $f > 1$, $x < k+1$; since $k+1$ is composite, $f < k+1$, so $x > 1$. So $2 \le x \le k$ and by the IH $x = p_1 p_2 \cdots p_j$. Then $k + 1 = f\,p_1 \cdots p_j$.
>
> **Conclusion.** Every $n > 1$ is a product of primes, by strong induction.

Note the reuse: the "smallest factor is prime" lemma was a [[Proof by Contradiction]] exercise in L06. See [[Primes and Prime Factorization]].

### How induction proofs go wrong (slides 13 to 15)

> [!warning] Omitting the base case
> "Suppose $k = k + 1$; then $k + 1 = k + 2$; so $n = n+1$ for all $n$." The step is valid, but nothing ever starts the chain. Both parts are required.

> [!warning] Forgetting "and at least $b$" in strong induction
> "Prove $2^n = 1$ for all $n \in \mathbb{N}$": base $2^0 = 1$; step $2^{k+1} = 2^k \cdot 2^k / 2^{k-1} = 1$ "by the IH". When $k = 0$, $k - 1 = -1$ is *below* the base, so the IH says nothing about it. Always check that every value you call on is $\ge b$.

> [!warning] An argument that fails for small $k$: all horses are the same colour
> The step splits $k+1$ horses into two overlapping groups of $k$. For $k = 1$ (going from 1 horse to 2) the groups $\{h_1\}$ and $\{h_2\}$ do not overlap, so the step breaks exactly at the first link. An inductive step must work for **every** $k \ge b$, including the smallest.

## How it is tested

- **Midterm question 3** may be weak or strong induction. The L12 review insists that the IH be stated in the right form: weak "suppose $P(k)$ for some $k \ge b$", strong "suppose $P(n)$ for all $b \le n \le k$". Rubric pattern from the practice midterm: structure 5, idea 10, fully correct 10. See [[Exam Question Bank]].
- **HW5** Q5 ($P(n) = 2^{n-1}$ compositions) is strong induction that calls on *every* smaller value at once: $P(k+1) = 1 + P(1) + \dots + P(k)$. See [[HW5 Walkthrough]].
- Strong induction is the backbone of later correctness arguments in [[Recurrences]] and [[Proving Algorithms Correct]].

## Common mistakes

> [!warning] Common mistake: no range check
> Writing "by the IH, $x$ is a product of primes" without showing $2 \le x \le k$. Graders treat this as a missing justification.

> [!warning] Common mistake: a weak IH in a strong proof
> Stating "suppose $P(k)$" and then using $P(x)$ for some $x < k$. If you need smaller values, state the strong IH.

> [!warning] Common mistake: forgetting the prime case
> In factorization-style proofs, the composite case uses the IH; the prime case does not. Both are needed for the case split to be exhaustive. See [[Proof by Cases]].

## Self-check

> [!question]- Q1. State the strong induction hypothesis with lower bound $b$.
> **Answer.** Suppose $P(n)$ holds for all integers $n$ with $b \le n \le k$, for some $k \ge b$.

> [!question]- Q2. In the powers-of-2 proof, why is $x = (k+1)/2 \le k$?
> **Answer.** $(k+1)/2 \le k \iff k + 1 \le 2k \iff k \ge 1$, which holds.

> [!question]- Q3. Where exactly does the horses argument fail?
> **Answer.** At $k = 1$: the two groups of one horse share no horse, so nothing links $h_1$ and $h_2$.

> [!question]- Q4. Why is the $2^n = 1$ "proof" invalid?
> **Answer.** At $k = 0$ it uses $P(-1)$, which is below the base case and not covered by the IH.

> [!question]- Q5. Factor 84 the way the FTA proof would.
> **Answer.** Smallest factor $> 1$ is 2, $x = 42$; recursively $42 = 2 \cdot 21$, $21 = 3 \cdot 7$; so $84 = 2 \cdot 2 \cdot 3 \cdot 7$.

> [!question]- Q6. Why does the $n^2 - 1000n + 1 > 0$ proof need base case 1000, not 1?
> **Answer.** At $n = 1$: $1 - 1000 + 1 < 0$; the claim is only asserted from 1000 on, and the step uses $k \ge 1000$.

> [!question]- Q7. Is every weak induction proof also a valid strong induction proof?
> **Answer.** Yes: the strong IH includes $P(k)$, so the same step works.

## Sources

- CS 810-B L09 *Strong induction: induction, with one weird little trick* slides, Fall 2026, plain, short and in-class marked versions, plus in-class proof notes for slides 7 and 16.
- Rosen, 8th ed., §5.1 and §5.2.
- [Euclid's Elements, D. Joyce](https://mathcs.clarku.edu/~djoyce/java/elements/elements.html); [MacTutor: Euclid](https://mathshistory.st-andrews.ac.uk/Biographies/Euclid/).

## Related

- Concepts: [[Strong Induction]] · [[Mathematical Induction]] · [[Primes and Prime Factorization]] · [[Proof by Contradiction]] · [[Proof by Cases]]
- Lectures: [[L08 Mathematical Induction]] · [[L10 Strong Induction and Relations]] · [[L12 Midterm Review]]
- Practice: [[HW5 Walkthrough]] · [[Exam Question Bank]] · [[Proof Techniques Toolkit]] · [[Misconception Catalog]]
