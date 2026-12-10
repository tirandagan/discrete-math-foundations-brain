---
type: "lecture"
title: "L08 Mathematical Induction"
domain: "Logic, proofs and foundational discrete mathematics (Stevens CS 810-B, Rosen 8th ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
module: 4
lecture: 8
rosen: "5.1, 5.2"
tags:
  - "domain/logic-proofs-and-foundational-discrete-mathematics-at-the-gradua"
  - "type/lecture"
  - "confidence/evidence-based"
  - "module/4"
  - "topic/induction"
confidence: "evidence-based"
related:
  - "[[Mathematical Induction]]"
  - "[[Strong Induction]]"
  - "[[Set Cardinality]]"
  - "[[L07 Functions and Cardinality]]"
  - "[[L09 Strong Induction]]"
  - "[[HW5 Walkthrough]]"
source_urls:
  - "https://www.mheducation.com/highered/product/discrete-mathematics-applications-rosen/M9781259676512.html"
  - "https://plato.stanford.edu/entries/peano-arithmetic/"
  - "https://mathshistory.st-andrews.ac.uk/Biographies/Peano/"
  - "https://mathshistory.st-andrews.ac.uk/Biographies/Pascal/"
---

# L08 Mathematical Induction

**When you cannot prove a claim for an arbitrary $n$ in one go, prove it for the first value and prove that truth at $k$ forces truth at $k+1$; the natural numbers then fall like dominoes.**

Lecture 8 opens Module 4. It starts by finishing the cardinality proofs from L07 ($|E| = |\mathbb{Z}|$ and $|\mathbb{N}| = |\mathbb{Z}|$), then introduces proof by induction as a technique for claims of the form $\forall n \ge b,\ P(n)$. It gives a six-step recipe, works four examples (parity, the triangular-number sum, divisibility, a factorial inequality), and then deliberately breaks weak induction on "every positive integer is a sum of distinct powers of 2" to motivate strong induction. The last third previews strong induction, multiple base cases, the Division Algorithm and the 3-cent/5-cent stamp problem, which L09 and L10 develop.

> [!abstract] At a glance
> - Induction proves $\forall n \ge b,\ P(n)$ from two parts: base case $P(b)$ and inductive step $P(k) \to P(k+1)$ for all $k \ge b$ (slide 11).
> - Recipe: recognise the problem, identify $b$, prove $P(b)$, **write the IH**, write the conclusion, prove the step using the IH (slide 12).
> - Worked: every natural number is even or odd; $1 + \dots + n = n(n+1)/2$; $15 \mid 16^n - 1$; $n! > 2^n$ for $n \ge 4$ (slides 13 to 18).
> - Weak induction can stall: distinct powers of 2 needs more than $P(k)$ (slide 20).
> - Strong induction assumes $P(b), \dots, P(k)$; multiple base cases unlock $P(k-1), P(k-2), \dots$ (slides 21 to 30).
> - Rosen §5.1, §5.2. Builds on: [[L07 Functions and Cardinality]], [[Direct Proof]]. Unlocks: [[L09 Strong Induction]], [[Recurrences]], [[Proving Algorithms Correct]].

## The story

Arguments that climb from one case to the next are old: Blaise Pascal's treatise on the arithmetic triangle (published 1665) proves its properties by showing they pass from one row to the next ([MacTutor: Pascal](https://mathshistory.st-andrews.ac.uk/Biographies/Pascal/)). In 1889 Giuseppe Peano made the principle an *axiom* of arithmetic: any property that holds for the first number and passes from each number to its successor holds for all numbers ([MacTutor: Peano](https://mathshistory.st-andrews.ac.uk/Biographies/Peano/); [SEP: Peano Arithmetic](https://plato.stanford.edu/entries/peano-arithmetic/)). In other words, induction is not a trick derived from something deeper; it is part of what the natural numbers *are*.

## Picture it

![[L08-induction-domino-anim.svg]]
*Notice: the base case pushes only the first domino; the inductive step is a fact about every adjacent pair, so neither part alone topples the whole row.*

![[L08-induction-proof-skeleton.svg]]
*Notice: the four labelled blocks are what earn the "proof structure" points on an induction question; the arrow marks the one line where the inductive hypothesis is actually used.*

## Core ideas

### The principle and the recipe

> [!theorem] Principle of mathematical induction (slide 11)
> If $P(b)$ holds, and for every integer $k \ge b$, $P(k) \to P(k+1)$, then $P(n)$ holds for every integer $n \ge b$.

The intuition from slide 11: suppose the claim is true *somewhere* and use that to prove it is true at the next place. The inductive hypothesis (IH) is a "powerful assumption not allowed by direct proof", but it is legal because it is only assumed in order to prove the next case.

> [!tip] Hendrix's six steps (slide 12)
> 1. Recognise an induction problem ("for all $n \ge \dots$", "for all natural numbers").
> 2. Identify the base case $b$.
> 3. Prove $P(b)$ (usually easy).
> 4. **Write the induction hypothesis**: "Suppose $P(k)$ for some $k \ge b$."
> 5. Write the conclusion, even before the step is done.
> 6. Prove the step directly; it almost always uses the IH "in a strong way".

### Worked examples

> [!example] Every natural number is even or odd (slides 13 and 14)
> **Base case ($n = 0$).** $0 = 2(0)$, so 0 is even.
> **Inductive step.** Suppose $k$ is even or odd for some $k \ge 0$. If $k = 2x$, then $k + 1 = 2x + 1$ is odd. If $k = 2x + 1$, then $k + 1 = 2(x+1)$ is even. Either way $k+1$ is even or odd.
> **Conclusion.** Every $n \ge 0$ is even or odd, by induction.

This is the fact that silently powers every "proof by cases on parity" in [[Even and Odd Integers]].

> [!example] $1 + 2 + \dots + n = \frac{n(n+1)}{2}$ for $n \ge 1$ (slides 15 and 16)
> **Base ($n=1$).** LHS $= 1$, RHS $= 1\cdot 2/2 = 1$.
> **IH.** Suppose $1 + \dots + k = \frac{k(k+1)}{2}$ for some $k \ge 1$.
> **Step.** $1 + \dots + k + (k+1) = \frac{k(k+1)}{2} + (k+1) = \frac{k(k+1) + 2(k+1)}{2} = \frac{(k+1)(k+2)}{2}$.
> **Conclusion.** True for all $n \ge 1$ by induction.

The key move is *peeling off the last term* so the IH can replace everything else. In the in-class version the target $\frac{(k+1)(k+2)}{2}$ is written as a "Goal" line first, then the algebra is steered toward it.

> [!example] $15 \mid 16^n - 1$ for $n \ge 1$ (slides 17 and 18)
> **Base.** $16^1 - 1 = 15 = 15(1)$.
> **IH.** Suppose $16^k - 1 = 15x$ for some integer $x$, $k \ge 1$.
> **Step.** Add and subtract 16: $16^{k+1} - 1 = 16^{k+1} - 16 + 16 - 1 = 16(16^k - 1) + 15 = 16(15x) + 15 = 15(16x + 1)$, and $16x + 1 \in \mathbb{Z}$, so $15 \mid 16^{k+1} - 1$.

The add-and-subtract trick manufactures a copy of the IH expression inside the $k+1$ expression. HW5 Q2 ($8 \mid 5^{2n} + 7$) uses the same trick with $25 \cdot 5^{2k} = 25(5^{2k} + 7) - 25\cdot 7$.

> [!example] $n! > 2^n$ for $n \ge 4$ (slides 17 and 18)
> **Base ($n = 4$).** $4! = 24 > 16 = 2^4$. (The claim is false for $n = 1,2,3$, which is why $b = 4$.)
> **IH.** Suppose $k! > 2^k$ for some $k \ge 4$.
> **Step.** Since $k \ge 4$, $k + 1 > 2$. So $(k+1)! = (k+1)\,k! > (k+1)\,2^k > 2 \cdot 2^k = 2^{k+1}$.

Inequality steps chain strict inequalities; each link must be justified (here, the IH and $k+1 > 2$).

### Where weak induction stalls, and strong induction

> [!example] Distinct powers of 2, first attempt (slide 20)
> Claim: every positive integer is a sum of distinct powers of 2. Suppose $k = 2^{p_1} + \dots + 2^{p_m}$ with $p_1 < \dots < p_m$. If $p_1 \ne 0$, add $2^0$. If $p_1 = 0$, then $k+1 = 2 + 2^{p_2} + \dots$, and if $p_2 = 1$ the powers are no longer distinct. Knowing only $P(k)$ is not enough.

> [!definition] Strong induction (slide 21)
> Base case as before. **Inductive step:** suppose $P(n)$ holds for **all** integers $n$ with $b \le n \le k$, and prove $P(k+1)$.

With the stronger IH the powers-of-2 claim works: if $k+1$ is even, $x = (k+1)/2$ satisfies $1 \le x \le k$, so $x$ is a sum of distinct powers of 2 and doubling every term gives $k+1$. The full treatment is in [[L09 Strong Induction]].

> [!example] Stamps: 3 and 5 cents make every amount $\ge 8$ (slides 29 and 30)
> **Base cases.** $8 = 3 + 5$, $9 = 3\cdot 3$, $10 = 2 \cdot 5$.
> **Step.** Suppose every amount from 8 to $k$ can be made, for some $k \ge 10$. Since $k \ge 10$, $k - 2 \ge 8$, so $k - 2 = 3x + 5y$; add one 3-cent stamp to get $k + 1$.

Three base cases because the step reaches back three places (from $k+1$ to $k-2$). Slides 23 to 28 (multiple base cases, the "2s and 3s" example and the Division Algorithm) are written up in [[L10 Strong Induction and Relations]].

## How it is tested

- **Midterm question 3** is an induction proof. The practice midterm's: "if $f(i+j) = f(i) + f(j)$ then $f(n) = n f(1)$ for all $n \ge 1$", worth 25 points split as **proof structure 5, proof idea 10, fully correct 10**. Structure points reward the labelled base case, a stated IH, an inductive step and a conclusion. See [[Practice Midterm Walkthrough]] and [[Exam Question Bank]].
- **HW5** Q1 (closed form for a recursive $f$), Q2 ($8 \mid 5^{2n} + 7$), Q3 (alternating sum) and Q6 (MergeSort operation count) are weak induction; Q4 and Q5 need strong induction. See [[HW5 Walkthrough]].
- For the structure-point checklist, see [[Proof Techniques Toolkit]].

## Common mistakes

> [!warning] Common mistake: not stating the IH
> Jumping into algebra without "Suppose $P(k)$ for some $k \ge b$" costs structure points and hides what you may use. Write it as a full sentence with the quantifier on $k$.

> [!warning] Common mistake: assuming what you want to prove
> "Suppose $P(n)$ for all $n$" is the claim itself. The IH is about one arbitrary $k$ (or all values up to $k$), never all $n$.

> [!warning] Common mistake: working on both sides of the goal equation
> Starting from $1 + \dots + (k+1) = \frac{(k+1)(k+2)}{2}$ and manipulating both sides assumes the goal. Fix: start from one side and transform it into the other; write the goal separately as a target.

> [!warning] Common mistake: the wrong base case
> $n! > 2^n$ starts at $4$, not $1$. The base case must be the first value the claim covers, and the IH must carry the same lower bound ($k \ge 4$).

> [!warning] Common mistake: never using the IH
> If the step does not use the IH, either you wrote a direct proof (fine, but then why induction?) or you made an error.

## Self-check

> [!question]- Q1. Name the four labelled parts graders look for in an induction proof.
> **Answer.** Base case, inductive hypothesis, inductive step, conclusion ("... for all $n \ge b$ by induction").

> [!question]- Q2. Prove $1 + 3 + 5 + \dots + (2n-1) = n^2$ for $n \ge 1$.
> **Answer.** Base: $1 = 1^2$. IH: $1 + \dots + (2k-1) = k^2$. Step: add $2k+1$: $k^2 + 2k + 1 = (k+1)^2$. Conclude by induction.

> [!question]- Q3. In the $15 \mid 16^n - 1$ proof, what does "add and subtract 16" accomplish?
> **Answer.** It rewrites $16^{k+1} - 1$ as $16(16^k - 1) + 15$, exposing the IH expression $16^k - 1$.

> [!question]- Q4. Why is the base case of $n! > 2^n$ at $n = 4$?
> **Answer.** $3! = 6 < 8 = 2^3$, so the claim is false below 4; $n = 4$ is the first true case.

> [!question]- Q5. Prove $2^n > n$ for all $n \ge 1$.
> **Answer.** Base: $2 > 1$. IH: $2^k > k$, $k \ge 1$. Step: $2^{k+1} = 2\cdot 2^k > 2k = k + k \ge k + 1$.

> [!question]- Q6. Why does weak induction fail for "sum of distinct powers of 2"?
> **Answer.** If $k$'s sum contains $1$ and $2$, adding 1 creates a repeated power; you need the claim at $(k+1)/2$, which only strong induction supplies.

> [!question]- Q7. How many base cases does the 3- and 5-cent stamp proof need, and why?
> **Answer.** Three (8, 9, 10), because the step uses $k - 2$, three below $k+1$.

## Sources

- CS 810-B L08 *Induction: proof by recursion* slides, Fall 2026, plain, short and in-class marked versions, plus the in-class proof notes for slide 17.
- Rosen, 8th ed., §5.1 (Mathematical Induction), §5.2 (Strong Induction and Well-Ordering).
- [SEP: Peano Arithmetic](https://plato.stanford.edu/entries/peano-arithmetic/); [MacTutor: Peano](https://mathshistory.st-andrews.ac.uk/Biographies/Peano/); [MacTutor: Pascal](https://mathshistory.st-andrews.ac.uk/Biographies/Pascal/).

## Related

- Concepts: [[Mathematical Induction]] · [[Strong Induction]] · [[Divisibility]] · [[Even and Odd Integers]] · [[Set Cardinality]]
- Lectures: [[L07 Functions and Cardinality]] · [[L09 Strong Induction]] · [[L10 Strong Induction and Relations]] · [[L12 Midterm Review]]
- Practice: [[HW5 Walkthrough]] · [[Practice Midterm Walkthrough]] · [[Exam Question Bank]] · [[Proof Techniques Toolkit]] · [[Misconception Catalog]]
