---
type: "lecture"
title: "L12 Midterm Review"
domain: "Logic, proofs and foundational discrete mathematics (Stevens CS 810-B, Rosen 8th ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
module: 5
lecture: 12
rosen: "1.1-1.8, 2.1-2.5, 4.1-4.3, 5.1-5.2, 9.1, 9.5"
tags:
  - "domain/logic-proofs-and-foundational-discrete-mathematics-at-the-gradua"
  - "type/lecture"
  - "confidence/evidence-based"
  - "module/5"
  - "topic/exam-review"
confidence: "evidence-based"
related:
  - "[[Midterm Review Pack]]"
  - "[[Practice Midterm Walkthrough]]"
  - "[[Exam Intelligence]]"
  - "[[Exam Question Bank]]"
  - "[[L11 Equivalence Relations]]"
  - "[[L13 Graph Theory]]"
source_urls:
  - "https://www.mheducation.com/highered/product/discrete-mathematics-applications-rosen/M9781259676512.html"
  - "https://www.stevens.edu/"
---

# L12 Midterm Review

**The midterm has exactly four questions, one per skill: translate and reason in formal logic, write a non-induction proof, write an induction proof, and prove something about a set, function or relation. This lecture is the map of all four.**

Lecture 12 closes the first half of the course. Instead of new material, it gives the midterm blueprint on one hub slide, then walks through each topic area with a compact review slide and one or two exam-style exercises taken from Rosen's exercise sets. Read this note with the [[Practice Midterm Walkthrough]] (the closest thing to a real exam the course released) and the [[Midterm Review Pack]] (the study checklist). Everything here comes from the L12 deck, the practice midterm and its solution; nothing is guessed about the actual exam questions, which are not in the materials.

> [!abstract] At a glance
> - **Format:** 4 questions: (1) formal logic, (2) a non-induction proof, (3) an induction proof, (4) a set, function or relation question (slide 3).
> - **Scope:** formal logic, direct and indirect proofs, induction and strong induction, elementary number theory, sets, functions, relations. **No modular arithmetic** (slide 3).
> - **Rules (practice midterm cover):** one page of notes, stapled to the exam; answers without supporting work may get no credit.
> - **Grading pattern (practice midterm):** proofs score "proof idea" + "fully correct"; induction adds "proof structure".
> - Review exercises: two logic, two non-induction, one induction, one number theory, one each for sets, functions and relations (slides 5 to 27).
> - Rosen chapters 1, 2, 4, 5 and 9 (sections as cited on the slides). Builds on: [[L01 Propositional Logic]] through [[L11 Equivalence Relations]]. Unlocks: [[L13 Graph Theory]] and the second half of the course.

## The story

The L12 deck is built like a small website. Slide 3 lists the four topic areas, and every review slide ends with a "Back" link to that hub, so in class the instructor could jump to whichever area the room wanted to revisit. That structure is the best study advice in the deck: the midterm is organised by *skill*, not by lecture, and each skill has one review slide stating the definitions and proof recipes you need. The exam itself was held in class roughly a week after this lecture, with an optional review session in between and the practice midterm posted beforehand. (General course information: [Stevens Institute of Technology](https://www.stevens.edu/).)

## Picture it

![[L12-midterm-blueprint.svg]]
*Notice: each card pairs a question type with its topic list and the point split from the practice midterm; the induction card is the only one with "proof structure" points, and the banner states the one explicit exclusion, modular arithmetic.*

![[L12-sixteen-relations-grid.svg]]
*Notice: the 16 relations on $\{0,1\}$ written as $2\times 2$ matrices; reflexive means both diagonal cells filled, symmetric means the matrix mirrors across the diagonal, and only $R_6$, $R_7$, $R_{14}$ fail transitivity.*

## Core ideas

### The blueprint (slide 3)

| Midterm question | Topics listed on the L12 hub slide | Practice-midterm example | Points (practice) |
|---|---|---|---|
| 1. Formal logic | English $\leftrightarrow$ propositional or predicate logic; equivalence, De Morgan's laws, truth tables; logical inference | Formalise "L is regular iff ..." and state "not regular" | 30 = (a) 15 + (b) 15 |
| 2. Non-induction proof | Direct proof, proof by example; contrapositive, contradiction, cases; Division Algorithm, divisibility, primes, composites, prime factorization | If $a \mid b + 1$ then $a \mid b^2 - 1$ | 20 = idea 10 + fully correct 10 |
| 3. Induction proof | Induction and strong induction (with multiple base cases) | If $f(i+j) = f(i) + f(j)$ then $f(n) = n f(1)$, $n \ge 1$ | 25 = structure 5 + idea 10 + fully correct 10 |
| 4. Set, function or relation | Subsets, set equality, set inequality; onto, one-to-one, cardinality; reflexive, symmetric, transitive, antisymmetric | $\{2^k \mid k \in \mathbb{N}\}$ is closed under multiplication | 25 = idea 15 + fully correct 10 |

On the practice exam the questions appear in a different order (divisibility, closure, logic, induction), so expect the four *types*, not a fixed order.

> [!exam] On the exam
> - **Scope note.** Slide 3 says plainly: *no modular arithmetic*. L11's congruence and successive-squaring material is out; L11's relation properties and equivalence relations are in.
> - **Show the work.** The cover sheet warns that unsupported answers may get no credit, even when correct.
> - **Notes sheet.** One page, stapled to your exam. What to put on it: [[Notes Sheet Guide]].
> - **Structure points are cheap.** On an induction question, a labelled base case, a stated IH, an inductive step and a conclusion earn the structure points even if the algebra goes wrong.

### What each review slide emphasises

| Slides | Review slide or exercise | What it emphasises |
|---|---|---|
| 1 to 3 | Question of the day; hub slide | The four question types and the topic list; "No modular arithmetic". |
| 4 | Review: formal logic | Proposition vs predicate; the symbols; De Morgan for $\wedge/\vee$ and for $\forall/\exists$; a panel of inference rules (modus ponens, modus tollens, disjunctive syllogism, resolution, hypothetical syllogism, simplification, contrapositive, universal and existential instantiation and generalisation). |
| 5, 6 | Predicate calculus exercise (Rosen §1.4 #60, as cited) | "All clear explanations are satisfactory" is $\forall x\,(P(x) \to Q(x))$; "some excuses are unsatisfactory" is $\exists x\,(R(x) \wedge \neg Q(x))$; then an 8-line inference proving $\exists x\,(R(x) \wedge \neg P(x))$ via existential instantiation and modus tollens. |
| 7, 8 | Logical inference exercise (Ch. 1 supplementary #37, as cited) | From $\forall x(P \to Q)$, $\forall x(Q \to R)$, $\neg R(a)$ derive $\neg P(a)$: instantiate at $a$, then modus tollens twice. |
| 9 | Review: proofs (no induction) | For each technique, what you assume and what you must reach: example (consider $e$, show $P(e)$), direct, cases, contrapositive (assume $\neg Q$, reach $\neg P$), contradiction (assume $\neg P$, reach a false statement). |
| 10, 11 | $n$ odd iff $5n + 6$ odd (§1.7 #25) | A biconditional as two directions; the $(\leftarrow)$ direction done by contrapositive: $n = 2k$ gives $5n + 6 = 2(5k + 3)$. |
| 12, 13 | If $n = abc$ then one of $a, b, c \le \sqrt[3]{n}$ (§1.8 #33) | Contradiction: if all three exceed $n^{1/3}$ then $abc > n$. |
| 14 | Review: induction | The three IH forms side by side: weak, strong, multiple base cases ("for some $k \ge b_{\max}$"). |
| 15, 16 | Nested sets have a smallest member, $n \ge 2$ | Induction on the number of sets; base case $n = 2$ by cases; step by cases on whether $A_i \subseteq A_{k+1}$ or $A_{k+1} \subseteq A_i$. |
| 17 | Review: number theory | Even, odd, Division Algorithm, divisibility vocabulary (factor, multiple), prime, composite, Fundamental Theorem of Arithmetic (existence and uniqueness). |
| 18, 19 | $n$ consecutive composites (§4.3 #12) | Constructive existence: $(n+1)! + 2, \dots, (n+1)! + (n+1)$, each $(n+1)! + k = k(j + 1)$. |
| 20 | Review: sets, functions, relations | Set operations, $\times$, $\mathcal{P}$, relation, function as a relation, range, equivalence relation, partition. |
| 21 | Proof-strategy list | One line per claim type, from "$x \in S$" to "$R$ is transitive" (reproduced below). |
| 22, 23 | Same power set implies same set (§2.1 #22) | Contrapositive plus cases: if $c \in A - B$ then $\{c\} \in \mathcal{P}(A) - \mathcal{P}(B)$. |
| 24, 25 | Two $m$-element sets are in bijection (§2.3 #79b) | Name the elements $s_1, \dots, s_m$ and $t_1, \dots, t_m$; $f(s_i) = t_i$ is one-to-one and onto. |
| 26, 27 | The 16 relations on $\{0,1\}$ (§9.1 #44) | Reflexive: $R_9, R_{11}, R_{13}, R_{15}$. Symmetric: $R_0, R_1, R_6, R_7, R_8, R_9, R_{14}, R_{15}$. Antisymmetric: all but $R_6, R_7, R_{14}, R_{15}$. Transitive: all but $R_6, R_7, R_{14}$. |
| 28 | Coming up | Midterm in class; one page of prepared notes; practice midterm posted; optional review session. |

Numbering of the 16 relations follows the binary pattern visible on the slide: $(0,0)$ contributes 1, $(0,1)$ contributes 2, $(1,0)$ contributes 4, $(1,1)$ contributes 8. So $R_6 = \{(0,1),(1,0)\}$, $R_9 = \{(0,0),(1,1)\}$, $R_{14} = \{(0,1),(1,0),(1,1)\}$.

### The proof-strategy list (slide 21)

> [!tip] How do I prove ...
> - $x \in S$ or $x \notin S$: check $x$ against the definition of $S$.
> - $S = \emptyset$: $x \notin S$ for all $x$. $S_1 \subseteq S_2$: let $x \in S_1$, show $x \in S_2$.
> - $S_1 = S_2$: both inclusions. $S_1 \ne S_2$: an element in one but not the other. $S_1 \subset S_2$: $\subseteq$ plus an $x \in S_2 - S_1$.
> - $f$ onto: let $y \in B$, find $x \in A$ with $f(x) = y$. $f$ one-to-one: assume $f(x) = f(y)$, prove $x = y$. Bijection: both.
> - $|S_1| = |S_2|$: a bijection either way.
> - $R$ reflexive: let $x \in S$, show $x R x$. Symmetric: assume $x R y$, show $y R x$. Transitive: assume $x R y$ and $y R z$, show $x R z$. Antisymmetric: assume $x R y$ and $y R x$, show $x = y$.

The slide's antisymmetric line reads "suppose $x R y$ and $y R z$"; the intended hypothesis is $x R y$ and $y R x$, as above and as in [[Properties of Relations]].

### Two review proofs worth memorising

> [!example] Nested sets (slides 15 and 16), an induction on a structure
> **Claim.** If $A_1, \dots, A_n$ ($n \ge 2$) are sets such that for every $i, j$ either $A_i \subseteq A_j$ or $A_j \subseteq A_i$, some $A_i$ is a subset of all of them.
> **Base ($n = 2$).** If $A_1 \subseteq A_2$, $A_1$ works (every set is a subset of itself); otherwise $A_2 \subseteq A_1$ and $A_2$ works.
> **IH.** Any $k$ such sets ($k \ge 2$) have a smallest one.
> **Step.** Given $k+1$ such sets, the IH gives $A_i \subseteq A_j$ for all $j \le k$. If $A_i \subseteq A_{k+1}$, $A_i$ works. Otherwise $A_{k+1} \subseteq A_i \subseteq A_j$ for all $j \le k$, so $A_{k+1}$ works.

> [!example] Same power set (slides 22 and 23), a contrapositive set proof
> Suppose $A \ne B$; then $A - B \ne \emptyset$ or $B - A \ne \emptyset$. If $c \in A - B$, then $\{c\} \in \mathcal{P}(A)$ but $\{c\} \notin \mathcal{P}(B)$; the other case is symmetric. So $\mathcal{P}(A) \ne \mathcal{P}(B)$. See [[Power Set]].

## How it is tested

This lecture *is* the description of how Modules 1 to 5 are tested. Use it in three passes:
1. **Inventory:** for each row of the blueprint table, can you state the definitions and the proof recipe without notes? Gaps go on your notes sheet ([[Notes Sheet Guide]]).
2. **Rehearse:** redo every L12 exercise and the four practice-midterm questions under time, then compare with [[Practice Midterm Walkthrough]].
3. **Widen:** drill more items per question type from [[Exam Question Bank]] and the homework walkthroughs ([[HW4 Walkthrough]] for sets and functions, [[HW5 Walkthrough]] for induction). The strategic picture, including what is and is not known about the final, is in [[Exam Intelligence]].

## Common mistakes

> [!warning] Common mistake: studying modular arithmetic for the midterm
> Explicitly excluded on slide 3. Relations and equivalence relations are in.

> [!warning] Common mistake: bare answers
> A correct formula with no supporting work can earn nothing. On logic questions show the translation choices; on proofs, write sentences.

> [!warning] Common mistake: an unstated IH
> The structure points depend on a visible base case, IH and conclusion. See [[Mathematical Induction]].

> [!warning] Common mistake: misplacing quantifiers in translations
> The practice logic question hinges on $\forall s\,\exists x, y, z\,\forall i$ in the right order, and on negating it to $\exists s\,\forall x, y, z\,\exists i$. See [[Negating Quantified Statements]].

> [!warning] Common mistake: proving "for all" with examples on question 4
> Closure, subset and relation-property claims are universal; only their negations are settled by one example.

## Self-check

> [!question]- Q1. What are the four midterm question types?
> **Answer.** Formal logic; a non-induction proof; an induction proof; a set, function or relation question.

> [!question]- Q2. Which L11 topic is excluded from the midterm?
> **Answer.** Modular arithmetic (congruence calculations, successive squaring).

> [!question]- Q3. How was the practice midterm's induction question scored?
> **Answer.** 25 points: proof structure 5, proof idea 10, fully correct 10.

> [!question]- Q4. Is $R_{13} = \{(0,0),(1,0),(1,1)\}$ on $\{0,1\}$ reflexive, symmetric, antisymmetric, transitive?
> **Answer.** Reflexive yes; symmetric no ($1 R 0$ but not $0 R 1$); antisymmetric yes; transitive yes.

> [!question]- Q5. Why is $R_6 = \{(0,1),(1,0)\}$ not transitive?
> **Answer.** $0 R 1$ and $1 R 0$ would require $0 R 0$, which is missing.

> [!question]- Q6. Prove: if $n$ is an integer and $3n + 2$ is even, then $n$ is even.
> **Answer.** Contrapositive: if $n = 2k + 1$ then $3n + 2 = 6k + 5 = 2(3k + 2) + 1$ is odd.

> [!question]- Q7. Prove $\{2^k \mid k \in \mathbb{N}\}$ is closed under multiplication.
> **Answer.** Let $x = 2^a$, $y = 2^b$ with $a, b \in \mathbb{N}$; then $xy = 2^{a+b}$ and $a + b \in \mathbb{N}$, so $xy$ is in the set. See [[Set Closure]].

> [!question]- Q8. Write the IH for strong induction with base cases 52 to 56.
> **Answer.** Suppose $P(n)$ holds for all $n$ with $52 \le n \le k$, for some $k \ge 56$.

## Sources

- CS 810-B L12 *Midterm Exam review: proofs and fundamentals* slides, Fall 2026, plain, short and in-class marked versions.
- CS 810-B Practice Midterm Exam and sample solution, Fall 2026.
- Rosen, 8th ed., exercises as cited on the slides (§1.4, §1.7, §1.8, Ch. 1 supplementary, §2.1, §2.3, §4.3, §9.1).

## Related

- Exam prep: [[Midterm Review Pack]] · [[Practice Midterm Walkthrough]] · [[Exam Intelligence]] · [[Exam Question Bank]] · [[Notes Sheet Guide]]
- Lectures: [[L11 Equivalence Relations]] · [[L08 Mathematical Induction]] · [[L06 Sets]] · [[L13 Graph Theory]]
- Concepts: [[Properties of Relations]] · [[Power Set]] · [[Set Closure]] · [[Mathematical Induction]] · [[Negating Quantified Statements]] · [[Proof Techniques Toolkit]] · [[Misconception Catalog]]
