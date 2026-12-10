---
type: "concept"
title: "Divisibility"
domain: "Logic, proofs and foundational discrete mathematics (Stevens CS 810-B, Rosen 8th ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
module: 2
rosen: "4.1"
tags:
  - "domain/logic-proofs-and-foundational-discrete-mathematics-at-the-gradua"
  - "type/concept"
  - "confidence/evidence-based"
  - "module/2"
  - "topic/number-theory"
confidence: "evidence-based"
related:
  - "[[Division Algorithm]]"
  - "[[Even and Odd Integers]]"
  - "[[Primes and Prime Factorization]]"
  - "[[Direct Proof]]"
  - "[[L04 Proof Techniques and Divisibility]]"
  - "[[Practice Midterm Walkthrough]]"
source_urls:
  - "https://www.mheducation.com/highered/product/discrete-mathematics-applications-rosen/M9781259676512.html"
---

# Divisibility

**An integer $a$ divides an integer $b$, written $a \mid b$, when $b = ak$ for some integer $k$; equivalently, dividing $b$ by $a$ leaves remainder 0.** Like "even", it is an existential definition, so divisibility proofs follow the same unpack, compute, repack rhythm.

> [!definition] Divides, factor, multiple (L04 slide 18, L05 slide 4)
> - $a \mid b$ iff $\exists k \in \mathbb{Z}$ such that $b = ak$. Then $a$ is a **factor** of $b$ and $b$ is a **multiple** of $a$. "$7$ does not divide $23$" is written $7 \nmid 23$.
> - For $a > 0$: $a \mid b$ iff the remainder when $b$ is divided by $a$ is 0. (If $b = ak$ then $b = ak + 0$; if the remainder is 0 then $b = qa$.)
> - The **factors** of a natural number $n$ are the integers $m$ with $m \mid n$.
> - Note the direction: $a \mid b$ is a **statement** (true or false), while $a/b$ is a **number**.

## Intuition

$a \mid b$ says $b$ lands exactly on the grid of multiples of $a$. "Even" is just $2 \mid x$. Most divisibility facts come from substituting one witness into another: if $b$ is a multiple of $a$ and $c$ is a multiple of $b$, then $c$ is a multiple of $a$ with witness the product of the two multipliers.

## Picture

```mermaid
flowchart TD
    N["240"] --> A["24"]
    N --> B["10"]
    A --> C["4"]
    A --> D["6"]
    B --> E["2"]
    B --> F["5"]
    C --> G["2"]
    C --> H["2"]
    D --> I["2"]
    D --> J["3"]
```
*Notice: every node divides every node above it (the factor tree from L04 slide 18); the leaves are primes, giving $240 = 2^4 \cdot 3 \cdot 5$.*

## Worked examples

> [!example] Transitivity: if $a \mid b$ and $b \mid c$ then $a \mid c$ (L05 slides 5 and 6)
> *Proof.* Suppose $a, b, c$ are integers with $a \mid b$ and $b \mid c$. By the definition of divisibility there are integers $j, k$ with $b = aj$ and $c = bk$. Then $c = bk = (aj)k = a(jk)$. Since $j$ and $k$ are integers, $jk$ is an integer. Therefore there exists an integer $i$, namely $i = jk$, with $c = ai$, so $a \mid c$. $\square$

> [!example] If $a \mid b$, then $ac \mid bc$ for any integer $c$ (L03/L04 short decks)
> *Proof.* Let $a, b$ be integers with $a \mid b$, and let $c$ be an arbitrary integer. Then $b = ak$ for some integer $k$, so $bc = (ak)c = (ac)k$. Since $k$ is an integer, $ac \mid bc$. $\square$

> [!example] Practice midterm question 1: if $a \mid b + 1$, then $a \mid b^2 - 1$
> *Proof.* Let $a, b$ be arbitrary integers with $a \mid b + 1$. Then $b + 1 = ak$ for some integer $k$. Multiply both sides by $b - 1$: $b^2 - 1 = (b+1)(b-1) = ak(b - 1) = a\,(k(b-1))$. Since $k$ and $b$ are integers, $k(b - 1)$ is an integer, so $a \mid b^2 - 1$. $\square$
> The "proof idea" (10 of 20 points) is spotting the factorization $b^2 - 1 = (b+1)(b-1)$. Full walkthrough: [[Practice Midterm Walkthrough]].

## Non-example

$a \mid b$ does not mean $b \mid a$: $3 \mid 12$ but $12 \nmid 3$. And $a \mid bc$ does not imply $a \mid b$ or $a \mid c$ in general: $6 \mid 4 \cdot 9 = 36$ but $6 \nmid 4$ and $6 \nmid 9$. (It does hold when $a$ is prime; see [[Primes and Prime Factorization]].)

## Proof template

```text
Claim: if a | b [and ...], then a | E.
Proof. Let a, b be arbitrary integers such that a | b.
       By the definition of divisibility, there is an integer k such that b = ak.
       Consider E. E = ... = a(____).
       Since ____ are integers, ____ is an integer (closure).
       So there exists an integer m, namely m = ____, such that E = am.
       Therefore a | E.  □
```

## Common mistakes

> [!warning] Common mistake
> - Writing $a \mid b$ as if it were the fraction $a/b$, or reversing the roles ($b = ak$, not $a = bk$).
> - Reusing a witness letter for two different divisibility facts.
> - Dividing instead of multiplying: "$a \mid b$ so $b/a$ is an integer" is acceptable only when you then write $b = a \cdot (b/a)$ and note $a \ne 0$; the clean route is $b = ak$.
> - Using modular arithmetic notation where the midterm expects definitions (L12: no modular arithmetic on the midterm).

## Where it appears

- [[L04 Proof Techniques and Divisibility]] slides 17 and 18; [[L05 Indirect Proofs]] slides 4 to 6, 10, 14 and 15.
- HW3 problems 2 and 4 ([[HW3 Walkthrough]]); a hint for problem 2: try small primes on both numbers, since $561 = 3 \cdot 11 \cdot 17$ and $884 = 2^2 \cdot 13 \cdot 17$.
- Divisibility relations reappear as examples of relations and congruence classes in [[Equivalence Relations and Classes]].

> [!exam] On the exam
> The practice midterm's non-induction proof is a divisibility proof. Expect "proof idea" points for the key algebraic identity and "fully correct" points for unpacking and repacking the definition cleanly ([[Exam Question Bank]], [[L12 Midterm Review]]).

## Sources

- CS 810-B L04 Proof Techniques and L05 Indirect Proofs slides, Fall 2026, plain, in-class marked and short versions (L04 slides 17 and 18; L05 slides 4 to 6).
- CS 810-B practice midterm sample solution, question 1.
- Rosen §4.1 (division, divisibility and its properties).

## Related

- [[Division Algorithm]] · [[Even and Odd Integers]] · [[Primes and Prime Factorization]] · [[Direct Proof]]
- [[L04 Proof Techniques and Divisibility]] · [[L05 Indirect Proofs]] · [[Practice Midterm Walkthrough]] · [[HW3 Walkthrough]]
