---
type: "study"
title: "Misconception Catalog"
domain: "Logic, proofs and foundational discrete mathematics (Stevens CS 810-B, Rosen 8th ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
rosen: "1.1-1.8, 2.1-2.3, 2.5, 4.1, 5.1-5.2, 6.1, 6.3, 6.5, 8.1-8.2, 8.5, 9.1, 9.5, 10.1-10.4, 11.1-11.5, 13.3-13.5"
tags:
  - "domain/logic-proofs-and-foundational-discrete-mathematics-at-the-gradua"
  - "type/study"
  - "confidence/evidence-based"
  - "topic/misconceptions"
confidence: "evidence-based"
related:
  - "[[Proof Techniques Toolkit]]"
  - "[[Grader Insights]]"
  - "[[Exam Question Bank]]"
  - "[[Midterm Review Pack]]"
  - "[[Final Exam Review Pack]]"
  - "[[Notes Sheet Guide]]"
source_urls:
  - "https://www.mheducation.com/highered/product/discrete-mathematics-applications-rosen/M9781259676512.html"
---

# Misconception Catalog

**Fifty-six wrong ideas that cost points in CS 810-B, each with why it fails, a counterexample or fix, and the note to read next.**

Most lost points in a proofs course come from a short list of repeat offenders, not from hard mathematics. Several of these are warnings the instructor puts on slides in so many words: the false "graph induction" proof in L14 and L15, "omitting the base case" and "forgetting the at-least-$b$ condition" in L09, "draw a picture!!!" in L13, the $n^m$ shift in L22. Others come from the homework sample solutions and the practice midterm. Read one module's entries the night before you practise that module, and the whole list before an exam.

> [!abstract] At a glance
> - 56 entries in 8 modules, numbered M1.1 to M8.7 so you can cite them in your own notes.
> - Each entry: **Wrong idea**, **Why it fails**, **Fix or counterexample**, **See**.
> - The 16 most expensive ones are drawn on the trap map below and belong on your [[Notes Sheet Guide|notes page]].
> - For grading patterns behind these, see [[Grader Insights]]; for the correct templates, [[Proof Techniques Toolkit]].

![[study-trap-map.svg]]
*Notice: almost every trap is a direction error (negating the wrong part, assuming the goal, choosing what the adversary chooses, growing instead of shrinking). The fixes are one line each.*

---

## Module 1: formal logic

**M1.1. "$\neg(P \to Q) \equiv \neg P \to \neg Q$."**
- *Why it fails:* $P \to Q$ is false only when $P$ is true and $Q$ is false, so its negation is exactly that row.
- *Fix:* $\neg(P \to Q) \equiv P \land \neg Q$. Check with $P$ false: the left side is false, the wrong right side is true.
- *See:* [[Conditional Statements]] · [[L01 Propositional Logic]]

**M1.2. "$P \to Q$ is false whenever $P$ is false."**
- *Why it fails:* an implication with a false premise is vacuously true.
- *Fix:* recite the truth table; only T → F is false.
- *See:* [[Truth Tables and Logical Equivalence]]

**M1.3. "'$P$ only if $Q$' means $Q \to P$."**
- *Why it fails:* "only if" names the necessary condition, which sits on the right.
- *Fix:* "$P$ only if $Q$" is $P \to Q$; "$P$ if $Q$" is $Q \to P$.
- *See:* [[Conditional Statements]]

**M1.4. "$\forall x\,\exists y$ and $\exists y\,\forall x$ say the same thing."**
- *Why it fails:* in $\forall x\,\exists y$ the witness $y$ may depend on $x$.
- *Counterexample:* over $\mathbb{R}$, $\forall x\,\exists y\,(y > x)$ is true and $\exists y\,\forall x\,(y > x)$ is false (HW1 problem 8 makes the same point with "twice as large").
- *See:* [[Predicate Logic and Quantifiers]]

**M1.5. "To negate a quantified statement, negate the predicate."**
- *Why it fails:* $\neg\forall x\,P(x)$ is "not everything", which is $\exists x\,\neg P(x)$, not $\forall x\,\neg P(x)$.
- *Fix:* flip every quantifier, then negate the innermost formula, applying De Morgan on the way.
- *See:* [[Negating Quantified Statements]] · [[De Morgan's Laws]]

**M1.6. "'Everyone who is tired needs a nap' is $\forall x\,(T(x) \land N(x))$."**
- *Why it fails:* that says everyone is tired.
- *Fix:* universal pairs with $\to$: $\forall x\,(T(x) \to N(x))$; existential pairs with $\land$: $\exists x\,(T(x) \land N(x))$ (L01).
- *See:* [[Predicate Logic and Quantifiers]] · [[L02 Predicate Logic and Inference]]

**M1.7. "From $P \to Q$ and $Q$, conclude $P$."**
- *Why it fails:* affirming the conclusion; the row $P$ false, $Q$ true makes both premises true and $P$ false.
- *Fix:* the valid rules are modus ponens (from $P$) and modus tollens (from $\neg Q$).
- *See:* [[Logical Inference]]

**M1.8. "Existential instantiation can reuse a constant that already appears."**
- *Why it fails:* the witness of $\exists x\,P(x)$ is unknown; naming it after a constant you already used assumes they are equal.
- *Fix:* do existential instantiation first, with a fresh letter; instantiate universals at it afterwards.
- *See:* [[Logical Inference]] · [[HW2 Walkthrough]]

## Module 2: proof

**M2.1. "Checking several cases proves a 'for all' claim."**
- *Why it fails:* examples prove existence only.
- *Counterexample:* $n^2 + n + 41$ is prime for $n = 0, 1, \dots, 39$, but $40^2 + 40 + 41 = 41^2$.
- *Fix:* argue for an arbitrary element (L03: "DO NOT prove for a specific value").
- *See:* [[Proof by Example and Counterexample]] · [[L03 Introduction to Proofs]]

**M2.2. "I can use $k$ for both witnesses."**
- *Why it fails:* writing $x = 2k$ and $y = 2k$ silently assumes $x = y$.
- *Fix:* one new letter per existential: $x = 2j$, $y = 2k$.
- *See:* [[Direct Proof]] · [[Even and Odd Integers]]

**M2.3. "The contrapositive of $P \to Q$ is $\neg P \to \neg Q$."**
- *Why it fails:* that is the inverse, which is equivalent to the converse, not to the original.
- *Fix:* contrapositive is $\neg Q \to \neg P$: assume $\neg Q$, derive $\neg P$.
- *See:* [[Proof by Contrapositive]]

**M2.4. "A contradiction proof ends as soon as something looks odd."**
- *Why it fails:* you must reach a statement that is actually false, or that contradicts an assumption, and say which.
- *Fix:* name the contradiction explicitly ("$\frac12$ is not an integer", "contradicts uniqueness") and mark it $\Rightarrow\Leftarrow$.
- *See:* [[Proof by Contradiction]] · [[L05 Indirect Proofs]]

**M2.5. "Remainders can be negative."**
- *Why it fails:* the Division Algorithm requires $0 \le r < d$.
- *Counterexample:* $-17 = 5(-3) - 2$ has the wrong remainder; the right one is $-17 = 5(-4) + 3$, so $r = 3$.
- *See:* [[Division Algorithm]]

**M2.6. "$a \mid b$ is the number $a / b$."**
- *Why it fails:* $a \mid b$ is a statement ("$a$ divides $b$"), true or false.
- *Fix:* $a \mid b$ iff $b = ak$ for some integer $k$. So $3 \mid 12$ is true and $12 \mid 3$ is false.
- *See:* [[Divisibility]] · [[L04 Proof Techniques and Divisibility]]

**M2.7. "My cases do not need to cover everything."**
- *Why it fails:* a missed case is an unproved case.
- *Counterexample:* proving "$x^2 > 0$" with cases $x > 0$ and $x < 0$ forgets $x = 0$, where the claim is false (L05 adds the premise $x \ne 0$ for this reason).
- *See:* [[Proof by Cases]]

## Module 3: sets and functions

**M3.1. "$\emptyset \in A$ for every set $A$."**
- *Why it fails:* $\emptyset \subseteq A$ always holds; $\emptyset \in A$ only if $\emptyset$ is listed as an element.
- *Counterexample:* $\emptyset \notin \{1\}$, but $\emptyset \in \{\emptyset\}$ and $\emptyset \in \mathcal{P}(\{1\})$.
- *See:* [[Sets]] · [[Power Set]]

**M3.2. "To prove one-to-one, assume $x = y$ and show $f(x) = f(y)$."**
- *Why it fails:* that holds for every function (it is what "well-defined" means).
- *Fix:* start from $f(x) = f(y)$ and derive $x = y$.
- *See:* [[One-to-One and Onto Functions]]

**M3.3. "To prove onto, pick an $x$ and compute $f(x)$."**
- *Why it fails:* onto is about every target being hit.
- *Fix:* start from an arbitrary $y$ in the codomain, solve for $x$, and check $x$ is in the domain. For $f(x) = 2x$ on $\mathbb{Z}$, $y = 3$ needs $x = 1.5 \notin \mathbb{Z}$, so $f$ is not onto.
- *See:* [[One-to-One and Onto Functions]] · [[L07 Functions and Cardinality]]

**M3.4. "One subset direction proves set equality."**
- *Why it fails:* $A \subseteq B$ allows $A$ to be smaller.
- *Fix:* label both directions $(\subseteq)$ and $(\supseteq)$; HW4 problem 3 needed both.
- *See:* [[Subset and Set Equality Proofs]]

**M3.5. "A set is closed if some combinations stay inside."**
- *Why it fails:* closure is a "for every pair" statement.
- *Counterexample:* $\{0, 1\}$ is closed under multiplication but not under addition, since $1 + 1 = 2$.
- *See:* [[Set Closure]]

**M3.6. "A proper subset is always smaller."**
- *Why it fails:* true for finite sets, false for infinite ones.
- *Counterexample:* $2\mathbb{Z} \subset \mathbb{Z}$, yet $f(x) = 2x$ is a bijection $\mathbb{Z} \to 2\mathbb{Z}$, so $|2\mathbb{Z}| = |\mathbb{Z}|$ (HW4 problem 8 with $n = 2$).
- *See:* [[Set Cardinality]] · [[Countability]]

**M3.7. "$\mathbb{N}$ starts at 1."**
- *Why it fails:* in this course $\mathbb{N} = \{0, 1, 2, \dots\}$; the HW4 sample solution lists $0$ as a square in $\mathbb{N}$.
- *Fix:* when in doubt, state your convention; use $\mathbb{Z}^+$ for positive integers.
- *See:* [[Sets]] · [[HW4 Walkthrough]]

## Module 4: induction

**M4.1. "In the step, assume $P(k+1)$ and verify it."**
- *Why it fails:* that assumes the goal.
- *Fix:* assume $P(k)$ for some $k \ge b$ (or all values up to $k$) and derive $P(k+1)$.
- *See:* [[Mathematical Induction]] · [[L08 Mathematical Induction]]

**M4.2. "The base case is obvious, so I can skip it."**
- *Why it fails:* a step can be valid while every case is false (L09 names "omitting the base case").
- *Counterexample:* "$n^2 + n$ is odd": the step $(k+1)^2 + (k+1) = (k^2 + k) + 2(k+1)$ keeps parity, but $1^2 + 1 = 2$ is even, and the claim is false for every $n$.
- *See:* [[Mathematical Induction]] · [[L09 Strong Induction]]

**M4.3. "I can use the hypothesis without using $k \ge b$."**
- *Why it fails:* many steps need the bound; L09 calls out forgetting it.
- *Fix:* say where $k \ge b$ is used. For $n! > 2^n$, the step needs $k + 1 > 2$, which holds because $k \ge 4$.
- *See:* [[Mathematical Induction]]

**M4.4. "One base case is enough for strong induction."**
- *Why it fails:* if the step reaches back to $P(k-1)$, the first step (at $k = b$) would need $P(b-1)$, which was never proved.
- *Fix:* a step that uses $P(k+1-s)$ needs $s$ consecutive base cases, and the hypothesis must say $k \ge b_{\max}$ (L10).
- *See:* [[Strong Induction]] · [[L10 Strong Induction and Relations]]

**M4.5. "Induction will find the formula for me."**
- *Why it fails:* induction verifies a candidate; it does not produce one.
- *Fix:* get a candidate by unrolling, by the LRCC recipe or by computing small cases (L20's question of the day), then prove it.
- *See:* [[Solving Recurrences by Unrolling]] · [[L20 Recurrences]]

## Module 5: relations

**M5.1. "Antisymmetric means not symmetric."**
- *Why it fails:* they are independent properties.
- *Counterexamples:* equality is both. On $\{0,1,2\}$, $R = \{(0,1), (1,0), (1,2)\}$ is neither: $(1,2)$ has no partner, and $(0,1), (1,0)$ with $0 \ne 1$.
- *See:* [[Properties of Relations]]

**M5.2. "Reflexivity can be checked on one element."**
- *Why it fails:* reflexive means $x\,R\,x$ for every $x$ in the set.
- *Fix:* begin with "Let $x \in S$ be arbitrary."
- *See:* [[Properties of Relations]] · [[L11 Equivalence Relations]]

**M5.3. "A relation with no chains $x\,R\,y\,R\,z$ cannot be transitive."**
- *Why it fails:* transitivity is an implication; with no chains it holds vacuously.
- *Counterexample:* $\emptyset$ and $\{(0,1)\}$ are transitive.
- *See:* [[Properties of Relations]]

**M5.4. "Symmetric plus transitive gives reflexive."**
- *Why it fails:* the argument $x\,R\,y \Rightarrow y\,R\,x \Rightarrow x\,R\,x$ needs some $y$ related to $x$.
- *Counterexample:* $\emptyset$ on $\{1\}$ is symmetric and transitive, not reflexive.
- *See:* [[Equivalence Relations and Classes]]

**M5.5. "Two equivalence classes can partly overlap."**
- *Why it fails:* L11 proves classes are equal or disjoint; that is why they form a partition.
- *Fix:* if $c \in [a] \cap [b]$, symmetry and transitivity give $[a] = [b]$.
- *See:* [[Equivalence Relations and Classes]]

## Module 6: graphs

**M6.1. "Same degree sequence means isomorphic."**
- *Why it fails:* invariants can only refute isomorphism.
- *Counterexample:* $C_6$ and two disjoint triangles: same degrees, one connected and one not.
- *See:* [[Graph Isomorphism]] · [[L15 Isomorphisms and Trees]]

**M6.2. "In graph induction, add a vertex to a $k$-vertex graph."**
- *Why it fails:* you may not reach every $(k+1)$-vertex graph that way. L14 and L15 use this to "prove" the false claim that minimum degree 1 implies connected.
- *Fix:* take an arbitrary $(k+1)$-vertex graph, remove something, apply the hypothesis, put it back.
- *See:* [[Graphs]] · [[L14 Subgraphs and Isomorphism]]

**M6.3. "A walk is a path."**
- *Why it fails:* walks may repeat vertices and edges; paths may not.
- *Fix:* use the theorem "there is a $(u,v)$-walk iff there is a $(u,v)$-path" to pass from one to the other.
- *See:* [[Paths, Cycles and Connectivity]] · [[L13 Graph Theory]]

**M6.4. "Every subgraph is an induced subgraph."**
- *Why it fails:* a subgraph may drop edges between kept vertices; an induced one keeps them all.
- *Counterexample:* removing the edge from $P_2$ leaves a subgraph on both vertices that is not induced.
- *See:* [[Subgraphs]]

**M6.5. "$d(u,v)$ is the length of a path I found."**
- *Why it fails:* distance is the length of a shortest path.
- *Fix:* show a path of length $k$ (so $d \le k$) and argue no shorter path exists, usually by contradiction (L13).
- *See:* [[Paths, Cycles and Connectivity]]

**M6.6. "DFS finds shortest paths."**
- *Why it fails:* DFS can dive down a long route first.
- *Fix:* BFS levels equal distances (proved in L18).
- *See:* [[Breadth-First Search]] · [[Depth-First Search]] · [[L18 Graph Traversals]]

**M6.7. "Prim's algorithm adds the lightest edge anywhere."**
- *Why it fails:* that is Kruskal's rule (skipping cycle-makers). Prim adds the lightest edge leaving the current tree.
- *Fix:* Prim grows one tree; Kruskal merges a forest.
- *See:* [[Prim's Algorithm]] · [[Kruskal's Algorithm]] · [[L17 MST Algorithms and Correctness]]

**M6.8. "The minimum spanning tree is unique."**
- *Why it fails:* with tied weights, several spanning trees can share the minimum weight.
- *Counterexample:* a triangle with all weights 1 has three MSTs.
- *See:* [[Minimum Spanning Trees]] · [[L16 Spanning Trees and MSTs]]

## Module 7: counting and recurrences

**M7.1. "'Choose' always means $\binom{n}{k}$."**
- *Why it fails:* the formula depends on whether order matters and whether repeats are allowed.
- *Fix:* answer both questions first ([[Notation and Formula Sheet]]); a podium from 8 runners is $P(8,3) = 336$, not $\binom{8}{3} = 56$.
- *See:* [[Counting]] · [[Permutations]]

**M7.2. "Multiply when the problem says 'or'."**
- *Why it fails:* mutually exclusive options add (sum rule); independent successive choices multiply (product rule).
- *Fix:* f pie fillings or i cake icings gives $f + i$ desserts (L19).
- *See:* [[Sum and Product Rules]]

**M7.3. "At least 2 women: choose 2 women, then fill the rest freely."**
- *Why it fails:* a committee with 3 women is counted once for each pair of its women.
- *Counterexample:* 7 women, 6 men, 5 seats: the overcount gives $\binom{7}{2}\binom{11}{3} = 3465$; the truth is 1176.
- *See:* [[Combinations]]

**M7.4. "Stars and bars is $\binom{n+k-1}{n-1}$."**
- *Why it fails:* mixing up objects and categories. For $n$ identical objects in $k$ categories there are $n$ stars and $k - 1$ bars.
- *Fix:* $\binom{n + k - 1}{k - 1} = \binom{n+k-1}{n}$. Sanity check: 5 balls, 3 colors gives $\binom{7}{2} = 21$.
- *See:* [[Stars and Bars]]

**M7.5. "Inclusion-exclusion: add the sets, subtract the triple overlap."**
- *Why it fails:* every pairwise overlap is counted twice and must be subtracted, and then the triple overlap added back.
- *Fix:* $|A \cup B \cup C| = |A| + |B| + |C| - |A \cap B| - |A \cap C| - |B \cap C| + |A \cap B \cap C|$.
- *See:* [[Inclusion-Exclusion]]

**M7.6. "The characteristic polynomial copies the coefficients."**
- *Why it fails:* each $c_i$ moves to the other side with a sign change.
- *Fix:* $a_n = c_1 a_{n-1} + c_2 a_{n-2}$ gives $x^2 - c_1 x - c_2$. For $a_n = a_{n-1} - 6a_{n-2}$ that is $x^2 - x + 6$.
- *See:* [[Characteristic Equation]] · [[L21 Linear Recurrences with Constant Coefficients]]

**M7.7. "A repeated root $r$ gives $d_1 r^n + d_2 r^n$."**
- *Why it fails:* those two terms are one term; you cannot fit two initial conditions.
- *Fix:* $(d_1 + d_2 n) r^n$, adding a power of $n$ per extra multiplicity (L22).
- *See:* [[Linear Recurrences with Constant Coefficients]]

**M7.8. "The particular part has the same form as $f(n)$, always."**
- *Why it fails:* if $s$ is a root of multiplicity $m$, the guess collides with the homogeneous part.
- *Fix:* multiply by $n^m$; "don't forget about $n^m$ when $s = 1$" (L22).
- *See:* [[Nonhomogeneous Recurrences]] · [[L22 Nonhomogeneous Recurrences]]

**M7.9. "For a nonhomogeneous recurrence, the given initial conditions are enough."**
- *Why it fails:* the general form has more unknowns ($d$'s and $e$'s) than given conditions.
- *Fix:* generate extra terms from the recurrence ($a_1$, $a_2$, ...) and solve for all unknowns together.
- *See:* [[Nonhomogeneous Recurrences]]

## Module 8: automata and computability

**M8.1. "In a pumping-lemma proof I choose the split $xyz$."**
- *Why it fails:* the lemma says *some* split works for a regular language; to refute it you must defeat *every* split.
- *Fix:* let $w = xyz$ be arbitrary with $|y| \ge 1$, $|xy| \le p$, and use $|xy| \le p$ to pin down what $y$ can be.
- *See:* [[Pumping Lemma]] · [[L24 Regular Languages and the Pumping Lemma]]

**M8.2. "Any long string works as $w$."**
- *Why it fails:* $w$ must be in $L$, have $|w| \ge p$, and be built from $p$ so that every split is controllable.
- *Fix:* put the "pumpable" block first and make it length $p$ (for example $0^p1^p$).
- *See:* [[Pumping Lemma]]

**M8.3. "The pumping lemma proves languages are regular."**
- *Why it fails:* it is a necessary condition only; passing it proves nothing.
- *Fix:* to prove regular, build a DFA and prove $L = L(M)$ with two inclusions.
- *See:* [[Regular Languages]] · [[Deterministic Finite Automata]]

**M8.4. "Infinite languages are not regular."**
- *Why it fails:* finite languages are always regular, but many infinite ones are too.
- *Counterexample:* $\Sigma^*$ and "even number of 1s" are infinite and regular (L23).
- *See:* [[Regular Languages]] · [[L23 Deterministic Finite Automata]]

**M8.5. "Decidable and recognizable mean the same thing."**
- *Why it fails:* a recognizer may loop forever on strings outside $L$; a decider halts on every input.
- *Example:* $L_u$ and $L_h$ are recognizable but not decidable (L26).
- *See:* [[Computability]] · [[Halting Problem]]

**M8.6. "To show $L$ is undecidable, reduce $L$ to a known undecidable problem."**
- *Why it fails:* that direction shows nothing about $L$.
- *Fix:* assume a decider for $L$ and use it to build a decider for the known undecidable language ($L_u$ or $L_h$), then conclude $\Rightarrow\Leftarrow$.
- *See:* [[Problem Reductions]] · [[L26 Computability and Reductions]]

**M8.7. "The diagonal number might still appear further down the list."**
- *Why it fails:* it differs from row $i$ in position $i$, for every $i$, so it equals no row.
- *Fix:* say explicitly "$x \ne f(i)$ because $e_i \ne d_{ii}$", then conclude $f$ is not onto (L25). (Rice's theorem has a similar trap: it covers properties of the language $L(M)$ only, so "$M$ has more than 5 states" stays decidable.)
- *See:* [[Diagonalization]] · [[L25 Countability and Diagonalization]]

---

## Sources

- CS 810-B lecture decks: L01 (universal vs existential pairing), L03-L05 (proof phrasing, cases, contradiction), L09 (common induction mistakes), L10 (multiple base cases), L11 (partition theorem), L13-L15 (draw a picture, grow-versus-shrink warning, distance proofs), L18 (BFS distance theorem), L19-L22 (counting rules, LRCC recipe, $n^m$ shift), L23-L26 (pumping-lemma game, decidability, reductions, Rice's theorem).
- CS 810-B HW1-HW5 sample solutions and practice midterm sample solution.
- Rosen 8th ed., §1.1-1.8, §2.1-2.3, §2.5, §4.1, §5.1-5.2, §6.1, §6.3, §6.5, §8.1-8.2, §8.5, §9.1, §9.5, §10.1-10.4, §11.1-11.5, §13.3-13.5.

## Related

- [[Proof Techniques Toolkit]] · [[Grader Insights]] · [[Exam Question Bank]] · [[Module Quizzes]]
- [[Midterm Review Pack]] · [[Final Exam Review Pack]] · [[Notes Sheet Guide]] · [[Course Map]]
