---
type: "exam"
title: "Module Quizzes"
domain: "Logic, proofs and foundational discrete mathematics (Stevens CS 810-B, Rosen 8th ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-17"
rosen: "1.1-1.8, 2.1-2.3, 2.5, 4.1, 5.1-5.2, 6.1, 6.3, 6.5, 8.1-8.2, 8.5, 9.1, 9.5, 10.1-10.4, 11.1-11.5, 13.3-13.5"
tags:
  - "domain/logic-proofs-and-foundational-discrete-mathematics-at-the-gradua"
  - "type/exam"
  - "confidence/evidence-based"
  - "topic/quizzes"
confidence: "evidence-based"
related:
  - "[[Exam Question Bank]]"
  - "[[Practice Final Exam]]"
  - "[[Course Map]]"
  - "[[Notation and Formula Sheet]]"
  - "[[Misconception Catalog]]"
  - "[[Study Plan]]"
source_urls:
  - "https://www.mheducation.com/highered/product/discrete-mathematics-applications-rosen/M9781259676512.html"
---

# Module Quizzes

**Eight five-minute quizzes, one per module, for fast recall of definitions, rules and small computations; answers are folded.**

These are not exam questions. They check that the vocabulary and the reflexes are in place before you attempt a full proof from the [[Exam Question Bank]]. Answer all of a quiz out loud or on scrap paper, then open the folds. A miss points to the lecture note listed at the top of each quiz. All numeric answers were checked with `python3`.

> [!abstract] At a glance
> - 8 quizzes, 62 questions, quick-answer style (a symbol, a number, a word or one sentence).
> - Score yourself: 7-8 right means move on; 5-6 means re-read the linked lecture's core ideas; 4 or fewer means start with the module's concept notes.
> - The [[Study Plan]] schedules one quiz per day; the [[Notation and Formula Sheet]] holds every symbol used here.

---

## Quiz 1: formal logic (Module 1)

Review: [[L01 Propositional Logic]] · [[L02 Predicate Logic and Inference]] · [[Conditional Statements]]

> [!question]- 1. What is the truth value of $P \to Q$ when $P$ is false and $Q$ is false?
> **Answer.** True. An implication is false only when the premise is true and the conclusion is false.

> [!question]- 2. Negate $\forall x\,\exists y\,(x + y = 0)$ and simplify.
> **Answer.** $\exists x\,\forall y\,(x + y \ne 0)$.

> [!question]- 3. Give the converse and contrapositive of "if it rains, the ground is wet".
> **Answer.** Converse: if the ground is wet, it rains. Contrapositive: if the ground is not wet, it does not rain (only the contrapositive is equivalent).

> [!question]- 4. Write "$P$ only if $Q$" in symbols.
> **Answer.** $P \to Q$.

> [!question]- 5. How many rows does a truth table with 4 propositional variables have?
> **Answer.** $2^4 = 16$.

> [!question]- 6. Which inference rule takes $P \lor Q$ and $\neg P$ to $Q$?
> **Answer.** Disjunctive syllogism.

> [!question]- 7. Translate "some excuses are not clear explanations" with $R(x)$ = excuse, $P(x)$ = clear explanation.
> **Answer.** $\exists x\,(R(x) \land \neg P(x))$. Existential pairs with $\land$.

> [!question]- 8. Is $(P \to Q) \land (Q \to P)$ equivalent to $P \leftrightarrow Q$?
> **Answer.** Yes; that is the definition of the biconditional.

## Quiz 2: proof and number theory (Module 2)

Review: [[L03 Introduction to Proofs]] · [[L04 Proof Techniques and Divisibility]] · [[L05 Indirect Proofs]]

> [!question]- 1. Define $a \mid b$.
> **Answer.** $a \mid b$ iff $b = ak$ for some integer $k$.

> [!question]- 2. Find the quotient and remainder when $-17$ is divided by $5$.
> **Answer.** $-17 = 5(-4) + 3$: quotient $-4$, remainder $3$ (the remainder must satisfy $0 \le r < 5$).

> [!question]- 3. Which technique fits "if $n^2$ is even, then $n$ is even"?
> **Answer.** Contrapositive: assume $n$ is odd and show $n^2$ is odd.

> [!question]- 4. Is 1 prime?
> **Answer.** No. A prime is an integer $p > 1$ whose only positive factors are 1 and $p$.

> [!question]- 5. Give the prime factorization of 360.
> **Answer.** $2^3 \cdot 3^2 \cdot 5$.

> [!question]- 6. Why does checking $n = 1, 2, 3$ not prove a claim "for all $n$"?
> **Answer.** Universal claims need an argument for an arbitrary $n$; examples only prove existence (or disprove a universal).

> [!question]- 7. What must you prove for $P \leftrightarrow Q$?
> **Answer.** Both $P \to Q$ and $Q \to P$, each with any technique.

> [!question]- 8. What is the first line of a contradiction proof that there is no largest integer?
> **Answer.** "Suppose, for contradiction, that there is a largest integer $N$." (Then $N + 1$ is a larger integer.)

## Quiz 3: sets and functions (Module 3)

Review: [[L06 Sets]] · [[L07 Functions and Cardinality]] · [[Power Set]]

> [!question]- 1. What is $|\mathcal{P}(\{a, b, c\})|$?
> **Answer.** $2^3 = 8$.

> [!question]- 2. How many elements does $\{1, 2\} \times \{x, y, z\}$ have?
> **Answer.** $2 \cdot 3 = 6$.

> [!question]- 3. True or false: $\emptyset \in \{\emptyset\}$; $\emptyset \subseteq \{1\}$; $\{1\} \in \{1, 2\}$.
> **Answer.** True; true; false ($\{1\} \subseteq \{1,2\}$, but $\{1\}$ is not an element).

> [!question]- 4. Is $f : \mathbb{R} \to \mathbb{R}$, $f(x) = x^2$, one-to-one?
> **Answer.** No: $f(1) = f(-1)$.

> [!question]- 5. Is $f : \mathbb{N} \to \mathbb{N}$, $f(n) = n + 1$, onto?
> **Answer.** No: nothing maps to 0.

> [!question]- 6. What do you exhibit to prove $|A| = |B|$?
> **Answer.** A bijection between $A$ and $B$ (prove it is one-to-one and onto).

> [!question]- 7. Is $\mathbb{N}$ closed under subtraction?
> **Answer.** No: $1 - 2 = -1 \notin \mathbb{N}$.

> [!question]- 8. Simplify $\overline{A \cap B}$.
> **Answer.** $\overline{A} \cup \overline{B}$ (De Morgan for sets).

## Quiz 4: induction (Module 4)

Review: [[L08 Mathematical Induction]] · [[L09 Strong Induction]] · [[L10 Strong Induction and Relations]]

> [!question]- 1. Name the two parts of an induction proof.
> **Answer.** The base case and the induction step (hypothesis implies the claim at $k + 1$).

> [!question]- 2. State the strong induction hypothesis for a claim starting at $b$.
> **Answer.** Suppose $P(n)$ holds for all $n$ with $b \le n \le k$, for some $k \ge b$.

> [!question]- 3. Your step uses $P(k)$, $P(k-1)$ and $P(k-2)$. How many base cases do you need?
> **Answer.** Three consecutive base cases, and the hypothesis needs $k \ge b_{\max}$.

> [!question]- 4. What is wrong with "Assume $P(k+1)$ is true and ..."?
> **Answer.** It assumes the goal. Assume $P(k)$ (or all values up to $k$) and derive $P(k+1)$.

> [!question]- 5. Compute $1 + 2 + \dots + 20$.
> **Answer.** $\frac{20 \cdot 21}{2} = 210$.

> [!question]- 6. What is the smallest $n \ge 1$ with $n! > 2^n$?
> **Answer.** $n = 4$ ($24 > 16$); the L08 example starts its base case there.

> [!question]- 7. Which kind of induction proves that every integer $n \ge 2$ is a product of primes?
> **Answer.** Strong induction: a composite $k + 1 = fx$ needs the claim for the smaller factor $x$, not just for $k$.

## Quiz 5: relations (Module 5)

Review: [[L11 Equivalence Relations]] · [[Properties of Relations]] · [[Equivalence Relations and Classes]]

> [!question]- 1. Define reflexive.
> **Answer.** $R$ on $S$ is reflexive iff $x\,R\,x$ for every $x \in S$.

> [!question]- 2. Which of reflexive, symmetric, antisymmetric, transitive does $\le$ on $\mathbb{R}$ have?
> **Answer.** Reflexive, antisymmetric and transitive (a partial order), not symmetric.

> [!question]- 3. What three properties make an equivalence relation?
> **Answer.** Reflexive, symmetric and transitive.

> [!question]- 4. What are the equivalence classes of "has the same parity" on $\mathbb{Z}$?
> **Answer.** The even integers and the odd integers.

> [!question]- 5. Can a relation be both symmetric and antisymmetric?
> **Answer.** Yes, for example equality, or the empty relation.

> [!question]- 6. How many relations are there on a 3-element set?
> **Answer.** $2^{9} = 512$ (any subset of the 9 ordered pairs).

> [!question]- 7. What is a partition of $S$?
> **Answer.** A set of nonempty subsets of $S$ such that every element of $S$ is in exactly one of them.

## Quiz 6: graphs (Module 6)

Review: [[L13 Graph Theory]] · [[L15 Isomorphisms and Trees]] · [[L17 MST Algorithms and Correctness]] · [[L18 Graph Traversals]]

> [!question]- 1. A graph has 12 edges. What is the sum of its degrees?
> **Answer.** 24 (Handshake Lemma).

> [!question]- 2. How many edges does $K_7$ have?
> **Answer.** $\binom{7}{2} = 21$.

> [!question]- 3. How many edges does a tree with 15 vertices have?
> **Answer.** 14.

> [!question]- 4. How many vertices and edges does $Q_3$ have?
> **Answer.** 8 vertices, 12 edges.

> [!question]- 5. Which of these is NOT an isomorphism invariant: number of edges, degree sequence, being connected, the vertex labels?
> **Answer.** The vertex labels (and the drawing). Invariants can prove two graphs are not isomorphic, never that they are.

> [!question]- 6. Which traversal computes distances from a start vertex in an unweighted graph?
> **Answer.** BFS: a vertex's BFS level equals its distance (L18).

> [!question]- 7. What does Kruskal's algorithm add at each step?
> **Answer.** The lightest remaining edge that does not create a cycle.

> [!question]- 8. When is an edge a cut edge?
> **Answer.** Exactly when it lies on no cycle.

## Quiz 7: counting and recurrences (Module 7)

Review: [[L19 Combinatorics]] · [[L21 Linear Recurrences with Constant Coefficients]] · [[L22 Nonhomogeneous Recurrences]]

> [!question]- 1. Compute $\binom{10}{3}$.
> **Answer.** 120.

> [!question]- 2. Compute $P(7, 3)$.
> **Answer.** $7 \cdot 6 \cdot 5 = 210$.

> [!question]- 3. How many distinct arrangements of LEVEL are there?
> **Answer.** $\frac{5!}{2!\,2!} = 30$.

> [!question]- 4. How many nonnegative integer solutions does $x + y + z = 10$ have?
> **Answer.** $\binom{12}{2} = 66$.

> [!question]- 5. $|A| = 20$, $|B| = 15$, $|A \cap B| = 6$. Find $|A \cup B|$.
> **Answer.** $20 + 15 - 6 = 29$.

> [!question]- 6. Give the characteristic polynomial and roots of $a_n = 4a_{n-1} - 3a_{n-2}$.
> **Answer.** $x^2 - 4x + 3 = (x-1)(x-3)$; roots 1 and 3.

> [!question]- 7. Give the general form for $a_n = 6a_{n-1} - 9a_{n-2}$.
> **Answer.** $a_n = (d_1 + d_2 n)3^n$ (repeated root 3).

> [!question]- 8. What is the form of the particular part for $a_n = 2a_{n-1} + 3\cdot 2^n$?
> **Answer.** $n\,e\,2^n$: $s = 2$ is a root of multiplicity 1, so multiply by $n^1$.

## Quiz 8: automata and computability (Module 8)

> [!warning] Final-exam scope
> Only the DFA and pumping-lemma questions in this quiz are in scope for the final. L27 slide 2 says "NO COMPUTABILITY", and countability is not on its list ([[L27 Final Exam Review]]).

Review: [[L23 Deterministic Finite Automata]] · [[L24 Regular Languages and the Pumping Lemma]] · [[L25 Countability and Diagonalization]] · [[L26 Computability and Reductions]]

> [!question]- 1. Name the five parts of a DFA.
> **Answer.** Alphabet $\Sigma$, states $Q$, transition function $\delta : Q \times \Sigma \to Q$, start state $q_0$, accepting states $Q_{acc} \subseteq Q$.

> [!question]- 2. Is every finite language regular?
> **Answer.** Yes: build a DFA on the prefixes plus a trap state.

> [!question]- 3. In a pumping-lemma proof, who chooses $w$, and who chooses the split $xyz$?
> **Answer.** You choose $w$ (and $i$); the split is arbitrary, so your argument must work for every split.

> [!question]- 4. What two conditions must the split $w = xyz$ satisfy?
> **Answer.** $|y| \ge 1$ and $|xy| \le p$.

> [!question]- 5. Is $\mathbb{Z}$ countable? Is $\mathbb{R}$?
> **Answer.** $\mathbb{Z}$ yes (there is a bijection with $\mathbb{N}$); $\mathbb{R}$ no (diagonalization).

> [!question]- 6. What is the difference between decidable and recognizable?
> **Answer.** A recognizer accepts exactly the strings in $L$ but may loop on others; a decider accepts the strings in $L$ and halts and rejects on every other input.

> [!question]- 7. Is the halting language recognizable? Decidable?
> **Answer.** Recognizable (simulate and accept when it halts), not decidable.

> [!question]- 8. How many binary strings have length at most 3, including $\epsilon$?
> **Answer.** $1 + 2 + 4 + 8 = 15$.

---

## Sources

- CS 810-B Fall 2026 lecture decks L01-L26 (definitions, examples and named warnings), L12 (Midterm Review) checklists.
- Rosen 8th ed., §1.1-1.8, §2.1-2.3, §2.5, §4.1, §5.1-5.2, §6.1, §6.3, §6.5, §8.1-8.2, §8.5, §9.1, §9.5, §10.1-10.4, §11.1-11.5, §13.3-13.5.

## Related

- [[Exam Question Bank]] · [[Practice Final Exam]] · [[Midterm Review Pack]] · [[Final Exam Review Pack]]
- [[Course Map]] · [[Notation and Formula Sheet]] · [[Misconception Catalog]] · [[Study Plan]]
