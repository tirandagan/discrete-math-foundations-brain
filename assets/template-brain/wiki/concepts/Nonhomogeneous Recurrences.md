---
type: "concept"
title: "Nonhomogeneous Recurrences"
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
  - "[[Characteristic Equation]]"
  - "[[Recurrences]]"
  - "[[L22 Nonhomogeneous Recurrences]]"
  - "[[HW5 Walkthrough]]"
  - "[[Solving Recurrences by Unrolling]]"
source_urls:
  - "https://www.mheducation.com/highered/product/discrete-mathematics-applications-rosen/M9781259676512.html"
---

# Nonhomogeneous Recurrences

**A nonhomogeneous LRCC $a_n = c_1a_{n-1} + \dots + c_ka_{n-k} + f(n)$ is solved as "homogeneous general form + one particular solution", where the particular solution copies the shape of $f(n)$ with unknown coefficients, shifted by $n^m$ if $f$'s base is already a characteristic root.**

> [!definition] Particular-solution theorem (CS 810-B L22 slide 12; Rosen §8.2 Theorems 5 and 6)
> If $f(n) = (b_0 + b_1n + \dots + b_xn^x)\,s^n$, then every solution has the form
> $$a_n = h(n) + n^m(e_0 + e_1n + \dots + e_xn^x)\,s^n,$$
> where $h(n)$ is the general form of the associated homogeneous recurrence, and $m$ is the multiplicity of $s$ as a root of the characteristic equation ($m = 0$ if $s$ is not a root). A polynomial $f(n)$ has $s = 1$.

## Intuition

Any two solutions of the nonhomogeneous recurrence differ by a solution of the homogeneous one (subtract them and $f(n)$ cancels). So once you have **one** particular solution $p(n)$, all solutions are $h(n) + p(n)$. The particular guess copies $f$'s shape because the recurrence maps "polynomial times $s^n$" to "polynomial times $s^n$". The $n^m$ shift is needed when the naive guess already lies in $h(n)$: then it is annihilated by the recurrence and cannot produce $f(n)$. That collision is the **resonance case**.

## Picture

![[L22-superposition.svg]]
*Notice: the particular part alone has the wrong start, the homogeneous part alone lacks the forcing; only the sum, with $d$ fitted last, works.*

![[L22-resonance-shift-anim.svg]]
*Notice: the guess table's last column is the resonance rule; the bottom panels show the naive guess collapsing to $0 = 3^n$.*

## Guess table

| Forcing term $f(n)$ | $s$ | Guess if $s$ is not a root | Guess if $s$ is a root of multiplicity $m$ |
|---|---|---|---|
| constant $c$ | 1 | $e$ | $e\,n^m$ |
| $b_0 + b_1n + \dots + b_xn^x$ | 1 | $e_0 + e_1n + \dots + e_xn^x$ | $n^m(e_0 + \dots + e_xn^x)$ |
| $c\,s^n$ | $s$ | $e\,s^n$ | $e\,n^ms^n$ |
| $(b_0 + \dots + b_xn^x)s^n$ | $s$ | $(e_0 + \dots + e_xn^x)s^n$ | $n^m(e_0 + \dots + e_xn^x)s^n$ |
| sum of the above | | one guess per piece, added | shift each piece separately |

## Two ways to find the constants

1. **Course method (slides 13 and 14).** Write the full general form with all $d$'s and $e$'s, compute extra terms from the recurrence until you have as many equations as unknowns, and solve one linear system.
2. **Substitution shortcut.** Substitute the guess alone into the recurrence and match coefficients of $1, n, n^2, \dots$ (or of $s^n$) to get the $e$'s; then fit the $d$'s from the initial conditions. Usually less algebra.

## Worked examples

> [!example] Polynomial forcing, no resonance (L22 slides 13 and 14)
> $a_n = 2a_{n-1} + n$, $a_0 = 1$. Root 2; $s = 1$ is not a root, so guess $e_0 + e_1n$. Substituting: $e_1 = 2e_1 + 1$, $e_0 = 2e_0 - 2e_1$, so $e_1 = -1$, $e_0 = -2$. Then $a_n = d2^n - n - 2$ with $d = 3$: $a_n = 3 \cdot 2^n - n - 2$.

> [!example] Exponential forcing, no resonance
> $a_n = 2a_{n-1} + 3^n$, $a_0 = 1$. Guess $e3^n$: $3e = 2e + 3$, $e = 3$. $a_n = d2^n + 3^{n+1}$, $d = -2$: $a_n = 3^{n+1} - 2^{n+1}$.

> [!example] Resonance with an exponential
> $a_n = 3a_{n-1} + 3^n$, $a_0 = 1$. Since 3 is a root ($m = 1$), guess $en3^n$: $en = e(n-1) + 1$, so $e = 1$ and $a_n = (n + 1)3^n$.

> [!example] Resonance with a polynomial ($s = 1$ is a root; L23 slide 11)
> $f_n = 3f_{n-1} - 2f_{n-2} + 2$, $f_0 = 4$, $f_1 = 3$. Roots 1 and 2; $s = 1$ has $m = 1$, so guess $e_0n$: $e_0n = 3e_0(n-1) - 2e_0(n-2) + 2$ gives $e_0 = -2$. Then $f_n = d_1 + d_22^n - 2n$ with $d_1 = 3$, $d_2 = 1$: $f_n = 3 - 2n + 2^n$.

> [!example] Double resonance (L23 slides 7 and 8)
> $b_n = 4b_{n-1} - 4b_{n-2} + 2^{n+1}$, $b_0 = 0$, $b_1 = -2$: root 2 twice and $s = 2$, so $m = 2$ and the guess is $e_0n^22^n$. Answer $b_n = (n^2 - 2n)2^n$.

## Proof template: verifying a particular solution

```
Claim: p(n) = ____ satisfies a_n = c1 a_{n-1} + ... + ck a_{n-k} + f(n).
1. Compute c1 p(n-1) + ... + ck p(n-k) + f(n).
2. Expand and collect terms in s^n, n s^n, ... (or 1, n, n^2, ...).
3. Show the result equals p(n) for all n.
Then any solution a_n satisfies: a_n - p(n) solves the homogeneous recurrence,
so a_n = h(n) + p(n).
```

## Non-example

$f(n) = 1/n$ or $f(n) = \log n$ is not of the form polynomial times $s^n$, so the table does not apply (and such recurrences are outside CS 810-B). Also, a guess that leaves out lower-degree terms, such as $e_2n^2$ alone for $f(n) = n^2$, usually fails to match.

## Common mistakes

- Forgetting the $n^m$ shift, especially for $s = 1$ when 1 is a characteristic root.
- Fitting the $d$'s to the initial conditions **before** adding $p(n)$.
- Too few equations in the course method: unknowns = $k$ plus the number of $e$'s.
- Mis-reading $f(n) = 2^{n+1}$: it is $2 \cdot 2^n$, so $s = 2$. See [[Misconception Catalog]].

## Where it appears

- [[L22 Nonhomogeneous Recurrences]] (theorem and example), L23 practice slides.
- Tower of Hanoi $H_n = 2H_{n-1} + 1$ in [[L20 Recurrences]].
- HW5 Q6: with $n = 2^k$ the MergeSort cost is $S_k = 2S_{k-1} + 10 \cdot 2^k + 6$, a resonant forcing term; HW5 only asks you to prove the given bound by induction ([[HW5 Walkthrough]], [[Solving Recurrences by Unrolling]]).

## On the exam

> [!exam] Inferred from course patterns (confidence: practitioner)
> The final exam's format, scope and date are not in the course materials. "write the general form" is a quick way to test the $n^m$ rule without heavy algebra. State $s$ and $m$ explicitly. See [[Exam Question Bank]] and [[Final Exam Review Pack]].

## Sources

- CS 810-B L22 Nonhomogeneous LRCCs slides 12 to 14; L23 Automata (in-class marked) slides 4 to 11, Fall 2026.
- Rosen §8.2, Theorems 5 and 6.

## Related

- [[Linear Recurrences with Constant Coefficients]] · [[Characteristic Equation]] · [[Recurrences]] · [[Solving Recurrences by Unrolling]] · [[L22 Nonhomogeneous Recurrences]] · [[HW5 Walkthrough]] · [[Notation and Formula Sheet]]
