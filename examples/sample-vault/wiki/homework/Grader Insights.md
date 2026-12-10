---
type: "homework"
title: "Grader Insights"
domain: "Logic, proofs and foundational discrete mathematics (Stevens CS 810-B, Rosen 8th ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
rosen: "1.6, 1.7, 1.8, 5.1"
tags:
  - "domain/logic-proofs-and-foundational-discrete-mathematics-at-the-gradua"
  - "type/homework"
  - "confidence/practitioner"
  - "topic/grading"
confidence: "practitioner"
related:
  - "[[Homework Hub]]"
  - "[[Exam Intelligence]]"
  - "[[Practice Midterm Walkthrough]]"
  - "[[Proof Techniques Toolkit]]"
  - "[[Direct Proof]]"
  - "[[Logical Inference]]"
  - "[[Mathematical Induction]]"
  - "[[Misconception Catalog]]"
source_urls:
  - "https://www.mheducation.com/highered/product/discrete-mathematics-applications-rosen/M9781259676512.html"
  - "https://plato.stanford.edu/entries/reasoning-automated/"
---

# Grader Insights

**This instructor rewards a recognisable proof skeleton: an arbitrary element, the definition unpacked by name, an explicit witness ("there exists an integer $k$, namely..."), integer closure stated, and a conclusion that restates the claim.** This note distils how the five sample solutions are written, how the practice midterm is scored, and what an anonymous student's graded homework shows, into rules you can apply on the next quiz or exam. Facts quoted from the materials are marked as such; the rest is inference from patterns (hence the `practitioner` confidence).

> [!abstract] At a glance
> - **Exam rubric (fact):** proof questions = proof idea + fully correct; induction adds proof structure (practice midterm: 10/10, 15/10, 5/10/10). "Answers without supporting work may not be awarded credit."
> - **Homework rubric (fact):** 1 point per problem, choose $k$ of $n$, no extra credit for extra problems; finer partial-credit rules are not published.
> - **Style (fact, from sample solutions):** arbitrary-element openings, "by the definition of...", named witnesses, closure sentences, labelled cases and base cases, $\Rightarrow\Leftarrow$ for contradictions, line-numbered inference.
> - **Observed in student work:** blue grader ink only as circles (HW2 problem labels; HW1 Q9 witness rows); no written comments or scores are legible.
> - **Inference:** the idea points reward choosing the right technique and key move; the correctness points reward the boilerplate most students skip.

![[exam-proof-idea-vs-fully-correct.svg]]
*Notice: the two indigo lines (unpack the definition, multiply by $b - 1$) are the whole idea; the three teal lines are short, but they are what separates 10 points from 20.*

## 1. The two-part rubric

The practice midterm prints its rubric next to each question:

| Question | Points | Components |
|---|---|---|
| Q1 divisibility proof | 20 | proof idea 10, fully correct 10 |
| Q2 set closure proof | 25 | proof idea 15, fully correct 10 |
| Q3 formalize and negate | 30 | part (a) 15, part (b) 15 |
| Q4 induction proof | 25 | proof structure 5, proof idea 10, fully correct 10 |

**What the components most likely mean** (inferred from the sample solutions; the instructor's internal rubric is not in the materials):
- **Proof idea:** you chose a technique that works and wrote its key move. Q1: express $b + 1 = ak$ and multiply by $b - 1$. Q2: write $x = 2^a$, $y = 2^b$ and compute $xy = 2^{a+b}$. Q4: use $f(k+1) = f(k) + f(1)$ with the IH.
- **Fully correct:** every variable introduced properly (arbitrary vs specific), each definition invoked by name, the witness named and shown to be an integer (or natural number), no algebra errors, conclusion stated.
- **Proof structure (induction):** labelled base case at the right starting value, an IH of the form "suppose $P(k)$ for some $k \ge b$", a step that targets $P(k+1)$, and a closing "by induction".

![[exam-blueprint.svg]]
*Notice: idea points are at least half of every proof question, so a correct plan written clearly is worth more than polish; structure points on induction are cheap and should never be lost.*

## 2. Phrases the sample solutions use (copy them)

| Purpose | Phrase pattern in the official solutions | Where |
|---|---|---|
| Generality | "Let $x$ and $y$ be arbitrary even integers." / "let $x$ be an arbitrary member of $a\mathbb{Z}$" | HW3 Q3, HW4 Q2, PM Q1 |
| Unpack a definition | "By the definition of even numbers, there must exist integers $j$ and $k$ such that $x = 2j$ and $y = 2k$." | HW3, HW4, PM |
| Witness | "There exists an integer $\ell$, namely $\ell = k - q_1 - q_2$, such that $r_1 + r_2 = \ell z$, so $z \mid r_1 + r_2$." | HW3 Q1, Q4 |
| Closure of integers | "Since $j$, $q$ and $k$ are all integers, $j - qk$ is an integer." | HW3 Q3, HW5 Q2, PM Q1 |
| Contradiction | "Suppose not, that..." ... "$\Rightarrow\Leftarrow$ This is impossible, so..." | HW3 Q5, Q6 |
| Cases | "(Case 1: $x < y$) ... (Case 2: $y < x$) ... Thus, in both cases..." | HW3 Q7, HW5 Q3 |
| Induction | "(Base case: $n = 0$) ... (Inductive step) Suppose that ... for some integer $k \ge 0$, and consider $f(k+1)$ ... by induction." | HW5, PM Q4 |
| Strong induction | "Suppose ... for any $n$ from 52 up to $k$, for some $k \ge 56$" | HW5 Q4, Q5 |
| Bijection | "(onto) Let $y$ be an arbitrary element ... (1-1) Suppose $f(x) = f(y)$ ... Since $f$ is onto and one-to-one, $f$ is a bijection." | HW4 Q5, Q8 |
| Subset / closure | "Since all elements of $a\mathbb{Z}$ must belong to $b\mathbb{Z}$, $a\mathbb{Z} \subseteq b\mathbb{Z}$." / "As this argument holds for any pair of elements from $S$, $S$ must be closed..." | HW4 Q2, Q4, PM Q2 |
| Citing class results | "We proved in class that the sum of two even numbers is even (slide 12 on lecture 3)" | HW3 Q6 |

Citing a class result by name is accepted in the sample solutions; when in doubt, re-derive it in one line.

## 3. Formal-logic conventions

- **Inference is a numbered table**: statement, justification (line numbers), line number ([[HW2 Walkthrough]]). The sample solution cites line numbers only; naming the rule (UI, MP, MT, EG) as the L12 review does is clearer and never wrong.
- **One quantifier per line** in the sample solution. Removing several in one step (as the anonymous student did) is probably tolerated but is a deduction risk.
- **Existential instantiation first, with fresh constants**, then aim the universals at those constants (HW2 Q2).
- **End on the goal formula exactly**, including a final existential generalization if the goal is $\exists x\,\dots$.
- **Simplification depth:** for negations, "each $\neg$ applies to a single proposition" is the stated bar (HW1). The sample solution stops there even when the result collapses to $F$ (HW1 Q2); going further is safe and shows insight.
- **Truth tables:** include helper columns and label them (the HW1 sample uses letters A to D); show all $2^n$ rows even when one row would settle non-equivalence.
- **Read precedence notes**: $\land, \lor$ bind tighter than $\to, \leftrightarrow$ (HW1 Q2, Q10).

## 4. What the anonymous student submissions show

Student A (identity withheld) submitted handwritten HW1 and HW2; details are in [[HW1 Walkthrough]] and [[HW2 Walkthrough]].

**Grader markings actually visible.**
- HW2: blue ink circles around the problem labels Q1 and Q2 (not Q3). The assignment grades 2 of 3, so this is consistent with marking which two were scored; nothing else in blue is visible, and no score is legible.
- HW1: blue circled "X" marks beside the two rows of the Q9 truth table where the formulas differ. Whether these are the student's highlighting or a grader's mark cannot be determined from the page.
- Neither assignment shows written comments, check marks or point totals that can be read.

**Errors in the student work that the rubric would penalize** (these are our assessments, not observed deductions):

| Error | Where | Rubric component at risk |
|---|---|---|
| Ignored a printed precedence note; wrong verdict | HW1 Q10 | idea (the conclusion is wrong) |
| Predicate paraphrased loosely ("larger than" for "twice as large") | HW1 Q4 | correctness |
| English quantifier pattern ($\forall\exists$) not matching the formula ($\forall\forall$) | HW1 Q6 | correctness |
| Inaccurate side claim ("the predicate is reversed") | HW1 Q8 | correctness |
| Stopped one line short of the goal (no EG to $\exists x\,S(x,x)$) | HW2 Q2 | correctness |
| Several rules merged in one line | HW2 Q2, Q3 | correctness (minor) |

**What Student A did better than the sample solution:** simplified HW1 Q2 all the way to $F$.

## 5. Slips in the official materials (and what they suggest)

| Where | Slip |
|---|---|
| HW1 Q8 | "true for even numbers" works only if $y$ ranges over all integers |
| HW2 Q2 | premise printed with $R(z,x)$; the valid version (used in the solution) has $\neg R(z,x)$ |
| HW3 Q3, Q4 | divisor tacitly assumed positive |
| HW4 Q3 | statement says $\{2\}$; corrected to $\{3\}$ in the solution |
| HW4 Q5, Q6, Q7, Q8 | $x + 2 = y - 2$; $f$ for $g$ and $h$; "so $f$ is onto" for one-to-one; "any integer $n$" for positive $n$ |
| HW5 Q1, Q3, Q5, Q6 | wrong first step line; $-\frac{k-1}{2}$ for $-\frac{k+1}{2}$; $P(k-3)$ for $P(k-2)$; base case "$n = 1$", $10n$ for $10k$, final restatement; the assignment's $8\lg x$ for $8x$ |
| Practice midterm Q2 | witnesses called "integers" where natural numbers are required |
| Practice midterm Q3 | formalization places quantifiers across the $\leftrightarrow$; formal negation keeps "$s \notin L$" as an escape |
| L12 slide 21 | "antisymmetric: suppose $x R y$ and $y R z$, show $x = y$" should be $x R y$ and $y R x$ |

**Inference:** the instructor's own solutions tolerate typographical slips while being careful about logical structure, which fits a rubric where "fully correct" means logically complete. Do not count on leniency, though: an algebra slip that breaks the chain (such as $x + 2 = y - 2$) would be an error in a student proof.

## 6. Choose-$k$ strategy

1. **Rank by certainty, not length.** Truth tables, roster notation, a single bijection, a weak-induction closed form: near-certain points.
2. **Avoid problems with traps you have not resolved** (HW2 Q2's premise, HW4 Q3's false statement) unless you can say what you assumed.
3. **Mark your $k$ choices** at the top of the page (HW1's instructions ask for it).
4. **Use the extra problems as practice**, then compare with the walkthroughs: every homework problem has an exam twin.

## 7. Deduction patterns to pre-empt (exam)

> [!warning] The ten most likely ways to lose "fully correct"
> 1. Specific numbers where an arbitrary element is needed.
> 2. One letter for two witnesses ($x = 2k$, $y = 2k$).
> 3. Missing "is an integer" (or "is a natural number") for the witness.
> 4. Concluding with algebra but no sentence linking it to the definition.
> 5. One-to-one proved in the wrong direction.
> 6. IH stated for all $k$; step never uses the IH.
> 7. Too few base cases for strong induction.
> 8. Dividing by a possibly zero quantity.
> 9. Negating "and/or" or quantifiers without flipping both connective and quantifier.
> 10. A final answer with no supporting work ("may not be awarded credit").

## Sources

- CS 810-B HW1 to HW5 sample solutions; HW1 to HW7 handouts; practice midterm and its solution; L12 Midterm Review slides (Fall 2026).
- Anonymous student submissions for HW1 and HW2 (handwritten pages; identifying details removed).
- Rosen §1.6 to §1.8 (inference and proof methods), §5.1 (induction).

## Related

[[Homework Hub]] · [[Exam Intelligence]] · [[Practice Midterm Walkthrough]] · [[Proof Techniques Toolkit]] · [[Misconception Catalog]] · [[Midterm Review Pack]] · [[Final Exam Review Pack]] · [[Exam Question Bank]] · [[Notes Sheet Guide]] · [[HW1 Walkthrough]] · [[HW5 Walkthrough]]
