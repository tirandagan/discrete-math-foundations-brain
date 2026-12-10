---
type: "concept"
title: "Linear Recurrences with Constant Coefficients"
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
  - "[[Recurrences]]"
  - "[[Characteristic Equation]]"
  - "[[Nonhomogeneous Recurrences]]"
  - "[[L20 Recurrences]]"
  - "[[L21 Linear Recurrences with Constant Coefficients]]"
  - "[[L22 Nonhomogeneous Recurrences]]"
source_urls:
  - "https://www.mheducation.com/highered/product/discrete-mathematics-applications-rosen/M9781259676512.html"
---

# Linear Recurrences with Constant Coefficients

**An LRCC defines each term as a fixed linear combination of the previous $k$ terms, plus possibly a function of $n$; this family can always be solved in closed form by the characteristic-equation method.**

> [!definition] LRCC (CS 810-B L20, slide 17; Rosen §8.2)
> A recurrence of the form
> $$a_n = c_1a_{n-1} + c_2a_{n-2} + \dots + c_ka_{n-k} + f(n),$$
> where $c_1, \dots, c_k$ are constants and $c_k \ne 0$. Its **degree** (order) is $k$. It is **homogeneous** if $f(n) = 0$ and **nonhomogeneous** otherwise. A degree-$k$ LRCC needs $k$ initial conditions.

## Intuition

"Linear" means earlier terms appear only to the first power and are never multiplied together. "Constant coefficients" means the multipliers $c_i$ do not depend on $n$. Together these make the solution set behave like a vector space: sums and scalar multiples of solutions of the homogeneous recurrence are again solutions. That is why a general solution is a sum of simple building blocks $r^n$, $nr^n, \dots$, with constants fitted at the end.

## Picture

![[L21-lrcc-pipeline-anim.svg]]
*Notice: the method never needs the recurrence again after step 1, except to generate check values.*

## Examples and non-examples

| Recurrence | LRCC? | Why |
|---|---|---|
| $F_n = F_{n-1} + F_{n-2}$ | yes, homogeneous, degree 2 | linear, constant coefficients |
| $g_n = 2g_{n-1}$ | yes, homogeneous, degree 1 | geometric |
| $H_n = 2H_{n-1} + 1$ | yes, nonhomogeneous | $f(n) = 1$ |
| $a_n = a_{n-1} + 5$ | yes, nonhomogeneous | $f(n) = 5$ |
| $b_n = 3b_{n-1} - 4b_{n-3}$ | yes, homogeneous, degree 3 | missing $b_{n-2}$ just means $c_2 = 0$ |
| $a_n = a_{n-1}a_{n-2}$ | no | product of earlier terms |
| $a_n = (a_{n-1})^2$ | no | not linear |
| $a_n = n\,a_{n-1}$ | no | coefficient depends on $n$ |
| $M(n) = 2M(n/2) + 10n + 6$ | not as written | depends on $n/2$, not $n-1$; substitute $n = 2^k$ to get the LRCC $S_k = 2S_{k-1} + 10 \cdot 2^k + 6$ |

## The solving pipeline

1. **Characteristic polynomial** $c(x) = x^k - c_1x^{k-1} - \dots - c_k$ (ignore $f(n)$).
2. **Roots** with multiplicities.
3. **General form**: one block per root, $r^n$ for a simple root, $(d_1 + \dots + d_mn^{m-1})r^n$ for multiplicity $m$; plus a particular-solution guess if $f(n) \ne 0$.
4. **Constants** from initial conditions (generate extra terms if there are more unknowns than given conditions).

Details: [[Characteristic Equation]] for steps 1 to 3 (homogeneous) and [[Nonhomogeneous Recurrences]] for the $f(n)$ part.

## Worked example

$a_n = 5a_{n-1} - 6a_{n-2}$, $a_0 = -1$, $a_1 = 0$ (L22 slide 6). $c(x) = x^2 - 5x + 6 = (x-2)(x-3)$. General form $d_12^n + d_23^n$. From $d_1 + d_2 = -1$ and $2d_1 + 3d_2 = 0$: $d_1 = -3$, $d_2 = 2$, so $a_n = 2 \cdot 3^n - 3 \cdot 2^n$. Check: $a_2 = 5 \cdot 0 - 6(-1) = 6$ and $18 - 12 = 6$.

## Proof template: linear combinations of solutions are solutions

```
Claim: if (s_n) and (t_n) satisfy a_n = c1 a_{n-1} + ... + ck a_{n-k},
       then so does u_n = alpha*s_n + beta*t_n for any constants alpha, beta.
Proof: c1 u_{n-1} + ... + ck u_{n-k}
     = alpha (c1 s_{n-1} + ... + ck s_{n-k}) + beta (c1 t_{n-1} + ... + ck t_{n-k})
     = alpha s_n + beta t_n = u_n.
```

This is the fact that lets us add the blocks $d_ir_i^n$ together, and (with one extra line) why "homogeneous + particular" works for nonhomogeneous recurrences.

## Common mistakes

- Calling a recurrence with $n$-dependent coefficients an LRCC.
- Getting the degree from the number of terms instead of the farthest-back index.
- Forgetting that a degree-$k$ recurrence needs $k$ initial conditions (and $k$ base cases in an induction proof).
- Including $f(n)$ in the characteristic polynomial. See [[Misconception Catalog]].

## Where it appears

- Defined in [[L20 Recurrences]]; solved in [[L21 Linear Recurrences with Constant Coefficients]] and [[L22 Nonhomogeneous Recurrences]].
- HW7 Q13 (a counting recurrence that turns out to be a homogeneous LRCC) and HW5 Q6 (MergeSort, an LRCC after substituting $n = 2^k$); see [[HW7 Walkthrough]] and [[HW5 Walkthrough]].

## On the exam

> [!exam] Inferred from course patterns (confidence: practitioner)
> The final exam's format, scope and date are not in the course materials. Expect "solve this recurrence" with integer roots, or "write the general form" with a repeated root or forcing term. See [[Exam Question Bank]] and [[Notation and Formula Sheet]].

## Sources

- CS 810-B L20 slides 17 to 19, L21 slides 4 to 10, L22 slides 4 to 14, Fall 2026.
- Rosen §8.2 (definition and Theorems 1 to 6).

## Related

- [[Recurrences]] · [[Characteristic Equation]] · [[Nonhomogeneous Recurrences]] · [[Solving Recurrences by Unrolling]] · [[L20 Recurrences]] · [[L21 Linear Recurrences with Constant Coefficients]] · [[L22 Nonhomogeneous Recurrences]]
