---
type: "study"
title: "Midterm Review Pack"
domain: "Logic, proofs and foundational discrete mathematics (Stevens CS 810-B, Rosen 8th ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
rosen: "1.1-1.8, 2.1-2.3, 2.5, 4.1, 4.3, 5.1-5.2, 9.1, 9.5"
tags:
  - "domain/logic-proofs-and-foundational-discrete-mathematics-at-the-gradua"
  - "type/study"
  - "confidence/evidence-based"
  - "topic/midterm"
confidence: "evidence-based"
related:
  - "[[L12 Midterm Review]]"
  - "[[Practice Midterm Walkthrough]]"
  - "[[Exam Intelligence]]"
  - "[[Proof Techniques Toolkit]]"
  - "[[Exam Question Bank]]"
  - "[[Final Exam Review Pack]]"
source_urls:
  - "https://www.mheducation.com/highered/product/discrete-mathematics-applications-rosen/M9781259676512.html"
---

# Midterm Review Pack

**Everything from Modules 1-5 (L01-L12) on one page: the definitions to recite, the theorems to cite, the templates to write, the traps to dodge, and a ten-question warm-up.**

The midterm format is documented in L12 and the practice midterm: four questions, one each of formal logic, a non-induction proof, an induction proof, and a set, function or relation question, with one page of notes stapled to the exam. Proofs are scored as "proof idea" plus "fully correct" points, and induction adds "proof structure" points. L12 also says there is no modular arithmetic on the midterm. The same material is the first half of the final, so this pack doubles as the front side of your [[Notes Sheet Guide|notes page]] and the first half of the [[Final Exam Review Pack]].

> [!abstract] At a glance
> - Scope: [[L01 Propositional Logic]] to [[L12 Midterm Review]] (Rosen §1.1-1.8, §2.1-2.3, §2.5, §4.1, §4.3, §5.1-5.2, §9.1, §9.5).
> - Format: 4 questions (formal logic · non-induction proof · induction proof · set/function/relation); "answers without supporting work may not be awarded credit".
> - Point pattern from the practice midterm: 20 (idea 10, correct 10), 25 (idea 15, correct 10), 30 (two 15-point logic parts), 25 (structure 5, idea 10, correct 10).
> - Walk through the real practice paper in [[Practice Midterm Walkthrough]]; grading habits in [[Grader Insights]].

## 1. Must-know definitions

| Term | Definition you should be able to write from memory | Note |
|---|---|---|
| Proposition / predicate | A true-or-false statement / a statement with a variable, true for some values | [[Propositional Logic]] |
| $P \to Q$ | False only when $P$ is true and $Q$ is false; $\equiv \neg P \lor Q$ | [[Conditional Statements]] |
| Contrapositive / converse | $\neg Q \to \neg P$ (equivalent) / $Q \to P$ (not equivalent) | [[Conditional Statements]] |
| Logical equivalence | Same truth value in every row of the truth table | [[Truth Tables and Logical Equivalence]] |
| Even / odd | $x = 2k$ / $x = 2k + 1$ for some integer $k$ | [[Even and Odd Integers]] |
| $a \mid b$ | $b = ak$ for some integer $k$ | [[Divisibility]] |
| Division Algorithm | For integers $a$ and $d > 0$ there are unique $q, r$ with $a = qd + r$, $0 \le r < d$ | [[Division Algorithm]] |
| Prime / composite | $p > 1$ with only positive factors 1 and $p$ / $c = ab$ with $a, b > 1$ | [[Primes and Prime Factorization]] |
| $A \subseteq B$, $A = B$ | Every element of $A$ is in $B$ / $A \subseteq B$ and $B \subseteq A$ | [[Subset and Set Equality Proofs]] |
| Power set, Cartesian product | $\mathcal{P}(S) = \{A \mid A \subseteq S\}$; $S \times T = \{(a,b) \mid a \in S, b \in T\}$ | [[Power Set]] · [[Set Operations]] |
| Closed under $\star$ | $a \star b \in S$ for all $a, b \in S$ | [[Set Closure]] |
| Function | Every domain element maps to exactly one codomain element; range = outputs actually hit | [[Functions]] |
| One-to-one / onto / bijection | $f(x) = f(y) \Rightarrow x = y$ / every $y$ has an $x$ / both | [[One-to-One and Onto Functions]] · [[Bijections and Inverses]] |
| $\lvert A\rvert = \lvert B\rvert$ | There is a bijection between $A$ and $B$ | [[Set Cardinality]] |
| Relation on $S$ | Any subset of $S \times S$; $a\,R\,b$ iff $(a,b) \in R$ | [[Relations]] |
| Reflexive, symmetric, antisymmetric, transitive | $xRx$; $xRy \Rightarrow yRx$; $xRy \land yRx \Rightarrow x = y$; $xRy \land yRz \Rightarrow xRz$ | [[Properties of Relations]] |
| Equivalence relation / partition | Reflexive + symmetric + transitive / disjoint nonempty blocks covering $S$ | [[Equivalence Relations and Classes]] |
| Partial order | Reflexive + antisymmetric + transitive | [[Partial Orders]] |

## 2. Theorems you may cite

- **De Morgan's laws:** $\neg(P \land Q) \equiv \neg P \lor \neg Q$; $\neg(P \lor Q) \equiv \neg P \land \neg Q$; $\neg\forall x\,P(x) \equiv \exists x\,\neg P(x)$; $\neg\exists x\,P(x) \equiv \forall x\,\neg P(x)$. [[De Morgan's Laws]] · [[Negating Quantified Statements]]
- **Inference rules:** modus ponens, modus tollens, hypothetical and disjunctive syllogism, addition, simplification, conjunction, resolution; universal/existential instantiation and generalization. [[Logical Inference]]
- **Parity facts proved in class:** every integer is even or odd and none is both; sums and products of evens and odds behave as expected; 2 is the only even prime. [[Even and Odd Integers]]
- **The Division Algorithm** (existence and uniqueness, proved by strong induction in L10-L11). [[Division Algorithm]]
- **Fundamental Theorem of Arithmetic:** every integer greater than 1 is a product of primes, uniquely up to order (existence by strong induction). [[Primes and Prime Factorization]]
- **The smallest factor greater than 1 of a composite number is prime** (L06 contradiction exercise).
- **Every equivalence relation defines a partition** (L11). [[Equivalence Relations and Classes]]
- Rule from L03: "you may use anything proven in class or on a homework."

## 3. Proof templates (full versions in the toolkit)

| Claim shape | Opening line | Template |
|---|---|---|
| $P \to Q$ | "Let $x$ be an arbitrary ... such that $P(x)$." | [[Proof Techniques Toolkit]] §1 |
| $\exists x\, P(x)$ | "Consider $x = \dots$." | §2 |
| $P \to Q$, $\neg Q$ more useful | "We prove the contrapositive: suppose $\neg Q$." | §3 |
| impossibility, "no ..." | "Suppose, for contradiction, that ..." then $\Rightarrow\Leftarrow$ | §4 |
| parity / remainder / trichotomy | "(Case 1: ...) ... (Case 2: ...)" | §5 |
| $P \leftrightarrow Q$ | "($\Rightarrow$) ... ($\Leftarrow$) ..." | §6 |
| $A = B$, $A \subseteq B$ | "Let $x \in A$ be arbitrary." | §7-8 |
| closure | "Let $x$ and $y$ be arbitrary elements of $S$." | §9 |
| one-to-one / onto | "Suppose $f(x) = f(y)$." / "Let $y \in B$; consider $x = \dots$." | §10-12 |
| $\lvert A\rvert = \lvert B\rvert$ | "Consider $f : A \to B$, $f(x) = \dots$." | §13 |
| $\forall n \ge b$ | "(Base case: $n = b$) ... (Induction step) Suppose ... for some $k \ge b$." | §14-15 |
| relation property | "Suppose $x\,R\,y$ ..." | §16 |

> [!exam] The induction skeleton earns 5 points by itself
> (Base case: $n = b$) check it. (Induction step) "Suppose $P(k)$ for some $k \ge b$, and consider $P(k+1)$." Use the hypothesis visibly. End with "Therefore $P(n)$ for all $n \ge b$ by induction." On the practice midterm this structure was worth 5 of 25 points before any algebra.

## 4. Top ten traps for the midterm

1. $\neg(P \to Q)$ written as $\neg P \to \neg Q$; it is $P \land \neg Q$ (M1.1 in [[Misconception Catalog]]).
2. Negating only the predicate and leaving the quantifiers alone (M1.5).
3. $\forall x\,(A(x) \land B(x))$ for "every $A$ is $B$" (M1.6).
4. Proving a universal claim with examples (M2.1).
5. Using the same letter for two witnesses (M2.2).
6. Calling $\neg P \to \neg Q$ the contrapositive (M2.3).
7. One-to-one proofs that start from $x = y$ (M3.2); onto proofs that never check the preimage is in the domain (M3.3).
8. Proving only one inclusion for set equality (M3.4).
9. Assuming $P(k+1)$, skipping the base case, or too few base cases for strong induction (M4.1-M4.4).
10. Treating antisymmetric as "not symmetric" (M5.1).

## 5. Ten-question warm-up

> [!question]- 1. Negate and simplify $\neg P \land (Q \lor R)$.
> **Answer.** $P \lor (\neg Q \land \neg R)$ (HW1 problem 1).

> [!question]- 2. Translate $\exists x\,\forall y\; T(x,y)$, where $T(x,y)$ means "$x$ is twice as large as $y$".
> **Answer.** Something is twice as large as everything (false for the reals).

> [!question]- 3. Which rule turns $\forall x\,(P(x) \to Q(x))$ and $P(a)$ into $Q(a)$?
> **Answer.** Universal instantiation, then modus ponens.

> [!question]- 4. Prove that if $a \mid b$ and $b \mid c$ then $a \mid c$ (one line).
> **Answer.** $b = aj$, $c = bk = a(jk)$, and $jk$ is an integer.

> [!question]- 5. What technique fits "if $n^2$ is odd then $n$ is odd"?
> **Answer.** Contrapositive: if $n = 2k$ then $n^2 = 2(2k^2)$ is even.

> [!question]- 6. List $\mathcal{P}(\{1, 2\})$.
> **Answer.** $\{\emptyset, \{1\}, \{2\}, \{1, 2\}\}$.

> [!question]- 7. Is $f : \mathbb{Z} \to \mathbb{Z}$, $f(x) = 2x$, onto?
> **Answer.** No: $y = 1$ would need $x = \frac12 \notin \mathbb{Z}$.

> [!question]- 8. How many base cases does the stamps proof with 3- and 5-cent stamps (8 cents and up) need, and which?
> **Answer.** Three: 8, 9, 10, because the step uses $k - 2$, that is $(k+1) - 3$.

> [!question]- 9. Is the relation "divides" on $\mathbb{Z}$ antisymmetric?
> **Answer.** No: $2 \mid -2$ and $-2 \mid 2$ but $2 \ne -2$ (an L11 exercise).

> [!question]- 10. Write the practice-midterm-style negation of "for every $s \in L$ there are $x, y, z$ with $s = xyz$".
> **Answer.** There is some $s \in L$ such that for all $x, y, z$, $s \ne xyz$.

## 6. Every note for Modules 1-5

- **Lectures:** [[L01 Propositional Logic]] · [[L02 Predicate Logic and Inference]] · [[L03 Introduction to Proofs]] · [[L04 Proof Techniques and Divisibility]] · [[L05 Indirect Proofs]] · [[L06 Sets]] · [[L07 Functions and Cardinality]] · [[L08 Mathematical Induction]] · [[L09 Strong Induction]] · [[L10 Strong Induction and Relations]] · [[L11 Equivalence Relations]] · [[L12 Midterm Review]]
- **Concepts, logic and proof:** [[Propositional Logic]] · [[Truth Tables and Logical Equivalence]] · [[De Morgan's Laws]] · [[Conditional Statements]] · [[Predicate Logic and Quantifiers]] · [[Negating Quantified Statements]] · [[Logical Inference]] · [[Direct Proof]] · [[Proof by Example and Counterexample]] · [[Even and Odd Integers]] · [[Divisibility]] · [[Division Algorithm]] · [[Primes and Prime Factorization]] · [[Indirect Proof]] · [[Proof by Contrapositive]] · [[Proof by Contradiction]] · [[Proof by Cases]] · [[Proving If and Only If]]
- **Concepts, foundations:** [[Sets]] · [[Set Operations]] · [[Subset and Set Equality Proofs]] · [[Power Set]] · [[Set Closure]] · [[Functions]] · [[One-to-One and Onto Functions]] · [[Bijections and Inverses]] · [[Set Cardinality]] · [[Mathematical Induction]] · [[Strong Induction]] · [[Relations]] · [[Properties of Relations]] · [[Equivalence Relations and Classes]] · [[Partial Orders]]
- **Homework:** [[HW1 Walkthrough]] · [[HW2 Walkthrough]] · [[HW3 Walkthrough]] · [[HW4 Walkthrough]] · [[HW5 Walkthrough]] · [[Homework Hub]]
- **Practice:** [[Practice Midterm Walkthrough]] · [[Exam Question Bank]] (Q1-Q44) · [[Module Quizzes]] (quizzes 1-5)

## Sources

- CS 810-B L12 (Midterm Review) slides, plain, short and marked versions: topic list, "4 questions on Midterm", "No modular arithmetic", the "How do I prove..." checklist.
- CS 810-B practice midterm and sample solution; HW1-HW5 sample solutions.
- Rosen 8th ed., §1.1-1.8, §2.1-2.3, §2.5, §4.1, §4.3, §5.1-5.2, §9.1, §9.5.

## Related

- [[L12 Midterm Review]] · [[Practice Midterm Walkthrough]] · [[Exam Intelligence]] · [[Grader Insights]]
- [[Proof Techniques Toolkit]] · [[Misconception Catalog]] · [[Notation and Formula Sheet]] · [[Notes Sheet Guide]]
- [[Final Exam Review Pack]] · [[Course Map]] · [[Study Plan]]
