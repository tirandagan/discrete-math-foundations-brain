---
type: "exam"
title: "Exam Intelligence"
domain: "Logic, proofs and foundational discrete mathematics (Stevens CS 810-B, Rosen 8th ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-17"
rosen: "1.1-1.8, 2.1-2.5, 4.1, 5.1-5.2, 6.1-6.5, 8.1-8.2, 10.1-10.4, 11.1-11.5, 13.3-13.4"
tags:
  - "domain/logic-proofs-and-foundational-discrete-mathematics-at-the-gradua"
  - "type/exam"
  - "confidence/practitioner"
  - "topic/exam-strategy"
confidence: "practitioner"
related:
  - "[[Practice Midterm Walkthrough]]"
  - "[[Homework Hub]]"
  - "[[Grader Insights]]"
  - "[[Exam Question Bank]]"
  - "[[Practice Final Exam]]"
  - "[[Midterm Review Pack]]"
  - "[[Final Exam Review Pack]]"
  - "[[L12 Midterm Review]]"
source_urls:
  - "https://www.mheducation.com/highered/product/discrete-mathematics-applications-rosen/M9781259676512.html"
  - "https://www.stevens.edu/"
---

# Exam Intelligence

**The midterm is four questions (formal logic, a non-induction proof, an induction proof, and a set/function/relation question), each scored as "proof idea" plus "fully correct", and every one of them has a homework twin.** This note pins down the midterm format from the course materials, maps every homework to the question type it trains, counts the question archetypes that recur across homework and the practice midterm, and pins down the final exam from the official practice final and the L27 skills list, with the remaining unknowns labelled as inferences.

> [!abstract] At a glance
> - **Midterm (evidence):** 4 questions; one page of notes stapled to the exam; show supporting work; proofs scored idea + fully correct, induction adds structure; no modular arithmetic (L12).
> - **Practice midterm weights:** Q1 divisibility 20, Q2 set closure 25, Q3 formalize/negate 30, Q4 induction 25.
> - **Most frequent archetypes:** translating quantified logic (6), weak induction on a closed form (5), graph-structure proofs (12 across HW6 to HW7), counting (5), existence by example (4).
> - **Final exam (evidence, updated 2026-12-17):** 5 questions × 20 points, 150 minutes, closed book, one double-sided page of notes (official practice final). Scope: the seven skills on L27 slide 2 (graph properties, isomorphism, BFS/DFS, MSTs, counting, linear recurrences, regular or not) and **"NO COMPUTABILITY"**. Logistics: 4:15-6:15 pm, Tuesday, December 15, 2026, Burchard 430 (L27 slide 27; L26 had said 4:30 pm). See [[Practice Final Walkthrough]] and [[L27 Final Exam Review]].

## Picture it

![[exam-blueprint.svg]]
*Notice: each proof question gives at least half its points to the idea, Q3 splits evenly between formalizing and negating, and the induction question reserves 5 points for structure alone.*

![[exam-hw-mapping-matrix.svg]]
*Notice: HW1 and HW2 sit entirely in the logic column, HW3 in non-induction proofs, HW4 in sets and functions, HW5 in induction; HW6 and HW7 fill the violet (inferred final) columns.*

## The midterm format (from L12 and the practice midterm)

| Item | What the materials say |
|---|---|
| Number of questions | 4 |
| Question types (L12) | formal logic; non-induction proof; induction proof; set, function or relation |
| Order on the practice midterm | Q1 non-induction proof, Q2 set question, Q3 formal logic, Q4 induction |
| Points (practice) | 20 + 25 + 30 + 25 = 100 |
| Rubric components | proof idea and fully correct for proofs; proof structure added for induction; logic question scored per part |
| Notes | one page of prepared notes, stapled to the submitted exam (see [[Notes Sheet Guide]]) |
| Work | "Answers without supporting work may not be awarded credit." |
| Excluded | modular arithmetic (L12 slide 3) |
| Scope (L12 slide 3) | logic (translation, equivalence, De Morgan, truth tables, inference); direct, example, contrapositive, contradiction, cases, induction, strong induction; Division Algorithm, divisibility, primes, factorization; sets, functions (onto, one-to-one, cardinality), relations (reflexive, symmetric, transitive, antisymmetric) |
| Timing | The L12 "coming up" slide points to Thursday, Oct 15, in class, with an optional review session on Tue, Oct 13 (the slide's heading says "Midterm Exam review", so read the date as likely rather than certain) |

Full worked answers are in [[Practice Midterm Walkthrough]]; the grading philosophy is in [[Grader Insights]].

## Homework to exam mapping

| Exam question type | Primary homework | Supporting homework | Practice midterm | Lecture notes |
|---|---|---|---|---|
| 1. Formal logic | [[HW1 Walkthrough]], [[HW2 Walkthrough]] | | Q3 | [[L01 Propositional Logic]], [[L02 Predicate Logic and Inference]] |
| 2. Non-induction proof | [[HW3 Walkthrough]] | [[HW4 Walkthrough]] Q2, Q3 | Q1 | [[L03 Introduction to Proofs]], [[L04 Proof Techniques and Divisibility]], [[L05 Indirect Proofs]] |
| 3. Induction proof | [[HW5 Walkthrough]] | [[HW7 Walkthrough]] Q4, Q13d | Q4 | [[L08 Mathematical Induction]], [[L09 Strong Induction]] |
| 4. Set / function / relation | [[HW4 Walkthrough]] | [[HW6 Walkthrough]] Q1 | Q2 | [[L06 Sets]], [[L07 Functions and Cardinality]], [[L10 Strong Induction and Relations]], [[L11 Equivalence Relations]] |
| Final (L27 skills 1-4): graph proof, isomorphism, BFS/DFS, MST | [[HW6 Walkthrough]] | [[HW7 Walkthrough]] Q1 to Q7 | practice final Q2, Q4, Q5 | [[L13 Graph Theory]] to [[L18 Graph Traversals]] |
| Final (L27 skill 5): counting | [[HW7 Walkthrough]] Q8 to Q12 | [[HW5 Walkthrough]] Q5 | (not on the practice final) | [[L19 Combinatorics]] |
| Final (L27 skill 6): linear recurrences | [[HW7 Walkthrough]] Q13 | [[HW5 Walkthrough]] Q1, Q6 | practice final Q3 | [[L20 Recurrences]], [[L21 Linear Recurrences with Constant Coefficients]], [[L22 Nonhomogeneous Recurrences]] |
| Final (L27 skill 7): regular or not; no computability | none assigned in the supplied materials | | practice final Q1 | [[L23 Deterministic Finite Automata]], [[L24 Regular Languages and the Pumping Lemma]] |

Note that relations (reflexive, symmetric, transitive, antisymmetric) are in the midterm scope but appear in no supplied homework; L12's 16-relations exercise and [[Properties of Relations]] are the practice source.

## Observed question archetypes, with frequency

Counted over all 54 homework problems and the 4 practice-midterm questions (HW7 Q13 counted once, as a recurrence problem, and once more for its induction part).

| Archetype | Occurrences | Count | Concept note |
|---|---|---|---|
| Translate quantified logic (either direction) | HW1 Q3 to Q7; PM Q3a | 6 | [[Predicate Logic and Quantifiers]] |
| Weak induction on a closed form (recurrence or sum) | HW5 Q1, Q3, Q6; HW7 Q13d; PM Q4 | 5 | [[Mathematical Induction]] |
| Graph complement / structure proofs | HW6 Q1 to Q5 | 5 | [[Complement Graphs]] |
| Counting (tree, multinomial, stars and bars) | HW7 Q8 to Q12 | 5 | [[Counting]] |
| Existence by example | HW3 Q1, Q2; HW4 Q1c; HW7 Q2 | 4 | [[Proof by Example and Counterexample]] |
| Negate and simplify (propositional or quantified) | HW1 Q1, Q2; PM Q3b | 3 | [[Negating Quantified Statements]] |
| Line-numbered inference | HW2 Q1 to Q3 | 3 | [[Logical Inference]] |
| Direct proof from parity/divisibility definitions | HW3 Q3, Q4; PM Q1 | 3 | [[Divisibility]] |
| Onto / one-to-one / bijection | HW4 Q5 to Q7 | 3 | [[One-to-One and Onto Functions]] |
| Subset or set-equality proof | HW4 Q2, Q3; HW6 Q1 | 3 | [[Subset and Set Equality Proofs]] |
| Tree and forest edge counting | HW7 Q3 to Q5 | 3 | [[Trees]] |
| Truth-table equivalence | HW1 Q9, Q10 | 2 | [[Truth Tables and Logical Equivalence]] |
| Contradiction | HW3 Q5, Q6 | 2 | [[Proof by Contradiction]] |
| Closure of a set under an operation | HW4 Q4; PM Q2 | 2 | [[Set Closure]] |
| Set notation (builder, roster) | HW4 Q1a, Q1b | 2 | [[Sets]] |
| Strong induction | HW5 Q4, Q5 | 2 | [[Strong Induction]] |
| Isomorphism / automorphism | HW7 Q1, Q2 | 2 | [[Graph Isomorphism]] |
| Spanning tree / MST exchange argument | HW7 Q6, Q7 | 2 | [[Minimum Spanning Trees]] |
| Explain why two quantified statements differ | HW1 Q8 | 1 | [[Predicate Logic and Quantifiers]] |
| Cases (stand-alone) | HW3 Q7 | 1 | [[Proof by Cases]] |
| Cardinality via bijection | HW4 Q8 | 1 | [[Set Cardinality]] |
| Induction for divisibility | HW5 Q2 | 1 | [[Mathematical Induction]] |
| Model a recurrence and solve it | HW7 Q13a to c | 1 | [[Linear Recurrences with Constant Coefficients]] |
| Formalize a definition, then negate it | PM Q3 | 1 | [[Negating Quantified Statements]] |

**Reading the table.** On the midterm side, translation/negation, a definition-driven direct proof, a closure or subset proof, and a weak-induction closed form are the four "bankers": each appears in homework and again on the practice exam.

## Predicting midterm questions from homework (evidence-based patterns)

- The practice midterm's proofs are **shorter** than the homework's hardest problems: one key move each (factor $b^2 - 1$; add exponents; split $k + 1 = k + 1$). Expect the real midterm to be similar in length.
- Each practice question is a **near-twin of a homework problem**: Q1 of HW3 Q4 (divisibility with a witness), Q2 of HW4 Q4 (closure), Q3 of HW1 Q3 to Q8 (quantifier translation and negation), Q4 of HW5 Q1 (closed form by induction).
- The logic question can wear a **disguise from a later topic** (Q3 borrowed pumping-lemma vocabulary before automata were taught). Treat unfamiliar vocabulary as symbols to translate, not knowledge to recall.

## The final exam (evidence)

The official practice final and the L27 review slides, added 2026-12-17, settle most of what this section used to infer.

- **Format** (practice final cover): 5 questions on 5 pages, 20 points each, 150 minutes; closed book, no calculators or phones; one page of prepared notes, double-sided; "you must justify all answers".
- **Scope** (L27 slide 2): graph theory (prove graph properties including trees; isomorphic or not; BFS/DFS; Prim or Kruskal), combinatorics (basic counting; linear recurrences with constant coefficients), automata (prove whether a language is regular), and **"NO COMPUTABILITY"**. Countability and diagonalization (L25) are not on the list. Nothing from Modules 1-5 is listed as a topic, but every proof uses their tools: contradiction, induction, quantifier logic.
- **Practice paper:** Q1 pumping lemma 20 · Q2 MST sketch 20 · Q3 recurrence general form 20 (characteristic equation 5, homogeneous 10, nonhomogeneous form 5) · Q4 isomorphism proof by contradiction 20 (structure 5, idea 10, fully correct 5) · Q5 clique bound by contradiction 20 (idea 10, fully correct 10). Walkthrough: [[Practice Final Walkthrough]].
- **Review session** (December 14, Teams recording, read in full): Hendrix walked through all five practice questions. What he stressed: write the pumping-lemma skeleton in quantifier order and say "arbitrary"; choose $w$ that starts with $p$ copies of one character and sits just inside $L$; Prim adds the lightest edge touching the whole current tree; in a recurrence, copy $s^n$ exactly and replace the polynomial with an arbitrary one of the same degree (signs matter only in the characteristic polynomial and its roots); negate "if $A$ then $B$" as "$A$ and not $B$"; name everything and use the isomorphism's properties explicitly; read a chain of inequalities to its strongest relation; a proof need not use induction if a direct argument covers every case. Details per question: [[Practice Final Walkthrough]].
- **Logistics conflict:** L26 slide 14 announced 4:30 pm; L27 slide 27 says 4:15-6:15 pm in Burchard 430 (two hours), while the practice cover says 150 minutes. Trust the latest instruction from the instructor.

> [!example] Inferred from course patterns: what the real paper will ask
> The actual questions are not public, so this is an inference (confidence: practitioner) from the practice paper, the L27 exercises and HW6-HW7.
>
> - **Expect three proofs out of five**, at least one of them about graphs and at least one by contradiction, because the practice paper had three and both graph proofs named the method.
> - **Expect BFS/DFS or counting even though the practice paper skipped them**, since L27 lists both and works an exercise for each (the shortest-path count by BFS level; softball teams and inclusion-exclusion). The brain's mock covers both: [[Practice Final Exam]].
> - **Graph proofs** draw on HW6-HW7 and L27: degree-sequence existence, tree facts (leaves, $n - 1$ edges, unique paths), isomorphism invariants, MST exchange arguments. See [[Trees]], [[Graph Isomorphism]], [[Minimum Spanning Trees]], [[Proving Algorithms Correct]].
> - **Recurrences** are asked as a general form with the 5/10/5 rubric; the trap is the multiplicity factor when $s$ is a characteristic root. See [[Characteristic Equation]] and [[Nonhomogeneous Recurrences]].
> - **Regularity** can go either way: build a [[Deterministic Finite Automata|DFA]] when the language is regular (L27 slide 25), or win the [[Pumping Lemma]] game when it is not.
> - **Least likely:** computability and reductions (excluded on L27 slide 2), countability (not listed), modular arithmetic.
>
> Practice: [[Practice Final Walkthrough]] (official) and [[Practice Final Exam]] (brain-authored mock); review plan: [[Final Exam Review Pack]].

## How to prepare, in order

1. Rework every practice-midterm question cold, then read the rubric notes in [[Practice Midterm Walkthrough]].
2. For each exam type, redo two homework problems and their **exam twins** from the walkthroughs.
3. Build your one-page sheet with definitions written as the instructor writes them ([[Notes Sheet Guide]], [[Notation and Formula Sheet]]).
4. Drill the misconceptions in [[Misconception Catalog]] and the technique choice in [[Proof Techniques Toolkit]].
5. For the final, add one graph proof, one counting problem and one recurrence-plus-induction per study session ([[Study Plan]]).

## Sources

- CS 810-B L12 Midterm Review slides (plain, short and marked versions), Fall 2026.
- CS 810-B Practice Midterm and its solution.
- CS 810-B HW1 to HW7 handouts and HW1 to HW5 sample solutions (archetype counts).
- Rosen 8th ed., chapters 1, 2, 4 to 6, 8, 10, 11, 13.

## Related

[[Practice Midterm Walkthrough]] · [[Homework Hub]] · [[Grader Insights]] · [[Exam Question Bank]] · [[Practice Final Exam]] · [[Module Quizzes]] · [[Midterm Review Pack]] · [[Final Exam Review Pack]] · [[Course Map]] · [[Misconception Catalog]] · [[Proof Techniques Toolkit]]
