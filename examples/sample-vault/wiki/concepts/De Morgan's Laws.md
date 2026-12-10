---
type: "concept"
title: "De Morgan's Laws"
domain: "Logic, proofs and foundational discrete mathematics (Stevens CS 810-B, Rosen 8th ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
module: 1
rosen: "1.3, 1.4"
tags:
  - "domain/logic-proofs-and-foundational-discrete-mathematics-at-the-gradua"
  - "type/concept"
  - "confidence/evidence-based"
  - "module/1"
  - "topic/negation"
confidence: "evidence-based"
related:
  - "[[Truth Tables and Logical Equivalence]]"
  - "[[Negating Quantified Statements]]"
  - "[[Conditional Statements]]"
  - "[[Propositional Logic]]"
  - "[[L01 Propositional Logic]]"
  - "[[HW1 Walkthrough]]"
source_urls:
  - "https://www.mheducation.com/highered/product/discrete-mathematics-applications-rosen/M9781259676512.html"
  - "https://mathshistory.st-andrews.ac.uk/Biographies/De_Morgan/"
---

# De Morgan's Laws

**Negation distributes over "and" and "or", but flips one into the other: $\neg(P \land Q) \equiv \neg P \lor \neg Q$ and $\neg(P \lor Q) \equiv \neg P \land \neg Q$.** They are the engine of every "simplify the negation" question in this course, and their quantifier version swaps $\forall$ and $\exists$.

> [!definition] De Morgan's laws
> $$\neg(P \land Q) \equiv \neg P \lor \neg Q \qquad\qquad \neg(P \lor Q) \equiv \neg P \land \neg Q$$
> Quantifier form (L02 slide 5): $\neg \forall x\, R(x) \equiv \exists x\, \neg R(x)$ and $\neg \exists x\, R(x) \equiv \forall x\, \neg R(x)$.
> Companion rules used alongside them: $\neg\neg P \equiv P$, $\neg(P \to Q) \equiv P \land \neg Q$, $\neg(P \leftrightarrow Q) \equiv P \leftrightarrow \neg Q$.

The laws are named for Augustus De Morgan, whose *Formal Logic* (1847) helped push logic toward algebra ([MacTutor biography](https://mathshistory.st-andrews.ac.uk/Biographies/De_Morgan/)).

## Intuition

"Not (hot and sunny)" means at least one of them fails: not hot, or not sunny. "Not (hot or sunny)" means both fail. A quantifier is a giant "and" ($\forall$) or "or" ($\exists$) over the domain, so the same flip turns "not everything is red" into "something is not red".

## Picture

![[L01-de-morgan-venn-anim.svg]]
*Notice: the shaded region outside $P \cup Q$ is exactly the overlap of "outside $P$" and "outside $Q$"; the second frame shows that outside $P \cap Q$ is the union of the two outsides.*

## Worked example

> [!example] Push the negation all the way in (L02 slide 4)
> Negate $(P \lor \neg Q) \land (Q \lor R)$:
> $$\neg\big[(P \lor \neg Q) \land (Q \lor R)\big] \equiv \neg(P \lor \neg Q) \lor \neg(Q \lor R) \equiv (\neg P \land Q) \lor (\neg Q \land \neg R).$$
> Each step applies one law to the outermost connective under the $\neg$, and $\neg\neg Q$ collapses to $Q$.

> [!example] HW1 problem 1 style
> $\neg(\neg P \land (Q \lor R)) \equiv P \lor \neg(Q \lor R) \equiv P \lor (\neg Q \land \neg R)$. Now every $\neg$ sits on a single letter, which is what "simplified" means in this course.

> [!example] A conditional inside (HW1 problem 2 shape)
> $\neg\big[(P \to Q) \to (P \land R \to Q \land R)\big] \equiv (P \to Q) \land \neg(P \land R \to Q \land R) \equiv (P \to Q) \land P \land R \land (\neg Q \lor \neg R)$.
> Precedence first: $P \land R \to Q \land R$ is $(P \land R) \to (Q \land R)$. Then $\neg(A \to B) \equiv A \land \neg B$, then De Morgan on $\neg(Q \land R)$.

## Non-example

$\neg(P \land Q) \not\equiv \neg P \land \neg Q$. On the row $P = T$, $Q = F$ the left side is true and the right side is false. "Distribute the not and keep the connective" is the classic error.

## Procedure

```text
To simplify ¬( formula ):
1. Parse by precedence (¬, ∧, ∨, →, ↔) and add parentheses.
2. Look at the main connective under the ¬:
     ∧ → ∨ of negations      ∨ → ∧ of negations
     →  : ¬(A → B) ≡ A ∧ ¬B   ↔ : ¬(A ↔ B) ≡ A ↔ ¬B
     ∀x → ∃x ¬               ∃x → ∀x ¬
     ¬¬A ≡ A
3. Recurse on every remaining ¬( ... ) until each ¬ applies to one letter or one predicate.
4. Show each line; one law per line.
```

## Common mistakes

> [!warning] Common mistake
> - Forgetting to **swap** $\land$ and $\lor$ (or $\forall$ and $\exists$).
> - Negating an implication into another implication, e.g. writing $\neg(P \to Q)$ as $\neg P \to \neg Q$. The correct form is $P \land \neg Q$.
> - Stopping early, leaving $\neg(Q \lor R)$ in the answer: HW1 explicitly asks that each $\neg$ apply to a single proposition.
> - Skipping lines; graders want to see the work.

## Where it appears

- [[L01 Propositional Logic]] slides 14 to 16 (truth-table proofs of both laws and the negated conditional).
- L02 slides 4 and 5 (review and quantifier version), see [[Negating Quantified Statements]] and [[L02 Predicate Logic and Inference]].
- HW1 problems 1 and 2 ([[HW1 Walkthrough]]); later, set complements in [[Sets]] obey the same laws.

> [!exam] On the exam
> The formal-logic question on the midterm often asks for a negation in symbols and in English ([[L12 Midterm Review]], [[Exam Question Bank]]). Write each step and end with negations on single predicates.

## Sources

- CS 810-B L01 Propositional Logic slides, Fall 2026, plain and marked (slides 14 to 16); L02 Predicate Logic and Inference slides (slides 4 and 5).
- CS 810-B Homework 1 sample solution, problems 1 and 2.
- Rosen §1.3 (De Morgan's laws and the table of logical equivalences), §1.4 (negating quantified expressions).

## Related

- [[Truth Tables and Logical Equivalence]] · [[Negating Quantified Statements]] · [[Conditional Statements]] · [[Propositional Logic]]
- [[L01 Propositional Logic]] · [[HW1 Walkthrough]] · [[Misconception Catalog]]
