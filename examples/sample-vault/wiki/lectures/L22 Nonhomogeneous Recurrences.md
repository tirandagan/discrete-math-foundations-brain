---
type: "lecture"
title: "L22 Nonhomogeneous Recurrences"
domain: "Logic, proofs and foundational discrete mathematics (Stevens CS 810-B, Rosen 8th ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
module: 7
lecture: 22
rosen: "8.2"
tags:
  - "domain/logic-proofs-and-foundational-discrete-mathematics-at-the-gradua"
  - "type/lecture"
  - "confidence/evidence-based"
  - "module/7"
  - "topic/recurrences"
confidence: "evidence-based"
related:
  - "[[Nonhomogeneous Recurrences]]"
  - "[[Characteristic Equation]]"
  - "[[Linear Recurrences with Constant Coefficients]]"
  - "[[Recurrences]]"
  - "[[L21 Linear Recurrences with Constant Coefficients]]"
  - "[[L23 Deterministic Finite Automata]]"
source_urls:
  - "https://www.mheducation.com/highered/product/discrete-mathematics-applications-rosen/M9781259676512.html"
  - "https://mathshistory.st-andrews.ac.uk/Biographies/Euler/"
---

# L22 Nonhomogeneous Recurrences

**Two patches complete the LRCC method: repeated roots get extra powers of $n$, and a forcing term $f(n)$ gets a matching guess.** L22 answers the two questions L21 left open. When the characteristic equation has a root of multiplicity $m$, that root contributes $(d_1 + d_2n + \dots + d_mn^{m-1})r^n$. When the recurrence carries an extra term $f(n) = (\text{polynomial}) \cdot s^n$, the solution is the homogeneous general form plus a copy of $f$'s shape with unknown coefficients, multiplied by $n^m$ if $s$ is already a root. The first part of L23 is more practice with exactly these cases, and it is folded in here.

> [!abstract] At a glance
> - **Repeated roots**: multiplicity $m$ means $m$ terms $r^n, nr^n, \dots, n^{m-1}r^n$ (slide 8, Rosen §8.2 Theorems 2 and 4).
> - **Nonhomogeneous theorem**: for $f(n) = (b_0 + \dots + b_xn^x)s^n$, $a_n = h(n) + n^m(e_0 + \dots + e_xn^x)s^n$ (slide 12, Rosen §8.2 Theorems 5 and 6).
> - $m$ = multiplicity of $s$ as a root of the characteristic equation; $m = 0$ if it is not a root. A polynomial forcing term has $s = 1$.
> - Constants: generate extra terms from the recurrence and solve one bigger linear system (course method), or substitute the guess first (shortcut).
> - L23 practice: $a_n = 6a_{n-1} - 9a_{n-2} + 4$ and $b_n = 4b_{n-1} - 4b_{n-2} + 2^{n+1}$ (L23 slides 5 to 11).
> - Rosen §8.2. Builds on: [[L21 Linear Recurrences with Constant Coefficients]]. Unlocks: running-time recurrences in later courses; next lecture [[L23 Deterministic Finite Automata]].

## The story

The recipe in this lecture has an older twin in calculus. In the 1740s Leonhard Euler showed how to solve linear differential equations with constant coefficients by substituting an exponential, which turns the equation into a polynomial whose roots give the solutions; repeated roots pick up extra factors of the variable, just as ours pick up powers of $n$ ([MacTutor: Euler](https://mathshistory.st-andrews.ac.uk/Biographies/Euler/)). The same structure, "general solution = homogeneous family + one particular solution", reappears in physics as free motion plus forced response, and the special trouble when the forcing matches a natural mode is called **resonance**. Recurrences are the discrete version: $r^n$ plays the role of $e^{rt}$.

## Picture it

![[L22-superposition.svg]]
*Notice: the constant guess $p_n = -2$ satisfies the recurrence but has the wrong starting value; the homogeneous family has a free constant but no $+4$; adding them and only then fitting $a_0$ gives the answer.*

![[L22-resonance-shift-anim.svg]]
*Notice: when the forcing base $s$ equals a characteristic root, the naive guess cancels completely and leaves the false equation $0 = 3^n$. Multiplying by $n^m$ moves the guess out of the homogeneous family.*

## Core ideas

### Repeated roots

> [!theorem] Roots with multiplicity (slide 8)
> If the characteristic equation has distinct roots $r_1, \dots, r_j$ with multiplicities $m_1, \dots, m_j$ (so $m_1 + \dots + m_j = k$), then
> $$a_n = (d_1 + d_2n + \dots + d_{m_1}n^{m_1-1})r_1^n + \dots + (\dots + d_kn^{m_j-1})r_j^n.$$
> In plain English: add an extra power of $n$ for each repetition of a root.

Why the extra $n$? For a double root $r$, the characteristic polynomial is $(x - r)^2$ times something, and one can check that $nr^n$ also satisfies the recurrence. Without it there would be too few constants to match $k$ initial conditions.

> [!example] $a_n = 4a_{n-1} - 4a_{n-2}$, $a_0 = -1$, $a_1 = 0$ (slide 9)
> $x^2 - 4x + 4 = (x-2)^2$: root 2 with multiplicity 2. General form $a_n = (d_1 + d_2n)2^n$. Then $a_0 = d_1 = -1$ and $a_1 = 2d_1 + 2d_2 = 0$, so $d_2 = 1$ and $a_n = (n - 1)2^n$.

> [!example] Practice (slides 10 and 11)
> - $a_n = 7a_{n-1} - 12a_{n-2}$, $a_0 = 0$, $a_1 = 2$: distinct roots 3 and 4; $a_n = 2 \cdot 4^n - 2 \cdot 3^n$.
> - $b_n = 8b_{n-1} - 16b_{n-2}$, $b_0 = b_1 = -4$: $(x-4)^2$, so $b_n = (d_1 + d_2n)4^n$; $d_1 = -4$, $4d_1 + 4d_2 = -4$ gives $d_2 = 3$: $b_n = (3n - 4)4^n$.
> - General form only: if $c(x) = (x+2)^2(x-3)^4$, then $c_n = (d_1 + d_2n)(-2)^n + (d_3 + d_4n + d_5n^2 + d_6n^3)3^n$. Six roots counted with multiplicity, six constants.

> [!example] A counting recurrence with a repeated root (parallel to HW7 Q13, different tokens)
> Ordered payments with 3 kinds of 2-point tokens and 2 kinds of 3-point tokens satisfy $T_n = 3T_{n-2} + 2T_{n-3}$ with $T_0 = 1$, $T_1 = 0$, $T_2 = 3$ (built in [[L20 Recurrences]]). Here $c(x) = x^3 - 3x - 2 = (x+1)^2(x-2)$, so $T_n = (d_1 + d_2n)(-1)^n + d_3 2^n$. The three initial conditions give
> $$d_1 + d_3 = 1, \qquad -d_1 - d_2 + 2d_3 = 0, \qquad d_1 + 2d_2 + 4d_3 = 3,$$
> so $d_3 = \tfrac49$, $d_1 = \tfrac59$, $d_2 = \tfrac13$ and
> $$T_n = \frac{(5 + 3n)(-1)^n + 2^{n+2}}{9}.$$
> Check: $T_3 = (-14 + 32)/9 = 2$ and $T_4 = (17 + 64)/9 = 9$, matching $3T_1 + 2T_0 = 2$ and $3T_2 + 2T_1 = 9$.

> [!question]- Proving that closed form by strong induction (the HW7 Q13d pattern)
> **Base cases** $n = 0, 1, 2$: the formula gives $(5 + 4)/9 = 1$, $(-8 + 8)/9 = 0$ and $(11 + 16)/9 = 3$. **Inductive step**: suppose the formula holds for all $0 \le j \le k$, for some $k \ge 2$. Then $T_{k+1} = 3T_{k-1} + 2T_{k-2}$, and
> $$9T_{k+1} = 3\big[(3k+2)(-1)^{k-1} + 2^{k+1}\big] + 2\big[(3k-1)(-1)^{k-2} + 2^{k}\big] = (-1)^{k+1}(9k + 6 - 6k + 2) + 2^{k+1}(3 + 1),$$
> which is $(3k + 8)(-1)^{k+1} + 2^{k+3} = (5 + 3(k+1))(-1)^{k+1} + 2^{(k+1)+2}$. So the formula holds for $k + 1$, and for all $n \ge 0$ by strong induction. Three base cases because the recurrence reaches back three steps; $k \ge 2$ so that $T_{k-2}$ is covered.

### Nonhomogeneous LRCCs

> [!theorem] Particular solutions (slide 12; Rosen §8.2 Theorems 5 and 6)
> If $a_n = c_1a_{n-1} + \dots + c_ka_{n-k} + f(n)$ with $f(n) = (b_0 + b_1n + \dots + b_xn^x)s^n$, then
> $$a_n = h(n) + n^m(e_0 + e_1n + \dots + e_xn^x)s^n,$$
> where $h(n)$ is the general form for the homogeneous part, $m$ is the multiplicity of $s$ as a root of the characteristic equation ($m = 0$ if it is not a root), and the $e_i$ are constants.

In words (slide 12): find the general form as before, add $f(n)$ with its coefficients replaced by unknowns, then shift by $n^m$. Two warnings from the slide: **don't forget $n^m$ when $s = 1$** (any polynomial forcing term has $s = 1$, so check whether 1 is a characteristic root), and **something is wrong if $h(n)$ and the particular part share a term**. If $f(n)$ is a sum of such pieces (say $4 \cdot 2^n + 1$), add one guess per piece. Details and the full guess table: [[Nonhomogeneous Recurrences]].

> [!example] $a_n = 2a_{n-1} + n$, $a_0 = 1$ (slides 13 and 14)
> $f(n) = n = (0 + 1 \cdot n) \cdot 1^n$, so $s = 1$; the characteristic root is 2, so $m = 0$. General form $a_n = d_1 2^n + e_0 + e_1n$: **three** unknowns but only one initial condition, so generate more terms from the recurrence: $a_1 = 2(1) + 1 = 3$ and $a_2 = 2(3) + 2 = 8$. Then
> $$d_1 + e_0 = 1,\qquad 2d_1 + e_0 + e_1 = 3,\qquad 4d_1 + e_0 + 2e_1 = 8,$$
> giving $d_1 = 3$, $e_0 = -2$, $e_1 = -1$: $a_n = 3 \cdot 2^n - n - 2$.
>
> *Shortcut.* Substitute $p(n) = e_0 + e_1n$ into the recurrence alone: $e_0 + e_1n = 2e_0 + 2e_1(n-1) + n$. Matching $n$-coefficients gives $e_1 = 2e_1 + 1$, so $e_1 = -1$; matching constants gives $e_0 = 2e_0 - 2e_1$, so $e_0 = -2$. Then only $d_1$ remains: $d_1 - 2 = 1$.

### L23 practice set

> [!example] $a_n = 6a_{n-1} - 9a_{n-2} + 4$, $a_0 = 2$, $a_1 = 7$ (L23 slides 5 and 6)
> $c(x) = (x - 3)^2$, so $h(n) = (d_1 + d_2n)3^n$. The forcing term 4 has $s = 1$, not a root, so $m = 0$ and the guess is $e_0$. Using $a_2 = 6(7) - 9(2) + 4 = 28$, the system $d_1 + e_0 = 2$, $3d_1 + 3d_2 + e_0 = 7$, $9d_1 + 18d_2 + e_0 = 28$ gives $d_1 = d_2 = e_0 = 1$: $a_n = 3^n + n3^n + 1$. (Shortcut: $e_0 = 6e_0 - 9e_0 + 4$ gives $e_0 = 1$ at once.)

> [!example] $b_n = 4b_{n-1} - 4b_{n-2} + 2^{n+1}$, $b_0 = 0$, $b_1 = -2$ (L23 slides 7 and 8)
> $c(x) = (x - 2)^2$ and $f(n) = 2 \cdot 2^n$ has $s = 2$, a root of multiplicity 2, so the guess is $e_0n^22^n$ and $b_n = (d_1 + d_2n + e_0n^2)2^n$. With $b_2 = 4(-2) - 0 + 8 = 0$: $d_1 = 0$, $2d_2 + 2e_0 = -2$, $8d_2 + 16e_0 = 0$, so $e_0 = 1$, $d_2 = -2$ and $b_n = (n^2 - 2n)2^n$. Without the $n^2$, the guess $e_02^n$ would merge with $d_12^n$ and the system would have no solution.

> [!example] General forms and answers (L23 slides 9 to 11)
> | Recurrence | $m$ | General form | Solution |
> |---|---|---|---|
> | $H_n = 2H_{n-1} + 1$, $H_0 = 0$ | 0 ($s = 1$) | $d_12^n + e_0$ | $2^n - 1$ |
> | $g_n = 2g_{n-1} + 2^n$, $g_0 = -1$ | 1 ($s = 2$) | $(d_1 + e_0n)2^n$ | $(n - 1)2^n$ |
> | $f_n = 3f_{n-1} - 2f_{n-2} + 2$, $f_0 = 4$, $f_1 = 3$ | 1 ($s = 1$) | $d_1 + d_22^n + e_0n$ | $3 - 2n + 2^n$ |

L23 also shows the Master Theorem for divide-and-conquer recurrences $T(n) = aT(n/b) + cn^d$, marked on the slide as **not on the exam**.

## How it is tested

- HW7 Q13c asks you to solve the recurrence you built in Q13b; its characteristic equation has a repeated root, so the multiplicity rule above is essential. Discussion in [[HW7 Walkthrough]].
- HW5 Q6 (MergeSort) is a nonhomogeneous recurrence in disguise: with $S_k = M(2^k)$ it reads $S_k = 2S_{k-1} + 10 \cdot 2^k + 6$, whose forcing term $10 \cdot 2^k$ resonates with the root 2. That is why the bound has the shape $2^k(10k + \dots)$: the $k2^k$ term is the $n^1$ shift. HW5 asks only for the induction proof; see [[HW5 Walkthrough]].

> [!exam] Inferred from course patterns (confidence: practitioner)
> The final exam's format, scope and date are not in the course materials. An exam recurrence item may ask only for the general form (no constants), which tests exactly the multiplicity and $n^m$ rules. See [[Exam Question Bank]] and [[Final Exam Review Pack]].

## Common mistakes

- **Forgetting $n^m$ for a polynomial forcing term when 1 is a root.** $f_n = 3f_{n-1} - 2f_{n-2} + 2$ needs $e_0n$, not $e_0$, because 1 is a root.
- **Using too few equations.** A general form with $k$ homogeneous constants and $x + 1$ particular constants needs $k + x + 1$ equations; compute extra terms from the recurrence (or use the substitution shortcut).
- **Solving for $d$'s before adding the particular part.** The initial conditions apply to the full solution, not to $h(n)$.
- **Mismatched shape.** $f(n) = 3n^2$ needs $e_0 + e_1n + e_2n^2$ (all lower powers too), not just $e_2n^2$.
- **Losing a root's multiplicity while factoring.** Expand your factorization to check; see the warning in [[L21 Linear Recurrences with Constant Coefficients]] and [[Misconception Catalog]].

## Self-check

> [!question]- Q1. General form for $a_n = 6a_{n-1} - 9a_{n-2}$?
> **Answer.** $(x - 3)^2$, so $a_n = (d_1 + d_2n)3^n$.

> [!question]- Q2. Solve $a_n = 3a_{n-1} + 4$, $a_0 = 0$.
> **Answer.** $h = d3^n$; guess $e$: $e = 3e + 4$, $e = -2$. $a_0 = d - 2 = 0$, so $a_n = 2 \cdot 3^n - 2$.

> [!question]- Q3. Solve $a_n = 2a_{n-1} + 3^n$, $a_0 = 1$.
> **Answer.** $s = 3$ is not a root ($m = 0$): guess $e3^n$, so $3e = 2e + 3$, $e = 3$. $a_n = d2^n + 3^{n+1}$ with $d + 3 = 1$: $a_n = 3^{n+1} - 2^{n+1}$.

> [!question]- Q4. Solve $a_n = 3a_{n-1} + 3^n$, $a_0 = 1$.
> **Answer.** Resonance: guess $en3^n$; $en = e(n-1) + 1$ gives $e = 1$. $a_n = (d + n)3^n$ with $d = 1$: $a_n = (n+1)3^n$.

> [!question]- Q5. Write only the form of the particular solution for $a_n = a_{n-1} + n^2$.
> **Answer.** $s = 1$ is a root of $x - 1$ with $m = 1$: $n(e_0 + e_1n + e_2n^2)$.

> [!question]- Q6. Write the general form for $a_n = 4a_{n-1} - 4a_{n-2} + 5n2^n$.
> **Answer.** $h = (d_1 + d_2n)2^n$; $s = 2$ has multiplicity 2, so the particular part is $n^2(e_0 + e_1n)2^n$. Together: $(d_1 + d_2n + e_0n^2 + e_1n^3)2^n$.

> [!question]- Q7. Solve $a_n = a_{n-1} + n$, $a_0 = 0$, using the theorem, and compare with unrolling.
> **Answer.** Root 1, $s = 1$, $m = 1$: $a_n = d + n(e_0 + e_1n)$. Substituting gives $e_1 = \tfrac12$, $e_0 = \tfrac12$, and $a_0 = 0$ gives $d = 0$: $a_n = \tfrac{n(n+1)}{2}$, the same as unrolling.

## Sources

- CS 810-B L22 Nonhomogeneous LRCCs slides, Fall 2026, plain, short and in-class marked versions (slides 4 to 15).
- CS 810-B L23 Automata slides, in-class marked version, slides 4 to 12 (LRCC practice and the Master Theorem note), plain and short versions consulted.
- Rosen §8.2, Theorems 2, 4, 5 and 6.
- MacTutor biography of Leonhard Euler.

## Related

- [[Nonhomogeneous Recurrences]] · [[Characteristic Equation]] · [[Linear Recurrences with Constant Coefficients]] · [[Recurrences]] (module hub) · [[Solving Recurrences by Unrolling]]
- [[L21 Linear Recurrences with Constant Coefficients]] (previous) · [[L23 Deterministic Finite Automata]] (next)
- [[Strong Induction]] · [[Notation and Formula Sheet]] · [[Practice Final Exam]]
