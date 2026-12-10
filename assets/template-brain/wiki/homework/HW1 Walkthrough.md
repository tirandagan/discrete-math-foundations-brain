---
type: "homework"
title: "HW1 Walkthrough"
domain: "Logic, proofs and foundational discrete mathematics (Stevens CS 810-B, Rosen 8th ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
rosen: "1.1, 1.3, 1.4, 1.5"
tags:
  - "domain/logic-proofs-and-foundational-discrete-mathematics-at-the-gradua"
  - "type/homework"
  - "confidence/evidence-based"
  - "module/1"
  - "topic/formal-logic"
confidence: "evidence-based"
related:
  - "[[Homework Hub]]"
  - "[[L01 Propositional Logic]]"
  - "[[L02 Predicate Logic and Inference]]"
  - "[[De Morgan's Laws]]"
  - "[[Truth Tables and Logical Equivalence]]"
  - "[[Predicate Logic and Quantifiers]]"
  - "[[Grader Insights]]"
  - "[[HW2 Walkthrough]]"
source_urls:
  - "https://www.mheducation.com/highered/product/discrete-mathematics-applications-rosen/M9781259676512.html"
  - "https://plato.stanford.edu/entries/logic-propositional/"
---

# HW1 Walkthrough

**HW1 is the formal-logic warm-up: push negations inward, translate quantifiers into English, and settle equivalence questions with truth tables.** Due 09/09/2026, it asks for **5 of 10** problems at 1 point each (attempting more never earns more than 5). Every skill here comes back as midterm question type 1, formal logic; see [[Exam Intelligence]].

> [!abstract] At a glance
> - Q1 and Q2: negation and simplification with [[De Morgan's Laws]] and the [[Conditional Statements|conditional rewrite]] $A \to B \equiv \neg A \lor B$.
> - Q3 to Q8: reading nested quantifiers over the predicate $T(x,y)$, "$x$ is twice as large as $y$" ([[Predicate Logic and Quantifiers]]).
> - Q9 and Q10: equivalence by truth table ([[Truth Tables and Logical Equivalence]]).
> - Lectures: [[L01 Propositional Logic]], [[L02 Predicate Logic and Inference]]. Rosen §1.1, §1.3, §1.4, §1.5.
> - Slips found: the official Q2 answer is correct but stops short of the fact that it is a contradiction ($\equiv F$); the official Q8 remark about "even numbers" only works if $y$ may be any integer. Q10's table checks out.
> - Includes a comparison with an anonymous student submission (Student A).

![[HW1-truth-table-heatmap.svg]]
*Notice: in Q9 the two amber rows are enough to kill equivalence, while in Q10 the two shaded columns agree on all eight rows; the dashed column shows what happens when the precedence note is ignored.*

---

## Q1. Negate $\neg P \land (Q \lor R)$

**Restated.** Write $\neg(\neg P \land (Q \lor R))$ so that every $\neg$ sits directly on a single letter.

**Concepts.** [[De Morgan's Laws]], double negation ([[Propositional Logic]]).

**Strategy.** Apply De Morgan once at the top, then once more inside, then cancel $\neg\neg$.

**Worked solution.**
$$
\begin{aligned}
\neg\big(\neg P \land (Q \lor R)\big) &\equiv \neg\neg P \lor \neg(Q \lor R) && \text{De Morgan}\\
&\equiv P \lor \neg(Q \lor R) && \text{double negation}\\
&\equiv P \lor (\neg Q \land \neg R) && \text{De Morgan}
\end{aligned}
$$

**Grader's eye.** Homework scores 1 point per problem; the handout says to "show your work," so a bare final answer is risky. The point is earned by the chain of equivalences ending in a formula where each $\neg$ touches one letter. Naming the law on each line is not required by the sample solution but costs nothing.

> [!warning] Common mistakes
> - Flipping $\land$ to $\lor$ but forgetting to negate the pieces: $P \lor (Q \lor R)$.
> - Negating the inner disjunction as $\neg Q \lor \neg R$ (De Morgan flips the connective too).

> [!question]- Exam twin: negate $(P \lor \neg Q) \land \neg R$ and simplify.
> **Answer.** $\neg((P \lor \neg Q) \land \neg R) \equiv \neg(P \lor \neg Q) \lor R \equiv (\neg P \land Q) \lor R$.

---

## Q2. Negate $(P \to Q) \to (P \land R \to Q \land R)$

**Restated.** Negate and simplify, reading the right side as $(P \land R) \to (Q \land R)$.

**Concepts.** [[Conditional Statements]] (negation of an implication: $\neg(A \to B) \equiv A \land \neg B$), [[De Morgan's Laws]].

**Strategy.** Use $\neg(A \to B) \equiv A \land \neg B$ twice, then De Morgan on $\neg(Q \land R)$. Optionally keep going: the result is a contradiction.

**Worked solution (official route).**
$$
\begin{aligned}
\neg\big((P \to Q) \to (P \land R \to Q \land R)\big) &\equiv (P \to Q) \land \neg(P \land R \to Q \land R)\\
&\equiv (P \to Q) \land (P \land R) \land \neg(Q \land R)\\
&\equiv (P \to Q) \land P \land R \land (\neg Q \lor \neg R)
\end{aligned}
$$

**Going further.** The original formula is a tautology (if $P$ implies $Q$, then adding the same conjunct $R$ to both sides preserves the implication), so its negation must be a contradiction. Algebraically: $P \land (P \to Q) \equiv P \land Q$, so the formula becomes $P \land Q \land R \land (\neg Q \lor \neg R)$. Distribute: $(P \land Q \land R \land \neg Q) \lor (P \land Q \land R \land \neg R) \equiv F \lor F \equiv F$.

> [!note] Slip check on the official solution
> The official answer stops at $(P \to Q) \land P \land R \land (\neg Q \lor \neg R)$. That meets the letter of the instruction (no $\neg$ applies to a compound formula) and it is **correct**, but it is not the simplest form: it is equivalent to $F$. We brute-forced all 8 rows to confirm the original is a tautology and the official negation is false in every row. Either answer should earn the point; writing "$\equiv F$, since the original is a tautology" shows the deeper understanding.

**Grader's eye.** The negated-implication rule is the whole idea. A typical deduction would be for writing $\neg(A \to B) \equiv \neg A \to \neg B$, which is wrong.

> [!warning] Common mistakes
> - $\neg(A \to B) \equiv \neg A \to \neg B$ (false: try $A = F$, $B = T$).
> - Dropping the precedence note and parsing $P \land (R \to Q) \land R$.

> [!question]- Exam twin: negate $(P \to Q) \to (\neg Q \to \neg P)$ and simplify fully.
> **Answer.** $(P \to Q) \land \neg Q \land \neg\neg P \equiv (P \to Q) \land \neg Q \land P$. Since $P \land (P \to Q) \equiv P \land Q$, this is $P \land Q \land \neg Q \equiv F$: the original (the contrapositive law) is a tautology.

---

## Q3 to Q7. Translate quantified formulas, with $T(x,y)$: "$x$ is twice as large as $y$" ($x = 2y$)

**Concepts.** [[Predicate Logic and Quantifiers]]; quantifier order ([[L02 Predicate Logic and Inference]]).

**Strategy.** Read left to right; each $\forall$ is "every", each $\exists$ is "some", and a later variable may depend on earlier ones. Then sanity-check with numbers.

| # | Formula | Official-style English | Truth over $\mathbb{R}$ (not asked, but a good check) |
|---|---|---|---|
| Q3 | $\exists x\, T(x,x)$ | Something is twice as large as itself. | True: $x = 0$. False over positive numbers. |
| Q4 | $\exists x\, \forall y\, T(x,y)$ | Something is twice as large as everything. | False: $x = 2y_1 = 2y_2$ forces $y_1 = y_2$. |
| Q5 | $\forall x\, \exists y\, T(x,y)$ | Everything is twice as large as something. | True: $y = x/2$. |
| Q6 | $\forall x\, \forall y\, (T(x,y) \lor T(y,x))$ | For any $x$ and $y$, one is twice the other. | False: $x = 4$, $y = 5$. |
| Q7 | $\forall x\, \forall y\, \exists z\, (T(z,x) \land T(z,y))$ | For any $x$ and $y$, some $z$ is twice $x$ and also twice $y$. | False when $x \ne y$. |

**Grader's eye.** The point is about faithfulness: "twice as large", the right quantifier order, and the right scope. Paraphrases that change the predicate ("larger than") or the quantifier pattern ("every number has some number...", which is $\forall\exists$, for a $\forall\forall$ formula) lose the point.

> [!warning] Common mistakes
> - Swapping "for every $y$ there is an $x$" with "there is an $x$ for every $y$" (Q4 vs Q5).
> - Weakening the predicate to "bigger than".
> - Reading Q6 as "each number has a partner it is twice or half of" ($\forall x\,\exists y$), which is a different claim.

> [!question]- Exam twin: with $L(x,y)$ = "$x$ loves $y$", translate $\exists y\, \forall x\, L(x,y)$ and $\forall x\, \exists y\, L(x,y)$.
> **Answer.** "Someone is loved by everyone" and "everyone loves someone". The first implies the second, not conversely.

---

## Q8. Why Q4 and Q5 are not equivalent

**Worked solution.** Over the real numbers, Q5 is true (every $x$ is twice $x/2$) while Q4 is false (no single number is twice two different numbers). Since one is true and the other false in the same domain, they cannot be equivalent. The official answer says the same and adds that each number is twice exactly one number.

> [!note] Slip check on the official solution
> The official answer says Q5 is true "for all real (and even) numbers". If **both** variables range over the even integers, Q5 fails: $x = 2$ would need $y = 1$, which is not even. The hint's intent is clearly "every even number is twice some integer", i.e. $x$ even and $y$ any integer. Over the reals the argument is airtight; use that.

**Exam twin.** See Q3 to Q7 twin; on an exam, give one concrete domain where one statement is true and the other false.

---

## Q9. Are $(P \to Q) \to R$ and $P \to (Q \to R)$ equivalent?

**Concepts.** [[Truth Tables and Logical Equivalence]], [[Conditional Statements]].

**Strategy.** Eight rows, one helper column for each inner implication. To show **non**-equivalence, a single disagreeing row suffices, but the instruction says "use a truth table", so show all rows.

**Worked solution.** The full table appears in the infographic above. The formulas differ in rows $(P,Q,R) = (F,T,F)$ and $(F,F,F)$: there $P \to Q$ is true, so $(P \to Q) \to R$ is $F$, while $P \to (Q \to R)$ is $T$ because its antecedent $P$ is false. **Not equivalent.** (Note: $P \to (Q \to R) \equiv (P \land Q) \to R$, the exportation law; the parenthesization matters.)

> [!question]- Exam twin: are $(P \lor Q) \to R$ and $(P \to R) \land (Q \to R)$ equivalent?
> **Answer.** Yes. Both are false exactly when $R$ is false and at least one of $P, Q$ is true; a full 8-row table confirms.

---

## Q10. Are $(P \land Q) \leftrightarrow (R \lor \neg P)$ and $P \land (Q \leftrightarrow R)$ equivalent?

**Strategy.** Build helper columns $A = P \land Q$, $B = \neg P$, $C = R \lor B$, then $A \leftrightarrow C$; separately $D = Q \leftrightarrow R$ and $P \land D$.

**Worked solution.** When $P$ is false, $A = F$ and $C = T$, so the left side is $F$; the right side $P \land D$ is also $F$. When $P$ is true, $A = Q$ and $C = R$, so the left side is $Q \leftrightarrow R$, which is exactly the right side. **Equivalent.** (This case split is a slicker proof than the table, but the problem asks for a table.)

> [!note] Table-label check
> The official table labels its helper columns $A = P \land Q$, $B = \neg P$, $C = R \lor B$ (that is, $R \lor \neg P$), final column $A \leftrightarrow C$; and $D = Q \leftrightarrow R$, final $P \land D$. We checked every entry against a brute-force evaluation: the labels are consistent and every entry is right. The only quirk is the mixed notation "$R \lor B$", which reuses a column letter inside a formula; harmless, but write $R \lor \neg P$ on an exam.

> [!warning] Common mistakes
> - Ignoring the precedence note and computing $((P \land Q) \leftrightarrow R) \lor \neg P$. That column is $T$ in every $P = F$ row and flips the verdict to "not equivalent" (see the dashed column in the infographic).

> [!question]- Exam twin: are $P \to (Q \leftrightarrow R)$ and $(P \to Q) \leftrightarrow (P \to R)$ equivalent?
> **Answer.** Yes. If $P$ is false both sides are $T$; if $P$ is true both reduce to $Q \leftrightarrow R$.

---

## Anonymous student submission (Student A)

Three pages of handwritten work. Student A attempted **all ten** problems (the handout requires only five and asks students to mark which five to grade; no such marking is visible).

**Q1.** Student A wrote $\neg\{\neg P \land (Q \lor R)\}$, noted the rule $\neg(A \land B) \equiv \neg A \lor \neg B$ in the margin, then $\neg\neg P \lor \neg(Q \lor R) \equiv P \lor (\neg Q \land \neg R)$. **Matches the official answer.**

**Q2.** Student A first rewrote the formula without arrows, $(\neg P \lor Q) \to \neg(P \land R) \lor (Q \land R)$, then $\neg(\neg P \lor Q) \lor (\neg P \lor \neg R) \lor (Q \land R)$, then negated the whole disjunction: $\neg(P \land \neg Q) \land \neg(\neg P \lor \neg R) \land \neg(Q \land R)$, i.e. $(\neg P \lor Q) \land (P \land R) \land (\neg Q \lor \neg R)$. Distributing gave $(P \land \neg P) \lor (P \land Q)$ and $(R \land \neg Q) \lor (R \land \neg R)$, with the $P \land \neg P$ and $R \land \neg R$ terms crossed out as $F$, leaving $P \land Q \land R \land \neg Q$, and finally **$P \land R \land F = F$**, double-underlined.
- *Is it right?* **Yes.** The original is a tautology, so its negation is a contradiction; Student A's answer is more fully simplified than the official one. One presentation weakness: the distribution line mixes two distributions without parentheses around each factor, so a strict grader could ask for one more line.

**Q3 to Q7.** Student A annotated each translation with a circled T or F (truth values were not requested; these circles are in the same dark ink as the handwriting, so they look like the student's own notes, not grader marks).
- Q3: "There exists an $x$ where $x = 2x$", circled F. Translation fine; the F is debatable, since $x = 0$ satisfies $x = 2x$ over the integers or reals.
- Q4: "There is an $x$ that is larger than every $y$", circled F. **Translation drift**: "larger than" is not "twice as large as". Under a strict reading this loses the point.
- Q5: three phrasings, the clearest being "for all numbers $x$ there is a number $y$ such that $x = 2y$", circled T. Correct.
- Q6: "Every number $x$ has a number $y$ it is twice as large or half as large", then (after a crossed-out phrase) a check that the claim "must satisfy for every $x, y$" with the counterexample $x = 4, y = 5$. The first sentence is a $\forall x\,\exists y$ reading of a $\forall x\,\forall y$ formula; the follow-up shows the student knew both variables are universal. Mixed.
- Q7: "For every $(x, y)$ there is a value $z$ that is both twice $x$ and twice $y$" (FALSE, e.g. $x = 4, y = 5$). Correct translation.

**Q8.** Student A argued that in Q4 one number would have to be twice every number (impossible) while in Q5 every number has a half (true). The core reason matches the official answer. The added claim that "the predicate is reversed in the variables" is inaccurate: both formulas use $T(x,y)$; only the quantifier order changes.

**Q9.** Full 8-row table with helper columns $P \to Q$ and $Q \to R$; the result columns match the official table (one entry in row $F,T,F$ appears overwritten from T to F, which is the correct value). The rows $F,T,F$ and $F,F,F$ carry **circled X marks in blue ink** beside both result columns, and the columns are joined by a "$\not\equiv$" sign. Those are exactly the two disagreeing rows. Whether the blue circles are the student's highlighting or a grader's mark cannot be told from the page; no score or comment is legible.

**Q10.** Here Student A made a real error. The column headed "$(P \land Q) \leftrightarrow R$" and the next column combine to $((P \land Q) \leftrightarrow R) \lor \neg P$: the values are $T,F,F,T,T,T,T,T$. The correct left side $(P \land Q) \leftrightarrow (R \lor \neg P)$ is $T,F,F,T,F,F,F,F$. Because of this **precedence misparse**, Student A concluded "not equivalent", the opposite of the official (and correct) answer. The $P \land (Q \leftrightarrow R)$ column itself is right. The handout explicitly warned about this parse, which makes it the most instructive mistake on the page.

> [!tip] What to learn from Student A
> Simplify all the way (Q2 was better than the sample), keep the predicate's exact wording (Q4), match the English quantifier pattern to the formula (Q6), and **re-read precedence notes before building a table** (Q10).

## Sources

- CS 810-B HW1 handout and HW1 sample solution, Fall 2026.
- Anonymous student submission (three handwritten pages), used with identifying details removed.
- Rosen §1.1 (propositional logic), §1.3 (equivalences), §1.4 to §1.5 (predicates, nested quantifiers).
- Truth tables brute-forced in Python for Q2, Q9, Q10.

## Related

[[Homework Hub]] · [[HW2 Walkthrough]] · [[Grader Insights]] · [[Exam Intelligence]] · [[Exam Question Bank]] · [[Midterm Review Pack]] · [[Misconception Catalog]] · [[Negating Quantified Statements]] · [[L01 Propositional Logic]] · [[L02 Predicate Logic and Inference]]
