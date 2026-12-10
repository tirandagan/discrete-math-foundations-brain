---
type: "concept"
title: "Direct Proof"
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
  - "topic/direct-proof"
confidence: "evidence-based"
related:
  - "[[L03 Introduction to Proofs]]"
  - "[[L04 Proof Techniques and Divisibility]]"
  - "[[Even and Odd Integers]]"
  - "[[Divisibility]]"
  - "[[Indirect Proof]]"
  - "[[Proof Techniques Toolkit]]"
source_urls:
  - "https://www.mheducation.com/highered/product/discrete-mathematics-applications-rosen/M9781259676512.html"
  - "https://mathcs.clarku.edu/~djoyce/java/elements/elements.html"
---

# Direct Proof

**A direct proof of $P \to Q$ assumes $P$ and reaches $Q$ by a chain of valid steps: definitions, algebra, and results already proven.** It is the default technique and the one to try first; the indirect techniques of [[Indirect Proof]] exist for the cases where it stalls.

> [!definition] Direct proof (CS 810-B L03 slide 8; Rosen §1.7)
> To prove $P \to Q$: assume $P$ is true, and show that $Q$ must then be true. For a universal claim $\forall x\,(P(x) \to Q(x))$, let $x$ be an **arbitrary** element satisfying $P(x)$ and prove $Q(x)$ without assuming anything else about $x$.

## Intuition

In logic terms, a direct proof is modus ponens wrapped in universal generalization. "Let $x$ be arbitrary" sets up UG; "by the definition of odd, $x = 2k + 1$ for some integer $k$" is existential instantiation; "there exists an integer $z$, namely $z = \ldots$" is existential generalization. The proof is a line-numbered derivation like those in [[Logical Inference]], written as sentences.

## Picture

![[L03-proof-anatomy.svg]]
*Notice: the goal is written at the bottom first. Forward steps unpack the hypothesis; backward steps ask what form the conclusion needs ("$2 \times$ an integer"); the proof is finished when the two meet.*

## The instructor's three-move pattern for definition proofs

1. **Unpack**: replace each hypothesis by its definition, naming a fresh witness for every "there exists" ($x = 2j + 1$, $y = 2k + 1$).
2. **Compute**: do algebra on the expression in the conclusion until it has the shape the target definition wants ($2(\ldots)$, $2(\ldots) + 1$, $a(\ldots)$).
3. **Repack**: say why the bracket is an integer (closure) and conclude with "there exists an integer $z$, namely $z = \ldots$, such that..., so... by definition."

## Worked example

> [!example] If $a \mid b + 1$, then $a \mid b^2 - 1$ (practice midterm question 1)
> *Proof.* Let $a$ and $b$ be arbitrary integers such that $a \mid b + 1$. By the definition of divisibility, there is an integer $k$ such that $b + 1 = ak$. Multiplying both sides by $b - 1$ gives $(b + 1)(b - 1) = ak(b - 1)$, so $b^2 - 1 = a\big(k(b - 1)\big)$. Since $k$ and $b$ are integers, $k(b - 1)$ is an integer. Therefore there exists an integer $m$, namely $m = k(b - 1)$, such that $b^2 - 1 = am$, so $a \mid b^2 - 1$. $\blacksquare$

> [!example] If $n$ is odd, then $3n + 1$ is even (L04 slide 16)
> *Proof.* Let $n$ be an arbitrary odd number, so $n = 2k + 1$ for some integer $k$. Consider $3n + 1 = 3(2k + 1) + 1 = 6k + 4 = 2(3k + 2)$. Since $k$ is an integer, $3k + 2$ is an integer. There exists an integer $t$, namely $t = 3k + 2$, such that $3n + 1 = 2t$, so $3n + 1$ is even. $\blacksquare$

## Non-example

> [!warning] Proof by one example (L03 slides 10 and 11)
> "Let $x = 1$ and $y = 2$; then $x \le \frac{x+y}{2} \le y$." This verifies one instance and, as a derivation, ends in existential generalization. It does not prove the universal claim. See [[Proof by Example and Counterexample]].

## Proof template

```text
Claim: For all x, if P(x) then Q(x).
Proof. We prove the claim directly. Let x be an arbitrary ___ such that P(x).
By the definition of ___, there exists an integer k such that ___.
Consider ___ . Then ___ = ... = ___(___).
Since k is an integer, ___ is an integer (closure).
Thus there exists an integer ___, namely ___ = ___, such that ___.
Therefore Q(x), by the definition of ___.  ∎
```

## Common mistakes

> [!warning] Common mistake: same witness letter for two variables
> $x = 2k + 1$ and $y = 2k + 1$ forces $x = y$. Use $j$ and $k$.

> [!warning] Common mistake: skipping the closure sentence
> "$= 2(j + k + 1)$, so even" omits why $j + k + 1$ is an integer.

> [!warning] Common mistake: writing the proof backward
> Starting from $Q$ and arriving at something true is not a proof of $P \to Q$. Scratch work may go backward; the write-up goes forward.

> [!warning] Common mistake: assuming more than $P$
> "Let $n = 7$" or "assume $n > 0$" when the claim covers all odd $n$ loses generality.

## When direct proof stalls

If the hypothesis gives little to work with (e.g. "$x + y \ge 2$") or the conclusion is a negation or an "or" (e.g. "$3 \nmid n$", "$x \ge 1$ or $y \ge 1$"), switch to [[Proof by Contrapositive]]. For nonexistence or uniqueness, use [[Proof by Contradiction]]. If the hypothesis splits naturally, use [[Proof by Cases]].

## Where it appears

- [[L03 Introduction to Proofs]] (introduced), [[L04 Proof Techniques and Divisibility]] (parity and divisibility practice), [[L05 Indirect Proofs]] (transitivity of divisibility).
- [[HW3 Walkthrough]] (0 is even, remainder parity, divisibility of remainders); later every set-inclusion proof in [[Subset and Set Equality Proofs]] and closure proof in [[Set Closure]].

> [!exam] On the exam
> Midterm question 2 is a non-induction proof scored as proof idea plus fully correct (10 + 10 for the divisibility proof above on the practice midterm). The idea points go to the unpack, compute, repack plan; the remaining points to clean algebra and the closure sentence. Practice in [[Exam Question Bank]].

## Sources

- CS 810-B L03 slides 7 to 16 and L04 slides 5, 6 and 12 to 16, Fall 2026 (plain, marked and short versions); practice midterm question 1 and solution.
- Rosen §1.7, §1.8.
- [Euclid's Elements, D. Joyce edition](https://mathcs.clarku.edu/~djoyce/java/elements/elements.html), the classic model of definition-driven proof.
- Canon seed file: `references/canon/001-kenneth-h-rosen-discrete-mathematics-and-its-applications-8th-ed.md`.

## Related

- [[L03 Introduction to Proofs]] · [[L04 Proof Techniques and Divisibility]] · [[Even and Odd Integers]] · [[Divisibility]]
- [[Logical Inference]] · [[Indirect Proof]] · [[Proof Techniques Toolkit]] · [[Misconception Catalog]]
