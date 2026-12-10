---
type: "concept"
title: "Characteristic Equation"
domain: "Logic, proofs and foundational discrete mathematics (Stevens CS 810-B, Rosen 8th ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
module: 7
rosen: "8.2"
tags:
  - "domain/logic-proofs-and-foundational-discrete-mathematics-at-the-gradua"
  - "type/concept"
  - "confidence/evidence-based"
  - "module/7"
  - "topic/recurrences"
confidence: "evidence-based"
related:
  - "[[Linear Recurrences with Constant Coefficients]]"
  - "[[Nonhomogeneous Recurrences]]"
  - "[[Recurrences]]"
  - "[[L21 Linear Recurrences with Constant Coefficients]]"
  - "[[L22 Nonhomogeneous Recurrences]]"
  - "[[HW7 Walkthrough]]"
source_urls:
  - "https://www.mheducation.com/highered/product/discrete-mathematics-applications-rosen/M9781259676512.html"
  - "https://oeis.org/A000045"
---

# Characteristic Equation

**The characteristic equation of $a_n = c_1a_{n-1} + \dots + c_ka_{n-k}$ is $x^k - c_1x^{k-1} - \dots - c_k = 0$; each root $r$ of multiplicity $m$ contributes $(d_1 + d_2n + \dots + d_mn^{m-1})r^n$ to the general solution.**

> [!definition] Characteristic polynomial and equation (CS 810-B L20 slide 19, L21 slide 6, L22 slide 8; Rosen §8.2 Theorems 1 to 4)
> For a linear recurrence with constant coefficients, $c(x) = x^k - c_1x^{k-1} - c_2x^{k-2} - \dots - c_k$ and the characteristic equation is $c(x) = 0$. Any forcing term $f(n)$ is ignored.
> - **Distinct roots** $r_1, \dots, r_k$: $a_n = d_1r_1^n + \dots + d_kr_k^n$.
> - **Roots $r_1, \dots, r_j$ with multiplicities $m_1, \dots, m_j$**: $a_n = \sum_{i=1}^{j}(d_{i,0} + d_{i,1}n + \dots + d_{i,m_i-1}n^{m_i-1})\,r_i^n$.
> In every case there are exactly $k$ constants $d$.

## Intuition

Guess that the solution grows like $r^n$ for some unknown $r$. Substituting $a_n = r^n$ and dividing by $r^{n-k}$ turns the recurrence into $c(r) = 0$. So the roots are precisely the growth rates the recurrence allows, and the general solution blends them. A repeated root leaves you one building block short, and $nr^n$ supplies the missing one.

## Picture

![[L21-characteristic-root-recipe.svg]]
*Notice: the count check at the bottom right, number of constants = degree, catches the most common error (missing a repeated root).*

## Writing $c(x)$

Move everything to one side, $a_n - c_1a_{n-1} - \dots - c_ka_{n-k} = 0$, and replace $a_{n-i}$ by $x^{k-i}$.
- $g_n = 2g_{n-1}$: $x - 2$.
- $F_n = F_{n-1} + F_{n-2}$: $x^2 - x - 1$.
- $b_n = 3b_{n-1} - 4b_{n-3}$: $x^3 - 3x^2 + 0x + 4$.
- $a_n = 6a_{n-1} - 9a_{n-2} + 4$: $x^2 - 6x + 9$ (the $+4$ is ignored).

## Finding roots

Degree 2: factor or use the quadratic formula. Degree 3: integer roots divide the constant term, so test those with synthetic division, divide out the factor, and solve the remaining quadratic. **Always expand your factorization to check it.**

> [!warning] A trap from the L21 exercises
> $x^3 - 3x^2 + 4$: $x = -1$ works ($-1 - 3 + 4 = 0$); dividing leaves $x^2 - 4x + 4 = (x-2)^2$. So the roots are $-1$ and $2$ **twice**, and $b_n = d_1(-1)^n + (d_2 + d_3n)2^n$. Writing three distinct factors such as $(x-2)(x+1)(x+2)$ is wrong: it expands to $x^3 + x^2 - 4x - 4$.

## Worked examples

> [!example] Distinct roots: Fibonacci (L21 slide 12)
> Roots $\varphi = \frac{1+\sqrt5}{2}$, $\psi = \frac{1-\sqrt5}{2}$. With $F_0 = 0$, $F_1 = 1$: $d_1 = \frac1{\sqrt5}$, $d_2 = -\frac1{\sqrt5}$, so $F_n = (\varphi^n - \psi^n)/\sqrt5$ ([OEIS A000045](https://oeis.org/A000045)).

> [!example] Double root (L22 slide 9)
> $a_n = 4a_{n-1} - 4a_{n-2}$, $a_0 = -1$, $a_1 = 0$: $(x-2)^2$, $a_n = (d_1 + d_2n)2^n$, $d_1 = -1$, $d_2 = 1$: $a_n = (n-1)2^n$.

> [!example] Mixed (a counting recurrence, parallel to HW7 Q13)
> $T_n = 3T_{n-2} + 2T_{n-3}$ with $T_0 = 1$, $T_1 = 0$, $T_2 = 3$: $c(x) = x^3 - 3x - 2 = (x+1)^2(x-2)$, general form $(d_1 + d_2n)(-1)^n + d_32^n$, solution $T_n = \frac{(5+3n)(-1)^n + 2^{n+2}}{9}$. Full derivation and induction proof in [[L22 Nonhomogeneous Recurrences]].

## Proof template: why $r^n$ and $nr^n$ work

```
(a) r^n solves the recurrence  <=>  c(r) = 0:
    r^n - c1 r^{n-1} - ... - ck r^{n-k} = r^{n-k} c(r), which is 0 for all n iff c(r) = 0 (r != 0).
(b) Degree 2 with a double root r, i.e. c(x) = (x - r)^2, so c1 = 2r, c2 = -r^2:
    c1 (n-1) r^{n-1} + c2 (n-2) r^{n-2} = r^n [2(n-1) - (n-2)] = n r^n,
    so n r^n also solves the recurrence.
(c) Linear combinations of solutions are solutions (see the LRCC note), and
    k free constants can match any k initial conditions (Rosen §8.2).
```

## Non-example

The method does not apply to $a_n = n\,a_{n-1}$ (variable coefficient) or $a_n = a_{n-1}^2$ (not linear); there is no characteristic polynomial. Complex roots (for example $x^2 - x + 6$, from $a_n = a_{n-1} - 6a_{n-2}$) are handled in Rosen but are not needed in CS 810-B.

## Common mistakes

- Sign errors: the coefficient of $x^{k-i}$ is $-c_i$.
- Skipping zero coefficients in synthetic division.
- Missing a repeated root, leaving fewer than $k$ constants.
- Using the multiplicity rule on a root that is not repeated (adding $n r^n$ for a simple root gives too many constants). See [[Misconception Catalog]].

## Where it appears

- [[L20 Recurrences]] slide 19 (definition), [[L21 Linear Recurrences with Constant Coefficients]] (distinct roots), [[L22 Nonhomogeneous Recurrences]] (multiplicity), L23 practice.
- HW7 Q13c: solving the token recurrence requires the multiplicity rule; see [[HW7 Walkthrough]].

## On the exam

> [!exam] Inferred from course patterns (confidence: practitioner)
> The final exam's format, scope and date are not in the course materials. Show $c(x)$, its factorization, and the general form as separate lines; a wrong constant late in the work then costs little. See [[Exam Question Bank]], [[Notation and Formula Sheet]] and [[Final Exam Review Pack]].

## Sources

- CS 810-B L20 slide 19, L21 slides 6 to 12, L22 slides 8 to 11, Fall 2026 (plain, short and in-class marked versions).
- Rosen §8.2, Theorems 1 to 4. OEIS A000045.

## Related

- [[Linear Recurrences with Constant Coefficients]] · [[Nonhomogeneous Recurrences]] · [[Recurrences]] · [[Solving Recurrences by Unrolling]] · [[L21 Linear Recurrences with Constant Coefficients]] · [[L22 Nonhomogeneous Recurrences]] · [[HW7 Walkthrough]]
