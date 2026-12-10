---
type: "homework"
title: "HW2 Walkthrough"
domain: "Logic, proofs and foundational discrete mathematics (Stevens CS 810-B, Rosen 8th ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
rosen: "1.4, 1.5, 1.6"
tags:
  - "domain/logic-proofs-and-foundational-discrete-mathematics-at-the-gradua"
  - "type/homework"
  - "confidence/evidence-based"
  - "module/1"
  - "topic/inference"
confidence: "evidence-based"
related:
  - "[[Homework Hub]]"
  - "[[L02 Predicate Logic and Inference]]"
  - "[[Logical Inference]]"
  - "[[Predicate Logic and Quantifiers]]"
  - "[[HW1 Walkthrough]]"
  - "[[Grader Insights]]"
  - "[[Exam Intelligence]]"
source_urls:
  - "https://www.mheducation.com/highered/product/discrete-mathematics-applications-rosen/M9781259676512.html"
  - "https://plato.stanford.edu/entries/logic-classical/"
---

# HW2 Walkthrough

**HW2 is three formal derivations: strip quantifiers one at a time, chain modus ponens and modus tollens, and number every line with its justification.** Due 09/14/2026, solve **2 of 3** (maximum 2 points). It trains the inference half of midterm question type 1 and the habit of justified steps that every later proof needs; see [[Logical Inference]] and [[L02 Predicate Logic and Inference]].

> [!abstract] At a glance
> - Q1: transitivity chain; universal instantiation (UI) three times, conjunction, modus ponens.
> - Q2: existential instantiation (EI) first, then UI, modus tollens, modus ponens, existential generalization (EG).
> - Q3: a disjunction that must be pushed through two implications, then reordered.
> - **Slip found:** premise (6) of Q2 (numbered (11) in the sample solution) is printed as $P(x,y) \land R(z,x) \to S(y,z)$, but the sample solution uses $\neg R(z,x)$. Only the $\neg R$ version makes the argument valid; with $R$, a one-element model is a counterexample.
> - Rosen §1.6. Builds on [[HW1 Walkthrough]]; feeds [[Exam Question Bank]] logic items.

![[HW2-inference-chain-anim.svg]]
*Notice: each derived line cites earlier line numbers, and the dashed teal arrows show which premise is instantiated at each step; the highlight walks the chain in order.*

> [!tip] The rule kit (L02 and L12 review slide)
> Modus ponens ($A \to B$, $A$, so $B$); modus tollens ($A \to B$, $\neg B$, so $\neg A$); disjunctive syllogism ($A \lor B$, $\neg A$, so $B$); resolution-style step ($A \lor B$, $A \to C$, so $C \lor B$); simplification and conjunction; UI ($\forall x\,P(x)$ so $P(c)$); EG ($P(c)$ so $\exists x\,P(x)$); EI ($\exists x\,P(x)$ so $P(c)$ for a **new** constant $c$).

---

## Q1. Derive $Q(b,a)$ from transitivity

**Premises.** (1) $\forall x\forall y\forall z\,(Q(x,y) \land Q(y,z) \to Q(x,z))$; (2) $Q(b,c)$; (3) $Q(c,a)$.

**Concepts.** [[Logical Inference]], UI, modus ponens.

**Strategy.** Pick $x = b$, $y = c$, $z = a$ so the antecedent matches the two facts.

**Worked solution.**

| # | Statement | Justification |
|---|---|---|
| 1 | $\forall x\forall y\forall z\,(Q(x,y) \land Q(y,z) \to Q(x,z))$ | premise |
| 2 | $Q(b,c)$ | premise |
| 3 | $Q(c,a)$ | premise |
| 4 | $\forall y\forall z\,(Q(b,y) \land Q(y,z) \to Q(b,z))$ | UI on 1, $x = b$ |
| 5 | $\forall z\,(Q(b,c) \land Q(c,z) \to Q(b,z))$ | UI on 4, $y = c$ |
| 6 | $Q(b,c) \land Q(c,a) \to Q(b,a)$ | UI on 5, $z = a$ |
| 7 | $Q(b,c) \land Q(c,a)$ | conjunction, 2 and 3 |
| 8 | $Q(b,a)$ | modus ponens, 6 and 7 |

**Grader's eye.** The sample solution instantiates one quantifier per line and cites line numbers. Collapsing lines 4 to 6 into one "instantiate with $x=b, y=c, z=a$" line is very likely acceptable, but the conjunction step (line 7) must appear before modus ponens.

> [!question]- Exam twin: from $\forall x\,(P(x) \to Q(x))$, $\forall x\,(Q(x) \to R(x))$ and $\neg R(a)$, derive $\neg P(a)$.
> **Answer.** 4. $Q(a) \to R(a)$ (UI, 2). 5. $\neg Q(a)$ (modus tollens, 3, 4). 6. $P(a) \to Q(a)$ (UI, 1). 7. $\neg P(a)$ (modus tollens, 5, 6). This is the L12 review exercise.

---

## Q2. Derive $\exists x\, S(x,x)$

**Premises as printed in the assignment.** (4) $\exists x\exists y\, P(x,y)$; (5) $\forall x\forall y\,(R(x,y) \to \neg P(y,x))$; (6) $\forall x\forall y\forall z\,(P(x,y) \land R(z,x) \to S(y,z))$.

**Concepts.** EI, UI, modus tollens, modus ponens, EG ([[Logical Inference]]); validity versus provability.

### Which version of premise (6)?

![[HW2-premise-readings.svg]]
*Notice: on the left every premise is true and the goal is false, so no derivation can exist; on the right the $\neg$ in premise (6) is exactly what lets the modus tollens result feed the next step.*

- **As printed ($R(z,x)$): invalid.** Take the domain $\{a\}$ with $P(a,a)$ true, $R(a,a)$ false and $S(a,a)$ false. Premise (4) holds; (5) holds because $R$ is never true; (6) holds because its antecedent needs $R$, which is never true. Yet $\exists x\,S(x,x)$ is false. Premises true and conclusion false means the conclusion does not follow, so no inference chain exists. (We also exhausted all models on 1, 2 and 3 element domains by computer: with $R$, countermodels exist; with $\neg R$, none.)
- **As solved ($\neg R(z,x)$): valid.** The only facts the premises can generate about $R$ are negative ones (modus tollens on (5) yields $\neg R$), so premise (6) must consume $\neg R$. The sample solution silently uses this version. Treat the printed $R(z,x)$ as a typo for $\neg R(z,x)$, and on a quiz say so explicitly.

**Strategy (for the $\neg R$ reading).** Do EI first to name a witness pair, then aim the universals at that pair: get $\neg R$ by modus tollens, then fire (6).

**Worked solution.**

| # | Statement | Justification |
|---|---|---|
| 4 | $\exists x\exists y\, P(x,y)$ | premise |
| 5 | $\forall x\forall y\,(R(x,y) \to \neg P(y,x))$ | premise |
| 6 | $\forall x\forall y\forall z\,(P(x,y) \land \neg R(z,x) \to S(y,z))$ | premise (corrected) |
| 7 | $\exists y\, P(a,y)$ | EI on 4, new constant $a$ |
| 8 | $P(a,b)$ | EI on 7, new constant $b$ |
| 9 | $R(b,a) \to \neg P(a,b)$ | UI on 5, $x = b$, $y = a$ |
| 10 | $\neg R(b,a)$ | modus tollens, 8 and 9 |
| 11 | $P(a,b) \land \neg R(b,a) \to S(b,b)$ | UI on 6, $x = a$, $y = b$, $z = b$ |
| 12 | $P(a,b) \land \neg R(b,a)$ | conjunction, 8 and 10 |
| 13 | $S(b,b)$ | modus ponens, 11 and 12 |
| 14 | $\exists x\, S(x,x)$ | EG on 13 |

(The official numbering is (9) to (22); the steps are the same.)

**Grader's eye.** Two things carry the point: the EI-before-UI order with fresh constants, and the final EG line. Stopping at $S(b,b)$ leaves the stated goal unproved.

> [!warning] Common mistakes
> - Instantiating an existential with a constant already in use (EI must introduce a fresh name).
> - Forgetting the last EG step.
> - Not noticing the premise typo and "deriving" $S$ from a positive $R$ fact that was never established.

> [!question]- Exam twin: from $\exists x\,(A(x) \land B(x))$ and $\forall x\,(B(x) \to C(x))$, derive $\exists x\,(A(x) \land C(x))$.
> **Answer.** 3. $A(c) \land B(c)$ (EI, 1). 4. $B(c)$ (simplification, 3). 5. $B(c) \to C(c)$ (UI, 2). 6. $C(c)$ (modus ponens, 4, 5). 7. $A(c)$ (simplification, 3). 8. $A(c) \land C(c)$ (conjunction, 6, 7). 9. $\exists x\,(A(x) \land C(x))$ (EG, 8).

---

## Q3. Derive $S(b,a)$

**Premises.** (7) $\forall x\forall y\,(Q(x,y) \to P(x,y) \lor R(x,y))$; (8) $\forall x\forall y\,(R(x,y) \lor T(x,y) \to S(x,y))$; (9) $\forall x\forall y\,(P(x,y) \to T(y,x))$; (10) $\forall x\forall y\,(R(x,y) \to R(y,x))$; (11) $Q(a,b)$.

**Strategy.** Get $P(a,b) \lor R(a,b)$, then transform each disjunct: $P(a,b)$ becomes $T(b,a)$ and $R(a,b)$ becomes $R(b,a)$. Reorder to match (8) at $x = b$, $y = a$.

**Worked solution.**

| # | Statement | Justification |
|---|---|---|
| 12 | $Q(a,b) \to P(a,b) \lor R(a,b)$ | UI on 7 (twice), $x = a$, $y = b$ |
| 13 | $P(a,b) \lor R(a,b)$ | modus ponens, 11 and 12 |
| 14 | $P(a,b) \to T(b,a)$ | UI on 9, $x = a$, $y = b$ |
| 15 | $T(b,a) \lor R(a,b)$ | from 13 and 14 (replace the first disjunct) |
| 16 | $R(a,b) \to R(b,a)$ | UI on 10, $x = a$, $y = b$ |
| 17 | $T(b,a) \lor R(b,a)$ | from 15 and 16 (replace the second disjunct) |
| 18 | $R(b,a) \lor T(b,a)$ | commutativity of $\lor$, 17 |
| 19 | $R(b,a) \lor T(b,a) \to S(b,a)$ | UI on 8, $x = b$, $y = a$ |
| 20 | $S(b,a)$ | modus ponens, 18 and 19 |

Lines 15 and 17 use the rule "from $A \lor B$ and $A \to C$, infer $C \lor B$" (resolution after rewriting $A \to C$ as $\neg A \lor C$; L12's review slide lists it as $P \lor Q$, $Q \to R$, therefore $P \lor R$).

**Grader's eye.** The idea is "push each disjunct through its own implication". The fully-correct point needs the commutativity step: (8) is stated with $R$ first, so $T(b,a) \lor R(b,a)$ does not literally match until reordered (that is why the hint mentions it).

> [!question]- Exam twin: from $\forall x\,(A(x) \to B(x) \lor C(x))$, $\forall x\,(B(x) \to D(x))$, $\forall x\,(C(x) \to D(x))$ and $A(k)$, derive $D(k)$.
> **Answer.** $B(k) \lor C(k)$ (UI, MP); $D(k) \lor C(k)$ (resolve with $B(k) \to D(k)$); $C(k) \lor D(k)$ (commute); $D(k) \lor D(k)$ (resolve with $C(k) \to D(k)$); $D(k)$ (idempotence).

---

## Anonymous student submission (Student A)

One handwritten page. Student A attempted **all three** problems, numbering every line in a circle.

**Q1.** Lines: (1) to (3) premises; (4) the substitution "$b = x$, $c = y$, $a = z$" written as its own line; (5) $[Q(b,c) \land Q(c,a)] \to Q(b,a)$, "universal instantiation"; (6) $Q(b,c) \land Q(c,a)$, "conjunction from #2, #3"; (7) $Q(b,a)$, "modus ponens from #5, #6". **Correct and complete.** Differences from the official: all three quantifiers are removed in one step, and line (4) is a substitution note rather than a logical statement (better placed in the justification column of line 5).

**Q2.** Student A's copy of premise 3 reads $P(x,y) \land \neg R(z,x) \to S(y,z)$, with the $\neg$ circled; so Student A worked the valid $\neg R$ version, like the sample solution. Lines: (4) $P(b,a)$ "where $x = b$, $y = a$ / existential instantiation"; (5) $R(a,b) \to \neg P(b,a)$ "from #2, universal instantiation"; (6) $\neg R(a,b)$ "modus tollens #4 and #5"; (7) $P(b,a) \land \neg R(a,b) \to S(a,a)$ "instantiation of #3"; (8) "since #4 is true, and #6, then $S(a,a)$", double-underlined.
- *Check:* instantiating premise 3 with $x = b$, $y = a$, $z = a$ gives exactly line (7). The logic is **correct**.
- *Gaps against the official:* line (8) merges conjunction and modus ponens into prose, and the derivation **stops at $S(a,a)$ without the final existential generalization** to $\exists x\,S(x,x)$. That last line is the stated goal.

**Q3.** Lines: (1) to (5) premises; (6) $P(a,b) \lor R(a,b)$ "where $a = x$, $b = y$, instantiation of #1 + #5"; (7) $T(b,a) \lor R(b,a)$ "by resolving #6 with #3, #4"; (8) $R(b,a) \lor T(b,a)$ "reordering #7"; (9) $S(b,a)$ "by instantiating #8 in #2", with an arrow down to a boxed-off $S(b,a)$. **Correct**, but compressed: line (7) performs two instantiations and two replacement steps at once (official lines 31 to 36), and lines (6) and (9) each merge UI with modus ponens.

**Grader markings actually visible.** The only blue ink on the page is a pair of circles around the problem labels **Q1** and **Q2** in the left margin (Q3's label is circled in the student's own dark ink). No scores, check marks or written comments are legible. Since the assignment grades 2 of 3 problems, one plausible reading is that the grader circled the two problems that were scored, but the page itself does not prove it.

> [!tip] What to learn from Student A
> One rule per line is the instructor's model; merging steps saves time but invites a "missing step" deduction. Always end on the exact goal formula (here $\exists x\,S(x,x)$), and if a premise looks off, note the reading you used.

## Sources

- CS 810-B HW2 handout and HW2 sample solution, Fall 2026.
- Anonymous student submission (one handwritten page), identifying details removed.
- CS 810-B L12 Midterm Review slides (inference rule summary and the $\neg P(a)$ exercise).
- Rosen §1.6 (rules of inference). Q2 validity checked by exhaustive model search on domains of size 1 to 3.

## Related

[[Homework Hub]] · [[HW1 Walkthrough]] · [[HW3 Walkthrough]] · [[Grader Insights]] · [[Exam Intelligence]] · [[Exam Question Bank]] · [[Midterm Review Pack]] · [[Misconception Catalog]] · [[Proof Techniques Toolkit]] · [[L02 Predicate Logic and Inference]]
