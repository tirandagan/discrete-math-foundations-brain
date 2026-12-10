---
type: "concept"
title: "Conditional Statements"
domain: "Logic, proofs and foundational discrete mathematics (Stevens CS 810-B, Rosen 8th ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
module: 1
rosen: "1.1, 1.3"
tags:
  - "domain/logic-proofs-and-foundational-discrete-mathematics-at-the-gradua"
  - "type/concept"
  - "confidence/evidence-based"
  - "module/1"
  - "topic/conditionals"
confidence: "evidence-based"
related:
  - "[[Truth Tables and Logical Equivalence]]"
  - "[[De Morgan's Laws]]"
  - "[[Proof by Contrapositive]]"
  - "[[Proving If and Only If]]"
  - "[[Direct Proof]]"
  - "[[L01 Propositional Logic]]"
source_urls:
  - "https://www.mheducation.com/highered/product/discrete-mathematics-applications-rosen/M9781259676512.html"
---

# Conditional Statements

**The conditional $P \to Q$ ("if $P$ then $Q$") is false in exactly one situation, $P$ true and $Q$ false; its contrapositive $\neg Q \to \neg P$ says the same thing, while its converse $Q \to P$ and inverse $\neg P \to \neg Q$ do not.** Almost every theorem in the course has this shape, so knowing its four relatives decides which proof technique is legal.

> [!definition] Conditional, biconditional and the four relatives
> - $P \to Q$ is false only when $P = T$ and $Q = F$. $P$ is the **hypothesis** (premise), $Q$ the **conclusion**. $P \to Q \equiv \neg P \lor Q$.
> - **Converse** $Q \to P$; **inverse** $\neg P \to \neg Q$; **contrapositive** $\neg Q \to \neg P$.
> - $P \to Q \equiv \neg Q \to \neg P$, and converse $\equiv$ inverse; but $P \to Q \not\equiv Q \to P$.
> - **Negation:** $\neg(P \to Q) \equiv P \land \neg Q$ (L01 slide 16).
> - **Biconditional** $P \leftrightarrow Q$ ("iff") is true when $P$ and $Q$ agree; $P \leftrightarrow Q \equiv (P \to Q) \land (Q \to P)$, and $\neg(P \leftrightarrow Q) \equiv P \leftrightarrow \neg Q$.

## Intuition

Think of $P \to Q$ as a promise: "If it is a hot day, I will go to the beach." The only way to break the promise is a hot day with no beach. On a cold day the promise is not tested, so it counts as kept (vacuously true). The contrapositive is the same promise read backwards: "no beach, so it was not hot."

English hides conditionals in many words: "$Q$ if $P$", "$P$ only if $Q$", "$Q$ whenever $P$", "$P$ is sufficient for $Q$", "$Q$ is necessary for $P$" all mean $P \to Q$. "$P$ unless $Q$" is usually read as $\neg Q \to P$.

## Picture

![[L01-conditional-square.svg]]
*Notice: the diagonals connect equivalent statements (conditional with contrapositive, converse with inverse), while the sides connect statements that are not equivalent; the negation $P \land \neg Q$ sits outside the square because it is not a conditional at all.*

## Worked example

> [!example] Negating a conditional (L01 slide 16)
> | $P$ | $Q$ | $P \to Q$ | $\neg(P \to Q)$ | $P \land \neg Q$ |
> |---|---|---|---|---|
> | T | T | T | F | F |
> | T | F | F | T | T |
> | F | T | T | F | F |
> | F | F | T | F | F |
>
> The last two columns agree, so $\neg(P \to Q) \equiv P \land \neg Q$. In words, the negation of "if it is hot, I go to the beach" is "it is hot and I do not go to the beach".

> [!example] Translating English (L01 slides 9 and 10)
> "Socrates is a man, and if Socrates is a man, he is mortal" is $P \land (P \to Q)$. "$f(x) > 0$ if $x$ is even and $f(x) \le 0$ otherwise", with $P$ = "$f(x) > 0$" and $Q$ = "$x$ is even", is $(Q \to P) \land (\neg Q \to \neg P)$, which is equivalent to $P \leftrightarrow Q$.

## Non-example

"All squares are rectangles, therefore all rectangles are squares" moves from $P \to Q$ to its converse $Q \to P$ (L02 short deck, logical fallacies). Likewise, from $P \to Q$ and $\neg P$ you cannot conclude $\neg Q$ (that is the inverse, also a fallacy).

## Template: choosing the form to prove

```text
Claim: if P, then Q.
Direct:          Suppose P. ... Therefore Q.
Contrapositive:  We prove the contrapositive: if ¬Q then ¬P. Suppose ¬Q. ... Therefore ¬P.
Contradiction:   Suppose P and ¬Q. ... This is a contradiction, so P → Q.
Iff (P ↔ Q):     (→) Suppose P ... so Q.   (←) Suppose Q ... so P.
```

## Common mistakes

> [!warning] Common mistake
> - Proving the **converse** instead of the claim, especially in iff problems where you must do both directions.
> - Writing $\neg(P \to Q)$ as $\neg P \to \neg Q$ (that is the inverse, not the negation).
> - Treating $P \to Q$ as false when $P$ is false; it is true.
> - Misreading precedence: $P \land R \to Q \land R$ means $(P \land R) \to (Q \land R)$.

## Where it appears

- [[L01 Propositional Logic]] slides 8 to 16; transposition (contrapositive) as an inference rule in [[L02 Predicate Logic and Inference]].
- Direct proofs of $P \to Q$ in [[L03 Introduction to Proofs]]; contrapositive and iff proofs in [[L05 Indirect Proofs]].
- HW1 problem 2 negates a nested conditional ([[HW1 Walkthrough]]).

> [!exam] On the exam
> Expect to negate a conditional (answer: a conjunction) and to pick between direct proof and [[Proof by Contrapositive]] on the non-induction proof question. See [[Exam Question Bank]].

## Sources

- CS 810-B L01 Propositional Logic slides, Fall 2026, plain and marked (slides 8 to 16); L02 short deck (logical fallacies); L05 Indirect Proofs slides 10 to 15.
- Rosen §1.1 (conditional statements, converse, contrapositive, inverse, biconditionals), §1.3 (equivalences involving conditionals).

## Related

- [[Truth Tables and Logical Equivalence]] · [[De Morgan's Laws]] · [[Proof by Contrapositive]] · [[Proving If and Only If]] · [[Direct Proof]]
- [[L01 Propositional Logic]] · [[L05 Indirect Proofs]] · [[Proof Techniques Toolkit]]
