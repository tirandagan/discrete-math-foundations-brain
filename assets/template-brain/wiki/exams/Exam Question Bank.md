---
type: "exam"
title: "Exam Question Bank"
domain: "Logic, proofs and foundational discrete mathematics (Stevens CS 810-B, Rosen 8th ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-17"
rosen: "1.1-1.8, 2.1-2.3, 2.5, 4.1, 4.3, 5.1-5.2, 6.1, 6.3, 6.5, 8.1-8.2, 8.5, 9.1, 9.5-9.6, 10.1-10.4, 11.1, 11.4-11.5, 13.3-13.5"
tags:
  - "domain/logic-proofs-and-foundational-discrete-mathematics-at-the-gradua"
  - "type/exam"
  - "confidence/practitioner"
  - "topic/practice-questions"
confidence: "practitioner"
related:
  - "[[Practice Final Exam]]"
  - "[[Module Quizzes]]"
  - "[[Exam Intelligence]]"
  - "[[Practice Midterm Walkthrough]]"
  - "[[Proof Techniques Toolkit]]"
  - "[[Misconception Catalog]]"
  - "[[Final Exam Review Pack]]"
  - "[[Midterm Review Pack]]"
source_urls:
  - "https://www.mheducation.com/highered/product/discrete-mathematics-applications-rosen/M9781259676512.html"
---

# Exam Question Bank

**Eighty-seven original practice questions, written in the instructor's style, sorted by module and tagged by exam question type, each with a point rubric and a folded full solution.**

The midterm format is known: four questions (formal logic, a non-induction proof, an induction proof, and a set, function or relation question), scored as "proof idea" points plus "fully correct" points, with "proof structure" points added for induction (CS 810-B L12 and the practice midterm). The final's format is documented in [[L27 Final Exam Review]] and [[Practice Final Walkthrough]] (5 × 20 points, 150 minutes, seven post-midterm skills, no computability). This bank copies the known archetypes from the homework, practice midterm, and practice final, adds four post-midterm types (graph proof, counting, recurrence, automata and computability), and closes the final-exam Skills 2, 3 and 4 gap with four dedicated 20-point boosters (`Q84`–`Q87`). None of these questions is a homework problem. HW6 and HW7 have no released solutions, so the graph and counting questions here are fresh variants, never those problems.

> [!warning] Inferred from course patterns
> The question types and rubrics for Modules 1 to 5 copy the published midterm pattern. The rubrics for graph, counting, recurrence and automata questions are **inferred** (confidence: practitioner) unless they mirror a published practice-final split. Every numeric answer in this note was checked with `python3` (truth tables, divisibility, counts, recurrences, BFS/DFS orders, topological sorts, MST weights and DFA behaviour by brute force).

> [!abstract] At a glance
> - 87 questions: Module 1 (Q1-Q9), 2 (Q10-Q19), 3 (Q20-Q28), 4 (Q29-Q37), 5 (Q38-Q44), 6 (Q45-Q57), 7 (Q58-Q72), 8 (Q73-Q83), plus Final-exam gap boosters (Q84-Q87).
> - Difficulty labels: **Easy** (one idea, one definition), **Medium** (two moves or a case split), **Hard** (a trick, a strong hypothesis or a construction).
> - Rubric shapes: non-induction proof 20 points (idea 10, fully correct 10); contradiction graph/isomorphism proof 20 points (structure 5, idea 10, fully correct 5); induction 25 points (structure 5, idea 10, fully correct 10); other types say their split inline.
> - How to use it: cover the solution, write a full answer, then grade yourself with the rubric before you open the fold.
> - Companion notes: [[Practice Final Walkthrough]] for the official paper, [[Practice Final Exam]] for a timed mock, [[Final Exam Micro-Drills]] for focused 10-point drills, [[Module Quizzes]] for quick recall, [[Proof Techniques Toolkit]] for templates.

## Index by exam question type

| Exam question type | Questions | Where the archetype comes from |
|---|---|---|
| Formal logic | Q1-Q9, Q78 | [[HW1 Walkthrough]], [[HW2 Walkthrough]], practice midterm Q3 |
| Non-induction proof | Q10-Q19, Q28, Q48 | [[HW3 Walkthrough]], practice midterm Q1 |
| Induction proof | Q29-Q37, Q56, Q67(b) | [[HW5 Walkthrough]], practice midterm Q4 |
| Set, function or relation | Q20-Q27, Q38-Q44 | [[HW4 Walkthrough]], practice midterm Q2, L12 exercises |
| Graph proof | Q45-Q57, Q84-Q87 | L13-L18 and L27 exercises (fresh variants, not [[HW6 Walkthrough]] or [[HW7 Walkthrough]] problems) |
| Counting | Q58-Q66, Q71 | L19-L20 exercises |
| Recurrence | Q66-Q70, Q72 | L20-L23 exercises |
| Automata and computability | Q73-Q83 | L23-L26 exercises |

> [!tip] Grading yourself the way the instructor grades
> "Proof idea" points go to the key move (the right definition unpacked, the right factorization, the right case split). "Fully correct" points go to the details: every variable introduced, integers shown to be integers, every case covered, a concluding sentence. Answers without supporting work may get no credit, so show the work even on short computations. See [[Grader Insights]] for what costs points.

---

## Module 1: formal logic

Links: [[L01 Propositional Logic]] · [[L02 Predicate Logic and Inference]] · [[De Morgan's Laws]] · [[Negating Quantified Statements]] · [[Logical Inference]]

### Q1. Negate an implication
**Type:** formal logic · **Difficulty:** Easy · **Points:** 10 (negation of $\to$ applied correctly 4, De Morgan 4, fully simplified 2)

Find and simplify the negation of $P \to (Q \land \neg R)$, so that each $\neg$ applies to a single proposition. Show your work.

> [!success]- Solution and rubric
> $$\neg\big(P \to (Q \land \neg R)\big) \equiv P \land \neg(Q \land \neg R) \equiv P \land (\neg Q \lor \neg\neg R) \equiv P \land (\neg Q \lor R)$$
> Step 1 uses $\neg(A \to B) \equiv A \land \neg B$. Step 2 is De Morgan. Step 3 removes the double negation.
> **Rubric.** Writing $\neg P \to \neg(Q \land \neg R)$ in step 1 is the classic error and loses the first 4 points and everything that follows from it.

### Q2. Truth table: are these equivalent?
**Type:** formal logic · **Difficulty:** Medium · **Points:** 15 (all 8 rows 5, intermediate columns 5, correct conclusion stated 5)

Use a truth table to prove whether $(P \lor Q) \to R$ and $(P \to R) \land (Q \to R)$ are equivalent.

> [!success]- Solution and rubric
> | $P$ | $Q$ | $R$ | $P \lor Q$ | $(P \lor Q) \to R$ | $P \to R$ | $Q \to R$ | $(P \to R) \land (Q \to R)$ |
> |---|---|---|---|---|---|---|---|
> | T | T | T | T | **T** | T | T | **T** |
> | T | T | F | T | **F** | F | F | **F** |
> | T | F | T | T | **T** | T | T | **T** |
> | T | F | F | T | **F** | F | T | **F** |
> | F | T | T | T | **T** | T | T | **T** |
> | F | T | F | T | **F** | T | F | **F** |
> | F | F | T | F | **T** | T | T | **T** |
> | F | F | F | F | **T** | T | T | **T** |
>
> The two bold columns agree on every row, so the formulas **are equivalent**. (This is why "proof by cases" works: proving $R$ from $P$ and from $Q$ proves $R$ from $P \lor Q$.)

### Q3. Truth table: a near miss
**Type:** formal logic · **Difficulty:** Medium · **Points:** 15 (same split as Q2)

Use a truth table to prove whether $(P \land Q) \to R$ and $(P \to R) \land (Q \to R)$ are equivalent.

> [!success]- Solution and rubric
> | $P$ | $Q$ | $R$ | $P \land Q$ | $(P \land Q) \to R$ | $P \to R$ | $Q \to R$ | $(P \to R) \land (Q \to R)$ |
> |---|---|---|---|---|---|---|---|
> | T | T | T | T | T | T | T | T |
> | T | T | F | T | F | F | F | F |
> | T | F | T | F | T | T | T | T |
> | T | F | F | F | **T** | F | T | **F** |
> | F | T | T | F | T | T | T | T |
> | F | T | F | F | **T** | T | F | **F** |
> | F | F | T | F | T | T | T | T |
> | F | F | F | F | T | T | T | T |
>
> The columns differ on rows 4 and 6 (for example $P$ true, $Q$ false, $R$ false), so they are **not equivalent**. One differing row is enough to disprove equivalence, but the question asks for the table, so give all of it.

### Q4. Translate nested quantifiers
**Type:** formal logic · **Difficulty:** Easy · **Points:** 20 (4 per part)

Let $L(x, y)$ mean "$x$ likes $y$", where $x$ and $y$ range over all people. Translate into English: (a) $\forall x\,\exists y\; L(x,y)$; (b) $\exists y\,\forall x\; L(x,y)$; (c) $\exists x\,\forall y\; \neg L(x,y)$; (d) $\forall x\,\forall y\; (L(x,y) \to L(y,x))$. (e) Explain why (a) and (b) are not equivalent.

> [!success]- Solution and rubric
> (a) Everyone likes someone. (b) There is someone whom everyone likes. (c) Someone likes no one. (d) Liking is always mutual: if one person likes another, the second likes the first.
> (e) (b) implies (a), but not conversely. Take a world of two people who each like only the other: everyone likes someone, so (a) is true, but nobody is liked by both people (neither likes themself), so (b) is false. Swapping $\forall$ and $\exists$ changes the meaning: in (a) the liked person may depend on $x$; in (b) one person works for every $x$.

### Q5. English to predicate logic
**Type:** formal logic · **Difficulty:** Medium · **Points:** 20 (4 per part)

Domain: all students. $C(x)$: $x$ is in CS 810-B; $S(x)$: $x$ studies; $P(x)$: $x$ passes. Write in formal logic: (a) Every student in CS 810-B who studies passes. (b) Some student in CS 810-B passes without studying. (c) Not every student who passes studied (simplify so $\neg$ applies only to predicates). (d) The negation of (a), simplified. (e) Does (b) follow from (a)?

> [!success]- Solution and rubric
> (a) $\forall x\, (C(x) \land S(x) \to P(x))$. Universal statements pair with $\to$.
> (b) $\exists x\, (C(x) \land P(x) \land \neg S(x))$. Existential statements pair with $\land$.
> (c) $\neg\forall x\,(P(x) \to S(x)) \equiv \exists x\,(P(x) \land \neg S(x))$.
> (d) $\exists x\,(C(x) \land S(x) \land \neg P(x))$: some CS 810-B student studies and does not pass.
> (e) No. (a) says nothing about students who do not study, so a world where every CS 810-B student studies and passes makes (a) true and (b) false.
> **Rubric.** Writing $\exists x\,(C(x) \to \dots)$ for an existential, or $\forall x\,(C(x) \land \dots)$ for a universal, costs the part.

### Q6. Formalize a definition and its negation (practice-midterm style)
**Type:** formal logic · **Difficulty:** Medium · **Points:** 30 ((a) 15, (b) 15)

Consider the statement: "A graph $G$ is connected if and only if for every pair of vertices $u$ and $v$ of $G$ there is a $(u,v)$-walk." (a) Using $C(G)$ for "$G$ is connected" and $W(u,v)$ for "there is a $(u,v)$-walk", convert this statement into formal logic. (b) Describe the definition of "not connected" in English or formal logic.

> [!success]- Solution and rubric
> (a) $\forall G\; \big[\, C(G) \leftrightarrow \forall u \in V(G)\; \forall v \in V(G),\; W(u, v) \,\big]$
> (b) $\neg C(G) \leftrightarrow \exists u \in V(G)\; \exists v \in V(G),\; \neg W(u,v)$. In English: some pair of vertices of $G$ has no walk between them.
> **Rubric.** (a) 5 for the biconditional, 5 for both universal quantifiers on the right, 5 for correct scope. (b) 15 for flipping both quantifiers and negating only $W$. Writing $\forall u\,\forall v\,\neg W(u,v)$ ("no two vertices are joined") is a common half-credit answer: it says too much.

### Q7. Inference with universal instantiation
**Type:** formal logic · **Difficulty:** Medium · **Points:** 15 (each step with its rule; a missing rule name costs 2)

Use logical inference to show that $D(a)$ follows from $\forall x\,(A(x) \to B(x))$ (1), $\forall x\,(B(x) \lor C(x) \to D(x))$ (2) and $A(a)$ (3).

> [!success]- Solution and rubric
> | # | Statement | Reason |
> |---|---|---|
> | 4 | $A(a) \to B(a)$ | Universal instantiation, (1) |
> | 5 | $B(a)$ | Modus ponens, (3), (4) |
> | 6 | $B(a) \lor C(a)$ | Addition, (5) |
> | 7 | $B(a) \lor C(a) \to D(a)$ | Universal instantiation, (2) |
> | 8 | $D(a)$ | Modus ponens, (6), (7) |

### Q8. Inference with an existential premise
**Type:** formal logic · **Difficulty:** Hard · **Points:** 20 (correct order of EI before UI 5, steps 10, final EG 5)

Use logical inference to show that $\exists x\, S(x)$ follows from $\exists x\,(P(x) \land Q(x))$ (1), $\forall x\,(Q(x) \to R(x))$ (2) and $\forall x\,(P(x) \land R(x) \to S(x))$ (3).

> [!success]- Solution and rubric
> | # | Statement | Reason |
> |---|---|---|
> | 4 | $P(c) \land Q(c)$ | Existential instantiation, (1), with a new constant $c$ |
> | 5 | $P(c)$ | Simplification, (4) |
> | 6 | $Q(c)$ | Simplification, (4) |
> | 7 | $Q(c) \to R(c)$ | Universal instantiation, (2) |
> | 8 | $R(c)$ | Modus ponens, (6), (7) |
> | 9 | $P(c) \land R(c)$ | Conjunction, (5), (8) |
> | 10 | $P(c) \land R(c) \to S(c)$ | Universal instantiation, (3) |
> | 11 | $S(c)$ | Modus ponens, (9), (10) |
> | 12 | $\exists x\, S(x)$ | Existential generalization, (11) |
>
> Existential instantiation must name a fresh constant, so do it first; instantiating the universals at $c$ afterwards is always allowed.

### Q9. "Only if" and its relatives
**Type:** formal logic · **Difficulty:** Easy · **Points:** 10

Let $F$ be "you may sit the final" and $H$ be "you submitted the last homework". (a) Write "You may sit the final only if you submitted the last homework" in symbols. (b) Write its converse, inverse and contrapositive. (c) Which of them is equivalent to the original? (d) Write its negation.

> [!success]- Solution and rubric
> (a) $F \to H$ ("$P$ only if $Q$" is $P \to Q$). (b) Converse $H \to F$; inverse $\neg F \to \neg H$; contrapositive $\neg H \to \neg F$. (c) The contrapositive. (d) $F \land \neg H$: you may sit the final and you did not submit the homework.

---

## Module 2: proofs and number theory

Links: [[L03 Introduction to Proofs]] · [[L04 Proof Techniques and Divisibility]] · [[L05 Indirect Proofs]] · [[Divisibility]] · [[Division Algorithm]] · [[Proof by Contrapositive]] · [[Proof by Contradiction]] · [[Proof by Cases]]

### Q10. Direct proof with parity
**Type:** non-induction proof · **Difficulty:** Easy · **Points:** 20 (proof idea 10, fully correct 10)

Prove that if $n$ is odd, then $n^2 + 3n$ is even.

> [!success]- Solution and rubric
> *Proof.* Let $n$ be an arbitrary odd integer. By the definition of odd numbers, $n = 2k + 1$ for some integer $k$. Then
> $$n^2 + 3n = (2k+1)^2 + 3(2k+1) = 4k^2 + 4k + 1 + 6k + 3 = 4k^2 + 10k + 4 = 2(2k^2 + 5k + 2).$$
> Since $k$ is an integer, $2k^2 + 5k + 2$ is an integer, so $n^2 + 3n$ is two times an integer. By the definition of even numbers, $n^2 + 3n$ is even. $\blacksquare$
> **Rubric.** Idea (10): substitute $2k+1$ and factor out a 2. Fully correct (10): name $k$ as an integer, state that $2k^2 + 5k + 2$ is an integer, conclude with the definition.

### Q11. Proof by example
**Type:** non-induction proof · **Difficulty:** Easy · **Points:** 10 (witness 5, verification 5)

Prove that 323 and 437 have a common factor greater than 1.

> [!success]- Solution and rubric
> *Proof.* Note that $323 = 19 \cdot 17$ and $437 = 19 \cdot 23$. So $19 \mid 323$ and $19 \mid 437$, and $19 > 1$. Thus 323 and 437 have a common factor greater than 1, namely 19. $\blacksquare$
> An existence claim needs one witness and a check, nothing more.

### Q12. Divisibility of a combination
**Type:** non-induction proof · **Difficulty:** Medium · **Points:** 20 (idea 10, fully correct 10)

Prove that for any integers $a$, $b$, $c$, if $a \mid b$ and $a \mid c$, then $a \mid 3b - 2c$.

> [!success]- Solution and rubric
> *Proof.* Let $a$, $b$, $c$ be integers with $a \mid b$ and $a \mid c$. By the definition of divisibility, $b = aj$ and $c = ak$ for some integers $j$ and $k$. Then $3b - 2c = 3aj - 2ak = a(3j - 2k)$. Since $j$ and $k$ are integers, $3j - 2k$ is an integer, so $a \mid 3b - 2c$. $\blacksquare$
> **Rubric.** Using the same letter for both witnesses ($b = ak$, $c = ak$) silently assumes $b = c$ and loses the fully-correct points.

### Q13. Practice-midterm archetype: factor the target
**Type:** non-induction proof · **Difficulty:** Medium · **Points:** 20 (idea 10, fully correct 10)

Prove that if $a \mid b - 1$, then $a \mid b^3 - 1$, for any integers $a$ and $b$.

> [!success]- Solution and rubric
> *Proof.* Let $a$ and $b$ be integers with $a \mid b - 1$. By the definition of divisibility, $b - 1 = ak$ for some integer $k$. Multiplying both sides by $b^2 + b + 1$ gives $(b-1)(b^2 + b + 1) = ak(b^2 + b + 1)$, so $b^3 - 1 = a\big(k(b^2 + b + 1)\big)$. Since $k$ and $b$ are integers, $k(b^2 + b + 1)$ is an integer, so $a \mid b^3 - 1$. $\blacksquare$
> **Rubric.** Idea (10): the factorization $b^3 - 1 = (b-1)(b^2 + b + 1)$. This mirrors practice midterm Q1, where the key was $b^2 - 1 = (b+1)(b-1)$.

### Q14. Contrapositive
**Type:** non-induction proof · **Difficulty:** Medium · **Points:** 20 (choosing and stating the contrapositive 10, fully correct 10)

Prove that for any integer $n$, if $5n + 3$ is even, then $n$ is odd.

> [!success]- Solution and rubric
> *Proof.* We prove the contrapositive: if $n$ is not odd, then $5n + 3$ is not even. Every integer is even or odd and no integer is both (proved in class), so we must show: if $n$ is even, then $5n + 3$ is odd. Let $n$ be even, so $n = 2k$ for some integer $k$. Then $5n + 3 = 10k + 3 = 2(5k + 1) + 1$. Since $5k + 1$ is an integer, $5n + 3$ is odd, hence not even. $\blacksquare$
> **Rubric.** A direct attempt ($5n + 3 = 2m$, so $n = (2m - 3)/5$) stalls; the grader awards idea points for recognizing that the contrapositive gives a usable premise.

### Q15. Proof by cases with the Division Algorithm
**Type:** non-induction proof · **Difficulty:** Medium · **Points:** 20 (case split 10, both cases correct 10)

Prove that for every integer $n$, the remainder when $n^2$ is divided by 4 is 0 or 1.

> [!success]- Solution and rubric
> *Proof.* Let $n$ be an arbitrary integer. Every integer is even or odd.
> (Case 1: $n$ even) Then $n = 2k$ for some integer $k$, so $n^2 = 4k^2 = 4(k^2) + 0$. Since $k^2$ is an integer and $0 \le 0 < 4$, the uniqueness part of the Division Algorithm says the remainder is 0.
> (Case 2: $n$ odd) Then $n = 2k + 1$, so $n^2 = 4k^2 + 4k + 1 = 4(k^2 + k) + 1$. Since $k^2 + k$ is an integer and $0 \le 1 < 4$, the remainder is 1.
> In both cases the remainder is 0 or 1. $\blacksquare$

### Q16. Contradiction: an impossible equation
**Type:** non-induction proof · **Difficulty:** Hard · **Points:** 20 (assume the negation 10, reach a contradiction correctly 10)

Prove that there are no integers $x$ and $y$ such that $6x + 9y = 100$.

> [!success]- Solution and rubric
> *Proof.* Suppose, for contradiction, that there are integers $x$ and $y$ with $6x + 9y = 100$. Then $100 = 3(2x + 3y)$, so $2x + 3y = \frac{100}{3}$. But $2x + 3y$ is an integer, since $x$ and $y$ are, while $\frac{100}{3} = 33\frac{1}{3}$ is not. $\Rightarrow\Leftarrow$ Hence no such integers exist. $\blacksquare$
> *Alternative.* $100 = 3(2x + 3y) + 0$ and $100 = 3(33) + 1$ give two different remainders for 100 divided by 3, contradicting the uniqueness in the Division Algorithm.

### Q17. If and only if
**Type:** non-induction proof · **Difficulty:** Medium · **Points:** 20 (each direction: idea 5, fully correct 5)

Prove that for any integer $n$, $n$ is even if and only if $7n + 4$ is even.

> [!success]- Solution and rubric
> *Proof.* ($\Rightarrow$) Suppose $n$ is even, so $n = 2k$ for some integer $k$. Then $7n + 4 = 14k + 4 = 2(7k + 2)$, and $7k + 2$ is an integer, so $7n + 4$ is even.
> ($\Leftarrow$) We prove the contrapositive: if $n$ is odd, then $7n + 4$ is odd. Let $n = 2k + 1$. Then $7n + 4 = 14k + 11 = 2(7k + 5) + 1$, and $7k + 5$ is an integer, so $7n + 4$ is odd, hence not even.
> Both directions hold, so $n$ is even iff $7n + 4$ is even. $\blacksquare$
> **Rubric.** Label both directions. Proving only one direction earns at most half.

### Q18. Cases on the remainder
**Type:** non-induction proof · **Difficulty:** Hard · **Points:** 20 (three-way split 10, all cases correct 10)

Prove that for every integer $n$, $3 \mid n(n+1)(n+2)$.

> [!success]- Solution and rubric
> *Proof.* Let $n$ be an integer. By the Division Algorithm, $n = 3q + r$ for integers $q$ and $r$ with $0 \le r < 3$.
> (Case $r = 0$) $n = 3q$, so $n(n+1)(n+2) = 3\,[q(n+1)(n+2)]$.
> (Case $r = 1$) $n + 2 = 3q + 3 = 3(q+1)$, so $n(n+1)(n+2) = 3\,[n(n+1)(q+1)]$.
> (Case $r = 2$) $n + 1 = 3q + 3 = 3(q+1)$, so $n(n+1)(n+2) = 3\,[n(q+1)(n+2)]$.
> In each case the bracket is an integer, so $3 \mid n(n+1)(n+2)$. $\blacksquare$

### Q19. Contradiction with inequalities (L12 exercise variant)
**Type:** non-induction proof · **Difficulty:** Medium · **Points:** 20 (idea 10, fully correct 10)

Prove that if $n = abcd$, where $a, b, c, d$ are positive integers, then at least one of $a, b, c, d$ is at most $\sqrt[4]{n}$.

> [!success]- Solution and rubric
> *Proof.* Suppose not: $a > \sqrt[4]{n}$, $b > \sqrt[4]{n}$, $c > \sqrt[4]{n}$ and $d > \sqrt[4]{n}$. All quantities are positive, so we may multiply the inequalities: $abcd > (\sqrt[4]{n})^4 = n$. But $abcd = n$, so $n > n$. $\Rightarrow\Leftarrow$ Therefore at least one factor is at most $\sqrt[4]{n}$. $\blacksquare$
> **Rubric.** Fully correct requires saying why multiplying inequalities is legal (positivity).

---

## Module 3: sets and functions

Links: [[L06 Sets]] · [[L07 Functions and Cardinality]] · [[Subset and Set Equality Proofs]] · [[Set Closure]] · [[One-to-One and Onto Functions]] · [[Set Cardinality]]

### Q20. Set notation warm-up (HW4 archetype)
**Type:** set, function or relation · **Difficulty:** Easy · **Points:** 20 (4 per part)

Let $A = \{n \in \mathbb{N} \mid n \le 12\}$ and $B = \{n \in \mathbb{N} \mid \exists k \in \mathbb{N},\ n = 3k\}$. (a) Describe $A \cap B$ in set-builder notation. (b) Describe $A \cap B$ in roster notation. (c) Find $A - B$. (d) Find $|\mathcal{P}(A \cap B)|$. (e) Find a nonempty set $Z$ with $Z \subset A$ and $Z \cap B = \emptyset$.

> [!success]- Solution and rubric
> (a) $A \cap B = \{n \in \mathbb{N} \mid n \le 12 \land \exists k \in \mathbb{N},\ n = 3k\}$.
> (b) $\{0, 3, 6, 9, 12\}$ (remember $0 \in \mathbb{N}$ in this course, and $0 = 3 \cdot 0$).
> (c) $\{1, 2, 4, 5, 7, 8, 10, 11\}$.
> (d) $|A \cap B| = 5$, so $|\mathcal{P}(A \cap B)| = 2^5 = 32$.
> (e) $Z = \{1\}$: $1 \le 12$ so $Z \subseteq A$; $0 \in A$ but $0 \notin Z$ so $Z \subset A$; $1 = 3k$ has no natural solution so $Z \cap B = \emptyset$.

### Q21. Multiples: subset and non-equality
**Type:** set, function or relation · **Difficulty:** Medium · **Points:** 20 ((a) idea 6, correct 6; (b) witness 8)

Let $n\mathbb{Z} = \{x \in \mathbb{Z} \mid \exists k \in \mathbb{Z},\ x = kn\}$. (a) Prove $6\mathbb{Z} \subseteq 2\mathbb{Z} \cap 3\mathbb{Z}$. (b) Prove $2\mathbb{Z} \cup 3\mathbb{Z} \ne 6\mathbb{Z}$.

> [!success]- Solution and rubric
> (a) *Proof.* Let $x \in 6\mathbb{Z}$, so $x = 6k$ for some integer $k$. Then $x = 2(3k)$ with $3k \in \mathbb{Z}$, so $x \in 2\mathbb{Z}$, and $x = 3(2k)$ with $2k \in \mathbb{Z}$, so $x \in 3\mathbb{Z}$. Thus $x \in 2\mathbb{Z} \cap 3\mathbb{Z}$, and since $x$ was arbitrary, $6\mathbb{Z} \subseteq 2\mathbb{Z} \cap 3\mathbb{Z}$. $\blacksquare$
> (b) *Proof.* $2 = 2 \cdot 1$, so $2 \in 2\mathbb{Z} \subseteq 2\mathbb{Z} \cup 3\mathbb{Z}$. If $2 \in 6\mathbb{Z}$ then $2 = 6k$, so $k = \frac{1}{3}$, which is not an integer. So $2 \notin 6\mathbb{Z}$, and the sets differ. $\blacksquare$

### Q22. Set identity by element chasing
**Type:** set, function or relation · **Difficulty:** Medium · **Points:** 25 (structure: two subsets 5, idea 10, fully correct 10)

Prove that $A - (B \cup C) = (A - B) \cap (A - C)$ for any sets $A$, $B$, $C$.

> [!success]- Solution and rubric
> *Proof.* ($\subseteq$) Let $x \in A - (B \cup C)$. Then $x \in A$ and $x \notin B \cup C$, so $x \notin B$ and $x \notin C$ (De Morgan). Thus $x \in A - B$ and $x \in A - C$, so $x \in (A - B) \cap (A - C)$.
> ($\supseteq$) Let $x \in (A - B) \cap (A - C)$. Then $x \in A$, $x \notin B$ and $x \notin C$. So $x$ is in neither $B$ nor $C$, hence $x \notin B \cup C$, and $x \in A - (B \cup C)$.
> Each set is a subset of the other, so they are equal. $\blacksquare$

### Q23. Power sets and subsets
**Type:** set, function or relation · **Difficulty:** Medium · **Points:** 20 (each direction 10)

Prove that $A \subseteq B$ if and only if $\mathcal{P}(A) \subseteq \mathcal{P}(B)$.

> [!success]- Solution and rubric
> *Proof.* ($\Rightarrow$) Suppose $A \subseteq B$ and let $S \in \mathcal{P}(A)$, so $S \subseteq A$. For any $x \in S$, $x \in A$, and so $x \in B$. Hence $S \subseteq B$ and $S \in \mathcal{P}(B)$.
> ($\Leftarrow$) Suppose $\mathcal{P}(A) \subseteq \mathcal{P}(B)$. Since $A \subseteq A$, $A \in \mathcal{P}(A)$, so $A \in \mathcal{P}(B)$, which means $A \subseteq B$. $\blacksquare$

### Q24. Closure (practice midterm Q2 archetype)
**Type:** set, function or relation · **Difficulty:** Medium · **Points:** 30 ((a) idea 10, fully correct 10; (b) counterexample 10)

Let $S = \{x \in \mathbb{Z} \mid \exists k \in \mathbb{Z},\ x = 4k + 1\}$. (a) Prove that $S$ is closed under multiplication. (b) Prove that $S$ is not closed under addition.

> [!success]- Solution and rubric
> (a) *Proof.* Let $x$ and $y$ be arbitrary elements of $S$. By the definition of $S$, $x = 4a + 1$ and $y = 4b + 1$ for some integers $a$ and $b$. Then $xy = 16ab + 4a + 4b + 1 = 4(4ab + a + b) + 1$. Since $a$ and $b$ are integers, $4ab + a + b$ is an integer, so $xy \in S$. As this holds for any pair of elements of $S$, $S$ is closed under multiplication. $\blacksquare$
> (b) *Proof.* $1 = 4(0) + 1 \in S$, but $1 + 1 = 2$, and $2 = 4k + 1$ forces $k = \frac{1}{4} \notin \mathbb{Z}$. So $2 \notin S$ and $S$ is not closed under addition. $\blacksquare$

### Q25. One-to-one but not onto
**Type:** set, function or relation · **Difficulty:** Easy · **Points:** 20 (each part 10)

Let $f : \mathbb{Z} \to \mathbb{Z}$, $f(x) = 3x - 7$. (a) Prove $f$ is one-to-one. (b) Prove $f$ is not onto.

> [!success]- Solution and rubric
> (a) *Proof.* Suppose $f(x) = f(y)$ for integers $x$, $y$. Then $3x - 7 = 3y - 7$, so $3x = 3y$ and $x = y$. So $f$ is one-to-one. $\blacksquare$
> (b) *Proof.* Consider $y = 0 \in \mathbb{Z}$ and let $x$ be any integer. If $f(x) = 0$, then $x = \frac{7}{3}$, which is not an integer. So no $x \in \mathbb{Z}$ has $f(x) = 0$, and $f$ is not onto. $\blacksquare$
> **Rubric.** For "not onto", name one specific $y$ and show every $x$ misses it.

### Q26. A bijection on the reals
**Type:** set, function or relation · **Difficulty:** Medium · **Points:** 20 (onto 10, one-to-one 10)

Prove that $g : \mathbb{R} \to \mathbb{R}$, $g(x) = 5 - 2x$, is a bijection.

> [!success]- Solution and rubric
> *Proof.* (onto) Let $y \in \mathbb{R}$ and consider $x = \frac{5 - y}{2}$, a real number. Then $g(x) = 5 - (5 - y) = y$, so every $y$ has a preimage.
> (one-to-one) Suppose $g(x) = g(y)$. Then $5 - 2x = 5 - 2y$, so $x = y$.
> Since $g$ is onto and one-to-one, $g$ is a bijection. $\blacksquare$

### Q27. Equal cardinalities
**Type:** set, function or relation · **Difficulty:** Medium (a), Hard (b) · **Points:** 25 ((a) 10, (b) 15)

(a) Let $O$ be the set of odd integers. Prove $|\mathbb{Z}| = |O|$ using $f(x) = 2x + 1$. (b) Prove $|(0,1)| = |(1, \infty)|$.

> [!success]- Solution and rubric
> (a) *Proof.* For $x \in \mathbb{Z}$, $2x + 1$ is odd, so $f : \mathbb{Z} \to O$. (onto) If $y \in O$, then $y = 2k + 1$ for some integer $k$, and $f(k) = y$. (one-to-one) $2x + 1 = 2y + 1$ gives $x = y$. So $f$ is a bijection and $|\mathbb{Z}| = |O|$. $\blacksquare$
> (b) *Proof.* Let $h : (0,1) \to (1,\infty)$, $h(x) = \frac{1}{x}$. If $0 < x < 1$ then $\frac{1}{x} > 1$, so $h$ maps into $(1, \infty)$. (onto) For $y > 1$, $x = \frac{1}{y}$ satisfies $0 < x < 1$ and $h(x) = y$. (one-to-one) $\frac{1}{a} = \frac{1}{b}$ gives $a = b$. So $h$ is a bijection and the cardinalities are equal. $\blacksquare$
> **Rubric.** In (b), checking that $h$ lands in the codomain is part of "fully correct".

### Q28. Composition preserves one-to-one
**Type:** non-induction proof · **Difficulty:** Hard · **Points:** 20 (idea 10, fully correct 10)

Prove that if $f : A \to B$ and $g : B \to C$ are one-to-one, then $g \circ f$ is one-to-one.

> [!success]- Solution and rubric
> *Proof.* Let $x, y \in A$ with $(g \circ f)(x) = (g \circ f)(y)$, that is, $g(f(x)) = g(f(y))$. Since $g$ is one-to-one, $f(x) = f(y)$. Since $f$ is one-to-one, $x = y$. So $g \circ f$ is one-to-one. $\blacksquare$

---

## Module 4: induction and strong induction

Links: [[L08 Mathematical Induction]] · [[L09 Strong Induction]] · [[L10 Strong Induction and Relations]] · [[Mathematical Induction]] · [[Strong Induction]]

> [!exam] Induction rubric used below
> 25 points: **proof structure 5** (base case labelled and checked, induction hypothesis stated with "for some $k \ge b$", goal identified, conclusion "by induction"), **proof idea 10** (the algebra or argument that uses the hypothesis), **fully correct 10**.

### Q29. A summation
**Type:** induction proof · **Difficulty:** Easy · **Points:** 25

Prove that $1 + 4 + 7 + \dots + (3n - 2) = \dfrac{n(3n - 1)}{2}$ for all $n \ge 1$.

> [!success]- Solution and rubric
> *Proof.* (Base case: $n = 1$) The left side is 1, and $\frac{1 \cdot 2}{2} = 1$.
> (Induction step) Suppose $1 + 4 + \dots + (3k - 2) = \frac{k(3k-1)}{2}$ for some $k \ge 1$. Adding the next term $3(k+1) - 2 = 3k + 1$:
> $$1 + \dots + (3k-2) + (3k+1) = \frac{k(3k-1)}{2} + (3k+1) = \frac{3k^2 + 5k + 2}{2} = \frac{(k+1)(3k+2)}{2} = \frac{(k+1)(3(k+1) - 1)}{2}.$$
> Therefore the formula holds for all $n \ge 1$ by induction. $\blacksquare$

### Q30. Divisibility by induction
**Type:** induction proof · **Difficulty:** Medium · **Points:** 25

Prove that $6 \mid 7^n - 1$ for all integers $n \ge 0$.

> [!success]- Solution and rubric
> *Proof.* (Base case: $n = 0$) $7^0 - 1 = 0 = 6 \cdot 0$.
> (Induction step) Suppose $6 \mid 7^k - 1$ for some $k \ge 0$, so $7^k - 1 = 6j$ for some integer $j$. Then
> $$7^{k+1} - 1 = 7 \cdot 7^k - 7 + 6 = 7(7^k - 1) + 6 = 7(6j) + 6 = 6(7j + 1).$$
> Since $7j + 1$ is an integer, $6 \mid 7^{k+1} - 1$. So $6 \mid 7^n - 1$ for all $n \ge 0$ by induction. $\blacksquare$
> **Rubric.** Idea (10): the "add and subtract" trick that makes $7^k - 1$ appear, as in the L08 example with $16^n - 1$.

### Q31. An inequality
**Type:** induction proof · **Difficulty:** Medium · **Points:** 25

Prove that $3^n > n^2$ for all integers $n \ge 2$.

> [!success]- Solution and rubric
> *Proof.* (Base case: $n = 2$) $3^2 = 9 > 4 = 2^2$.
> (Induction step) Suppose $3^k > k^2$ for some $k \ge 2$. Then $3^{k+1} = 3 \cdot 3^k > 3k^2 = k^2 + 2k^2$. Since $k \ge 2$, $2k^2 \ge 4k = 2k + 2k \ge 2k + 4 > 2k + 1$. So $3^{k+1} > k^2 + 2k + 1 = (k+1)^2$. Therefore $3^n > n^2$ for all $n \ge 2$ by induction. $\blacksquare$
> **Rubric.** The step must use $k \ge 2$ explicitly. Forgetting the "at least $b$" condition is a named mistake in L09.

### Q32. A recursively defined function (HW5 archetype)
**Type:** induction proof · **Difficulty:** Medium · **Points:** 25

Let $f(0) = 2$ and $f(n) = f(n-1) + 4n - 1$ for $n > 0$. Prove that $f(n) = 2n^2 + n + 2$ for all $n \in \mathbb{N}$.

> [!success]- Solution and rubric
> *Proof.* (Base case: $n = 0$) $f(0) = 2$ and $2(0)^2 + 0 + 2 = 2$.
> (Induction step) Suppose $f(k) = 2k^2 + k + 2$ for some $k \ge 0$. Since $k + 1 > 0$,
> $$f(k+1) = f(k) + 4(k+1) - 1 = 2k^2 + k + 2 + 4k + 3 = 2k^2 + 5k + 5,$$
> and $2(k+1)^2 + (k+1) + 2 = 2k^2 + 4k + 2 + k + 3 = 2k^2 + 5k + 5$. So $f(k+1) = 2(k+1)^2 + (k+1) + 2$, and the formula holds for all $n \in \mathbb{N}$ by induction. $\blacksquare$

### Q33. A functional equation (practice midterm Q4 variant)
**Type:** induction proof · **Difficulty:** Medium · **Points:** 25

Use induction on $n$ to prove that if $g$ is a function with $g(i + j) = g(i)\,g(j)$ for all positive integers $i$ and $j$, then $g(n) = g(1)^n$ for all $n \ge 1$.

> [!success]- Solution and rubric
> *Proof.* (Base case: $n = 1$) $g(1) = g(1)^1$.
> (Induction step) Suppose $g(k) = g(1)^k$ for some $k \ge 1$. By the property of $g$ with $i = k$ and $j = 1$, $g(k+1) = g(k)\,g(1) = g(1)^k\, g(1) = g(1)^{k+1}$. Hence $g(n) = g(1)^n$ for all $n \ge 1$ by induction. $\blacksquare$

### Q34. Stamps: strong induction with several base cases
**Type:** induction proof · **Difficulty:** Hard · **Points:** 25

Prove that every amount of postage of 12 cents or more can be made using only 4-cent and 5-cent stamps.

> [!success]- Solution and rubric
> *Proof.* (Base cases) $12 = 3(4)$, $13 = 2(4) + 5$, $14 = 4 + 2(5)$, $15 = 3(5)$.
> (Induction step) Suppose every amount $n$ with $12 \le n \le k$ can be made, for some $k \ge 15$, and consider $k + 1$. Since $k \ge 15$, $k - 3 \ge 12$, so $k - 3 = 4a + 5b$ for some natural numbers $a$, $b$. Adding one 4-cent stamp gives $k + 1 = 4(a+1) + 5b$. So every amount of at least 12 cents can be made, by strong induction. $\blacksquare$
> **Why four base cases.** The step reaches back 4 values ($k + 1 - 4$), so the hypothesis must already cover 4 consecutive amounts. The bound is tight: 11 cents cannot be made (the amounts that fail are 1, 2, 3, 6, 7 and 11).

### Q35. A bound on a Fibonacci-like sequence
**Type:** induction proof · **Difficulty:** Hard · **Points:** 25

Let $a_1 = 1$, $a_2 = 3$ and $a_n = a_{n-1} + a_{n-2}$ for $n \ge 3$. Prove that $a_n < (7/4)^n$ for all $n \ge 1$.

> [!success]- Solution and rubric
> *Proof.* (Base cases) $a_1 = 1 < 1.75 = (7/4)^1$ and $a_2 = 3 < 3.0625 = (7/4)^2$.
> (Induction step) Suppose $a_j < (7/4)^j$ for all $1 \le j \le k$, for some $k \ge 2$. Then
> $$a_{k+1} = a_k + a_{k-1} < \left(\tfrac{7}{4}\right)^k + \left(\tfrac{7}{4}\right)^{k-1} = \left(\tfrac{7}{4}\right)^{k-1}\cdot\tfrac{11}{4} < \left(\tfrac{7}{4}\right)^{k-1}\cdot\tfrac{49}{16} = \left(\tfrac{7}{4}\right)^{k+1},$$
> since $\frac{11}{4} = \frac{44}{16} < \frac{49}{16}$. So $a_n < (7/4)^n$ for all $n \ge 1$ by strong induction. $\blacksquare$
> **Rubric.** Two base cases are required because the step uses $a_{k-1}$; the hypothesis starts at $k \ge 2$ so that $k - 1 \ge 1$.

### Q36. Binary representations exist
**Type:** induction proof · **Difficulty:** Hard · **Points:** 25

Prove that every positive integer can be written as a sum of distinct powers of 2.

> [!success]- Solution and rubric
> *Proof.* (Base case: $n = 1$) $1 = 2^0$.
> (Induction step) Suppose every $n$ with $1 \le n \le k$ is a sum of distinct powers of 2, for some $k \ge 1$, and consider $k + 1$.
> (Case 1: $k + 1$ even) Then $k + 1 = 2m$ with $1 \le m \le k$. By the hypothesis $m = 2^{e_1} + \dots + 2^{e_r}$ with distinct exponents, so $k + 1 = 2^{e_1 + 1} + \dots + 2^{e_r + 1}$, still distinct.
> (Case 2: $k + 1$ odd) Then $k + 1 \ge 3$, so $k \ge 2$ is even and $k = 2^{e_1} + \dots + 2^{e_r}$ with distinct exponents. None of them is 0: otherwise $k$ would be 1 plus a sum of even numbers, hence odd. So $k + 1 = 2^0 + 2^{e_1} + \dots + 2^{e_r}$ is a sum of distinct powers of 2.
> By strong induction the claim holds for every positive integer. $\blacksquare$

### Q37. Generalized De Morgan for sets
**Type:** induction proof · **Difficulty:** Medium · **Points:** 25

Prove that for all $n \ge 2$ and sets $A_1, \dots, A_n$: $\overline{A_1 \cup \dots \cup A_n} = \overline{A_1} \cap \dots \cap \overline{A_n}$.

> [!success]- Solution and rubric
> *Proof.* (Base case: $n = 2$) $\overline{A_1 \cup A_2} = \overline{A_1} \cap \overline{A_2}$ is De Morgan's law for sets: $x \notin A_1 \cup A_2$ iff $x \notin A_1$ and $x \notin A_2$.
> (Induction step) Suppose the identity holds for any $k$ sets, for some $k \ge 2$. Then
> $$\overline{A_1 \cup \dots \cup A_{k+1}} = \overline{(A_1 \cup \dots \cup A_k) \cup A_{k+1}} = \overline{A_1 \cup \dots \cup A_k} \cap \overline{A_{k+1}} = \overline{A_1} \cap \dots \cap \overline{A_k} \cap \overline{A_{k+1}},$$
> using the base case for two sets and then the hypothesis. So the identity holds for all $n \ge 2$ by induction. $\blacksquare$

---

## Module 5: relations

Links: [[L10 Strong Induction and Relations]] · [[L11 Equivalence Relations]] · [[Properties of Relations]] · [[Equivalence Relations and Classes]] · [[Partial Orders]]

### Q38. Read the properties off a finite relation
**Type:** set, function or relation · **Difficulty:** Easy · **Points:** 20 (5 per property, each with a reason)

On $S = \{1, 2, 3\}$, let $R = \{(1,1), (2,2), (3,3), (1,2), (2,1), (2,3)\}$. Is $R$ reflexive? Symmetric? Antisymmetric? Transitive? Justify each answer.

> [!success]- Solution and rubric
> - **Reflexive: yes.** $(1,1), (2,2), (3,3) \in R$.
> - **Symmetric: no.** $(2,3) \in R$ but $(3,2) \notin R$.
> - **Antisymmetric: no.** $(1,2) \in R$ and $(2,1) \in R$ but $1 \ne 2$.
> - **Transitive: no.** $(1,2), (2,3) \in R$ but $(1,3) \notin R$.
> A "no" needs one specific witness; a "yes" needs a check of every element or pair.

### Q39. An equivalence relation on the integers
**Type:** set, function or relation · **Difficulty:** Medium · **Points:** 25 (reflexive 5, symmetric 5, transitive 10, classes 5)

Define $a \,R\, b$ on $\mathbb{Z}$ iff $a^2 - b^2$ is even. Prove $R$ is an equivalence relation and describe its equivalence classes.

> [!success]- Solution and rubric
> *Proof.* (Reflexive) For any $a$, $a^2 - a^2 = 0 = 2 \cdot 0$ is even.
> (Symmetric) If $a^2 - b^2 = 2k$, then $b^2 - a^2 = 2(-k)$ is even.
> (Transitive) If $a^2 - b^2 = 2j$ and $b^2 - c^2 = 2k$, then $a^2 - c^2 = (a^2 - b^2) + (b^2 - c^2) = 2(j + k)$ is even.
> So $R$ is an equivalence relation. $\blacksquare$
> **Classes.** $a^2$ has the same parity as $a$, so $a\,R\,b$ iff $a$ and $b$ have the same parity. There are two classes: $[0]$ = the even integers and $[1]$ = the odd integers.

### Q40. Subset is a partial order
**Type:** set, function or relation · **Difficulty:** Medium · **Points:** 20 (reflexive 5, antisymmetric 7, transitive 8)

Prove that $\subseteq$ is a partial order on $\mathcal{P}(S)$ for any set $S$.

> [!success]- Solution and rubric
> *Proof.* (Reflexive) Every $x \in A$ is in $A$, so $A \subseteq A$.
> (Antisymmetric) If $A \subseteq B$ and $B \subseteq A$, then $A = B$ by the definition of set equality.
> (Transitive) If $A \subseteq B$ and $B \subseteq C$, let $x \in A$. Then $x \in B$, so $x \in C$. Thus $A \subseteq C$.
> Reflexive, antisymmetric and transitive: $\subseteq$ is a partial order. $\blacksquare$

### Q41. Same fractional part
**Type:** set, function or relation · **Difficulty:** Medium · **Points:** 20

Define $x\,R\,y$ on $\mathbb{R}$ iff $x - y \in \mathbb{Z}$. Prove that $R$ is an equivalence relation and describe $[0.5]$.

> [!success]- Solution and rubric
> *Proof.* (Reflexive) $x - x = 0 \in \mathbb{Z}$. (Symmetric) If $x - y = k \in \mathbb{Z}$, then $y - x = -k \in \mathbb{Z}$. (Transitive) If $x - y = j$ and $y - z = k$ are integers, then $x - z = j + k \in \mathbb{Z}$. $\blacksquare$
> $[0.5] = \{y \in \mathbb{R} \mid 0.5 - y \in \mathbb{Z}\} = \{\dots, -1.5, -0.5, 0.5, 1.5, 2.5, \dots\} = \{n + \tfrac12 \mid n \in \mathbb{Z}\}$.

### Q42. When symmetric plus transitive gives reflexive
**Type:** set, function or relation · **Difficulty:** Hard · **Points:** 20 (proof 15, why the extra hypothesis is needed 5)

Let $R$ be a symmetric and transitive relation on $S$ such that every $x \in S$ is related to at least one element. Prove $R$ is reflexive. Then show the extra hypothesis cannot be dropped.

> [!success]- Solution and rubric
> *Proof.* Let $x \in S$. By hypothesis there is $y$ with $x\,R\,y$. By symmetry $y\,R\,x$. By transitivity, from $x\,R\,y$ and $y\,R\,x$ we get $x\,R\,x$. Since $x$ was arbitrary, $R$ is reflexive. $\blacksquare$
> Without the hypothesis it fails: $R = \emptyset$ on $S = \{1\}$ is symmetric and transitive (vacuously) but not reflexive, since $(1,1) \notin R$.

### Q43. Counting relations on a two-element set (L12 exercise extension)
**Type:** set, function or relation · **Difficulty:** Medium · **Points:** 20 (5 per count with reasoning)

There are 16 relations on $S = \{0, 1\}$. How many are reflexive, symmetric, antisymmetric and transitive?

> [!success]- Solution and rubric
> - **Reflexive: 4.** $(0,0)$ and $(1,1)$ are forced; $(0,1)$ and $(1,0)$ are free: $2^2 = 4$.
> - **Symmetric: 8.** The loops are free (4 ways); $(0,1)$ and $(1,0)$ are both in or both out (2 ways): $4 \cdot 2 = 8$.
> - **Antisymmetric: 12.** Loops free (4); the off-diagonal pair may not be both present (3 ways): $4 \cdot 3 = 12$.
> - **Transitive: 13.** The only failures contain both $(0,1)$ and $(1,0)$ but miss a loop: $0R1, 1R0$ forces $0R0$ and $1R1$. Of the 4 relations containing both off-diagonal pairs, only the full relation is transitive, so $16 - 3 = 13$.
> (Checked by brute force over all 16 relations.)

### Q44. From a partition back to a relation
**Type:** set, function or relation · **Difficulty:** Easy · **Points:** 15

On $S = \{1, \dots, 6\}$, the partition $\{\{1,4\}, \{2,3,6\}, \{5\}\}$ defines an equivalence relation $R$. How many ordered pairs are in $R$? Is $(4,1) \in R$? Is $(3,5) \in R$?

> [!success]- Solution and rubric
> Each block of size $m$ contributes $m^2$ ordered pairs: $2^2 + 3^2 + 1^2 = 14$. $(4,1) \in R$ (same block); $(3,5) \notin R$ (different blocks).

---

## Module 6: graphs

Links: [[L13 Graph Theory]] · [[L14 Subgraphs and Isomorphism]] · [[L15 Isomorphisms and Trees]] · [[L16 Spanning Trees and MSTs]] · [[L17 MST Algorithms and Correctness]] · [[L18 Graph Traversals]] · [[Degree and the Handshake Lemma]] · [[Graph Isomorphism]] · [[Trees]] · [[Proving Algorithms Correct]]

> [!exam] Graph-proof rubric (inferred)
> 20 points: proof idea 10, fully correct 10, mirroring the midterm's non-induction rubric. Graph induction questions would add structure points. Draw a picture first: L13 and L14 both say it in capitals.

### Q45. Can this degree sequence exist?
**Type:** graph proof · **Difficulty:** Easy · **Points:** 20 (4 per part, with reason)

For each list, prove whether a simple graph with those vertex degrees exists: (a) 3, 3, 3, 3 (b) 4, 4, 3, 2, 1 (c) 3, 3, 2, 2, 1 (d) 5, 3, 3, 2, 2, 1 (e) 3, 3, 1, 1.

> [!success]- Solution and rubric
> (a) **Yes:** $K_4$.
> (b) **No.** With 5 vertices, a degree-4 vertex is adjacent to all others. Two such vertices make every other vertex have degree at least 2, but one has degree 1.
> (c) **No.** The degrees sum to 11, which is odd, but the Handshake Lemma says $\sum \deg(v) = 2|E|$ is even.
> (d) **Yes.** Let $v_1$ be adjacent to $v_2, \dots, v_6$ and add edges $v_2v_3$, $v_2v_4$, $v_3v_5$. Degrees: $v_1{:}5$, $v_2{:}3$, $v_3{:}3$, $v_4{:}2$, $v_5{:}2$, $v_6{:}1$; total $16 = 2 \cdot 8$ edges.
> (e) **No.** With 4 vertices, the two degree-3 vertices are adjacent to everything, so each other vertex has degree at least 2.

### Q46. Graph family statistics
**Type:** graph proof · **Difficulty:** Easy · **Points:** 20 (1 per cell)

Fill in $|V|$, $|E|$, $\Delta$, $\delta$ and the diameter for $K_5$, $P_6$, $C_8$ and $Q_4$.

> [!success]- Solution and rubric
> | Graph | $\lvert V\rvert$ | $\lvert E\rvert$ | $\Delta$ | $\delta$ | diam |
> |---|---|---|---|---|---|
> | $K_5$ | 5 | 10 | 4 | 4 | 1 |
> | $P_6$ | 6 | 5 | 2 | 1 | 5 |
> | $C_8$ | 8 | 8 | 2 | 2 | 4 |
> | $Q_4$ | 16 | 32 | 4 | 4 | 4 |
> $|E(K_n)| = n(n-1)/2$; $Q_n$ has $2^n$ vertices, each of degree $n$, so $n 2^{n-1}$ edges; its diameter is $n$ (flip every bit).

### Q47. Odd-degree vertices come in pairs
**Type:** graph proof · **Difficulty:** Medium · **Points:** 20 (idea 10, fully correct 10)

Prove that every graph has an even number of vertices of odd degree.

> [!success]- Solution and rubric
> *Proof.* Let $O$ be the set of odd-degree vertices and $E'$ the even-degree vertices. By the Handshake Lemma, $\sum_{v} \deg(v) = 2|E|$. Each even degree is $2k_v$, so $\sum_{v \in E'} \deg(v)$ is even, and therefore $\sum_{v \in O} \deg(v) = 2|E| - \sum_{v \in E'} \deg(v)$ is even. Writing each odd degree as $2j_v + 1$, $\sum_{v \in O}\deg(v) = 2\sum j_v + |O|$. This is even only if $|O|$ is even. $\blacksquare$

### Q48. Minimum degree 2 forces a cycle
**Type:** graph proof · **Difficulty:** Hard · **Points:** 20 (longest-path idea 10, fully correct 10)

Prove that if every vertex of a finite graph $G$ has degree at least 2, then $G$ contains a cycle.

> [!success]- Solution and rubric
> *Proof.* $G$ has an edge, so it has paths of length at least 1; since $G$ is finite, let $P : v_0, v_1, \dots, v_k$ be a longest path. $\deg(v_0) \ge 2$, so $v_0$ has a neighbor $u \ne v_1$. If $u$ were not on $P$, then $u, v_0, v_1, \dots, v_k$ would be a longer path, contradicting the choice of $P$. So $u = v_i$ for some $i \ge 2$, and $v_0, v_1, \dots, v_i, v_0$ is a cycle. $\blacksquare$
> **Rubric.** This is the same "consider the longest path" move as the L15 lemma that trees have at least two leaves.

### Q49. Isomorphism is transitive
**Type:** graph proof · **Difficulty:** Medium · **Points:** 20 (bijection 8, edge preservation 12)

Prove that if $G_1 \cong G_2$ and $G_2 \cong G_3$, then $G_1 \cong G_3$.

> [!success]- Solution and rubric
> *Proof.* Let $f : V_1 \to V_2$ and $g : V_2 \to V_3$ be isomorphisms and let $h = g \circ f$.
> ($h$ is one-to-one) If $g(f(x)) = g(f(y))$, then $f(x) = f(y)$ since $g$ is one-to-one, and $x = y$ since $f$ is.
> ($h$ is onto) For $z \in V_3$, $g$ onto gives $y \in V_2$ with $g(y) = z$; $f$ onto gives $x$ with $f(x) = y$; so $h(x) = z$.
> (edges) $(u,v) \in E_1$ iff $(f(u), f(v)) \in E_2$ iff $(g(f(u)), g(f(v))) \in E_3$, that is, iff $(h(u), h(v)) \in E_3$.
> So $h$ is an isomorphism and $G_1 \cong G_3$. $\blacksquare$
> (L16 proves reflexivity with the identity map; this is the transitivity part.)

### Q50. Isomorphic graphs have isomorphic complements
**Type:** graph proof · **Difficulty:** Medium · **Points:** 20 (reuse the same bijection 8, iff chain 12)

Let $\overline{G}$ be the complement of $G$ (same vertices; $u \ne v$ adjacent in $\overline{G}$ iff not adjacent in $G$). Prove that if $G \cong H$, then $\overline{G} \cong \overline{H}$.

> [!success]- Solution and rubric
> *Proof.* Let $f : V(G) \to V(H)$ be an isomorphism. Since $V(\overline{G}) = V(G)$ and $V(\overline{H}) = V(H)$, $f$ is a bijection between the complements. For distinct $u, v$ (so $f(u) \ne f(v)$, as $f$ is one-to-one):
> $(u,v) \in E(\overline{G})$ iff $(u,v) \notin E(G)$ iff $(f(u), f(v)) \notin E(H)$ iff $(f(u), f(v)) \in E(\overline{H})$.
> So $f$ is an isomorphism from $\overline{G}$ to $\overline{H}$. $\blacksquare$

### Q51. Same degrees, not isomorphic
**Type:** graph proof · **Difficulty:** Medium · **Points:** 15

Let $G = C_6$ and let $H$ be two disjoint copies of $C_3$. Show they have the same number of vertices, edges and the same degrees, then prove $G \not\cong H$.

> [!success]- Solution and rubric
> Both have 6 vertices, 6 edges, and every vertex has degree 2. *Proof that $G \not\cong H$.* An isomorphism maps every walk to a walk, so it maps connected graphs to connected graphs. $C_6$ is connected; $H$ is not (no walk joins the two triangles). So no isomorphism exists. $\blacksquare$ (Another invariant: $H$ contains a 3-cycle, $C_6$ does not.)
> **Rubric.** Matching degree sequences never proves isomorphism; a differing invariant proves non-isomorphism.

### Q52. A high-degree vertex forces many leaves
**Type:** graph proof · **Difficulty:** Hard · **Points:** 20 (degree-sum idea 10, fully correct 10)

Prove that a tree with a vertex of degree $k \ge 2$ has at least $k$ leaves.

> [!success]- Solution and rubric
> *Proof.* Let $T$ have $n$ vertices and $\ell$ leaves, and let $\deg(v) = k \ge 2$. $T$ has $n - 1$ edges, so $\sum \deg = 2n - 2$. $T$ is connected with $n \ge 2$, so every vertex has degree at least 1; non-leaf vertices other than $v$ have degree at least 2. Hence
> $$2n - 2 \;\ge\; \ell + k + 2(n - \ell - 1) \;=\; 2n - 2 - \ell + k,$$
> which gives $\ell \ge k$. $\blacksquare$

### Q53. Run Kruskal and Prim
**Type:** graph proof (computation) · **Difficulty:** Medium · **Points:** 15 (Kruskal order 6, Prim order 6, weight 3)

A weighted graph on $\{a, b, c, d, e, f\}$ has edges $ab{:}4$, $ac{:}2$, $bc{:}5$, $bd{:}10$, $ce{:}3$, $de{:}6$, $df{:}11$, $ef{:}8$, $be{:}9$. (a) List the edges Kruskal's algorithm accepts, in order, and any edge it rejects before finishing. (b) List the edges Prim's algorithm adds starting from $d$. (c) Give the MST weight.

> [!success]- Solution and rubric
> (a) Sorted: $ac2, ce3, ab4, bc5, de6, ef8, be9, bd10, df11$. Accept $ac$, $ce$, $ab$; **reject** $bc$ (it closes the cycle $a, b, c$); accept $de$, $ef$. Five edges $= n - 1$, so stop.
> (b) From $d$: $de{:}6$, then $ce{:}3$, then $ac{:}2$, then $ab{:}4$, then $ef{:}8$.
> (c) $2 + 3 + 4 + 6 + 8 = 23$. Both algorithms find the same tree here because all weights are distinct.

### Q54. BFS and DFS orders and trees
**Type:** graph proof (computation) · **Difficulty:** Medium · **Points:** 15

Graph on $\{a, \dots, g\}$ with edges $ab, ac, bd, cd, ce, df, ef, fg$. Visit neighbors in alphabetical order. (a) Give the BFS order from $a$ and each vertex's level. (b) Give the DFS order from $a$. (c) List the non-tree edges of each traversal tree and say whether they are cross edges or back edges.

> [!success]- Solution and rubric
> (a) BFS: $a, b, c, d, e, f, g$. Levels: $a{:}0$; $b, c{:}1$; $d, e{:}2$; $f{:}3$; $g{:}4$. So $d(a, g) = 4$ (L18: BFS level equals distance).
> (b) DFS: $a, b, d, c, e, f, g$.
> (c) BFS tree edges $ab, ac, bd, ce, df, fg$; non-tree $cd$ (levels 1 and 2) and $ef$ (levels 2 and 3): cross edges, at most one level apart. DFS tree edges $ab, bd, dc, ce, ef, fg$; non-tree $ac$ and $df$: back edges joining a vertex to an ancestor.

### Q55. Adding an edge to a spanning tree
**Type:** graph proof · **Difficulty:** Hard · **Points:** 20 (existence 8, uniqueness 12)

Let $T$ be a spanning tree of a connected graph $G$ and let $e = (u,v)$ be an edge of $G$ not in $T$. Prove that $T + e$ contains exactly one cycle.

> [!success]- Solution and rubric
> *Proof.* (At least one) $T$ is connected, so it has a $(u,v)$-path $P$. $P$ does not use $e$ (since $e \notin T$), so $P$ followed by $e$ back to $u$ is a cycle in $T + e$.
> (At most one) $T$ is acyclic, so every cycle of $T + e$ uses $e$. Removing $e$ from such a cycle leaves a $(u,v)$-path in $T$. Every pair of vertices in a tree is joined by a unique path (L15/L16), so that path is $P$, and the cycle is $P + e$. $\blacksquare$

### Q56. Correctness of FindMax (L17 FindMin archetype)
**Type:** induction proof · **Difficulty:** Hard · **Points:** 25 (structure 5, invariant idea 10, fully correct 10)

```
FindMax(data[1..n]):
    max = 1
    for i = 2 to n:
        if data[i] > data[max]:
            max = i
    return max
```
Prove that FindMax returns an index $m$ with $\text{data}[m] \ge \text{data}[j]$ for all $1 \le j \le n$.

> [!success]- Solution and rubric
> *Proof.* We prove by induction on $i$ that after the loop has processed index $i$ (with $i = 1$ meaning before the loop), $\text{data}[\max] \ge \text{data}[j]$ for all $1 \le j \le i$.
> (Base case: $i = 1$) $\max = 1$ and $\text{data}[1] \ge \text{data}[1]$.
> (Induction step) Suppose the claim holds after index $k$, for some $1 \le k < n$, and consider index $k + 1$. (Case $\text{data}[k+1] > \text{data}[\max]$) $\max$ becomes $k + 1$; for $j \le k$, $\text{data}[j] \le \text{data}[\text{old max}] < \text{data}[k+1]$, and $j = k + 1$ is trivial. (Otherwise) $\max$ is unchanged, the hypothesis covers $j \le k$, and $\text{data}[k+1] \le \text{data}[\max]$ covers $j = k + 1$.
> After index $n$ the loop ends, so the returned index satisfies the claim for all $j \le n$. $\blacksquare$

### Q57. Removing a leaf keeps a tree
**Type:** graph proof · **Difficulty:** Medium · **Points:** 20 (acyclic 8, connected 12)

Prove that if $v$ is a leaf of a tree $T$ with at least 2 vertices, then $T - v$ is a tree.

> [!success]- Solution and rubric
> *Proof.* (Acyclic) Any cycle in $T - v$ would also be a cycle in $T$, which has none.
> (Connected) Let $x, y$ be vertices of $T - v$. $T$ is connected, so it has an $(x,y)$-path $P : x = p_1, \dots, p_k = y$. Neither endpoint is $v$, and every internal vertex of $P$ has two neighbors on $P$, so degree at least 2, while $\deg(v) = 1$. So $v \notin P$, $P$ is a path in $T - v$, and $x, y$ are connected.
> So $T - v$ is a connected acyclic graph, a tree. $\blacksquare$ (Same idea as the L14 exercise about deleting a degree-1 vertex.)

---

## Module 7: counting and recurrences

Links: [[L19 Combinatorics]] · [[L20 Recurrences]] · [[L21 Linear Recurrences with Constant Coefficients]] · [[L22 Nonhomogeneous Recurrences]] · [[Sum and Product Rules]] · [[Combinations]] · [[Stars and Bars]] · [[Inclusion-Exclusion]] · [[Characteristic Equation]]

> [!exam] Counting and recurrence rubric (inferred)
> Counting, 15 points: correct model and rule (order? repetition? complement?) 8, correct answer with work shown 7. Recurrence solving, 20 points: characteristic polynomial and roots 6, general form 6, coefficients solved 8. An unexplained number earns little.

### Q58. Passwords with at least one digit
**Type:** counting · **Difficulty:** Easy · **Points:** 15

How many length-6 passwords use characters from the 26 letters (case-insensitive) and 10 digits and contain at least one digit?

> [!success]- Solution and rubric
> Complement: all strings minus strings with no digit, $36^6 - 26^6 = 2{,}176{,}782{,}336 - 308{,}915{,}776 = 1{,}867{,}866{,}560$.

### Q59. Rearranging letters
**Type:** counting · **Difficulty:** Easy · **Points:** 15

How many distinct arrangements of MISSISSIPPI are there?

> [!success]- Solution and rubric
> 11 letters: M once, I four times, S four times, P twice. $\dfrac{11!}{1!\,4!\,4!\,2!} = 34{,}650$ (division rule: each arrangement is counted $4!\,4!\,2!$ times among the $11!$ orders).

### Q60. Committees with a lower bound
**Type:** counting · **Difficulty:** Medium · **Points:** 15

How many 5-person committees can be chosen from 7 women and 6 men if the committee has at least 2 women?

> [!success]- Solution and rubric
> Complement: $\binom{13}{5} - \binom{6}{5} - \binom{7}{1}\binom{6}{4} = 1287 - 6 - 105 = 1176$.
> Direct check: $\sum_{w=2}^{5}\binom{7}{w}\binom{6}{5-w} = 420 + 525 + 210 + 21 = 1176$.
> **Trap.** "Pick 2 women, then any 3 others" gives $\binom{7}{2}\binom{11}{3} = 3465$, which counts a committee with 3 women several times.

### Q61. Stars and bars
**Type:** counting · **Difficulty:** Medium · **Points:** 15 ((a) 7, (b) 8)

How many solutions does $x_1 + x_2 + x_3 + x_4 = 12$ have (a) in nonnegative integers; (b) with every $x_i \ge 2$?

> [!success]- Solution and rubric
> (a) 12 stars, 3 bars: $\binom{15}{3} = 455$.
> (b) Substitute $y_i = x_i - 2 \ge 0$: $y_1 + \dots + y_4 = 4$, so $\binom{7}{3} = 35$.

### Q62. Inclusion-exclusion with three sets
**Type:** counting · **Difficulty:** Medium · **Points:** 15

How many integers from 1 to 1000 are divisible by 3, 5 or 7?

> [!success]- Solution and rubric
> $\lfloor 1000/3 \rfloor + \lfloor 1000/5 \rfloor + \lfloor 1000/7 \rfloor - \lfloor 1000/15 \rfloor - \lfloor 1000/21 \rfloor - \lfloor 1000/35 \rfloor + \lfloor 1000/105 \rfloor$
> $= 333 + 200 + 142 - 66 - 47 - 28 + 9 = 543$.

### Q63. Round tables (division rule)
**Type:** counting · **Difficulty:** Medium · **Points:** 15

Six people sit around a round table; seatings that differ by a rotation are the same. (a) How many seatings are there? (b) How many have two particular people sitting together? (c) Apart?

> [!success]- Solution and rubric
> (a) $6!/6 = 120$. (b) Glue the pair into one block: 5 units around a table, $5!/5 = 24$, times 2 orders inside the block, $48$. (c) $120 - 48 = 72$.

### Q64. A counting tree (fresh variant of the vending-machine model)
**Type:** counting · **Difficulty:** Medium · **Points:** 15

Draw a counting tree for the number of ways to pay exactly 20 cents with nickels and dimes when the order of coins matters. How many ways are there? Write a recurrence for $T(n)$, the number of ordered ways to pay $n$ cents.

> [!success]- Solution and rubric
> The root splits on the first coin (N or D); each branch continues until the total is 20. Leaves: NNNN, NND, NDN, DNN, DD, so **5 ways**.
> $T(n) = T(n - 5) + T(n - 10)$ for $n \ge 10$, with $T(0) = 1$ and $T(5) = 1$, so $T(10) = 2$, $T(15) = 3$, $T(20) = 5$ (Fibonacci numbers in disguise).

### Q65. Graph colorings by inclusion-exclusion (L20 archetype)
**Type:** counting · **Difficulty:** Medium · **Points:** 15

How many ways can the vertices of the cycle $C_4$ be colored with 3 colors so that adjacent vertices differ?

> [!success]- Solution and rubric
> Let $A_e$ be the colorings where edge $e$'s endpoints match. Forcing $j$ chosen edges to match merges vertices; for $j \le 3$ edges of $C_4$ this leaves $4 - j$ free classes, and all 4 edges leave 1 class. So
> $$3^4 - \binom{4}{1}3^3 + \binom{4}{2}3^2 - \binom{4}{3}3^1 + \binom{4}{4}3^1 = 81 - 108 + 54 - 12 + 3 = 18.$$
> (Brute force over all 81 colorings agrees.)

### Q66. Model a counting problem with a recurrence
**Type:** recurrence · **Difficulty:** Easy · **Points:** 15

Let $a_n$ be the number of binary strings of length $n$ with no two consecutive 1s. Find a recurrence with initial conditions, and compute $a_5$.

> [!success]- Solution and rubric
> Split on the last character. Ending in 0: any valid string of length $n-1$. Ending in 1: the previous character must be 0, so any valid string of length $n-2$ followed by 01. So $a_n = a_{n-1} + a_{n-2}$ for $n \ge 3$, with $a_1 = 2$ and $a_2 = 3$. Then $a_3 = 5$, $a_4 = 8$, $a_5 = 13$.

### Q67. Solve a homogeneous LRCC, then prove it
**Type:** recurrence and induction proof · **Difficulty:** Medium · **Points:** 30 ((a) 15, (b) 15)

(a) Solve $a_n = a_{n-1} + 6a_{n-2}$ with $a_0 = 3$, $a_1 = 4$. (b) Use strong induction to prove your answer.

> [!success]- Solution and rubric
> (a) Characteristic polynomial $x^2 - x - 6 = (x - 3)(x + 2)$, roots $3$ and $-2$. General form $a_n = d_1 3^n + d_2(-2)^n$. From $a_0$: $d_1 + d_2 = 3$. From $a_1$: $3d_1 - 2d_2 = 4$. So $5d_1 = 10$, $d_1 = 2$, $d_2 = 1$:
> $$a_n = 2\cdot 3^n + (-2)^n.$$
> (b) *Proof.* (Base cases) $n = 0$: $2 + 1 = 3$. $n = 1$: $6 - 2 = 4$.
> (Induction step) Suppose $a_j = 2\cdot 3^j + (-2)^j$ for all $0 \le j \le k$, for some $k \ge 1$. Then
> $a_{k+1} = a_k + 6a_{k-1} = 2\cdot3^k + (-2)^k + 12\cdot 3^{k-1} + 6(-2)^{k-1} = 6\cdot 3^k + 4(-2)^{k-1} = 2\cdot 3^{k+1} + (-2)^{k+1}$.
> So the formula holds for all $n \ge 0$ by strong induction. $\blacksquare$

### Q68. A repeated root
**Type:** recurrence · **Difficulty:** Medium · **Points:** 20

Solve $a_n = 6a_{n-1} - 9a_{n-2}$ with $a_0 = 1$, $a_1 = 6$.

> [!success]- Solution and rubric
> $x^2 - 6x + 9 = (x-3)^2$: root 3 with multiplicity 2, so $a_n = (d_1 + d_2 n)3^n$. $a_0 = d_1 = 1$; $a_1 = 3(1 + d_2) = 6$ gives $d_2 = 1$. So $a_n = (n+1)3^n$.

### Q69. Nonhomogeneous, exponential forcing
**Type:** recurrence · **Difficulty:** Hard · **Points:** 20

Solve $a_n = 3a_{n-1} + 2^n$ with $a_0 = 1$.

> [!success]- Solution and rubric
> Homogeneous part: $x - 3 = 0$, so $h(n) = d\,3^n$. Forcing $f(n) = 1\cdot 2^n$ with $s = 2$, not a root, so $m = 0$ and the general form is $a_n = d\,3^n + e\,2^n$. Generate an extra initial condition: $a_1 = 3(1) + 2 = 5$. Then $d + e = 1$ and $3d + 2e = 5$, so $d = 3$, $e = -2$:
> $$a_n = 3^{n+1} - 2^{n+1}.$$
> Check: $a_2 = 3(5) + 4 = 19 = 27 - 8$.

### Q70. Nonhomogeneous with $s = 1$ (the $n^m$ shift)
**Type:** recurrence · **Difficulty:** Hard · **Points:** 20

Solve $a_n = a_{n-1} + 2n + 1$ with $a_0 = 1$.

> [!success]- Solution and rubric
> Homogeneous: $x - 1 = 0$, root 1, $h(n) = d$. Forcing $(1 + 2n)\cdot 1^n$: $s = 1$ **is** a root of multiplicity 1, so multiply by $n^1$: $a_n = d + n(e_0 + e_1 n)$. Three unknowns need three conditions: $a_0 = 1$, $a_1 = 4$, $a_2 = 9$. Then $d = 1$, $1 + e_0 + e_1 = 4$, $1 + 2e_0 + 4e_1 = 9$, so $e_1 = 1$, $e_0 = 2$:
> $$a_n = n^2 + 2n + 1 = (n+1)^2.$$
> **Trap.** Guessing $d + e_0 + e_1 n$ without the $n$ shift makes the constant $e_0$ collide with $d$, and the system has no solution. L22: "something is wrong if $h(n)$ and $F(n)$ have any common terms".

### Q71. Bounded stars and bars
**Type:** counting · **Difficulty:** Hard · **Points:** 15

In how many ways can 10 identical candies be given to 4 children if no child gets more than 4?

> [!success]- Solution and rubric
> Without the cap: $\binom{13}{3} = 286$. Let $A_i$ be the distributions where child $i$ gets at least 5; giving child $i$ five first leaves 5 candies: $|A_i| = \binom{8}{3} = 56$. Two children with at least 5 each uses all 10: $|A_i \cap A_j| = 1$. Three is impossible.
> $$286 - 4(56) + \binom{4}{2}(1) = 286 - 224 + 6 = 68.$$

### Q72. General form only (Big-O style)
**Type:** recurrence · **Difficulty:** Medium · **Points:** 15

Find the general form of the solution to $b_n = 2b_{n-1} + 5b_{n-2} - 6b_{n-3}$.

> [!success]- Solution and rubric
> $c(x) = x^3 - 2x^2 - 5x + 6$. Test $x = 1$: $1 - 2 - 5 + 6 = 0$, so divide (synthetic division): $x^3 - 2x^2 - 5x + 6 = (x - 1)(x^2 - x - 6) = (x-1)(x-3)(x+2)$. Distinct roots $1, 3, -2$:
> $$b_n = d_1 + d_2\,3^n + d_3(-2)^n.$$

---

## Module 8: automata and computability

> [!warning] Final-exam scope
> For the final, only the DFA and pumping-lemma questions in this section count. L27 slide 2 says "NO COMPUTABILITY", and countability is not on its list ([[L27 Final Exam Review]]). The official practice final is worked in [[Practice Final Walkthrough]].

Links: [[L23 Deterministic Finite Automata]] · [[L24 Regular Languages and the Pumping Lemma]] · [[L25 Countability and Diagonalization]] · [[L26 Computability and Reductions]] · [[Deterministic Finite Automata]] · [[Pumping Lemma]] · [[Diagonalization]] · [[Problem Reductions]] · [[Halting Problem]]

> [!exam] Automata rubric (inferred)
> Pumping-lemma proofs, 20 points: choose $w$ correctly in terms of $p$ (show $w \in L$, $|w| \ge p$) 6, handle **every** split with $|xy| \le p$, $|y| \ge 1$ 7, pick $i$ and show $xy^iz \notin L$ 7. Reductions: assume a decider 4, construction 8, correctness both ways 8.

### Q73. Trace a DFA
**Type:** automata · **Difficulty:** Easy · **Points:** 10

$M = \langle \Sigma = \{0,1\}, Q = \{q_0, q_1, q_2\}, \delta, q_0, Q_{acc} = \{q_0\}\rangle$ where $\delta(q_i, 0) = q_i$ and $\delta(q_i, 1) = q_{(i+1) \bmod 3}$. Which of $0110$, $111$, $10101$, $\epsilon$ does $M$ accept? Describe $L(M)$.

> [!success]- Solution and rubric
> The state records the number of 1s read so far, mod 3. $0110$: two 1s, ends in $q_2$, **reject**. $111$: three 1s, ends in $q_0$, **accept**. $10101$: three 1s, **accept**. $\epsilon$: stays in $q_0$, **accept**. $L(M)$ = binary strings whose number of 1s is a multiple of 3.

### Q74. Design a DFA
**Type:** automata · **Difficulty:** Medium · **Points:** 15 (states with meaning 5, complete $\delta$ 7, accept set 3)

Give a DFA (as a 5-tuple with a transition table) for $L = \{w \in \{0,1\}^* \mid w \text{ ends in } 01\}$. Trace it on $1101$.

> [!success]- Solution and rubric
> States: $s_0$ (no progress), $s_1$ (last symbol 0), $s_2$ (last two symbols 01). $M = \langle \{0,1\}, \{s_0, s_1, s_2\}, \delta, s_0, \{s_2\}\rangle$:
>
> | $\delta$ | 0 | 1 |
> |---|---|---|
> | $s_0$ | $s_1$ | $s_0$ |
> | $s_1$ | $s_1$ | $s_2$ |
> | $s_2$ | $s_1$ | $s_0$ |
>
> Trace $1101$: $s_0 \xrightarrow{1} s_0 \xrightarrow{1} s_0 \xrightarrow{0} s_1 \xrightarrow{1} s_2$, accept. (Checked against every string up to length 10.)

### Q75. Prove a language is regular (instructor's two-inclusion format)
**Type:** automata · **Difficulty:** Medium · **Points:** 20 (machine 6, $L \subseteq L(M)$ 7, $L(M) \subseteq L$ 7)

Prove that $L = \{w \in \{0,1\}^* \mid w \text{ starts with } 1\}$ is regular.

> [!success]- Solution and rubric
> *Proof.* Consider $M$ with states $s$ (start), $a$ (accept) and $t$ (trap): $\delta(s, 1) = a$, $\delta(s, 0) = t$, and $a$ and $t$ loop to themselves on both symbols; $Q_{acc} = \{a\}$.
> ($L \subseteq L(M)$) Let $w$ start with 1. The first symbol moves $M$ to $a$, which it never leaves, so $M$ ends in $a$ and accepts.
> ($L(M) \subseteq L$) Let $w \notin L$. (Case $w = \epsilon$) $M$ ends in $s$ and rejects. (Case $w$ starts with 0) $M$ moves to $t$ and stays there, so it rejects. Hence everything $M$ accepts is in $L$.
> So $L = L(M)$ and $L$ is regular. $\blacksquare$

### Q76. Pumping lemma, basic
**Type:** automata · **Difficulty:** Medium · **Points:** 20

Prove that $L = \{0^n 1^{2n} \mid n \ge 0\}$ is not regular.

> [!success]- Solution and rubric
> *Proof.* Let $p$ be an arbitrary positive integer and consider $w = 0^p 1^{2p}$. Then $w \in L$ and $|w| = 3p \ge p$. Let $w = xyz$ be any division with $|y| \ge 1$ and $|xy| \le p$. Since the first $p$ symbols of $w$ are 0s, $y = 0^j$ with $1 \le j \le p$. Consider $xy^2z = 0^{p+j}1^{2p}$. It would be in $L$ only if $2p = 2(p + j)$, that is $j = 0$, which is false. So $xy^2z \notin L$, and by the pumping lemma $L$ is not regular. $\blacksquare$

### Q77. Pumping lemma, squares
**Type:** automata · **Difficulty:** Hard · **Points:** 20

Prove that $L = \{0^{n^2} \mid n \ge 0\}$ is not regular.

> [!success]- Solution and rubric
> *Proof.* Let $p$ be an arbitrary positive integer and consider $w = 0^{p^2} \in L$, with $|w| = p^2 \ge p$. For any division $w = xyz$ with $|y| \ge 1$ and $|xy| \le p$, $y = 0^j$ with $1 \le j \le p$. Then $|xy^2z| = p^2 + j$ and
> $$p^2 < p^2 + j \le p^2 + p < p^2 + 2p + 1 = (p+1)^2.$$
> A length strictly between consecutive squares is not a square, so $xy^2z \notin L$. By the pumping lemma, $L$ is not regular. $\blacksquare$

### Q78. The pumping lemma in formal logic (practice midterm Q3 archetype)
**Type:** formal logic · **Difficulty:** Medium · **Points:** 30 ((a) 15, (b) 15)

(a) Write the pumping lemma in formal logic, using $R(L)$ for "$L$ is regular". (b) Write the condition that proves $L$ is **not** regular (the negation of the lemma's conclusion), with $\neg$ pushed inside.

> [!success]- Solution and rubric
> (a) $\forall L\; \Big[R(L) \to \exists p\; \forall w\, \big( (w \in L \land |w| \ge p) \to \exists x\,\exists y\,\exists z\, ( w = xyz \land |y| \ge 1 \land |xy| \le p \land \forall i \ge 0,\ xy^iz \in L ) \big) \Big]$
> (b) $\forall p\; \exists w\; \Big( w \in L \land |w| \ge p \land \forall x\,\forall y\,\forall z\, \big( (w = xyz \land |y| \ge 1 \land |xy| \le p) \to \exists i \ge 0,\ xy^iz \notin L \big) \Big)$
> Every quantifier flips and the innermost membership is negated. By the contrapositive of (a), proving (b) proves $\neg R(L)$.
> **Rubric.** Quantifier order is half the credit: $\exists p$ comes before $\forall w$ in the lemma.

### Q79. A countable set
**Type:** set, function or relation (countability) · **Difficulty:** Easy · **Points:** 15

Prove that the set $O = \{1, 3, 5, \dots\}$ of odd natural numbers is countable.

> [!success]- Solution and rubric
> *Proof.* Let $f : \mathbb{N} \to O$, $f(n) = 2n + 1$, which is odd, so $f$ maps into $O$. (onto) If $y \in O$, $y = 2k + 1$ with $k \in \mathbb{N}$, and $f(k) = y$. (one-to-one) $2a + 1 = 2b + 1$ gives $a = b$. So $|O| = |\mathbb{N}|$ and $O$ is countable. $\blacksquare$

### Q80. Diagonalization
**Type:** automata and computability · **Difficulty:** Hard · **Points:** 20 (assume a bijection 5, diagonal construction 10, contradiction 5)

Prove that the set $B$ of all infinite binary sequences $(b_0, b_1, b_2, \dots)$ is uncountable.

> [!success]- Solution and rubric
> *Proof.* Suppose $B$ were countable. $B$ is infinite, so there is a bijection $f : \mathbb{N} \to B$; write $f(i) = (f(i)_0, f(i)_1, \dots)$. Define $s = (s_0, s_1, \dots)$ by $s_i = 1 - f(i)_i$. Then $s \in B$, but for every $i$, $s$ differs from $f(i)$ in position $i$, so $s \ne f(i)$. So $f$ is not onto. $\Rightarrow\Leftarrow$ Hence $B$ is uncountable. $\blacksquare$

### Q81. A reduction from the universal language
**Type:** computability · **Difficulty:** Medium · **Points:** 20

Prove that $L_\epsilon = \{\langle M\rangle \mid M \text{ accepts } \epsilon\}$ is undecidable.

> [!success]- Solution and rubric
> *Proof.* Suppose $L_\epsilon$ were decidable with decider $D$. Build a decider for $L_u = \{\langle M, w\rangle \mid w \in L(M)\}$: on input $\langle M, w\rangle$, construct the machine $A$ that, on any input $x$, ignores $x$, simulates $M$ on $w$, and accepts if $M$ accepts. Run $D$ on $\langle A\rangle$ and answer as it does.
> If $M$ accepts $w$, $A$ accepts every input, including $\epsilon$, so $D$ accepts. If $M$ does not accept $w$, $A$ accepts nothing, so $D$ rejects. Constructing $A$ is mechanical and $D$ always halts, so this decides $L_u$, which L26 shows is undecidable. $\Rightarrow\Leftarrow$ $\blacksquare$

### Q82. Recognizable or decidable?
**Type:** computability · **Difficulty:** Easy · **Points:** 10

For each language, say whether it is decidable, recognizable but not decidable, or not recognizable: (a) $L_u$; (b) the halting language $L_h$; (c) $L_d = \{\langle M\rangle \mid \langle M\rangle \notin L(M)\}$; (d) any regular language.

> [!success]- Solution and rubric
> (a) Recognizable, not decidable (simulate $M$ on $w$; it may loop). (b) Recognizable, not decidable (L26 exercise). (c) Not recognizable (diagonal argument). (d) Decidable: a DFA reads its input once and always halts.

### Q83. Rice's theorem: which properties are decidable?
**Type:** computability · **Difficulty:** Medium · **Points:** 15 (3 each)

Decidable or undecidable? (a) $\{\langle M\rangle \mid 0101 \in L(M)\}$ (b) $\{\langle M\rangle \mid M \text{ has more than 5 states}\}$ (c) $\{\langle M\rangle \mid M \text{ accepts some string within 100 steps}\}$ (d) $\{\langle M\rangle \mid L(M) \text{ is regular}\}$ (e) $\{\langle M\rangle \mid L(M) \text{ is recognizable}\}$

> [!success]- Solution and rubric
> (a) Undecidable: a nontrivial property of the language (Rice). (b) Decidable: a property of the machine's description, not its language; count the states. (c) Decidable: within 100 steps $M$ reads at most 100 symbols, so simulate it for 100 steps on every string of length at most 100, a finite job. (d) Undecidable (an L26 example). (e) Decidable: trivial property (every $L(M)$ is recognizable), so accept every input.

---

## Final-exam gap boosters (Skills 2, 3 and 4)

Links: [[L27 Final Exam Review]] · [[L18 Graph Traversals]] · [[L17 MST Algorithms and Correctness]] · [[L15 Isomorphisms and Trees]] · [[Breadth-First Search]] · [[Depth-First Search]] · [[Minimum Spanning Trees]] · [[Graph Isomorphism]] · [[Final Exam Micro-Drills]]

### Q84. BFS non-tree edges never skip a level
**Type:** graph proof · **Difficulty:** Hard · **Points:** 20 (proof structure 5, proof idea 10, fully correct 5)

Let $T$ be a breadth-first search tree of a connected undirected graph $G = (V, E)$ rooted at vertex $r$, and let $\operatorname{level}(v)$ denote the level (depth) of vertex $v$ in $T$, with $\operatorname{level}(r) = 0$. Use **proof by contradiction** to prove that no non-tree edge (indeed, no edge at all) of $G$ connects two vertices whose levels differ by $2$ or more; that is, for every edge $(u, v) \in E$, $|\operatorname{level}(u) - \operatorname{level}(v)| \le 1$.

> [!success]- Solution and rubric
> *Proof.* Suppose, for contradiction, that $T$ is a BFS tree of $G$ rooted at $r$, yet $G$ contains a non-tree edge $(u, v) \in E$ with $|\operatorname{level}(u) - \operatorname{level}(v)| \ge 2$. Without loss of generality, suppose $\operatorname{level}(u) < \operatorname{level}(v)$, so $\operatorname{level}(v) \ge \operatorname{level}(u) + 2$.
>
> By the definition of breadth-first search, BFS processes vertices in non-decreasing order of level using a FIFO queue: every vertex on level $k$ is dequeued and all of its neighbors are examined before any vertex on level $k + 1$ is dequeued. Consider the step when $u$ (at level $k = \operatorname{level}(u)$) is dequeued and its neighbor $v$ is scanned across edge $(u, v)$:
> - *Case 1: $v$ is unvisited at that moment.* Then BFS immediately discovers $v$ as a child of $u$ and assigns $\operatorname{level}(v) = \operatorname{level}(u) + 1$, contradicting $\operatorname{level}(v) \ge \operatorname{level}(u) + 2$.
> - *Case 2: $v$ was already visited before $u$ was dequeued.* Because BFS discovers vertices in non-decreasing level order and only vertices of level at most $k$ have been dequeued up to that moment, $v$ was discovered by a vertex of level at most $k$, so $\operatorname{level}(v) \le k + 1 = \operatorname{level}(u) + 1$, again contradicting $\operatorname{level}(v) \ge \operatorname{level}(u) + 2$.
>
> In both cases we reach a contradiction. $\Rightarrow\Leftarrow$ Therefore every edge $(u, v) \in E$ satisfies $|\operatorname{level}(u) - \operatorname{level}(v)| \le 1$. $\blacksquare$
>
> **Rubric (20 pts, mirrors course 5/10/5 contradiction split):** proof structure 5 (assume $T$ is a BFS tree and an edge $(u, v)$ has $|\operatorname{level}(u) - \operatorname{level}(v)| \ge 2$; name the contradiction at the end) · proof idea 10 (WLOG $\operatorname{level}(u) < \operatorname{level}(v)$ and inspect what happens when BFS processes $u$ and scans edge $(u, v)$) · fully correct 5 (explicitly covering both cases — $v$ unvisited vs. $v$ already visited — using the FIFO level-order property of BFS).

### Q85. DAG topological sort and BFS shortest-path counts
**Type:** graph proof (computation) · **Difficulty:** Medium · **Points:** 20 ((a) 10, (b) 10)

Consider the 7-vertex directed acyclic graph $D$ on $\{a, b, c, d, e, f, g\}$ with 10 directed edges:
$$a \to c,\quad a \to d,\quad b \to d,\quad b \to e,\quad c \to e,\quad c \to f,\quad d \to e,\quad d \to f,\quad e \to g,\quad f \to g.$$

- (a) Run depth-first search on $D$ iterating over outer starting vertices and outgoing neighbors in alphabetical order. Give the DFS discovery order, the DFS finishing order, and the resulting topological order (note where DFS must restart). Explain in one sentence why the discovery order itself is **not** a valid topological order.
- (b) Now ignore edge directions to form the underlying undirected graph $G$, and run breadth-first search from $a$ (alphabetical neighbors). Give the BFS visiting order, each vertex's level $d(a, v)$, and the BFS tree edges. Then compute $sp(a, v)$ — the number of shortest paths from $a$ to $v$ — for every vertex $v \in V$, justifying your formula directly by cases ($v = a$ and $v \ne a$; induction is optional).

> [!success]- Solution and rubric
> **(a) Alphabetical DFS and topological sort (10 pts):**
> - Start at $a$: $a \to c \to e \to g$ (finish $g$, then finish $e$); back at $c$, visit $f$ ($g$ already visited, finish $f$, finish $c$); back at $a$, visit $d$ ($e, f$ already visited, finish $d$, finish $a$).
> - Restart at the first unvisited vertex $b$: neighbors $d, e$ are already visited, so finish $b$.
> - **Discovery order:** $a, c, e, g, f, d, b$.
> - **Finishing order:** $g, e, f, c, d, a, b$.
> - **Topological order (reverse finishing order):** $b, a, d, c, f, e, g$. (Check: every directed edge points left to right.)
> - **Why discovery order fails:** edge $b \to d$ points backward in the discovery order because $d$ was discovered from $a$ before DFS ever restarted at $b$.
>
> **(b) BFS on the underlying undirected graph $G$ from $a$ and $sp(a, v)$ (10 pts):**
> - **BFS visiting order:** $a, c, d, e, f, b, g$.
> - **Levels / distances $d(a, v)$:** $L_0 = \{a\}$ ($0$); $L_1 = \{c, d\}$ ($1$); $L_2 = \{e, f, b\}$ ($2$); $L_3 = \{g\}$ ($3$).
> - **BFS tree edges:** $ac, ad, ce, cf, db, eg$ (6 edges). **Cross edges:** $be$ ($L_2$–$L_2$, same level), $de$ ($L_1$–$L_2$), $df$ ($L_1$–$L_2$), $fg$ ($L_2$–$L_3$).
> - **Direct case justification (no induction required):**
>   - *Case $v = a$:* there is a unique length-0 path $(a)$, so $sp(a, a) = 1$.
>   - *Case $v \ne a$ (level $k \ge 1$):* every shortest path from $a$ to $v$ has length $k$, so its penultimate vertex must be a neighbor of $v$ on level $k - 1$ (either its BFS parent $p$ or a cross-edge neighbor in $L_{k-1}$; same-level cross edges such as $be$ produce paths of length $k + 1$ and do not contribute). Summing over disjoint choices of the penultimate vertex gives $sp(a, v) = sp(a, p) + \sum_{x \in C \cap L_{k-1}} sp(a, x)$.
> - **Exact counts (verified by brute-force script):**
>   - $sp(a, a) = 1$
>   - $sp(a, c) = 1$, $sp(a, d) = 1$
>   - $sp(a, b) = sp(a, d) = 1$
>   - $sp(a, e) = sp(a, c) + sp(a, d) = 1 + 1 = 2$ *(note: same-level edge $be$ does not add to $sp(a, e)$)*
>   - $sp(a, f) = sp(a, c) + sp(a, d) = 1 + 1 = 2$
>   - $sp(a, g) = sp(a, e) + sp(a, f) = 2 + 2 = \mathbf{4}$ (paths $aceg, adeg, acfg, adfg$).
>
> **Rubric (20 pts):** (a) 10 (DFS restart at $b$ and finishing order 4; reversed topological order 4; explaining why discovery order fails on $b \to d$ 2) · (b) 10 (BFS order, levels, tree edges 4; direct two-case justification excluding same-level cross edge $be$ 3; exact $sp(a, v)$ counts ending in $sp(a, g) = 4$ 3).

### Q86. Kruskal and Prim with tied weights plus the unique lightest-edge exchange proof
**Type:** graph proof (computation) · **Difficulty:** Medium · **Points:** 20 ((a) 10, (b) 10)

Consider the 8-vertex connected weighted graph $G$ on $\{a, b, c, d, e, f, g, h\}$ with 13 edges:
$$ef{:}2,\quad ab{:}3,\quad fh{:}3,\quad bc{:}4,\quad ce{:}4,\quad de{:}4,\quad ac{:}5,\quad bd{:}5,\quad cd{:}6,\quad eg{:}6,\quad fg{:}6,\quad df{:}7,\quad gh{:}8.$$

- (a) Run **Kruskal's algorithm** (breaking ties in alphabetical order of endpoint pairs), listing every accepted edge, every rejected edge before termination with the cycle it closes, and the total weight. Then run **Prim's algorithm** starting at vertex $a$ (breaking any weight tie in favor of the alphabetically **later** endpoint pair). Verify that the two runs produce **two distinct** valid MSTs of equal minimum weight.
- (b) Prove by contradiction (exchange argument) that in **any** connected weighted graph, if a vertex $v$ has a **unique** lightest incident edge $e^*$ (that is, $w(e^*) < w(e')$ strictly for every other edge $e'$ incident on $v$), then $e^*$ belongs to **every** minimum spanning tree of the graph.

> [!success]- Solution and rubric
> **(a) Kruskal and Prim with ties (10 pts):**
> - **Kruskal (alphabetical tie-break):** sorted order $ef{:}2$, $ab{:}3$, $fh{:}3$, $bc{:}4$, $ce{:}4$, $de{:}4$, $ac{:}5$, $bd{:}5$, $cd{:}6$, $eg{:}6$, $fg{:}6$, $df{:}7$, $gh{:}8$.
>   1. Accept $ef{:}2$, $ab{:}3$, $fh{:}3$, $bc{:}4$, $ce{:}4$, $de{:}4$ (6 edges; no cycles yet).
>   2. **Reject $ac{:}5$** (closes $a - b - c - a$).
>   3. **Reject $bd{:}5$** (closes $b - c - e - d - b$).
>   4. **Reject $cd{:}6$** (closes $c - e - d - c$).
>   5. Accept **$eg{:}6$** (7 edges $= n - 1$, stop).
>   - Tree $T_1 = \{ef, ab, fh, bc, ce, de, eg\}$, total weight $2 + 3 + 3 + 4 + 4 + 4 + 6 = \mathbf{26}$.
> - **Prim from $a$ (reverse-alphabetical tie-break):**
>   1. $\{a\} \to$ **$ab{:}3$** (unique lightest).
>   2. $\{a, b\} \to$ **$bc{:}4$** (vs. $ac{:}5, bd{:}5$).
>   3. $\{a, b, c\} \to$ **$ce{:}4$** (vs. $bd{:}5, cd{:}6$).
>   4. $\{a, b, c, e\} \to$ **$ef{:}2$**.
>   5. $\{a, b, c, e, f\} \to$ **$fh{:}3$**.
>   6. $\{a, b, c, e, f, h\} \to$ **$de{:}4$** *(touches earlier tree vertex $e$, NOT last-added vertex $h$ whose only remaining edge is $gh{:}8$!)*.
>   7. $\{a, b, c, d, e, f, h\} \to$ frontier edges to $g$ are $eg{:}6$, $fg{:}6$, $gh{:}8$; breaking the weight-6 tie in favor of the later pair chooses **$fg{:}6$**.
>   - Tree $T_2 = \{ab, bc, ce, ef, fh, de, fg\}$, total weight $3 + 4 + 4 + 2 + 3 + 4 + 6 = \mathbf{26}$.
> - Both $T_1$ and $T_2$ are spanning trees of weight $26$, and $T_1 \ne T_2$ (they swap $eg{:}6$ for $fg{:}6$; brute force over all $\binom{13}{7}$ subsets confirms these are the exact 2 MSTs of $G$).
>
> **(b) Unique lightest incident edge proof (10 pts):**
> *Proof.* Let $G$ be a connected weighted graph and let $e^* = (v, u)$ be the unique lightest edge incident on vertex $v$. Suppose, for contradiction, that some minimum spanning tree $T$ of $G$ does not contain $e^*$.
>
> Because $T$ is a spanning tree, $T$ is connected and contains both $v$ and $u$, so $T$ has a unique simple $(v, u)$-path $P : v = x_0, x_1, \dots, x_m = u$ (with $m \ge 2$ since $e^* \notin T$). Let $e' = (v, x_1)$ be the first edge of $P$. Notice that $e'$ is incident on $v$ and $e' \ne e^*$ (since $e' \in T$ while $e^* \notin T$). By the strict uniqueness of $e^*$, we have $w(e^*) < w(e')$.
>
> Adding $e^*$ to $T$ creates the unique cycle $C = P + e^*$, which contains $e'$. Define $T' = T + e^* - e'$. Removing an edge of the unique cycle $C$ keeps $T'$ connected, and $|E(T')| = |E(T)| = n - 1$, so $T'$ is a spanning tree of $G$. Its total weight is
> $$w(T') = w(T) + w(e^*) - w(e') < w(T),$$
> contradicting the assumption that $T$ is a minimum spanning tree. $\Rightarrow\Leftarrow$ Therefore $e^*$ belongs to every MST of $G$. $\blacksquare$
> *(Sanity check on part (a): $ab{:}3$ at $a$, $ef{:}2$ at $e$ and $f$, and $fh{:}3$ at $h$ are each uniquely lightest at their vertex, and indeed all three lie in both $T_1$ and $T_2$.)*
>
> **Rubric (20 pts):** (a) 10 (Kruskal order + all three rejections $ac, bd, cd$ with cycles 5; Prim order catching $de{:}4$ at Step 6 and $fg{:}6$ at Step 7 + equal weight 26 5) · (b) 10 (contradiction opening 2; unique cycle $P + e^*$ and picking first edge $e'$ at $v$ 3; verifying $T' = T + e^* - e'$ is a spanning tree and strict inequality $w(T') < w(T)$ gives contradiction 5).

### Q87. $K_{3,3}$ and the triangular prism: same degree sequence, not isomorphic
**Type:** graph proof · **Difficulty:** Medium · **Points:** 20 (proof structure 5, proof idea 10, fully correct 5)

Let $K_{3,3}$ be the complete bipartite graph with bipartition $U = \{u_1, u_2, u_3\}$ and $W = \{w_1, w_2, w_3\}$ (edges join every $u_i$ to every $w_j$). Let $H$ be the **triangular prism** on 6 vertices $\{a_1, a_2, a_3, b_1, b_2, b_3\}$ with edges forming two triangles ($a_1 a_2, a_2 a_3, a_3 a_1$ and $b_1 b_2, b_2 b_3, b_3 b_1$) plus the three rungs $a_1 b_1, a_2 b_2, a_3 b_3$.

- (a) Show that $K_{3,3}$ and $H$ have the same number of vertices, the same number of edges, and the same degree sequence.
- (b) Use **proof by contradiction** and a cycle-length invariant to prove that $K_{3,3} \not\cong H$. Name the assumed isomorphism $f$ and every vertex explicitly, and state which properties of $f$ each step uses.

> [!success]- Solution and rubric
> **(a) Matching basic invariants:** Both $K_{3,3}$ and $H$ have $6$ vertices, $9$ edges, and are $3$-regular (degree sequence $3, 3, 3, 3, 3, 3$; check by Handshake Lemma: $6 \cdot 3 = 18 = 2 \cdot 9$). Thus vertex count, edge count, and degree sequence cannot distinguish them (`M6.1`).
>
> **(b) Non-isomorphism via 3-cycles.**
> *Proof.* Suppose, for contradiction, that $H \cong K_{3,3}$, and let $f : V(H) \to V(K_{3,3})$ be an isomorphism. In $H$, the vertices $a_1, a_2, a_3$ are pairwise distinct and form a 3-cycle: $a_1 a_2, a_2 a_3, a_3 a_1 \in E(H)$.
>
> Consider their images $x_1 = f(a_1)$, $x_2 = f(a_2)$, and $x_3 = f(a_3)$ in $V(K_{3,3})$.
> - Because $f$ is **one-to-one** and $a_1, a_2, a_3$ are distinct, the vertices $x_1, x_2, x_3$ are pairwise distinct.
> - Because $f$ **preserves edges**, $a_1 a_2, a_2 a_3, a_3 a_1 \in E(H)$ implies $x_1 x_2, x_2 x_3, x_3 x_1 \in E(K_{3,3})$, so $x_1, x_2, x_3, x_1$ is a 3-cycle (triangle) in $K_{3,3}$.
>
> However, $K_{3,3}$ is bipartite with two partite sets $U$ and $W$, and no edge joins two vertices in the same set. Since there are $3$ vertices $x_1, x_2, x_3$ placed into $2$ sets $U$ and $W$, by the pigeonhole principle at least two of them — say $x_i$ and $x_j$ ($i \ne j$) — belong to the same partite set. Then $x_i x_j \notin E(K_{3,3})$, contradicting $x_i x_j \in E(K_{3,3})$ from the 3-cycle above. $\Rightarrow\Leftarrow$ (Equivalently, $K_{3,3}$ contains $0$ triangles while $H$ contains $2$, verified by script.) Hence $K_{3,3} \not\cong H$. $\blacksquare$
>
> **Rubric (20 pts, mirrors course 5/10/5 isomorphism contradiction split):** proof structure 5 (assume $f : V(H) \to V(K_{3,3})$ is an isomorphism; end by naming the contradiction) · proof idea 10 (identify matching $6, 9, 3$-regular invariants, pick the explicit 3-cycle $a_1, a_2, a_3$ in $H$, map it forward through $f$, and refute 3-cycles in bipartite $K_{3,3}$) · fully correct 5 (explicitly using one-to-one for distinctness of $x_1, x_2, x_3$, edge preservation for all three edges, and justifying why $K_{3,3}$ has no 3-cycle).

---

## Sources

- CS 810-B Fall 2026 lecture decks L01-L26 (plain, short and in-class marked versions), especially the exercises in L12 (Midterm Review), L13-L18, L19-L22 and L23-L26.
- CS 810-B practice midterm and sample solution (question archetypes and point splits); Homework 1-5 sample solutions (proof style); Homework 6 and 7 statements (used only to avoid overlap).
- Rosen, *Discrete Mathematics and Its Applications*, 8th ed., §1.1-1.8, §2.1-2.3, §2.5, §4.1, §5.1-5.2, §6.1, §6.3, §6.5, §8.1-8.2, §8.5, §9.1, §9.5-9.6, §10.1-10.4, §11.1, §11.4-11.5, §13.3-13.5.
- Numeric answers verified with `python3` brute-force scripts (truth tables, divisibility, Havel-Hakimi, BFS/DFS, Kruskal/Prim, counting by enumeration, recurrences, DFA behaviour on all strings up to length 10).

## Related

- [[Practice Final Walkthrough]] · [[Practice Final Exam]] · [[Final Exam Micro-Drills]] · [[Module Quizzes]] · [[Exam Intelligence]] · [[Practice Midterm Walkthrough]]
- [[Proof Techniques Toolkit]] · [[Misconception Catalog]] · [[Notation and Formula Sheet]]
- [[Midterm Review Pack]] · [[Final Exam Review Pack]] · [[Study Plan]] · [[Homework Hub]] · [[Course Map]]
