---
type: "concept"
title: "Truth Tables and Logical Equivalence"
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
  - "topic/truth-tables"
confidence: "evidence-based"
related:
  - "[[Propositional Logic]]"
  - "[[De Morgan's Laws]]"
  - "[[Conditional Statements]]"
  - "[[L01 Propositional Logic]]"
  - "[[HW1 Walkthrough]]"
  - "[[Notation and Formula Sheet]]"
source_urls:
  - "https://www.mheducation.com/highered/product/discrete-mathematics-applications-rosen/M9781259676512.html"
  - "https://plato.stanford.edu/entries/logic-propositional/"
---

# Truth Tables and Logical Equivalence

**A truth table lists the value of a compound proposition for every assignment of true/false to its simple propositions, and two propositions are logically equivalent exactly when their final columns agree on every row.** It is the brute-force, always-correct way to settle "are these the same?" in [[Propositional Logic]].

> [!definition] Truth table, equivalence, tautology, contradiction
> - A **truth table** evaluates a compound proposition for all $2^n$ combinations of truth values of its $n$ simple propositions.
> - $A \equiv B$ (**logically equivalent**) iff $A$ and $B$ have the same truth value on every row; equivalently, $A \leftrightarrow B$ is a tautology.
> - A **tautology** is always true (e.g. $P \lor \neg P$); a **contradiction** is always false (e.g. $P \land \neg P$).

## Intuition

A compound proposition is a little Boolean function. With two variables there are only four inputs, with three there are eight, so you can check every case by hand. Equivalence is then just "same function". The connectives themselves are defined by their tables: $\neg P$ flips; $P \land Q$ is true only on the TT row; $P \lor Q$ is false only on the FF row; $P \to Q$ is false only when $P$ is true and $Q$ false; $P \leftrightarrow Q$ is true when the two agree.

**Precedence** decides how to read an unparenthesized formula (Rosen §1.1, and the HW1 notes): $\neg$ binds tightest, then $\land$, then $\lor$, then $\to$, then $\leftrightarrow$. So $P \land R \to Q \land R$ means $(P \land R) \to (Q \land R)$, and $P \land Q \leftrightarrow R \lor \neg P$ means $(P \land Q) \leftrightarrow (R \lor \neg P)$.

## Picture

![[L01-connective-truth-heatmap.svg]]
*Notice: each connective is false in a characteristic set of rows; $\to$ has a single false cell (T, F), which is why "if P then Q" is equivalent to $\neg P \lor Q$.*

## Worked example

> [!example] "I'm not ready yet, but if I am, I'll let you know" (CS 810-B L01, slides 12 and 13)
> Let $P$ = "I am ready", $Q$ = "I let you know". The sentence is $\neg P \land (P \to Q)$ ("but" is a conjunction).
>
> | $P$ | $Q$ | $\neg P$ | $P \to Q$ | $\neg P \land (P \to Q)$ |
> |---|---|---|---|---|
> | T | T | F | T | F |
> | T | F | F | F | F |
> | F | T | T | T | T |
> | F | F | T | T | T |
>
> The last column equals the $\neg P$ column, so $\neg P \land (P \to Q) \equiv \neg P$: the promise adds no information once you know I'm not ready.

> [!example] HW1 problem 10 pattern: build helper columns
> To compare $P \land Q \leftrightarrow R \lor \neg P$ with $P \land (Q \leftrightarrow R)$, first parse by precedence, then add one column per subformula ($A = P\land Q$, $B = \neg P$, $C = R \lor B$, $A \leftrightarrow C$; then $D = Q \leftrightarrow R$, $P \land D$). The two final columns match on all 8 rows, so the formulas are equivalent. Full write-up in [[HW1 Walkthrough]].

## Non-example

$(P \to Q) \to R$ and $P \to (Q \to R)$ are **not** equivalent (HW1 problem 9): on the row $P = F$, $Q$ anything, $R = F$, the first is $T \to F = F$ while the second is $F \to (\dots) = T$. One disagreeing row is enough. Implication is not associative, so parentheses matter.

## Proof template

```text
Claim: A ≡ B (or: A and B are not equivalent).
1. List the simple propositions: P, Q, (R).  Rows needed: 2^n.
2. Parse each formula by precedence (¬, ∧, ∨, →, ↔); add parentheses.
3. Add one helper column per subformula, innermost first.
4. Compute the final columns for A and B.
5. If all rows match: "Since the columns for A and B agree on every row, A ≡ B."
   Otherwise: "On the row P = __, Q = __, R = __, A is __ but B is __, so they are not equivalent."
```

## Common mistakes

> [!warning] Common mistake
> - **Ignoring precedence.** Reading $P \land R \to Q \land R$ as $P \land (R \to Q) \land R$ changes the formula. Insert parentheses before building the table.
> - **Getting the conditional backwards.** $F \to F$ and $F \to T$ are both **true** (vacuous truth).
> - **Missing rows.** Three variables need 8 rows; use the standard TTTT FFFF / TTFF TTFF / TFTF TFTF ordering.
> - **Stopping at "they look similar."** Equivalence needs every row; non-equivalence needs one named row.

## Where it appears

- [[L01 Propositional Logic]] slides 11 to 16 (definition, De Morgan tables, negating conditionals).
- HW1 problems 9 and 10, see [[HW1 Walkthrough]].
- Equivalences proved by tables are the algebra behind [[De Morgan's Laws]], [[Conditional Statements]] and the negation rules in [[Negating Quantified Statements]].

> [!exam] On the exam
> Midterm question 1 is formal logic ([[L12 Midterm Review]]). A truth table is the safe way to justify an equivalence claim, and answers without supporting work may get no credit. Practice with [[Exam Question Bank]].

## Sources

- CS 810-B L01 Propositional Logic slides, Fall 2026, plain and in-class marked versions (slides 11 to 16).
- CS 810-B Homework 1 and its instructor sample solution (problems 9 and 10, precedence notes).
- Rosen §1.1 (truth tables, precedence of logical operators), §1.3 (propositional equivalences).

## Related

- [[Propositional Logic]] · [[De Morgan's Laws]] · [[Conditional Statements]]
- [[L01 Propositional Logic]] · [[HW1 Walkthrough]] · [[Notation and Formula Sheet]] · [[Misconception Catalog]]
