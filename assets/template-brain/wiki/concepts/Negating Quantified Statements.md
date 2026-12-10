---
type: "concept"
title: "Negating Quantified Statements"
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
  - "topic/quantifiers"
confidence: "evidence-based"
related:
  - "[[Predicate Logic and Quantifiers]]"
  - "[[De Morgan's Laws]]"
  - "[[Conditional Statements]]"
  - "[[L02 Predicate Logic and Inference]]"
  - "[[Proof by Example and Counterexample]]"
  - "[[Pumping Lemma]]"
source_urls:
  - "https://www.mheducation.com/highered/product/discrete-mathematics-applications-rosen/M9781259676512.html"
  - "https://plato.stanford.edu/entries/logic-classical/"
---

# Negating Quantified Statements

**To negate a quantified statement, walk the $\neg$ from left to right: every $\forall$ becomes $\exists$, every $\exists$ becomes $\forall$, and when the $\neg$ reaches the predicate body you finish with the propositional rules.** The result is the precise statement of what a counterexample must look like.

> [!definition] Quantifier negation (De Morgan's laws for quantifiers)
> $$\neg \forall x\, P(x) \equiv \exists x\, \neg P(x) \qquad \neg \exists x\, P(x) \equiv \forall x\, \neg P(x)$$
> For nested quantifiers apply the rule repeatedly: $\neg \forall x\, \exists y\, P(x,y) \equiv \exists x\, \forall y\, \neg P(x,y)$. Then simplify the body: $\neg(A \to B) \equiv A \land \neg B$, $\neg(A \land B) \equiv \neg A \lor \neg B$, $\neg(A \lor B) \equiv \neg A \land \neg B$, $\neg(A \leftrightarrow B) \equiv A \leftrightarrow \neg B$.

## Intuition

"Every marble is red" is false as soon as one marble is not red; "some marble is red" is false only if every marble fails to be red. A $\forall$ claim is a claim about all values, so its failure is witnessed by one value; an $\exists$ claim's failure has to be checked everywhere. With nested quantifiers, the negation reverses who gets to choose: in $\forall x\,\exists y$ the challenger picks $x$ and you answer with $y$; in the negation $\exists x\,\forall y$ the challenger wins with a single $x$ that defeats every $y$.

Translation habit (L01 slide 18): $\forall$ usually pairs with $\to$ ("everyone who is tired needs a nap": $\forall x\,(T(x) \to N(x))$), and $\exists$ with $\land$ ("someone who is tired needs a nap": $\exists x\,(T(x) \land N(x))$). Negation swaps these pairings too.

## Picture

![[L02-negation-staircase-anim.svg]]
*Notice: the $\neg$ steps down one symbol at a time, flipping each quantifier it passes and finally turning $\to$ into $\land$; the quantifier order never changes, only each quantifier's type.*

## Worked example

> [!example] Negation drills (CS 810-B L02, slides 6 and 7)
> | Statement | Negation, simplified |
> |---|---|
> | $\forall x\,(H(x) \to A(x))$ | $\exists x\,(H(x) \land \neg A(x))$ |
> | $\forall x\,\forall y\,(\neg C(x,y) \lor \neg A(x))$ | $\exists x\,\exists y\,(C(x,y) \land A(x))$ |
> | $\exists x\,(H(x) \land \neg A(x))$ | $\forall x\,(\neg H(x) \lor A(x))$, i.e. $\forall x\,(H(x) \to A(x))$ |
> | $\forall x\,\exists y\,(A(x) \leftrightarrow \neg C(x,y))$ | $\exists x\,\forall y\,(A(x) \leftrightarrow C(x,y))$ |
>
> Row 4 uses $\neg(A \leftrightarrow \neg C) \equiv A \leftrightarrow C$.

> [!example] Symbols and English (L02 slides 8 and 9)
> $A(x)$: $x$ is an accountant; $B(x)$: businessman; $M(x,y)$: $x$ manages $y$. "Every accountant is managed by a businessman": $\forall x\,(A(x) \to \exists y\,(B(y) \land M(y,x)))$.
> $$\neg: \quad \exists x\,\big(A(x) \land \forall y\,(\neg B(y) \lor \neg M(y,x))\big)$$
> English: "Some accountant is not managed by any businessman" (everyone who manages them, if anyone, is not a businessman).

## Non-example

$\neg \forall x\, P(x)$ is **not** $\forall x\, \neg P(x)$. "Not every student got an A" does not mean "no student got an A". Also, $\neg \forall x\,\exists y\,P(x,y)$ is not $\forall x\,\exists y\,\neg P(x,y)$: forgetting to flip even one quantifier gives a different statement.

## Procedure

```text
1. Write the statement with explicit parentheses for each quantifier's scope.
2. Put ¬ in front.
3. Move ¬ right past each quantifier, flipping ∀ ↔ ∃.
4. At the body, apply the propositional rules until ¬ sits on single predicates.
5. Translate back into English and sanity-check: does it describe a counterexample?
```

## Common mistakes

> [!warning] Common mistake
> - Flipping the quantifiers but negating the body wrongly, e.g. $\neg(H \to A)$ written as $\neg H \to \neg A$.
> - Changing the **order** of quantifiers: $\exists x\,\forall y$ and $\forall y\,\exists x$ say different things (HW1 problems 4, 5 and 8 with "$x$ is twice as large as $y$").
> - Leaving "$\neg\exists$" in the final answer; simplified means every $\neg$ is on a predicate.

## Where it appears

- L02 slides 4 to 9 ([[L02 Predicate Logic and Inference]]); quantifier basics in [[Predicate Logic and Quantifiers]] and [[L01 Propositional Logic]].
- HW1 problems 3 to 8 translate and compare nested quantifiers ([[HW1 Walkthrough]]).
- Every counterexample in [[Proof by Example and Counterexample]] instantiates a negated $\forall$; the practice midterm asks for "not regular" by negating the [[Pumping Lemma]] statement ([[Practice Midterm Walkthrough]]).

> [!exam] On the exam
> The formal-logic question typically gives a sentence to translate and then asks for its negation in symbols and English. Points go to correct quantifier flips and a simplified body ([[Exam Question Bank]], [[L12 Midterm Review]]).

## Sources

- CS 810-B L02 Predicate Logic and Inference slides, Fall 2026, plain and in-class marked versions (slides 4 to 9); L01 slides 17 to 20.
- CS 810-B practice midterm sample solution, question 3(b).
- Rosen §1.4 (negating quantified expressions), §1.5 (negating nested quantifiers).

## Related

- [[Predicate Logic and Quantifiers]] · [[De Morgan's Laws]] · [[Conditional Statements]] · [[Proof by Example and Counterexample]]
- [[L02 Predicate Logic and Inference]] · [[HW1 Walkthrough]] · [[Misconception Catalog]]
