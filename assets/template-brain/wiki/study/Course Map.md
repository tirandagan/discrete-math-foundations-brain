---
type: "study"
title: "Course Map"
domain: "Logic, proofs and foundational discrete mathematics (Stevens CS 810-B, Rosen 8th ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-17"
rosen: "1.1-1.8, 2.1-2.3, 2.5, 4.1, 4.3, 5.1-5.2, 6.1, 6.3, 6.5, 8.1-8.2, 8.5, 9.1, 9.5, 10.1-10.4, 11.1-11.5, 13.3-13.5"
tags:
  - "domain/logic-proofs-and-foundational-discrete-mathematics-at-the-gradua"
  - "type/study"
  - "confidence/evidence-based"
  - "topic/course-map"
confidence: "evidence-based"
related:
  - "[[Start Here]]"
  - "[[Proof Techniques Toolkit]]"
  - "[[Study Plan]]"
  - "[[Midterm Review Pack]]"
  - "[[Final Exam Review Pack]]"
  - "[[Homework Hub]]"
source_urls:
  - "https://www.mheducation.com/highered/product/discrete-mathematics-applications-rosen/M9781259676512.html"
  - "https://www.stevens.edu/"
---

# Course Map

**CS 810-B is one story told in 27 lectures: learn the rules of reasoning, learn to write proofs, then use that toolkit on sets, numbers, relations, networks, counting problems and machines.**

This note is the bird's-eye view. It shows how the eight modules hand tools to each other, which concepts depend on which, and where every lecture note lives. Use it to place a topic before you study it ("what does this need, and what will need it?") and to plan revision so that prerequisites come first. The [[Study Plan]] turns this map into a day-by-day schedule; the [[Proof Techniques Toolkit]] holds the templates the map keeps pointing to.

> [!abstract] At a glance
> - 8 modules, 27 lectures (L27 is the final-exam review), one reference text (Rosen, 8th ed.).
> - Modules 1-5 (L01-L12) are the midterm's scope; Modules 6-8 (L13-L26) follow it, and L27 reviews them for the final.
> - The midterm had 4 questions: formal logic, a non-induction proof, an induction proof, a set/function/relation question (L12, practice midterm).
> - The final (L27 slide 27): Tuesday, December 15, 2026, 4:15-6:15 pm, Burchard 430, one double-sided page of notes; L26 had said 4:30 pm. Format from the official practice final: 5 questions × 20 points, 150 minutes. Scope: the seven skills on L27 slide 2, with "NO COMPUTABILITY" ([[L27 Final Exam Review]], [[Practice Final Walkthrough]]).
> - Builds on: nothing beyond algebra. Unlocks: algorithms, theory of computation, any course that asks you to prove something.

## Picture it

![[study-course-map.svg]]
*Notice: the route bends back on itself after Module 4. Induction (L08-L10) is the hinge: it is the main proof method for graphs (handshake lemma, trees), recurrences (checking closed forms) and automata (a DFA has exactly one final state). The amber diamond marks the midterm.*

## The story in eight moves

1. **Formal logic (L01-L02).** Before you can prove anything you need to say exactly what you mean. Propositions, connectives, truth tables and De Morgan's laws give the grammar; quantifiers and inference rules give the moves. Every later "translate this statement into formal logic" question is Module 1 in disguise. Concepts: [[Propositional Logic]], [[Predicate Logic and Quantifiers]], [[Logical Inference]].
2. **Proof (L03-L05).** Proofs are inference written for humans. Direct proof, proof by example, cases, contrapositive, contradiction and iff are introduced on small number-theory facts (even and odd, divisibility, the Division Algorithm, primes), because those definitions turn sentences into equations. Concepts: [[Direct Proof]], [[Indirect Proof]], [[Divisibility]].
3. **Mathematical foundations (L06-L07).** Sets, functions and cardinality are the objects most of mathematics is built from. Their proofs are templates: element chasing for $\subseteq$ and $=$, "start from $f(x) = f(y)$" for one-to-one, "start from $y$" for onto, a bijection for $|A| = |B|$. Concepts: [[Sets]], [[Functions]], [[Set Cardinality]].
4. **Induction (L08-L10).** To prove a claim for infinitely many integers with a finite argument, prove a first case and a step. Strong induction and multiple base cases extend the step's reach (prime factorizations, stamps, the Division Algorithm). Concepts: [[Mathematical Induction]], [[Strong Induction]].
5. **Relations (L10-L12).** A relation is just a subset of $S \times S$; its properties (reflexive, symmetric, antisymmetric, transitive) are each one proof template. Equivalence relations cut a set into a partition. L12 reviews Modules 1-5 for the midterm. Concepts: [[Relations]], [[Equivalence Relations and Classes]].
6. **Graphs (L13-L18).** A graph is a symmetric relation drawn as dots and lines. The module builds vocabulary (degree, paths, connectivity), then structure (subgraphs, isomorphism, trees), then algorithms (spanning trees, Kruskal, Prim, BFS, DFS) and proofs that those algorithms are correct. Concepts: [[Graphs]], [[Trees]], [[Minimum Spanning Trees]], [[Proving Algorithms Correct]].
7. **Combinatorics and recurrences (L19-L22).** Counting trees lead to the sum and product rules, permutations, combinations, stars and bars and inclusion-exclusion. Counting recursively leads to recurrences, and the LRCC recipe solves the linear ones in closed form, with induction as the check. Concepts: [[Counting]], [[Recurrences]], [[Linear Recurrences with Constant Coefficients]].
8. **Automata and computability (L23-L26).** A DFA is a tiny machine with finite memory; the pumping lemma shows what it cannot do. Cantor's diagonal argument shows some infinite sets are bigger than others, and the same trick shows some problems (the halting problem) no machine can decide. Concepts: [[Deterministic Finite Automata]], [[Pumping Lemma]], [[Diagonalization]], [[Computability]].

## Concept dependency graph

```mermaid
flowchart LR
  PL["Propositional logic"] --> PQ["Predicates and quantifiers"]
  PQ --> INF["Logical inference"]
  INF --> DP["Direct proof"]
  DP --> IND["Indirect proof: contrapositive, contradiction, cases, iff"]
  DP --> NT["Divisibility, Division Algorithm, primes"]
  IND --> SETS["Sets and set proofs"]
  SETS --> FUN["Functions: 1-1, onto, bijection"]
  FUN --> CARD["Cardinality"]
  DP --> MI["Mathematical induction"]
  MI --> SI["Strong induction"]
  NT --> SI
  SETS --> REL["Relations and properties"]
  REL --> EQ["Equivalence relations, partitions"]
  REL --> GR["Graphs: degree, paths, connectivity"]
  MI --> GR
  GR --> ISO["Subgraphs, isomorphism"]
  FUN --> ISO
  GR --> TR["Trees"]
  TR --> MST["Spanning trees, MSTs, Kruskal, Prim"]
  MST --> COR["Algorithm correctness"]
  GR --> TRAV["BFS and DFS"]
  MI --> COR
  SETS --> CNT["Counting rules, permutations, combinations"]
  CNT --> IE["Inclusion-exclusion"]
  CNT --> REC["Recurrences"]
  SI --> REC
  REC --> LRCC["LRCCs: homogeneous, nonhomogeneous"]
  SETS --> DFA["DFAs and regular languages"]
  MI --> DFA
  PQ --> PUMP["Pumping lemma"]
  DFA --> PUMP
  CARD --> DIAG["Countability, diagonalization"]
  DIAG --> COMP["Computability, halting, reductions"]
  IND --> COMP
```

Read an arrow as "is used by". Two arrows deserve attention: predicates feed the pumping lemma (its statement is four nested quantifiers, and the practice midterm asked students to formalize it), and cardinality feeds computability (there are countably many machines but uncountably many languages).

## Every lecture, in order

| # | Lecture note | Module | Rosen | The one idea to carry away |
|---|---|---|---|---|
| 1 | [[L01 Propositional Logic]] | 1 Formal logic | 1.1-1.3 | Truth tables decide equivalence; $P \to Q \equiv \neg P \lor Q$ |
| 2 | [[L02 Predicate Logic and Inference]] | 1 Formal logic | 1.4-1.6 | Quantifiers flip under negation; inference rules build arguments |
| 3 | [[L03 Introduction to Proofs]] | 2 Proof | 1.7 | Prove universal claims for an arbitrary element |
| 4 | [[L04 Proof Techniques and Divisibility]] | 2 Proof | 1.7-1.8, 4.1 | $a \mid b$ iff $b = ak$; direct proof and proof by example |
| 5 | [[L05 Indirect Proofs]] | 2 Proof | 1.7-1.8 | Cases, iff, contrapositive and contradiction |
| 6 | [[L06 Sets]] | 3 Foundations | 2.1-2.2 | Element chasing for $\subseteq$ and $=$; closure |
| 7 | [[L07 Functions and Cardinality]] | 3 Foundations | 2.3, 2.5 | One-to-one, onto, bijection; $\lvert A\rvert = \lvert B\rvert$ via a bijection |
| 8 | [[L08 Mathematical Induction]] | 4 Induction | 5.1 | Base case plus step; use the hypothesis |
| 9 | [[L09 Strong Induction]] | 4 Induction | 5.1-5.2 | Assume every value up to $k$; common induction mistakes |
| 10 | [[L10 Strong Induction and Relations]] | 4 Induction / 5 Relations | 5.2, 9.1 | Multiple base cases; relation properties |
| 11 | [[L11 Equivalence Relations]] | 5 Relations | 9.1, 9.5 | Equivalence relation = partition |
| 12 | [[L12 Midterm Review]] | 5 Relations (review) | 1.1-9.5 | The four midterm question types and the "how do I prove..." checklist |
| 13 | [[L13 Graph Theory]] | 6 Graphs | 10.1-10.2, 10.4 | Handshake lemma; paths, connectivity, distance |
| 14 | [[L14 Subgraphs and Isomorphism]] | 6 Graphs | 10.3-10.4 | Subgraph proofs; never grow a graph in an induction step |
| 15 | [[L15 Isomorphisms and Trees]] | 6 Graphs | 10.3, 11.1 | Isomorphism = edge-preserving bijection; trees have $n - 1$ edges |
| 16 | [[L16 Spanning Trees and MSTs]] | 6 Graphs | 11.1, 11.4 | Every connected graph has a spanning tree |
| 17 | [[L17 MST Algorithms and Correctness]] | 6 Graphs | 11.4-11.5 | Kruskal and Prim; correctness by maximum counterexample |
| 18 | [[L18 Graph Traversals]] | 6 Graphs | 11.4, 10.4 | BFS levels are distances; cut edges are edges on no cycle |
| 19 | [[L19 Combinatorics]] | 7 Counting | 6.1, 6.3, 6.5, 8.5 | Counting trees, sum and product rules, permutations, combinations |
| 20 | [[L20 Recurrences]] | 7 Counting | 8.1-8.2, 8.5 | Model with a recurrence; prove the solution by induction |
| 21 | [[L21 Linear Recurrences with Constant Coefficients]] | 7 Counting | 8.2 | Characteristic polynomial, roots, general form, coefficients |
| 22 | [[L22 Nonhomogeneous Recurrences]] | 7 Counting | 8.2 | Repeated roots add powers of $n$; the $n^m$ shift |
| 23 | [[L23 Deterministic Finite Automata]] | 8 Machines | 13.3 | A DFA is a 5-tuple; $L(M)$ and regular languages |
| 24 | [[L24 Regular Languages and the Pumping Lemma]] | 8 Machines | 13.3-13.4 | The pumping lemma as a game against an adversary |
| 25 | [[L25 Countability and Diagonalization]] | 8 Machines | 2.5, 13.5 | $\mathbb{Z}$ is countable, $[0,1)$ is not |
| 26 | [[L26 Computability and Reductions]] | 8 Machines | 13.5 | Halting is undecidable; reductions; Rice's theorem |
| 27 | [[L27 Final Exam Review]] | 8 Review | 6, 8, 10-11, 13 | Seven skills for the final; no computability |

## Homework along the route

| Homework | Lectures it practises | Note |
|---|---|---|
| HW1 (choose 5 of 10) | L01-L02 | [[HW1 Walkthrough]] |
| HW2 (choose 2 of 3) | L02 | [[HW2 Walkthrough]] |
| HW3 (choose 4 of 7) | L03-L05 | [[HW3 Walkthrough]] |
| HW4 (choose 5 of 10) | L06-L07 | [[HW4 Walkthrough]] |
| HW5 (choose 3 of 6) | L08-L10 | [[HW5 Walkthrough]] |
| HW6 (complement graphs) | L13-L14 | [[HW6 Walkthrough]] |
| HW7 (isomorphism to recurrences) | L15-L22 | [[HW7 Walkthrough]] |

The canvas `wiki/canvases/CS 810-B Course Map.canvas` lays the 26 lecture notes out by module with prerequisite arrows, for anyone who prefers to navigate spatially.

## How to use this map

- **Before a lecture note:** find its row, read the "one idea", then check the dependency graph for what it needs.
- **Before an exam:** walk the eight moves aloud. If you cannot say what a module's main proof template is, open its row in the [[Proof Techniques Toolkit]].
- **When stuck in a proof:** find the concept in the graph and look one arrow upstream; the missing step is usually a definition from an earlier module.

## Sources

- CS 810-B Fall 2026 lecture decks L01-L27 (outlines, "Coming up" slides and recommended readings, which give the Rosen sections above); L12 (midterm format); L26 slide 14 (final exam date and notes rule).
- CS 810-B Homework 1-7 statements (homework-to-lecture mapping).
- Rosen, *Discrete Mathematics and Its Applications*, 8th ed. (McGraw-Hill, 2019), chapters 1, 2, 4, 5, 6, 8, 9, 10, 11 and 13.

## Related

- [[Start Here]] · [[CONVENTIONS]] · [[Study Plan]] · [[Proof Techniques Toolkit]]
- [[Midterm Review Pack]] · [[Final Exam Review Pack]] · [[Exam Question Bank]] · [[Module Quizzes]]
- [[Homework Hub]] · [[Exam Intelligence]] · [[Notation and Formula Sheet]]
