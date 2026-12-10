---
type: "lecture"
title: "L20 Recurrences"
domain: "Logic, proofs and foundational discrete mathematics (Stevens CS 810-B, Rosen 8th ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
module: 7
lecture: 20
rosen: "8.1, 8.2"
tags:
  - "domain/logic-proofs-and-foundational-discrete-mathematics-at-the-gradua"
  - "type/lecture"
  - "confidence/evidence-based"
  - "module/7"
  - "topic/recurrences"
confidence: "evidence-based"
related:
  - "[[Recurrences]]"
  - "[[Solving Recurrences by Unrolling]]"
  - "[[Linear Recurrences with Constant Coefficients]]"
  - "[[Characteristic Equation]]"
  - "[[Mathematical Induction]]"
  - "[[Strong Induction]]"
  - "[[L19 Combinatorics]]"
  - "[[L21 Linear Recurrences with Constant Coefficients]]"
source_urls:
  - "https://www.mheducation.com/highered/product/discrete-mathematics-applications-rosen/M9781259676512.html"
  - "https://mathshistory.st-andrews.ac.uk/Biographies/Fibonacci/"
  - "https://oeis.org/A000045"
---

# L20 Recurrences

**A recurrence counts recursively: describe the $n$-th answer using smaller answers, then find a formula that skips the recursion.** L20 finishes the L19 counting exercises, defines recurrences, shows how to *model* a problem with one (Tower of Hanoi), how to *guess* a closed form, and how to *prove* the guess with induction. It ends by naming the special family the next two lectures solve mechanically: linear recurrences with constant coefficients (LRCCs) and their characteristic polynomials.

> [!abstract] At a glance
> - A **recurrence** defines each term from earlier terms plus initial conditions: arithmetic, geometric, Fibonacci, and running-time recurrences such as MergeSort (slide 10).
> - **Modeling**: Tower of Hanoi gives $H_n = 2H_{n-1} + 1$, $H_1 = 1$ (slide 11).
> - **Solving** means a closed form in $n$; **proving** means induction (two base cases and strong induction when the recurrence looks back two steps) (slides 12 to 16).
> - **LRCC**: $a_n = c_1a_{n-1} + \dots + c_ka_{n-k} + f(n)$; homogeneous when $f(n) = 0$ (slide 17).
> - **Characteristic polynomial** $c(x) = x^k - c_1x^{k-1} - \dots - c_k$ (slides 18 and 19).
> - Rosen §8.1, §8.2. Builds on: [[L08 Mathematical Induction]], [[L09 Strong Induction]], [[L19 Combinatorics]]. Unlocks: [[L21 Linear Recurrences with Constant Coefficients]], [[L22 Nonhomogeneous Recurrences]].

## The story

The most famous recurrence is older than algebraic notation. In his *Liber Abaci* (1202), Leonardo of Pisa, later nicknamed Fibonacci, posed a puzzle about rabbits: start with one pair; a pair needs a month to mature, and every mature pair then produces one new pair each month. How many pairs are there month by month? The counts run $1, 1, 2, 3, 5, 8, \dots$, each the sum of the previous two ([MacTutor: Fibonacci](https://mathshistory.st-andrews.ac.uk/Biographies/Fibonacci/); the sequence is [OEIS A000045](https://oeis.org/A000045)). The book's larger purpose was teaching Hindu-Arabic numerals and commercial arithmetic to European merchants; the rabbits were one exercise among many. The lecture's other model, the Tower of Hanoi, is a puzzle marketed in the 1880s by the French mathematician Édouard Lucas, and it has become the standard first example of a recursive algorithm whose cost is itself a recurrence.

## Picture it

![[L20-unrolling-ladder-anim.svg]]
*Notice: each rung substitutes the recurrence into itself once more; after $k$ rungs the pattern $2^kH_{n-k}$ plus a geometric sum is visible, and choosing $k = n-1$ lands on the base case. The side card shows the separate job of proving the guess.*

![[L20-fibonacci-rabbits-tiling.svg]]
*Notice: both stories split the current count by what happened last (old pairs versus newborns, last tile a square versus a domino), and that split is what produces $F_n = F_{n-1} + F_{n-2}$.*

## Core ideas

### Recurrences

> [!definition] Recurrence (slide 10)
> A **recurrence** (recurrence relation) is a sequence whose terms are defined in terms of earlier terms, together with enough **initial conditions** to start it.

Examples from slide 10: arithmetic $a_n = a_{n-1} + c$; geometric $a_n = r\,a_{n-1}$; Fibonacci $F_n = F_{n-1} + F_{n-2}$ with $F_1 = F_2 = 1$; and the cost of a recursive algorithm, $M(n) = 2M(n/2) + 10n + 6$ with $M(1) = 2$, which is the MergeSort model used in HW5 Q6.

### Modeling: split on the last (or first) step

Tower of Hanoi (slide 11): to move $n$ disks, the bottom disk must move once. Before that, the $n-1$ disks above it must be parked on the middle peg ($H_{n-1}$ moves); then the bottom disk moves (1); then the $n-1$ disks move on top of it ($H_{n-1}$). So $H_n = 2H_{n-1} + 1$ with $H_1 = 1$.

The same habit builds counting recurrences. To count ordered payments of $n$ points, split on the **last** token paid:

![[L20-last-step-decomposition.svg]]
*Notice: the sum rule adds over the kind of last step, the product rule multiplies (choices for the last step) by (ways to finish the rest first), and the base cases come from the story itself, including $T_0 = 1$ for the empty payment.*

HW5 Q5 uses the mirror image (split on the **first** summand) and HW7 Q13 uses exactly this last-step split with a different token set; see [[HW5 Walkthrough]] and [[HW7 Walkthrough]].

### Guess a closed form

> [!example] Simple closed forms (slide 12)
> - $a_n = a_{n-1} + 5$, $a_0 = 2$ gives $a_n = 5n + 2$; in general $b_n = b_0 + dn$.
> - $c_n = 2c_{n-1}$, $c_0 = 3$ gives $c_n = 3 \cdot 2^n$; in general $d_n = d_0 r^n$.

When the pattern is not obvious, **unroll**: substitute the recurrence into itself until a pattern appears, then jump to the base case. For Hanoi:
$$H_n = 2H_{n-1} + 1 = 4H_{n-2} + 2 + 1 = \dots = 2^{n-1}H_1 + (2^{n-2} + \dots + 1) = 2^n - 1.$$
The question of the day (where did $\tfrac12 + \tfrac14 + \dots + \tfrac1{2^n} = 1 - \tfrac1{2^n}$ come from?) works the same way: the partial sums satisfy $S_n = S_{n-1} + 2^{-n}$, $S_0 = 0$, and unrolling or tabulating $0, \tfrac12, \tfrac34, \tfrac78$ suggests the formula. Full method: [[Solving Recurrences by Unrolling]].

### Prove the guess by induction

> [!theorem] Example (slide 13)
> If $a_n = a_{n-1} + 5$ and $a_0 = 2$, then $a_n = 5n + 2$ for all $n \ge 0$.

*Proof.* (Base case $n = 0$.) $a_0 = 2 = 5 \cdot 0 + 2$. (Inductive step.) Suppose $a_k = 5k + 2$ for some $k \ge 0$. Then $a_{k+1} = a_k + 5 = 5k + 2 + 5 = 5(k+1) + 2$. So $a_n = 5n + 2$ for all $n \ge 0$ by induction. $\blacksquare$

When the recurrence reaches back two steps, you need **two base cases and strong induction** (slide 16):

> [!example] $a_n = 2^n$ solves $a_n = 3a_{n-1} - 2a_{n-2}$, $a_0 = 1$, $a_1 = 2$
> Base cases: $2^0 = 1 = a_0$ and $2^1 = 2 = a_1$. Inductive step: suppose $a_j = 2^j$ for all $0 \le j \le k$, for some $k \ge 1$. Then
> $$a_{k+1} = 3a_k - 2a_{k-1} = 3 \cdot 2^k - 2 \cdot 2^{k-1} = 3 \cdot 2^k - 2^k = 2^{k+1}.$$
> Why $k \ge 1$? So that $a_{k-1}$ exists and is covered by the hypothesis.

> [!tip] MergeSort-style bounds (HW5 Q6 technique, parallel numbers)
> Suppose $T(1) = 3$ and $T(n) = 2T(n/2) + 4n + 1$ for $n$ a power of 2. Let $S_k = T(2^k)$, so $S_k = 2S_{k-1} + 4 \cdot 2^k + 1$. Unrolling $j$ times gives $2^jS_{k-j} + 4j\,2^k + (2^j - 1)$; at $j = k$ this is $S_k = 2^k(4k + 4) - 1$. Check: $S_1 = 2 \cdot 3 + 8 + 1 = 15 = 2(8) - 1$. Then prove it by ordinary induction on $k$: the step is $2[2^k(4k+4) - 1] + 4 \cdot 2^{k+1} + 1 = 2^{k+1}(4k + 8) - 1 = 2^{k+1}(4(k+1) + 4) - 1$. The "at most" version works the same way with $\le$ in place of $=$.

### Linear recurrences with constant coefficients

> [!definition] LRCC (slide 17)
> $a_n = c_1a_{n-1} + c_2a_{n-2} + \dots + c_ka_{n-k} + f(n)$ with constants $c_i$. No products of earlier terms (no $a_{n-1}a_{n-2}$ or $a_{n-1}^2$) and no variable coefficients (no $n\,a_{n-1}$). It is **homogeneous** if $f(n) = 0$ (Fibonacci, $g_n = 2g_{n-1}$) and **nonhomogeneous** otherwise ($a_n = a_{n-1} + 5$, $H_n = 2H_{n-1} + 1$).

> [!definition] Characteristic polynomial (slide 19)
> For that recurrence, $c(x) = x^k - c_1x^{k-1} - c_2x^{k-2} - \dots - c_k$: degree $k$ = how far back the recurrence reaches, leading coefficient 1, and the coefficient of $x^{k-i}$ is $-c_i$. Ignore $f(n)$.

Examples: $g_n = 2g_{n-1}$ gives $x - 2$; Fibonacci gives $x^2 - x - 1$; $a_n = a_{n-1} - 6a_{n-2}$ gives $x^2 - x + 6$; $b_n = 3b_{n-1} - 4b_{n-3}$ gives $x^3 - 3x^2 + 0x + 4$ (the missing $b_{n-2}$ term contributes a 0, not a skipped degree). What the roots of $c(x)$ tell you is the subject of [[L21 Linear Recurrences with Constant Coefficients]] and [[Characteristic Equation]].

## How it is tested

- **Induction on a recurrence** (HW5 Q1, Q6; HW7 Q13d): you are handed or asked to find a closed form and must prove it. Graders look for the induction structure (base case or cases, an explicitly stated hypothesis, the step that *uses* the recurrence and the hypothesis, a conclusion), as in the midterm's "proof structure" points. See [[HW5 Walkthrough]] and [[Mathematical Induction]].
- **Modeling** (HW7 Q13b): write a recurrence from a story by splitting on the last step; state the initial conditions and the range of $n$ where the recurrence holds. See [[HW7 Walkthrough]].
- **Identify LRCCs and write the characteristic polynomial**: a fast warm-up item; see [[Exam Question Bank]].

## Common mistakes

- **Too few base cases.** A recurrence that looks back $k$ steps needs $k$ base cases in the induction, and the step must say "for some $k \ge$ (last base case)".
- **Assuming the conclusion.** Writing "$a_{k+1} = 5(k+1) + 2$" at the top of the step and simplifying both sides is not a proof. Start from the recurrence and end at the target.
- **Forgetting the empty case.** In counting recurrences, $T_0 = 1$ (one way to do nothing), which is often what makes the recurrence agree with small cases.
- **Misreading degree.** $b_n = 3b_{n-1} - 4b_{n-3}$ has a degree-3 characteristic polynomial even though only two earlier terms appear.
- **Calling $a_n = n\,a_{n-1}$ an LRCC.** The coefficient depends on $n$. See [[Misconception Catalog]].

## Self-check

> [!question]- Q1. Solve $a_n = a_{n-1} + 3$, $a_0 = 4$.
> **Answer.** $a_n = 3n + 4$ (arithmetic sequence).

> [!question]- Q2. Unroll $a_n = a_{n-1} + n$, $a_0 = 0$.
> **Answer.** $a_n = n + (n-1) + \dots + 1 + 0 = \dfrac{n(n+1)}{2}$.

> [!question]- Q3. Which are LRCCs? (a) $a_n = 2a_{n-1} + n^2$ (b) $a_n = a_{n-1}a_{n-2}$ (c) $a_n = 5a_{n-3}$ (d) $a_n = n\,a_{n-1}$
> **Answer.** (a) yes, nonhomogeneous; (b) no, product of terms; (c) yes, homogeneous, degree 3; (d) no, variable coefficient.

> [!question]- Q4. Write the characteristic polynomial of $a_n = 2a_{n-1} + 5a_{n-2} - 6a_{n-3} + 7$.
> **Answer.** $x^3 - 2x^2 - 5x + 6$ (the $+7$ is ignored).

> [!question]- Q5. Ordered sums of 1s and 2s that total $n$: write a recurrence and initial conditions.
> **Answer.** Split on the last summand: $C_n = C_{n-1} + C_{n-2}$ for $n \ge 2$, with $C_0 = 1$, $C_1 = 1$. These are Fibonacci numbers shifted by one ($C_n = F_{n+1}$).

> [!question]- Q6. Prove $H_n = 2^n - 1$ for the Tower of Hanoi recurrence $H_n = 2H_{n-1} + 1$, $H_1 = 1$.
> **Answer.** Base: $2^1 - 1 = 1 = H_1$. Step: assume $H_k = 2^k - 1$ for some $k \ge 1$. Then $H_{k+1} = 2H_k + 1 = 2^{k+1} - 2 + 1 = 2^{k+1} - 1$. By induction it holds for all $n \ge 1$.

## Sources

- CS 810-B L20 Recurrences slides, Fall 2026, plain, short and in-class marked versions (slides 1 to 20; slides 5 to 9 finish the L19 exercises).
- HW5 (problems 1, 5, 6) and its instructor solutions, used only to identify the techniques taught here.
- Rosen §8.1 (applications of recurrence relations), §8.2 (solving linear recurrence relations).
- MacTutor biography of Fibonacci; OEIS A000045.

## Related

- [[Recurrences]] (module hub) · [[Solving Recurrences by Unrolling]] · [[Linear Recurrences with Constant Coefficients]] · [[Characteristic Equation]]
- [[Mathematical Induction]] · [[Strong Induction]] · [[Counting]]
- [[L19 Combinatorics]] (previous) · [[L21 Linear Recurrences with Constant Coefficients]] (next)
- [[Notation and Formula Sheet]] · [[Final Exam Review Pack]]
