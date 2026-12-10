---
type: "concept"
title: "Even and Odd Integers"
domain: "Logic, proofs and foundational discrete mathematics (Stevens CS 810-B, Rosen 8th ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
module: 2
rosen: "1.7, 1.8"
tags:
  - "domain/logic-proofs-and-foundational-discrete-mathematics-at-the-gradua"
  - "type/concept"
  - "confidence/evidence-based"
  - "module/2"
  - "topic/number-theory"
confidence: "evidence-based"
related:
  - "[[Direct Proof]]"
  - "[[Divisibility]]"
  - "[[Division Algorithm]]"
  - "[[Proof by Contradiction]]"
  - "[[L03 Introduction to Proofs]]"
  - "[[L04 Proof Techniques and Divisibility]]"
source_urls:
  - "https://www.mheducation.com/highered/product/discrete-mathematics-applications-rosen/M9781259676512.html"
---

# Even and Odd Integers

**An integer $x$ is even when $x = 2k$ for some integer $k$, and odd when $x = 2k + 1$ for some integer $k$.** These two existential definitions are the training ground for every definition-driven proof in the course: unpack the definition, do algebra, repack it.

> [!definition] Even, odd, and closure (CS 810-B L03 slide 16)
> - $x$ is **even** iff $\exists k \in \mathbb{Z}$ such that $x = 2k$.
> - $x$ is **odd** iff $\exists k \in \mathbb{Z}$ such that $x = 2k + 1$.
> - **Closure of the integers:** the sum, difference and product of two integers is an integer. You may cite this freely.

## Intuition

Each definition hides an existential quantifier. Using a hypothesis "$n$ is odd" means existential instantiation: name the witness, "there is some integer $k$ with $n = 2k+1$". Proving a conclusion "$m$ is even" means existential generalization: exhibit the witness, "there is an integer $j$, namely $j = \dots$, with $m = 2j$". The middle of the proof is ordinary algebra that factors out a 2.

Two independent hypotheses need **two different** witnesses ($j$ and $k$), because two odd numbers need not be equal. Reusing $k$ silently assumes $x = y$.

## Picture

```mermaid
flowchart LR
    A["Hypothesis: n is odd"] --> B["Unpack: n = 2k + 1, k ∈ ℤ"]
    B --> C["Algebra: 3n + 1 = 6k + 4 = 2(3k + 2)"]
    C --> D["Closure: 3k + 2 ∈ ℤ"]
    D --> E["Repack: 3n + 1 = 2t, t = 3k + 2"]
    E --> F["Conclusion: 3n + 1 is even"]
```
*Notice: the proof enters and leaves through definitions; the only creative step is factoring a 2 out of the algebra.*

## Worked examples

> [!example] If $n$ is odd, then $n + 1$ is even (L04 slides 12 and 13)
> *Proof.* Let $n$ be an arbitrary odd number. By the definition of odd, there is an integer $k$ with $n = 2k + 1$. Consider $n + 1 = 2k + 2 = 2(k + 1)$. Since $k$ is an integer, $k + 1$ is an integer. So there exists an integer $j$, namely $j = k + 1$, with $n + 1 = 2j$, and $n + 1$ is even by definition. $\square$

> [!example] The product of two odd numbers is odd (L04 slide 15)
> *Proof.* Let $x$ and $y$ be arbitrary odd numbers. Then $x = 2j + 1$ and $y = 2k + 1$ for some integers $j, k$. Consider $xy = (2j+1)(2k+1) = 4jk + 2j + 2k + 1 = 2(2jk + j + k) + 1$. Since $j$ and $k$ are integers, $2jk + j + k$ is an integer, so $xy$ is odd. Since $x$ and $y$ were arbitrary, the product of any two odd numbers is odd. $\square$

> [!example] Quick drills from L03 and L04
> - Square of an even number: $x = 2k \Rightarrow x^2 = 4k^2 = 2(2k^2)$, even.
> - Square of an odd number: $x = 2k+1 \Rightarrow x^2 = 4k^2 + 4k + 1 = 2(2k^2 + 2k) + 1$, odd.
> - $n$ even, $m$ any integer: $mn = m(2k) = 2(mk)$, even.
> - $n$ odd: $3n + 1 = 3(2k+1) + 1 = 6k + 4 = 2(3k + 2)$, even.
> - Sum of two odd numbers: $(2j+1) + (2k+1) = 2(j + k + 1)$, even (L03 slide 12).

## Non-example

"$x$ is even because $x/2$ is an integer" is fine informally but is not the course definition; write $x = 2k$. And "$x$ is odd means $x$ is not even" is a **theorem** here (every integer is even or odd, and not both), not the definition. That "not both" fact is HW3 problem 5, usually proved by contradiction using the uniqueness of the remainder in the [[Division Algorithm]]; see [[HW3 Walkthrough]].

## Proof template

```text
Claim: if n is [odd/even], then E(n) is [even/odd].
Proof. Let n be an arbitrary [odd/even] integer.
       By the definition of [odd/even], there is an integer k such that n = [2k+1 / 2k].
       Consider E(n). E(n) = ... = 2(____) [+ 1].
       Since k is an integer, ____ is an integer (closure).
       So there exists an integer j, namely j = ____, such that E(n) = 2j [+ 1].
       Therefore E(n) is [even/odd] by definition.  □
```

## Common mistakes

> [!warning] Common mistake
> - Using the same letter $k$ for two different numbers.
> - Proving the claim for $n = 3$ or $n = 5$ only (examples do not prove universal claims).
> - Forgetting to say why the bracketed expression is an integer.
> - Algebra slips when factoring: $4jk + 2j + 2k + 1 = 2(2jk + j + k) + 1$, not $2(jk + j + k) + 1$.

## Where it appears

- [[L03 Introduction to Proofs]] slides 12 and 16; [[L04 Proof Techniques and Divisibility]] slides 12 to 16; [[L05 Indirect Proofs]] (no number is both odd and even).
- HW3 problems 1, 3, 5 and 6 ([[HW3 Walkthrough]]); closure arguments reappear in [[Set Closure]].

> [!exam] On the exam
> A parity or divisibility proof is a natural midterm question 2 (non-induction proof, scored as proof idea plus fully correct). Write the definitions, keep witnesses distinct, and finish with the "namely" sentence ([[Exam Question Bank]]).

## Sources

- CS 810-B L03 Introduction to Proofs slides (slides 12, 16) and L04 Proof Techniques slides (slides 12 to 16), Fall 2026, plain and in-class marked versions.
- Rosen §1.7 (definitions of even and odd, direct proofs), §1.8.

## Related

- [[Direct Proof]] · [[Divisibility]] · [[Division Algorithm]] · [[Proof by Contradiction]] · [[Proof by Contrapositive]]
- [[L03 Introduction to Proofs]] · [[L04 Proof Techniques and Divisibility]] · [[HW3 Walkthrough]] · [[Proof Techniques Toolkit]]
