---
type: "lecture"
title: "L21 Linear Recurrences with Constant Coefficients"
domain: "Logic, proofs and foundational discrete mathematics (Stevens CS 810-B, Rosen 8th ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
module: 7
lecture: 21
rosen: "8.2"
tags:
  - "domain/logic-proofs-and-foundational-discrete-mathematics-at-the-gradua"
  - "type/lecture"
  - "confidence/evidence-based"
  - "module/7"
  - "topic/recurrences"
confidence: "evidence-based"
related:
  - "[[Linear Recurrences with Constant Coefficients]]"
  - "[[Characteristic Equation]]"
  - "[[Recurrences]]"
  - "[[Solving Recurrences by Unrolling]]"
  - "[[L20 Recurrences]]"
  - "[[L22 Nonhomogeneous Recurrences]]"
source_urls:
  - "https://www.mheducation.com/highered/product/discrete-mathematics-applications-rosen/M9781259676512.html"
  - "https://oeis.org/A000045"
  - "https://mathshistory.st-andrews.ac.uk/Biographies/Fibonacci/"
---

# L21 Linear Recurrences with Constant Coefficients

**The roots of one polynomial tell you the closed form of a whole infinite sequence.** L20 defined LRCCs and their characteristic polynomials; L21 explains why those polynomials matter. If the characteristic equation has distinct roots $r_1, \dots, r_k$, every solution is a combination $d_1r_1^n + \dots + d_kr_k^n$, and the initial conditions pin down the $d_i$. The lecture practices finding roots (including synthetic division for cubics) and ends by deriving the closed form of the Fibonacci numbers.

> [!abstract] At a glance
> - The four-step method: characteristic polynomial, roots, general form, constants (slides 5 and 10).
> - **Distinct roots theorem**: roots $r_1, \dots, r_k$ give $a_n = d_1r_1^n + \dots + d_kr_k^n$ (slide 6, Rosen §8.2 Theorems 1 and 3).
> - Synthetic division to test a candidate root and peel off a factor (slide 6).
> - $k$ initial conditions give $k$ linear equations for $d_1, \dots, d_k$ (slide 9).
> - Fibonacci: $F_n = \frac{1}{\sqrt5}\big(\frac{1+\sqrt5}{2}\big)^n - \frac{1}{\sqrt5}\big(\frac{1-\sqrt5}{2}\big)^n$ (slide 12).
> - Rosen §8.2. Builds on: [[L20 Recurrences]]. Unlocks: [[L22 Nonhomogeneous Recurrences]], [[Characteristic Equation]].

## The story

Fibonacci's rabbit numbers appeared in 1202, but a formula that computes $F_n$ directly, without listing the earlier terms, came centuries later. The slides put it as "this formula took mathematicians more than 600 years to find". Today it is usually called Binet's formula, after Jacques Binet, who published it in 1843, although Abraham de Moivre had found it more than a century before him. The surprise is that a sequence of whole numbers is given exactly by a formula full of $\sqrt5$, with the irrational parts always cancelling. The method in this lecture explains why: the two roots of $x^2 - x - 1$ are $\frac{1 \pm \sqrt5}{2}$, and the sequence is a fixed blend of their powers ([OEIS A000045](https://oeis.org/A000045); [MacTutor: Fibonacci](https://mathshistory.st-andrews.ac.uk/Biographies/Fibonacci/)).

## Picture it

![[L21-lrcc-pipeline-anim.svg]]
*Notice: the four panels are the whole method. The only creative step is factoring in panel 2; panels 3 and 4 are bookkeeping, and the check table catches arithmetic slips.*

![[L21-characteristic-root-recipe.svg]]
*Notice: each distinct root contributes one block of terms, and the total number of unknown constants always equals the degree $k$. L22 fills in the repeated-root branch.*

## Core ideas

### Why powers of a root solve the recurrence

Try $a_n = r^n$ in $a_n = c_1a_{n-1} + c_2a_{n-2}$. Dividing $r^n = c_1r^{n-1} + c_2r^{n-2}$ by $r^{n-2}$ gives $r^2 - c_1r - c_2 = 0$: $r^n$ is a solution **exactly when $r$ is a root of the characteristic equation**. Because the recurrence is linear and homogeneous, any combination $d_1r_1^n + d_2r_2^n$ of solutions is again a solution. The theorem says these are *all* the solutions when the roots are distinct.

> [!theorem] Distinct roots (slide 6; Rosen §8.2 Theorems 1 and 3)
> If the characteristic equation $c(x) = 0$ of a homogeneous LRCC has distinct roots $r_1, r_2, \dots, r_k$, then every solution has the form
> $$a_n = d_1r_1^n + d_2r_2^n + \dots + d_kr_k^n$$
> for some constants $d_1, \dots, d_k$. (The slides call the full proof "complicated" and refer to Rosen §8.2; you are expected to *use* it, not prove it.)

### The four-step method

> [!tip] Solving an LRCC (slide 10)
> 1. **Characteristic polynomial.** Degree = farthest-back term; $x^k$ has coefficient 1; $x^{k-i}$ has coefficient $-c_i$.
> 2. **Roots.** Factor $c(x)$; for cubics, find one root by testing divisors of the constant term, then divide.
> 3. **General form.** One exponential term per root.
> 4. **Constants.** Plug in the initial conditions to get a linear system; solve. (Optional if you only need a Big-O bound.)

> [!example] $a_n = 3a_{n-1} - 2a_{n-2}$, $a_0 = 1$, $a_1 = 2$ (slides 6 and 9)
> $c(x) = x^2 - 3x + 2 = (x-1)(x-2)$, roots 1 and 2. General form $a_n = d_1 \cdot 1^n + d_2 \cdot 2^n = d_1 + d_2 2^n$. Then $a_0 = 1 = d_1 + d_2$ and $a_1 = 2 = d_1 + 2d_2$, so $d_2 = 1$, $d_1 = 0$ and $a_n = 2^n$, matching the induction exercise from [[L20 Recurrences]].

### Finding roots of cubics: synthetic division

To test whether $x = t$ is a root of $c(x)$: write the coefficients in a row with $t$ to the left; bring down the first coefficient; repeatedly multiply by $t$, write the product under the next coefficient, and add. If the last number is 0, $t$ is a root and the other numbers are the coefficients of the quotient. Integer roots must divide the constant term, so there are only a few candidates.

> [!example] General forms (slides 7 and 8)
> - $a_n = a_{n-1} + 6a_{n-2}$: $x^2 - x - 6 = (x-3)(x+2)$, so $a_n = d_1 3^n + d_2(-2)^n$.
> - $b_n = 7b_{n-2} - 6b_{n-3}$: $c(x) = x^3 + 0x^2 - 7x + 6$. Testing $x = 1$: coefficients $1, 0, -7, 6$ become $1, 1, -6, 0$, so $c(x) = (x-1)(x^2 + x - 6) = (x-1)(x-2)(x+3)$ and $b_n = d_1 + d_2 2^n + d_3(-3)^n$.
> - $c_n = c_{n-1} + 10c_{n-2} + 8c_{n-3}$: $x^3 - x^2 - 10x - 8 = (x+1)(x+2)(x-4)$, so $c_n = d_1(-1)^n + d_2(-2)^n + d_3 4^n$.

> [!warning] Multiply back before you trust a factorization
> The in-class version of slide 7 includes $b_n = 3b_{n-1} - 4b_{n-3}$, with $c(x) = x^3 - 3x^2 + 4$. It is tempting to write three distinct factors, but $(x-2)(x+1)(x+2)$ expands to $x^3 + x^2 - 4x - 4$. The correct factorization is $(x+1)(x-2)^2$, a **repeated** root, which needs the L22 rule: $b_n = d_1(-1)^n + (d_2 + d_3n)2^n$. Expanding takes ten seconds and saves the whole problem.

### Solving for the constants

> [!example] Practice set (worked at the start of L22, slides 5 to 7)
> **(1)** $a_n = 5a_{n-1} - 6a_{n-2}$, $a_0 = -1$, $a_1 = 0$. Roots 2 and 3, so $a_n = d_1 2^n + d_2 3^n$. Equations $d_1 + d_2 = -1$ and $2d_1 + 3d_2 = 0$ give $d_1 = -3$, $d_2 = 2$: $a_n = 2 \cdot 3^n - 3 \cdot 2^n$.
>
> **(2)** $b_n = 4b_{n-2}$, $b_0 = 1$, $b_1 = 6$. $c(x) = x^2 - 4$, roots $\pm 2$, so $b_n = d_1 2^n + d_2(-2)^n$. Equations $d_1 + d_2 = 1$ and $2d_1 - 2d_2 = 6$ give $d_1 = 2$, $d_2 = -1$: $b_n = 2^{n+1} - (-2)^n$.
>
> Check (2): $b_2 = 4b_0 = 4$ and $2^3 - 4 = 4$. Always test $n = 2$ or $3$.

### Fibonacci, solved

> [!theorem] Closed form for Fibonacci (slide 12)
> With $F_0 = 0$, $F_1 = 1$, $F_n = F_{n-1} + F_{n-2}$:
> $$F_n = \frac{1}{\sqrt5}\left(\frac{1+\sqrt5}{2}\right)^n - \frac{1}{\sqrt5}\left(\frac{1-\sqrt5}{2}\right)^n.$$

*Derivation.* $c(x) = x^2 - x - 1$ has roots $\varphi = \frac{1+\sqrt5}{2}$ and $\psi = \frac{1-\sqrt5}{2}$, so $F_n = d_1\varphi^n + d_2\psi^n$. From $F_0 = 0$: $d_2 = -d_1$. From $F_1 = 1$: $d_1(\varphi - \psi) = 1$, and $\varphi - \psi = \sqrt5$, so $d_1 = 1/\sqrt5$. Since $|\psi| < 1$, the second term shrinks to 0, which is why $F_n$ grows like $\varphi^n/\sqrt5$, about $1.618^n$.

## How it is tested

- "Solve the recurrence" items (HW7 Q13c is one, after you build the recurrence in Q13b) follow the four steps, and the answer can be checked against the first few terms. The token recurrence in HW7 has a repeated root, so read [[L22 Nonhomogeneous Recurrences]] before attempting it; discussion in [[HW7 Walkthrough]].
- A closed form you derive is normally followed by "prove it by induction" (HW7 Q13d), which needs as many base cases as the recurrence's degree: see [[L20 Recurrences]] and [[Strong Induction]].

> [!exam] Inferred from course patterns (confidence: practitioner)
> The final exam's format, scope and date are not in the course materials. A final-exam recurrence question is likely to be a degree-2 LRCC with integer roots; practice in [[Exam Question Bank]] and [[Final Exam Review Pack]].

## Common mistakes

- **Sign errors in $c(x)$.** $a_n = 5a_{n-1} - 6a_{n-2}$ gives $x^2 - 5x + 6$ (signs flip as terms move across). Fix: write $a_n - 5a_{n-1} + 6a_{n-2} = 0$ first, then replace $a_{n-i}$ with $x^{k-i}$.
- **Skipping a missing term.** $b_n = 7b_{n-2} - 6b_{n-3}$ has a $0x^2$ term; synthetic division needs that 0 written in.
- **Using a factorization you did not check.** See the warning above.
- **Solving for constants with the wrong indices.** If the initial conditions are $F_1, F_2$, plug in $n = 1, 2$, not $n = 0, 1$.
- **Not checking a later term.** A closed form that matches $a_0$ and $a_1$ by construction proves nothing; check $a_2$ and $a_3$. See [[Misconception Catalog]].

## Self-check

> [!question]- Q1. Solve $a_n = a_{n-1} + 6a_{n-2}$, $a_0 = 1$, $a_1 = 8$.
> **Answer.** Roots 3 and $-2$. $d_1 + d_2 = 1$, $3d_1 - 2d_2 = 8$, so $d_1 = 2$, $d_2 = -1$ and $a_n = 2 \cdot 3^n - (-2)^n$. Check: $a_2 = 8 + 6 = 14 = 18 - 4$.

> [!question]- Q2. Solve $a_n = a_{n-1} + 2a_{n-2}$, $a_0 = 2$, $a_1 = 1$.
> **Answer.** $x^2 - x - 2 = (x-2)(x+1)$. $d_1 + d_2 = 2$, $2d_1 - d_2 = 1$ give $d_1 = 1$, $d_2 = 1$: $a_n = 2^n + (-1)^n$. Check: $a_2 = 1 + 4 = 5 = 4 + 1$.

> [!question]- Q3. Use synthetic division to show $x = 2$ is a root of $x^3 - 7x + 6$ and find the quotient.
> **Answer.** Coefficients $1, 0, -7, 6$ with $t = 2$: bring down 1; $2 \cdot 1 = 2$, $0 + 2 = 2$; $2 \cdot 2 = 4$, $-7 + 4 = -3$; $2 \cdot (-3) = -6$, $6 - 6 = 0$. Quotient $x^2 + 2x - 3 = (x+3)(x-1)$.

> [!question]- Q4. What is the general form for $a_n = 2a_{n-1} + 5a_{n-2} - 6a_{n-3}$?
> **Answer.** $x^3 - 2x^2 - 5x + 6 = (x-1)(x+2)(x-3)$, so $a_n = d_1 + d_2(-2)^n + d_3 3^n$.

> [!question]- Q5. Why must the number of constants equal the degree of $c(x)$?
> **Answer.** A degree-$k$ recurrence is determined by its $k$ initial values, so a general form needs exactly $k$ free constants to match any choice of them.

> [!question]- Q6. Using the closed form, explain why $F_n$ is the integer nearest $\varphi^n/\sqrt5$.
> **Answer.** $F_n - \varphi^n/\sqrt5 = -\psi^n/\sqrt5$, and $|\psi^n/\sqrt5| < 1/\sqrt5 < 1/2$ for $n \ge 0$, so $F_n$ is within $1/2$ of $\varphi^n/\sqrt5$.

## Sources

- CS 810-B L21 Linear Recurrences with Constant Coefficients slides, Fall 2026, plain, short and in-class marked versions (slides 4 to 13). The short deck also previews the repeated-root rule covered in L22.
- CS 810-B L22 slides 5 to 7 (in-class marked) for the practice set above.
- Rosen §8.2, Theorems 1 and 3.
- OEIS A000045; MacTutor biography of Fibonacci.

## Related

- [[Linear Recurrences with Constant Coefficients]] · [[Characteristic Equation]] · [[Recurrences]] (module hub) · [[Solving Recurrences by Unrolling]]
- [[L20 Recurrences]] (previous) · [[L22 Nonhomogeneous Recurrences]] (next)
- [[Notation and Formula Sheet]] · [[Module Quizzes]]
