---
type: "concept"
title: "Predicate Logic and Quantifiers"
domain: "Logic, proofs and foundational discrete mathematics (Stevens CS 810-B, Rosen 8th ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
module: 1
rosen: "1.4, 1.5"
tags:
  - "domain/logic-proofs-and-foundational-discrete-mathematics-at-the-gradua"
  - "type/concept"
  - "confidence/evidence-based"
  - "module/1"
  - "topic/predicate-logic"
confidence: "evidence-based"
related:
  - "[[L02 Predicate Logic and Inference]]"
  - "[[L01 Propositional Logic]]"
  - "[[Negating Quantified Statements]]"
  - "[[Propositional Logic]]"
  - "[[Logical Inference]]"
  - "[[HW1 Walkthrough]]"
source_urls:
  - "https://www.mheducation.com/highered/product/discrete-mathematics-applications-rosen/M9781259676512.html"
  - "https://plato.stanford.edu/entries/frege/"
  - "https://plato.stanford.edu/entries/logic-classical/"
---

# Predicate Logic and Quantifiers

**Predicate logic adds variables to propositional logic: a predicate is a statement with blanks, and the quantifiers $\forall$ ("for every") and $\exists$ ("there exists") turn it back into a proposition.** It is the language in which every definition of the course is written ("$x$ is even iff there exists an integer $k$ with $x = 2k$"), so reading and writing it fluently is the precondition for proofs.

> [!definition] Predicates and quantifiers (CS 810-B L01 slide 17; Rosen §1.4)
> A **predicate** $P(x_1, \ldots, x_n)$ becomes a proposition once its arguments are filled in. Over a domain $D$:
> - $\forall x\,P(x)$ is true iff $P(c)$ is true for **every** $c \in D$;
> - $\exists x\,P(x)$ is true iff $P(c)$ is true for **at least one** $c \in D$.
>
> Negation swaps them: $\neg\forall x\,P(x) \equiv \exists x\,\neg P(x)$ and $\neg\exists x\,P(x) \equiv \forall x\,\neg P(x)$.

## Intuition

A universal claim is a promise about everything, so one failure breaks it. An existential claim is a promise about something, so one success proves it. With several quantifiers, read left to right as a game: $\forall$ is your opponent's move, $\exists$ is yours, and later moves may depend on earlier ones. Frege's 1879 *Begriffsschrift* was the first formal system with nested quantifiers like these ([SEP: Frege](https://plato.stanford.edu/entries/frege/)).

## Picture

![[L02-quantifier-game-board.svg]]
*Notice: with $T(x,y)$ = "$x$ is twice as large as $y$", the existential player wins $\forall x\,\exists y$ by answering $y = x/2$ after seeing $x$, but loses $\exists x\,\forall y$ because she must commit before seeing $y$.*

## Translation rules

| English | Logic | Note |
|---|---|---|
| Everyone who is $T$ is $N$ | $\forall x\,(T(x) \to N(x))$ | universal pairs with $\to$ (L01 slide 18) |
| Someone who is $T$ is $N$ | $\exists x\,(T(x) \wedge N(x))$ | existential pairs with $\wedge$ |
| No one who is $T$ is $N$ | $\forall x\,(T(x) \to \neg N(x))$ | equivalently $\neg\exists x\,(T(x) \wedge N(x))$ |
| Every accountant is managed by a businessman | $\forall x\,(A(x) \to \exists y\,(B(y) \wedge M(y,x)))$ | L02 slide 9 |
| Key words for $\forall$ | every, all, each, any | |
| Key words for $\exists$ | some, there is, at least one | |

Argument order matters: $D(\text{you}, \text{water})$ is "you drink water"; $D(\text{water}, \text{you})$ is "water drinks you" (L01 slide 18).

## Worked example

> [!example] Twice as large (HW1 #3 to #8), over the reals
> - $\exists x\,T(x,x)$: something is twice as large as itself (true: $x = 0$).
> - $\forall x\,\exists y\,T(x,y)$: everything is twice as large as something (true: $y = x/2$).
> - $\exists x\,\forall y\,T(x,y)$: something is twice as large as everything (false: each $x$ is twice only $x/2$).
> - $\forall x\,\forall y\,(T(x,y) \vee T(y,x))$: of any two numbers, one is twice the other (false: $x = 1, y = 3$).
>
> The second and third differ only in quantifier order, which is the point of HW1 #8.

> [!example] A definition in symbols
> "$n$ is odd" is $\exists k \in \mathbb{Z}\,(n = 2k + 1)$. "The sum of two odd numbers is even" is
> $$\forall x\,\forall y\,\big(\mathrm{Odd}(x) \wedge \mathrm{Odd}(y) \to \exists z \in \mathbb{Z}\,(x + y = 2z)\big).$$
> The quantifier shape dictates the proof shape: "let $x, y$ be arbitrary odd numbers" for the $\forall$'s, and "there exists $z$, namely..." for the $\exists$. See [[Direct Proof]].

## Non-example

$\forall x\,(T(x) \wedge N(x))$ does not say "everyone who is tired needs a nap"; it says everyone is tired and everyone needs a nap. And $\exists x\,(T(x) \to N(x))$ is almost always true for a silly reason: any non-tired $x$ makes the implication vacuously true.

## Common mistakes

> [!warning] Common mistake: swapping mixed quantifiers
> $\forall x\,\exists y$ and $\exists x\,\forall y$ are different statements. Same-type neighbors ($\forall x\,\forall y$) may be swapped.

> [!warning] Common mistake: wrong connective under the quantifier
> Universal with $\wedge$ or existential with $\to$ is almost always a translation error.

> [!warning] Common mistake: negating without flipping
> $\neg\forall x\,P(x)$ is $\exists x\,\neg P(x)$. The full procedure is in [[Negating Quantified Statements]].

## Where it appears

- [[L01 Propositional Logic]] slides 17 to 20 (first look), [[L02 Predicate Logic and Inference]] (negation, nesting, inference).
- [[HW1 Walkthrough]] (#3 to #8), [[HW2 Walkthrough]] (inference over quantified premises).
- Every later definition: subsets in [[L06 Sets]], one-to-one and onto in [[L07 Functions and Cardinality]], the pumping lemma in [[L24 Regular Languages and the Pumping Lemma]].

> [!exam] On the exam
> The practice midterm's logic question asks you to convert a definition with four nested quantifiers (the pumping-lemma condition) into formal logic and then state its negation, 15 points each. Practice in [[Exam Question Bank]].

## Sources

- CS 810-B L01 slides 17 to 20 and L02 slides 4 to 9, Fall 2026 (plain, marked and short versions); Homework 1 and sample solution; practice midterm question 3.
- Rosen §1.4, §1.5.
- [SEP: Frege](https://plato.stanford.edu/entries/frege/); [SEP: Classical Logic](https://plato.stanford.edu/entries/logic-classical/).
- Canon seed file: `references/canon/004-gottlob-frege-begriffsschrift-1879.md`.

## Related

- [[L02 Predicate Logic and Inference]] · [[Negating Quantified Statements]] · [[Propositional Logic]] · [[Logical Inference]]
- [[Proof by Example and Counterexample]] · [[Direct Proof]] · [[Misconception Catalog]] · [[Notation and Formula Sheet]]
