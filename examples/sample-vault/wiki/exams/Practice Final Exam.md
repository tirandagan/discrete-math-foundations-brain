---
type: "exam"
title: "Practice Final Exam"
domain: "Logic, proofs and foundational discrete mathematics (Stevens CS 810-B, Rosen 8th ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
rosen: "1.4-1.8, 6.3, 6.5, 8.2, 8.5, 10.2, 11.1, 11.4-11.5, 13.3-13.5"
tags:
  - "domain/logic-proofs-and-foundational-discrete-mathematics-at-the-gradua"
  - "type/exam"
  - "confidence/practitioner"
  - "topic/final-exam"
confidence: "practitioner"
related:
  - "[[Exam Question Bank]]"
  - "[[Final Exam Review Pack]]"
  - "[[Exam Intelligence]]"
  - "[[Module Quizzes]]"
  - "[[Notes Sheet Guide]]"
  - "[[Study Plan]]"
source_urls:
  - "https://www.mheducation.com/highered/product/discrete-mathematics-applications-rosen/M9781259676512.html"
---

# Practice Final Exam

**An original, full-length practice final: seven questions, 100 points, cumulative with the weight on graphs, counting, recurrences and machines.**

The real final's question list is not public. What the course does announce (CS 810-B L26 slide 14) is that the final is in class at 4:30 pm on Tuesday, December 15, 2026, that one page of prepared notes is allowed, double-sided, and that an official practice final was to be posted on Canvas (it is not in this brain's materials). If that official practice final is available to you, it outranks this one. Use this paper as a timed rehearsal: print it, sit it with your notes page, then grade yourself with the rubric in the folded section.

> [!warning] Inferred format
> **Inferred from course patterns.** The date and the notes rule are announced (CS 810-B L26 slide 14); the question format and scope are not. The midterm had four questions (formal logic, non-induction proof, induction proof, set/function/relation). This paper keeps those four types and adds one graph question, one counting question and one automata/computability question, because those are the three post-midterm modules (confidence: practitioner). The length (7 questions, about 110 minutes) is a guess. All numeric answers were checked with `python3`.

> [!abstract] At a glance
> - 7 questions, 100 points. Suggested time 110 minutes (inferred).
> - Allowed: one page of notes, double-sided ([[Notes Sheet Guide]]).
> - "Answers without supporting work may not be awarded credit" (midterm instructions; assume the same).
> - Mix: formal logic 12 · non-induction proof 13 · recurrence + induction 20 · graphs 15 · counting 15 · automata 15 · computability 10.
> - After grading, route each lost point to its note: [[Proof Techniques Toolkit]], [[Misconception Catalog]], [[Exam Question Bank]].

---

## The exam

*Instructions. There are seven (7) questions. Show all work on the exam paper. You may use one page of notes (both sides). Staple your notes to your work when submitting.*

**1. Formal logic (12 points).** Let $T(G)$ mean "$G$ is a tree", $C(G)$ mean "$G$ is connected", and $K(G, e)$ mean "edge $e$ is a cut edge of $G$". Consider the statement: *a graph $G$ is a tree if and only if $G$ is connected and every edge of $G$ is a cut edge.*
- (a) Convert the statement into formal logic. (6 points)
- (b) Negate the right-hand side of the biconditional and simplify so that $\neg$ applies only to predicates. State the result in English. (6 points)

**2. Proof (13 points: proof idea 7, fully correct 6).** Prove that every simple graph with $n \ge 2$ vertices has two distinct vertices with the same degree.

**3. Recurrences and induction (20 points).** Let $a_0 = 2$, $a_1 = 5$ and $a_n = 5a_{n-1} - 6a_{n-2}$ for $n \ge 2$.
- (a) Solve the recurrence: characteristic polynomial, roots, general form, coefficients. (8 points)
- (b) Use strong induction to prove that your solution is correct for all $n \ge 0$. (12 points: proof structure 4, proof idea 4, fully correct 4)

**4. Graphs (15 points).**
- (a) Prove that every connected graph with $n$ vertices has at least $n - 1$ edges. (8 points: idea 4, fully correct 4)
- (b) A weighted graph on $\{p, q, r, s, t\}$ has edges $pq{:}6$, $pr{:}1$, $qr{:}4$, $qs{:}2$, $rs{:}5$, $rt{:}7$, $st{:}3$. Run Kruskal's algorithm. List the edges in the order they are accepted and give the weight of the minimum spanning tree. (7 points)

**5. Counting (15 points).** Show your work.
- (a) How many distinct arrangements of the letters of BALLOON are there? (4 points)
- (b) How many solutions does $x_1 + x_2 + x_3 + x_4 + x_5 = 20$ have in positive integers with $x_1 \ge 3$? (5 points)
- (c) How many integers from 1 to 500 are divisible by 4 or by 6? (6 points)

**6. Automata (15 points).**
- (a) Give a DFA, as a 5-tuple with a transition table, for $L_1 = \{w \in \{a, b\}^* \mid w \text{ contains an even number of } a\text{'s}\}$, and trace it on $abab$. (5 points)
- (b) Use the pumping lemma to prove that $L_2 = \{0^n 1^m \mid n < m\}$ is not regular. (10 points)

**7. Computability (10 points).** Prove that $L_{\text{any}} = \{\langle M\rangle \mid M \text{ accepts at least one string}\}$ is undecidable, using a reduction from $L_u = \{\langle M, w\rangle \mid w \in L(M)\}$. (Citing Rice's theorem alone earns at most 4 points.)

---

## Solutions and rubric

> [!success]- Q1 solution (12 points)
> (a) $\forall G\; \big[\, T(G) \leftrightarrow \big( C(G) \land \forall e \in E(G),\ K(G, e) \big) \,\big]$
> *Rubric:* biconditional 2, conjunction 2, universal over edges inside the right side 2.
> (b) $\neg\big(C(G) \land \forall e \in E(G),\ K(G,e)\big) \equiv \neg C(G) \lor \exists e \in E(G),\ \neg K(G, e)$.
> English: $G$ is not connected, or some edge of $G$ is not a cut edge.
> *Rubric:* De Morgan turns $\land$ into $\lor$ (3); the quantifier flips to $\exists$ and only $K$ is negated (3).
> (The statement itself is true: an edge is a cut edge iff it lies on no cycle, L18.)

> [!success]- Q2 solution (13 points)
> *Proof.* Let $G$ be a simple graph with $n \ge 2$ vertices. Each degree is in $\{0, 1, \dots, n-1\}$.
> (Case 1: some vertex has degree 0) Then no vertex has degree $n - 1$, since such a vertex would be adjacent to every other vertex, including the isolated one. So all $n$ degrees lie in $\{0, \dots, n-2\}$, a set of $n - 1$ values.
> (Case 2: no vertex has degree 0) Then all $n$ degrees lie in $\{1, \dots, n-1\}$, again $n - 1$ values.
> In both cases $n$ vertices take at most $n - 1$ values, so by the Pigeonhole Principle (L23/L24) two vertices share a degree. $\blacksquare$
> *Rubric.* Idea (7): degrees $0$ and $n-1$ cannot both occur, then pigeonhole. Fully correct (6): both cases argued, pigeonhole named, conclusion stated.

> [!success]- Q3 solution (20 points)
> (a) $c(x) = x^2 - 5x + 6 = (x-2)(x-3)$, roots 2 and 3. General form $a_n = d_1 2^n + d_2 3^n$. $a_0$: $d_1 + d_2 = 2$. $a_1$: $2d_1 + 3d_2 = 5$. So $d_2 = 1$, $d_1 = 1$:
> $$a_n = 2^n + 3^n.$$
> *Rubric:* polynomial 2, roots 2, general form 2, coefficients 2.
> (b) *Proof.* (Base case: $n = 0$) $2^0 + 3^0 = 2 = a_0$. (Base case: $n = 1$) $2 + 3 = 5 = a_1$.
> (Induction step) Suppose $a_j = 2^j + 3^j$ for all $0 \le j \le k$, for some $k \ge 1$. Then
> $$a_{k+1} = 5a_k - 6a_{k-1} = 5(2^k + 3^k) - 6(2^{k-1} + 3^{k-1}) = (10 - 6)2^{k-1} + (15 - 6)3^{k-1} = 2^{k+1} + 3^{k+1}.$$
> So $a_n = 2^n + 3^n$ for all $n \ge 0$ by strong induction. $\blacksquare$
> *Rubric:* structure (4): two base cases, strong hypothesis with "for some $k \ge 1$", conclusion. Idea (4): substitute the hypothesis for $a_k$ and $a_{k-1}$. Fully correct (4): the algebra.

> [!success]- Q4 solution (15 points)
> (a) *Proof.* Let $G$ be connected with $n$ vertices. Every connected graph has a spanning tree $T$ (L16), and a tree with $n$ vertices has $n - 1$ edges (L15). Since $E(T) \subseteq E(G)$, $|E(G)| \ge |E(T)| = n - 1$. $\blacksquare$
> *Rubric:* idea (4) is "use a spanning tree"; fully correct (4) cites both facts and the subset step. An induction proof on $n$ is also fine if it shrinks a $(k+1)$-vertex graph rather than growing a $k$-vertex one.
> (b) Sorted: $pr1, qs2, st3, qr4, rs5, pq6, rt7$. Accept $pr$, $qs$, $st$, then $qr$ (it joins the components $\{p, r\}$ and $\{q, s, t\}$). That is $4 = n - 1$ edges, so stop. **Weight 10.** If you continue, $rs$, $pq$ and $rt$ are all rejected because each would close a cycle.
> *Rubric:* correct order 4, weight 2, stopping rule or rejections explained 1.

> [!success]- Q5 solution (15 points)
> (a) BALLOON has 7 letters with L twice and O twice: $\dfrac{7!}{2!\,2!} = 1260$.
> (b) Let $y_1 = x_1 - 3$ and $y_i = x_i - 1$ for $i = 2, \dots, 5$, all $\ge 0$. Then $y_1 + \dots + y_5 = 20 - 3 - 4 = 13$, and stars and bars gives $\binom{13 + 4}{4} = \binom{17}{4} = 2380$.
> (c) $\lfloor 500/4 \rfloor + \lfloor 500/6 \rfloor - \lfloor 500/12 \rfloor = 125 + 83 - 41 = 167$ (divisible by both 4 and 6 means divisible by 12, not 24).
> *Rubric:* (a) 4; (b) substitution 3, formula 2; (c) inclusion-exclusion setup 3, using 12 for the overlap 2, answer 1.

> [!success]- Q6 solution (15 points)
> (a) $M = \langle \Sigma = \{a, b\}, Q = \{E, O\}, \delta, E, Q_{acc} = \{E\}\rangle$, where $E$ = "even number of $a$'s so far":
>
> | $\delta$ | $a$ | $b$ |
> |---|---|---|
> | $E$ | $O$ | $E$ |
> | $O$ | $E$ | $O$ |
>
> Trace $abab$: $E \xrightarrow{a} O \xrightarrow{b} O \xrightarrow{a} E \xrightarrow{b} E$, accept.
> (b) *Proof.* Let $p$ be an arbitrary positive integer and consider $w = 0^p 1^{p+1}$. Then $w \in L_2$ (since $p < p + 1$) and $|w| = 2p + 1 \ge p$. Let $w = xyz$ be any division with $|y| \ge 1$ and $|xy| \le p$. The first $p$ symbols are 0s, so $y = 0^j$ with $1 \le j \le p$. Consider $xy^2z = 0^{p+j}1^{p+1}$. Since $j \ge 1$, $p + j \ge p + 1$, so the number of 0s is not less than the number of 1s and $xy^2z \notin L_2$. By the pumping lemma, $L_2$ is not regular. $\blacksquare$
> *Rubric (b):* choice of $w$ with membership and length checked 4; every split handled via $|xy| \le p$ 3; pumping up with $i = 2$ and the contradiction 3. With $w = 0^p1^{2p}$, pumping with $i = 2$ can stay inside $L_2$, so you would need a much larger $i$; the tight choice $0^p1^{p+1}$ makes $i = 2$ enough.

> [!success]- Q7 solution (10 points)
> *Proof.* Suppose $L_{\text{any}}$ were decidable, with decider $D$. We build a decider for $L_u$. On input $\langle M, w\rangle$: construct the machine $A$ that, on any input $x$, ignores $x$, simulates $M$ on $w$, and accepts if $M$ accepts. Run $D$ on $\langle A\rangle$ and accept or reject as $D$ does.
> If $M$ accepts $w$, then $L(A) = \Sigma^*$, which contains a string, so $D$ accepts. If $M$ does not accept $w$, then $L(A) = \emptyset$, so $D$ rejects. Building $A$ always finishes and $D$ always halts, so this procedure decides $L_u$. But $L_u$ is undecidable (L26). $\Rightarrow\Leftarrow$ So $L_{\text{any}}$ is undecidable. $\blacksquare$
> *Rubric:* assume the decider 2; construction of $A$ 4; both directions of correctness 3; the contradiction named 1.

## After you grade it

| Score band | What it suggests | Next step |
|---|---|---|
| 85-100 | Ready; keep it warm | One [[Module Quizzes]] set per day, re-read the [[Misconception Catalog]] |
| 65-84 | Solid core, leaks in one or two modules | Do every bank question of the weakest type in [[Exam Question Bank]] |
| below 65 | Templates not yet automatic | Follow the 3-day plan in [[Study Plan]], starting from [[Proof Techniques Toolkit]] |

## Sources

- CS 810-B L26 slide 14: final exam date and time (4:30 pm, Tuesday, December 15, 2026), one double-sided page of notes, practice final announced for Canvas.
- CS 810-B practice midterm and L12 (Midterm Review): question types, point splits and instructions.
- Lecture exercises that each question imitates: L13 and L23-L24 (pigeonhole), L15-L17 (trees, spanning trees, Kruskal), L19-L22 (counting, LRCCs), L24-L26 (pumping lemma, reductions).
- Rosen 8th ed., §1.4-1.8, §6.3, §6.5, §8.2, §8.5, §10.2, §11.1, §11.4-11.5, §13.3-13.5.

## Related

- [[Final Exam Review Pack]] · [[Exam Question Bank]] · [[Module Quizzes]] · [[Exam Intelligence]]
- [[L16 Spanning Trees and MSTs]] · [[L22 Nonhomogeneous Recurrences]] · [[L24 Regular Languages and the Pumping Lemma]] · [[L26 Computability and Reductions]]
- [[Study Plan]] · [[Notes Sheet Guide]] · [[Course Map]]
