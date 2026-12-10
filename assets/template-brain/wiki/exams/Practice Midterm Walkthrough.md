---
type: "exam"
title: "Practice Midterm Walkthrough"
domain: "Logic, proofs and foundational discrete mathematics (Stevens CS 810-B, Rosen 8th ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
rosen: "1.4, 1.5, 2.1, 4.1, 5.1, 13.4"
tags:
  - "domain/logic-proofs-and-foundational-discrete-mathematics-at-the-gradua"
  - "type/exam"
  - "confidence/evidence-based"
  - "topic/midterm"
confidence: "evidence-based"
related:
  - "[[Exam Intelligence]]"
  - "[[L12 Midterm Review]]"
  - "[[Divisibility]]"
  - "[[Set Closure]]"
  - "[[Negating Quantified Statements]]"
  - "[[Pumping Lemma]]"
  - "[[Mathematical Induction]]"
  - "[[Midterm Review Pack]]"
source_urls:
  - "https://www.mheducation.com/highered/product/discrete-mathematics-applications-rosen/M9781259676512.html"
  - "https://doi.org/10.1147/rd.32.0114"
---

# Practice Midterm Walkthrough

**Four questions, 100 points: a divisibility proof, a set-closure proof, a formalize-and-negate logic question, and an induction proof, each with its rubric printed beside it.** The format matches the L12 description (one formal-logic, one non-induction proof, one induction proof, one set/function/relation question), though the order differs. Below: each question restated, a full solution, the rubric split, how to bank the idea points quickly, and the pitfalls. Question 3 gets extra attention because the statement it quotes is **not** a correct description of regular languages.

> [!abstract] At a glance
> - Rules on the cover: 4 questions; show work ("answers without supporting work may not be awarded credit"); one page of notes, stapled to the exam.
> - Q1 [[Divisibility]] 20 pts (idea 10, correct 10) · Q2 [[Set Closure]] 25 (15, 10) · Q3 formal logic 30 (a 15, b 15) · Q4 [[Mathematical Induction]] 25 (structure 5, idea 10, correct 10).
> - **Slips in the official solution:** Q2 calls the exponents "integers" (they must be natural numbers); Q3's first formalization drags the quantifiers across the $\leftrightarrow$, and its formal negation keeps an "$s \notin L$" escape that makes it trivially true.
> - Homework twins: Q1 ↔ [[HW3 Walkthrough]] Q4; Q2 ↔ [[HW4 Walkthrough]] Q4; Q3 ↔ [[HW1 Walkthrough]] Q1 to Q8; Q4 ↔ [[HW5 Walkthrough]] Q1.

![[exam-blueprint.svg]]
*Notice: Q3 is the heaviest question and has no proof in it at all; it is pure translation and negation, the skill HW1 drills.*

---

## Q1. If $a \mid b + 1$, then $a \mid b^2 - 1$ (20 points: idea 10, fully correct 10)

**Strategy.** Factor the target: $b^2 - 1 = (b + 1)(b - 1)$. Divisibility of one factor gives divisibility of the product.

**Full solution.** Let $a$ and $b$ be arbitrary integers with $a \mid b + 1$. By the definition of divisibility, $b + 1 = ak$ for some integer $k$. Multiplying both sides by $b - 1$: $(b + 1)(b - 1) = ak(b - 1)$, so $b^2 - 1 = a \cdot k(b - 1)$. Since $k$ and $b$ are integers, $k(b - 1)$ is an integer. There is an integer $m$, namely $m = k(b - 1)$, with $b^2 - 1 = am$, so $a \mid b^2 - 1$.

**Rubric breakdown.**

| Component | Earned by |
|---|---|
| Proof idea (10) | $b + 1 = ak$ from the definition, and the factorization / multiply-by-$(b-1)$ move |
| Fully correct (10) | arbitrary $a, b$; witness $k(b-1)$ named and shown to be an integer; conclusion through the definition |

**Fast idea points.** Write the factorization $b^2 - 1 = (b+1)(b-1)$ on line 2. A grader who sees it knows you have the idea.

> [!warning] Pitfalls
> - Writing $\frac{b^2 - 1}{a} = k(b - 1)$: division is not the definition of "divides"; keep it multiplicative.
> - Starting from the conclusion ("suppose $a \mid b^2 - 1$").
> - Forgetting that $k(b-1)$ must be an integer.

> [!question]- Exam twin: prove that if $a \mid b + 1$ then $a \mid b^3 + 1$.
> **Answer.** $b^3 + 1 = (b + 1)(b^2 - b + 1) = a \cdot k(b^2 - b + 1)$ and $k(b^2 - b + 1)$ is an integer.

---

## Q2. $S = \{x \in \mathbb{N} \mid \exists k \in \mathbb{N},\ x = 2^k\}$ is closed under multiplication (25 points: idea 15, fully correct 10)

**Strategy.** The [[Set Closure]] template from HW4 Q4: two arbitrary elements, unpack, compute, repack.

**Full solution.** Let $x, y \in S$ be arbitrary. By the definition of $S$ there are natural numbers $a, b$ with $x = 2^a$ and $y = 2^b$. Then $xy = 2^a \cdot 2^b = 2^{a+b}$. Since $a, b \in \mathbb{N}$ and $\mathbb{N}$ is closed under addition, $a + b \in \mathbb{N}$; also $xy \in \mathbb{N}$. So there is a natural number $k$, namely $k = a + b$, with $xy = 2^k$, hence $xy \in S$. Since $x$ and $y$ were arbitrary, $S$ is closed under multiplication.

> [!note] Slip check
> The official solution says "there exist integers $a$ and $b$" and "since $a$ and $b$ are integers, $a + b$ is an integer". But $S$ requires $k \in \mathbb{N}$; an integer exponent could be negative, and $2^{-1} \notin \mathbb{N}$. The fix is one word: natural numbers.

**Rubric breakdown.** Idea (15): represent both elements as powers of 2 and use $2^a 2^b = 2^{a+b}$. Fully correct (10): arbitrary elements, separate exponents $a \ne b$ allowed, $a + b \in \mathbb{N}$ justified, conclusion "so $xy \in S$" and "closed".

**Fast idea points.** First line: "Let $x = 2^a$ and $y = 2^b$ be arbitrary elements of $S$." Second line: "$xy = 2^{a+b}$."

> [!warning] Pitfalls
> - Using one exponent for both ($x = 2^k$, $y = 2^k$), which only proves closure for squares.
> - Checking examples ($4 \cdot 8 = 32$) instead of arbitrary elements.
> - Proving the wrong operation (addition is **not** closed: $1 + 1 = 2$ is fine, but $2 + 4 = 6 \notin S$).

> [!question]- Exam twin: is $T = \{x \in \mathbb{Z} \mid x = 3k + 1 \text{ for some } k \in \mathbb{Z}\}$ closed under multiplication? Under addition?
> **Answer.** Multiplication yes: $(3j+1)(3k+1) = 3(3jk + j + k) + 1$. Addition no: $1 + 1 = 2$, and $2 = 3k + 1$ has no integer solution.

---

## Q3. Formalize "L is regular iff for any $s \in L$ there are $x, y, z$ with $s = xyz$ and $xy^iz \in L$ for all $i \ge 0$", then describe "not regular" (30 points: a 15, b 15)

### First, the statement itself is false

The quoted sentence looks like the [[Pumping Lemma]] but is not a characterization of [[Regular Languages]].

1. **Its right-hand side holds for every language.** For any $s \in L$, choose $x = s$, $y = \varepsilon$ (empty string), $z = \varepsilon$. Then $s = xyz$ and $xy^iz = s \in L$ for every $i$. So the "iff" would declare every language regular, including the non-regular $\{0^n1^n \mid n \ge 0\}$ from [[L24 Regular Languages and the Pumping Lemma]].
2. **The real pumping lemma has three guards the quote drops**: an integer $p$ (the pumping length, quantified *existentially* up front), a length condition $|w| \ge p$, and split conditions $|y| \ge 1$ and $|xy| \le p$. In the course's words: if $L$ is regular, there is an integer $p$ such that every $w \in L$ with $|w| \ge p$ can be divided as $w = xyz$ with $|y| \ge 1$, $|xy| \le p$ and $xy^iz \in L$ for every $i \in \mathbb{N}$.
3. **Even the real lemma is only one direction.** It is a necessary condition ($R(L) \to \mathrm{PL}(L)$), not an "iff": there are non-regular languages that satisfy it (a standard example is $\{a^ib^jc^k \mid i, j, k \ge 0, \text{ and } i = 1 \Rightarrow j = k\}$). That is why it can only be used, in contrapositive form, to prove languages are **not** regular.

So read Q3 as what it is: an exercise in turning a nested-quantifier English sentence into logic and negating it correctly ([[Predicate Logic and Quantifiers]], [[Negating Quantified Statements]]). It was written before the automata unit and tests HW1 skills.

![[PM-pumping-quantifier-ladder.svg]]
*Notice: the quoted statement has three quantifier levels and no guards, so the empty split satisfies it; the course lemma opens with $\exists p$ and carries $|y| \ge 1$, $|xy| \le p$, which is what gives it teeth.*

### (a) Formalization

**Official answer (two versions).**
1. $\forall L\,\forall s\,\exists x\,\exists y\,\exists z\,\forall i,\ R(L) \leftrightarrow \big(i \ge 0 \to s \in L \land s = xyz \land xy^iz \in L\big)$
2. $\forall L\,\forall s \in L,\ \exists x, y, z,\ s = xyz \land \forall i \ge 0,\ xy^iz \in L$

**Critique.**
- Version 1 pulls $\forall s\,\exists x\,\exists y\,\exists z\,\forall i$ **outside** the biconditional, so $R(L)$ ends up inside their scope. Quantifiers do not distribute over $\leftrightarrow$: $\forall s\,\exists x\dots(A \leftrightarrow B(s, x, \dots))$ is not equivalent to $A \leftrightarrow \forall s\,\exists x \dots B(s, x, \dots)$. For instance, with $i$ ranging over all integers, choosing $i = -1$ makes the inner implication vacuously true, and the formula then says $R(L)$ for every $L$.
- Version 1 also makes "$s \in L$" a **conjunct** of the consequent rather than a restriction on $s$. With $\forall s$ over all strings, any $s \notin L$ makes the right side false, so the formula forces $\neg R(L)$ for every language that misses even one string.
- Version 2 is a clean formalization of the **right-hand side only**; $R(L)$ and the "iff" have disappeared.

**Cleaner formalization.**
$$\forall L\;\Big[\, R(L) \;\leftrightarrow\; \forall s\,\Big(s \in L \to \exists x\,\exists y\,\exists z\,\big(s = xyz \land \forall i\,(i \ge 0 \to xy^iz \in L)\big)\Big)\Big]$$
Call the bracketed right side $\Phi(L)$. Restricted-quantifier shorthand is fine: $\forall L\,[R(L) \leftrightarrow \forall s \in L\ \exists x, y, z\ (s = xyz \land \forall i \ge 0\ xy^iz \in L)]$.

### (b) "Not regular"

Under the stated "iff", $\neg R(L) \leftrightarrow \neg\Phi(L)$. Push the negation inward, flipping each quantifier and using $\neg(A \to B) \equiv A \land \neg B$:
$$\neg R(L) \;\leftrightarrow\; \exists s\,\Big(s \in L \land \forall x\,\forall y\,\forall z\,\big(s = xyz \to \exists i\,(i \ge 0 \land xy^iz \notin L)\big)\Big)$$
In English: **$L$ contains some string $s$ such that for every way of writing $s = xyz$, some $i \ge 0$ gives $xy^iz \notin L$.** (The official English answer says exactly this.)

> [!note] Slip check on the official formal negation
> The official formal answer is $\exists s\,\forall x\,\forall y\,\forall z\,\exists i,\ i \ge 0 \land s \notin L \lor s \ne xyz \lor xy^iz \notin L$. Two problems: (1) "$s \notin L$" appears as a disjunct, so any string outside $L$ satisfies the formula, making almost every language "not regular"; the guard should stay as the conjunct $s \in L$, outside the inner quantifiers. (2) By precedence the formula parses as $(i \ge 0 \land s \notin L) \lor s \ne xyz \lor \dots$, so the $i \ge 0$ guard does not cover the whole disjunction. Both issues are inherited from formalization version 1, where $s \in L$ was placed inside the consequent.

**Footnote: negating the real lemma.** For the course's actual pumping condition, the negation used to prove non-regularity is: for every $p$, there is $w \in L$ with $|w| \ge p$ such that for every split $w = xyz$ with $|y| \ge 1$ and $|xy| \le p$, some $i \in \mathbb{N}$ gives $xy^iz \notin L$. Same flipping mechanics, more guards.

**Rubric breakdown.** (a) 15: correct quantifier order ($\forall s\,\exists x, y, z\,\forall i$), $s \in L$ as a restriction, $R(L) \leftrightarrow$ wrapping the whole right side. (b) 15: every quantifier flipped, the restriction kept as "$s \in L \land$", the inner $\to$ turned into $\land\,\neg$, a correct English rendering.

**Fast idea points.** Write the quantifier skeleton first ($\forall s \in L\ \exists x\,\exists y\,\exists z\ \forall i \ge 0$) and its flip ($\exists s \in L\ \forall x\,\forall y\,\forall z\ \exists i \ge 0$) before filling in the matrix.

> [!warning] Pitfalls
> - Flipping quantifiers but not the matrix (or vice versa).
> - Negating the restriction $s \in L$ into $s \notin L$.
> - Moving quantifiers across $\leftrightarrow$ or $\to$ without care.
> - Spending time "proving" the statement; it is false, and no proof is asked.

> [!question]- Exam twin: formalize "$f$ is onto iff for every $y \in B$ there is $x \in A$ with $f(x) = y$" and negate the right side.
> **Answer.** $\mathrm{Onto}(f) \leftrightarrow \forall y\,(y \in B \to \exists x\,(x \in A \land f(x) = y))$. Negation: $\exists y\,(y \in B \land \forall x\,(x \in A \to f(x) \ne y))$.

---

## Q4. If $f(i + j) = f(i) + f(j)$ for all $i, j$, then $f(n) = nf(1)$ for all $n \ge 1$ (25 points: structure 5, idea 10, fully correct 10)

**Strategy.** Weak induction; the step uses the additive property with $i = k$, $j = 1$.

**Full solution.** *(Base case: $n = 1$)* $f(1) = 1 \cdot f(1)$. *(Inductive step)* Suppose $f(k) = kf(1)$ for some integer $k \ge 1$, and consider $f(k + 1)$. By the property of $f$ with $i = k$ and $j = 1$, $f(k + 1) = f(k) + f(1)$. By the IH this is $kf(1) + f(1) = (k + 1)f(1)$. Hence $f(n) = nf(1)$ for all $n \ge 1$, by induction.

**Rubric breakdown.**

| Component | Earned by |
|---|---|
| Structure (5) | labelled base case $n = 1$; IH "for some $k \ge 1$"; target $f(k+1)$; "by induction" |
| Idea (10) | splitting $k + 1$ as $k$ and $1$ and applying the property |
| Fully correct (10) | naming $i = k$, $j = 1$; IH substitution; clean algebra |

**Fast idea points.** The single line $f(k+1) = f(k) + f(1)$ is the idea.

> [!warning] Pitfalls
> - Base case at $n = 0$ (the claim is for $n \ge 1$; $f(0) = 0$ is true but not the requested base).
> - Writing the IH as "$f(n) = nf(1)$ for all $n$".
> - Skipping the IH and "seeing" the pattern $f(1) + f(1) + \dots$; that is the intuition, not a proof.

> [!question]- Exam twin: if $g(i + j) = g(i)\,g(j)$ for all $i, j \ge 1$, prove $g(n) = g(1)^n$ for $n \ge 1$.
> **Answer.** Base: $g(1) = g(1)^1$. Step: $g(k+1) = g(k)g(1) = g(1)^k g(1) = g(1)^{k+1}$.

## Time plan for the real thing (suggestion)

Spend the first two minutes writing the skeleton of all four answers (definitions unpacked, quantifier ladders, induction labels): that alone secures most structure and idea points. Then finish Q3 (mechanical), Q4, Q1 and Q2 in whatever order is fastest for you, and leave five minutes to add the "is an integer" and "arbitrary" sentences.

## Sources

- CS 810-B Practice Midterm and its solution, Fall 2026.
- CS 810-B L12 Midterm Review slides (format; one page of notes; no modular arithmetic) and L24 Pumping Lemma slides (course statement of the lemma).
- Rosen §1.4 to §1.5 (quantifiers, negation), §2.1 (sets), §4.1 (divisibility), §5.1 (induction), §13.4 (language recognition). Rabin and Scott (1959) for the finite-automaton loop argument behind pumping.

## Related

[[Exam Intelligence]] · [[Grader Insights]] · [[Homework Hub]] · [[Midterm Review Pack]] · [[Exam Question Bank]] · [[Notes Sheet Guide]] · [[Proof Techniques Toolkit]] · [[Misconception Catalog]] · [[L12 Midterm Review]] · [[Regular Languages]]
