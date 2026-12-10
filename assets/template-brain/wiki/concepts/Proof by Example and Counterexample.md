---
type: "concept"
title: "Proof by Example and Counterexample"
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
  - "topic/proof-techniques"
confidence: "evidence-based"
related:
  - "[[Direct Proof]]"
  - "[[Negating Quantified Statements]]"
  - "[[Predicate Logic and Quantifiers]]"
  - "[[L03 Introduction to Proofs]]"
  - "[[L04 Proof Techniques and Divisibility]]"
  - "[[Proof Techniques Toolkit]]"
source_urls:
  - "https://www.mheducation.com/highered/product/discrete-mathematics-applications-rosen/M9781259676512.html"
---

# Proof by Example and Counterexample

**An existence claim $\exists x\, P(x)$ is proved by exhibiting one specific value $c$ and verifying $P(c)$; a universal claim $\forall x\, P(x)$ is disproved by exhibiting one value $c$ with $\neg P(c)$.** Examples are the right tool in exactly these two situations and the wrong tool for proving a "for all" statement.

> [!definition] Proof by example (constructive existence) and counterexample
> - **Proof by example:** from $P(c)$ for a specific $c$, conclude $\exists x\, P(x)$ (existential generalization).
> - **Counterexample:** since $\neg \forall x\, P(x) \equiv \exists x\, \neg P(x)$, a single $c$ with $\neg P(c)$ shows $\forall x\, P(x)$ is false.
> - Neither technique can prove a universal claim: checking finitely many cases is not universal generalization.

## Intuition

To convince someone a unicorn exists, bring a unicorn. To convince them "all swans are white" is false, bring one black swan. But bringing a hundred white swans proves nothing about all swans. The L04 slide puts it simply: "Just find one", with the advantage that it is usually the shortest kind of proof and the disadvantage that it can only show existence.

## Picture

![[L03-arbitrary-vs-example.svg]]
*Notice: the left path plugs in $x = 1$, $y = 2$ and can only reach $\exists x\,\exists y$; the right path keeps $x, y$ arbitrary and reaches the $\forall x\,\forall y$ the claim requires.*

## Worked examples

> [!example] A number that is both even and prime (L04 slide 7)
> *Proof.* $2 = 2(1)$, so 2 is even. The only positive factors of 2 are 1 and 2, so 2 is prime. Therefore there is a number that is both even and prime, namely 2. $\square$

> [!example] $x^2 - x = 12$ and 91 composite (L04 slides 10 and 11)
> *Proof.* Consider $x = 4$: $4^2 - 4 = 16 - 4 = 12$. Thus there exists a positive integer $x$ with $x^2 - x = 12$, namely $x = 4$. $\square$
>
> *Proof.* Consider $a = 7$ and $b = 13$: $7 \cdot 13 = 91$. So there exist integers $a, b > 1$ with $ab = 91$, namely $a = 7$, $b = 13$; hence 91 is composite. $\square$

> [!example] An example that hides a universal claim (L04 slides 8 and 9)
> *Claim.* There is a positive real $k$ such that $x^2 \ge 19x$ for all $x \ge k$.
> *Proof.* Consider $k = 19$. Let $x \ge 19$ be arbitrary. Then $x^2 = x \cdot x \ge 19 \cdot x$, since $x \ge 19$ and $x > 0$. (At $x = 19$ both sides equal $361$.) So there exists such a $k$, namely $k = 19$. $\square$
> Note the shape $\exists k\,\forall x$: the $\exists$ is handled by an example, but the inner $\forall$ still needs an argument for an **arbitrary** $x$. Any $k \ge 19$ also works.

> [!example] Counterexample
> Claim: "every odd number is prime." Counterexample: $9$ is odd ($9 = 2 \cdot 4 + 1$) and $9 = 3 \cdot 3$ is composite. One value disproves it.

## Non-example: the bad proof (L03 slides 10 and 11)

"Prove that if $x \le y$ then $x \le \frac{x+y}{2} \le y$" answered by "Let $x = 1$, $y = 2$; then $1 \le 1.5 \le 2$." Written as an inference chain, the last step is existential generalization, which yields $\exists x\,\exists y\,(\dots)$, not the required $\forall x\,\forall y$. The fix is "Let $x$ and $y$ be arbitrary real numbers with $x \le y$" (see [[Direct Proof]]).

## Proof template

```text
Claim: there exists x such that P(x).
Proof. Consider x = ____.
       [Verify each part of P(x) by computation or definition.]
       Thus there exists x such that P(x), namely x = ____.  □

Claim (to disprove): for all x, P(x).
Disproof. Consider x = ____. [Show P fails.] So ¬P(____), and the claim is false.  □
```

## Common mistakes

> [!warning] Common mistake
> - Using an example to "prove" a universal statement (the bad proof above).
> - Stating the example without verifying it. The check is the proof.
> - Forgetting that the inner part of $\exists k\,\forall x$ still needs an arbitrary-element argument.
> - Arithmetic slips in the check (for instance $19^2 = 361$).

## Where it appears

- [[L03 Introduction to Proofs]] slides 10 to 12 (bad proof, proving universal statements); [[L04 Proof Techniques and Divisibility]] slides 7 to 11.
- HW3 problems 1 (0 is even) and 2 (a common factor of 561 and 884 greater than 1) are existence proofs ([[HW3 Walkthrough]]).
- Counterexamples are the negation of a universal claim, see [[Negating Quantified Statements]].

> [!exam] On the exam
> Short existence proofs ("show there is ...") earn full credit with a correct witness, a verification, and a concluding "namely" sentence. A specific-value "proof" of a universal claim earns little or nothing ([[Exam Question Bank]], [[Misconception Catalog]]).

## Sources

- CS 810-B L03 Introduction to Proofs slides, Fall 2026, plain and marked (slides 10 to 12); L04 Proof Techniques slides, plain and marked (slides 7 to 11).
- Rosen §1.7 (counterexamples), §1.8 (existence proofs).

## Related

- [[Direct Proof]] · [[Negating Quantified Statements]] · [[Predicate Logic and Quantifiers]] · [[Primes and Prime Factorization]]
- [[L03 Introduction to Proofs]] · [[L04 Proof Techniques and Divisibility]] · [[Proof Techniques Toolkit]] · [[HW3 Walkthrough]]
