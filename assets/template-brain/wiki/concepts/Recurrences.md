---
type: "concept"
title: "Recurrences"
domain: "Logic, proofs and foundational discrete mathematics (Stevens CS 810-B, Rosen 8th ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
module: 7
rosen: "8.1, 8.2"
tags:
  - "domain/logic-proofs-and-foundational-discrete-mathematics-at-the-gradua"
  - "type/concept"
  - "confidence/evidence-based"
  - "module/7"
  - "topic/recurrences"
  - "hub"
confidence: "evidence-based"
related:
  - "[[L20 Recurrences]]"
  - "[[L21 Linear Recurrences with Constant Coefficients]]"
  - "[[L22 Nonhomogeneous Recurrences]]"
  - "[[Solving Recurrences by Unrolling]]"
  - "[[Linear Recurrences with Constant Coefficients]]"
  - "[[Characteristic Equation]]"
  - "[[Nonhomogeneous Recurrences]]"
  - "[[Counting]]"
source_urls:
  - "https://www.mheducation.com/highered/product/discrete-mathematics-applications-rosen/M9781259676512.html"
  - "https://mathshistory.st-andrews.ac.uk/Biographies/Fibonacci/"
  - "https://oeis.org/A000045"
---

# Recurrences

**A recurrence defines a sequence by expressing each term in terms of earlier terms, plus initial conditions; solving it means finding a closed form in $n$, and proving the closed form is an induction.** This is the hub for the second half of Module 7 (L20 to L22).

> [!definition] Recurrence relation (CS 810-B L20, slide 10; Rosen §8.1)
> A sequence $(a_n)$ together with an equation giving $a_n$ in terms of $a_{n-1}, a_{n-2}, \dots$ (and possibly $n$) for all $n$ past some point, plus enough initial terms to start it. A **solution** is a formula for $a_n$ that uses only $n$.

> [!story] Fibonacci's rabbits
> In *Liber Abaci* (1202), Leonardo of Pisa, known as Fibonacci, asked how a population of rabbits grows if you start with one pair, each pair takes a month to mature, and every mature pair produces one new pair every month. This month's pairs are last month's pairs (nobody dies) plus one newborn pair for every pair that was alive two months ago and is therefore mature now. So $F_n = F_{n-1} + F_{n-2}$, giving $1, 1, 2, 3, 5, 8, 13, \dots$ The book was mainly a manual of Hindu-Arabic arithmetic for merchants, and the rabbits were a single exercise, yet the sequence became the most famous recurrence in mathematics. See [MacTutor: Fibonacci](https://mathshistory.st-andrews.ac.uk/Biographies/Fibonacci/) and [OEIS A000045](https://oeis.org/A000045).

## Intuition

Recurrences are how computer scientists count recursively. To count objects of size $n$, ask what the last (or first) step looks like, and count the rest as a smaller instance. To analyze a recursive algorithm, the running time on size $n$ is the work at the top plus the running time of the recursive calls. Either way you get a recurrence first and a formula second.

## Picture

![[L20-fibonacci-rabbits-tiling.svg]]
*Notice: rabbits and tilings are counted by the same split, on what happened last, which is why they obey the same recurrence.*

## Routing map

```mermaid
flowchart TB
    A["Problem or algorithm"] --> B["Model: split on the last step<br/>write recurrence + initial conditions"]
    B --> C{"Is it an LRCC?<br/>linear, constant coefficients"}
    C -- "no, but pattern visible" --> U["Unroll or tabulate, guess"]
    C -- "yes, homogeneous" --> H["Characteristic equation<br/>distinct / repeated roots"]
    C -- "yes, with f(n)" --> N["Homogeneous form + particular guess<br/>shift by n^m on resonance"]
    U --> P["Prove the closed form by induction"]
    H --> K["Fit constants from initial conditions"]
    N --> K
    K --> P
```

| Sub-concept | What it gives you |
|---|---|
| [[Solving Recurrences by Unrolling]] | the guess-and-verify method; works on Hanoi, sums, divide-and-conquer bounds |
| [[Linear Recurrences with Constant Coefficients]] | which recurrences the mechanical method covers |
| [[Characteristic Equation]] | the general form from the roots, including repeated roots |
| [[Nonhomogeneous Recurrences]] | particular solutions for polynomial and exponential $f(n)$, including resonance |
| [[Mathematical Induction]], [[Strong Induction]] | the proof that a closed form is correct |

## Worked example: the whole arc

Tower of Hanoi (L20 slide 11). **Model:** to move $n$ disks, move $n - 1$ aside, move the largest, move $n - 1$ back on top: $H_n = 2H_{n-1} + 1$, $H_1 = 1$. **Solve:** unrolling gives $2^n - 1$; equivalently, the LRCC method gives $h(n) = d2^n$ plus the constant guess $e = 2e + 1$, $e = -1$, and $H_1 = 1$ forces $d = 1$. **Prove:** base $2^1 - 1 = 1$; step $2(2^k - 1) + 1 = 2^{k+1} - 1$.

## Non-example

$a_n = n\,a_{n-1}$ with $a_0 = 1$ is a recurrence (its solution is $n!$) but not an LRCC, so the characteristic-equation method does not apply; unrolling does. And $T(n) = 2T(n/2) + n$ is not an LRCC in $n$ as written, but it becomes one after substituting $n = 2^k$.

## Common mistakes

- Wrong or missing initial conditions (in counting recurrences, $T_0 = 1$ for the empty case).
- Too few base cases in the induction proof for a recurrence that looks back several steps.
- Solving for constants before adding the particular solution.
- Missing a repeated root. Full list: [[Misconception Catalog]].

## Where it appears

- [[L20 Recurrences]], [[L21 Linear Recurrences with Constant Coefficients]], [[L22 Nonhomogeneous Recurrences]], and the LRCC practice at the start of [[L23 Deterministic Finite Automata]].
- HW5 Q1, Q5, Q6 (induction on recurrences, compositions, MergeSort): [[HW5 Walkthrough]]. HW7 Q13 (build, solve and prove a counting recurrence): [[HW7 Walkthrough]].
- Counting foundations: [[Counting]].

## On the exam

> [!exam] Inferred from course patterns (confidence: practitioner)
> The final exam's format, scope and date are not in the course materials. Expect a "solve this LRCC" item and possibly an induction proof of a closed form. Practice in [[Exam Question Bank]] and [[Final Exam Review Pack]]; formulas in [[Notation and Formula Sheet]].

## Sources

- CS 810-B L20 to L22 slides and the L23 LRCC practice slides, Fall 2026.
- Rosen §8.1, §8.2. MacTutor biography of Fibonacci; OEIS A000045.
- Canon seed file: `references/canon/012-leonardo-fibonacci-liber-abaci-1202.md`

## Related

- [[L20 Recurrences]] · [[L21 Linear Recurrences with Constant Coefficients]] · [[L22 Nonhomogeneous Recurrences]]
- [[Solving Recurrences by Unrolling]] · [[Linear Recurrences with Constant Coefficients]] · [[Characteristic Equation]] · [[Nonhomogeneous Recurrences]]
- [[Counting]] · [[Mathematical Induction]] · [[Strong Induction]] · [[Course Map]]
