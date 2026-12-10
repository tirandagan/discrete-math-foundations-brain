---
type: "concept"
title: "Propositional Logic"
domain: "Logic, proofs and foundational discrete mathematics (Stevens CS 810-B, Rosen 8th ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
module: 1
rosen: "1.1, 1.2, 1.3"
tags:
  - "domain/logic-proofs-and-foundational-discrete-mathematics-at-the-gradua"
  - "type/concept"
  - "confidence/evidence-based"
  - "module/1"
  - "topic/propositional-logic"
confidence: "evidence-based"
related:
  - "[[L01 Propositional Logic]]"
  - "[[Truth Tables and Logical Equivalence]]"
  - "[[De Morgan's Laws]]"
  - "[[Conditional Statements]]"
  - "[[Predicate Logic and Quantifiers]]"
  - "[[Logical Inference]]"
source_urls:
  - "https://www.mheducation.com/highered/product/discrete-mathematics-applications-rosen/M9781259676512.html"
  - "https://plato.stanford.edu/entries/logic-propositional/"
  - "https://plato.stanford.edu/entries/boole/"
  - "https://www.gutenberg.org/ebooks/15114"
---

# Propositional Logic

**Propositional logic is the algebra of true-or-false statements: simple propositions $P, Q, R$ joined by five connectives, with truth tables as the final judge of meaning.** It is the bottom layer of everything in this course. Predicates and quantifiers sit on top of it, inference rules manipulate it, and every proof is an argument whose shape is a propositional formula.

> [!definition] Propositions and connectives (Rosen §1.1; CS 810-B L01 slides 7 and 8)
> A **proposition** is a declarative statement that is true or false. Compound propositions are built with
> $$\neg P \quad P \wedge Q \quad P \vee Q \quad P \to Q \quad P \leftrightarrow Q$$
> where $P \vee Q$ is inclusive, $P \to Q$ is false only when $P$ is true and $Q$ is false, and $P \leftrightarrow Q$ is true when $P$ and $Q$ agree. **Precedence**, tightest first: $\neg$, $\wedge$, $\vee$, $\to$, $\leftrightarrow$.

## Intuition

Think of each simple proposition as a switch that is on (true) or off (false). A compound proposition is a circuit; a truth table lists its output for every setting of the switches. Two formulas mean the same thing exactly when their circuits give the same output for every setting. That is why George Boole could treat reasoning as algebra in 1854 ([Gutenberg 15114](https://www.gutenberg.org/ebooks/15114); [SEP: Boole](https://plato.stanford.edu/entries/boole/)).

## Picture

![[L01-connective-truth-heatmap.svg]]
*Notice: each column is one connective's full truth table. Only $P \to Q$ is asymmetric in $P$ and $Q$, and its single false cell is the row $P$ true, $Q$ false.*

## Route map: the sub-concepts

| If you need to... | Go to |
|---|---|
| decide whether two formulas are equivalent, or a formula is a tautology | [[Truth Tables and Logical Equivalence]] |
| negate an "and" or an "or" | [[De Morgan's Laws]] |
| handle converse, inverse, contrapositive, or negate an "if" | [[Conditional Statements]] |
| talk about "every" and "some" | [[Predicate Logic and Quantifiers]] and [[Negating Quantified Statements]] |
| derive new statements from premises | [[Logical Inference]] |

## Worked example

> [!example] Negate and simplify $(P \to Q) \to (P \wedge R \to Q \wedge R)$ (HW1 #2)
> Precedence first: the inner part is $(P \wedge R) \to (Q \wedge R)$. Then apply $\neg(A \to B) \equiv A \wedge \neg B$ twice and De Morgan once:
> $$\begin{aligned}
> \neg\big((P \to Q) \to (P \wedge R \to Q \wedge R)\big) &\equiv (P \to Q) \wedge \neg(P \wedge R \to Q \wedge R) \\
> &\equiv (P \to Q) \wedge (P \wedge R) \wedge \neg(Q \wedge R) \\
> &\equiv (P \to Q) \wedge P \wedge R \wedge (\neg Q \vee \neg R).
> \end{aligned}$$
> Every $\neg$ now applies to a single letter, which is what the instructions require.

> [!example] Translation
> "I'm not ready yet, but if I am, I'll let you know" is $\neg P \wedge (P \to Q)$, and a truth table shows it is equivalent to $\neg P$ (L01 slide 13). "But" is logically "and".

## Non-example

"$x^2 + 2x + 1$" and "How is everyone this afternoon?" are not propositions; neither has a truth value. "$x > 3$" is not a proposition either until $x$ is fixed or quantified; it is a predicate.

## Proof template: equivalence by truth table

```text
Claim: A ≡ B.
1. List the k simple propositions; write all 2^k rows.
2. Add a column for each subformula of A, then for A itself.
3. Do the same for B.
4. Compare the A and B columns row by row.
5. Conclude: "The columns agree on every row, so A ≡ B."
   or: "On the row ___ , A is ___ but B is ___, so A is not equivalent to B."
```

## Common mistakes

> [!warning] Common mistake: reading $P \to Q$ as causation
> $P \to Q$ is true whenever $P$ is false. "If $2 + 2 = 5$, the moon is cheese" is a true proposition.

> [!warning] Common mistake: ignoring precedence
> $P \wedge Q \leftrightarrow R \vee \neg P$ is $(P \wedge Q) \leftrightarrow (R \vee \neg P)$ (HW1 #10).

> [!warning] Common mistake: exclusive "or"
> In logic $P \vee Q$ is true when both are true. If you mean "exactly one", write $(P \vee Q) \wedge \neg(P \wedge Q)$.

See [[Misconception Catalog]] for the full list.

## Where it appears

- [[L01 Propositional Logic]] (introduced), [[L02 Predicate Logic and Inference]] (inference rules), [[L03 Introduction to Proofs]] onward (every proof).
- [[HW1 Walkthrough]] problems 1, 2, 9 and 10.
- Later: set operations mirror the connectives in [[L06 Sets]] ($\cap \leftrightarrow \wedge$, $\cup \leftrightarrow \vee$, complement $\leftrightarrow \neg$).

> [!exam] On the exam
> Midterm question 1 is formal logic. Expect to translate, negate and simplify, or check an equivalence, and show every step: answers without supporting work may get no credit. Practice in [[Exam Question Bank]].

## Sources

- CS 810-B L01 Propositional Logic slides, Fall 2026 (plain, marked and short versions), slides 7 to 16; Homework 1 and sample solution.
- Rosen §1.1 (including "Precedence of Logical Operators"), §1.2, §1.3.
- [SEP: Propositional Logic](https://plato.stanford.edu/entries/logic-propositional/); [SEP: Boole](https://plato.stanford.edu/entries/boole/).
- Canon seed files: `references/canon/002-george-boole-an-investigation-of-the-laws-of-thought-1854.md` and `references/canon/001-kenneth-h-rosen-discrete-mathematics-and-its-applications-8th-ed.md`.

## Related

- [[L01 Propositional Logic]] · [[Truth Tables and Logical Equivalence]] · [[De Morgan's Laws]] · [[Conditional Statements]]
- [[Predicate Logic and Quantifiers]] · [[Logical Inference]] · [[Notation and Formula Sheet]] · [[Course Map]]
