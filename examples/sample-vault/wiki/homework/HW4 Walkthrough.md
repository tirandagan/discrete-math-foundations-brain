---
type: "homework"
title: "HW4 Walkthrough"
domain: "Logic, proofs and foundational discrete mathematics (Stevens CS 810-B, Rosen 8th ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
rosen: "2.1, 2.2, 2.3, 2.5"
tags:
  - "domain/logic-proofs-and-foundational-discrete-mathematics-at-the-gradua"
  - "type/homework"
  - "confidence/evidence-based"
  - "module/3"
  - "topic/sets-functions"
confidence: "evidence-based"
related:
  - "[[Homework Hub]]"
  - "[[L06 Sets]]"
  - "[[L07 Functions and Cardinality]]"
  - "[[Subset and Set Equality Proofs]]"
  - "[[Set Closure]]"
  - "[[One-to-One and Onto Functions]]"
  - "[[Set Cardinality]]"
  - "[[Grader Insights]]"
source_urls:
  - "https://www.mheducation.com/highered/product/discrete-mathematics-applications-rosen/M9781259676512.html"
  - "https://plato.stanford.edu/entries/set-theory/"
---

# HW4 Walkthrough

**HW4 turns definitions into proof recipes: element-chasing for subsets, closure under an operation, onto and one-to-one for functions, and equal cardinality by an explicit bijection.** Due 10/02/2026, solve **at least 5 of 10** (1a, 1b, 1c count separately; maximum 5 points). This is the training ground for midterm question type 4 (set, function or relation), which on the practice midterm was a closure proof; see [[Exam Intelligence]].

> [!abstract] At a glance
> - Q1: set-builder vs roster, proper subsets ([[Sets]], [[Set Operations]]).
> - Q2, Q3: [[Subset and Set Equality Proofs]]; Q4: [[Set Closure]] of the [[Power Set]].
> - Q5 to Q7: [[One-to-One and Onto Functions]], [[Bijections and Inverses]]; Q8: [[Set Cardinality]].
> - Lectures: [[L06 Sets]], [[L07 Functions and Cardinality]]. Rosen §2.1, §2.2, §2.3, §2.5.
> - **Slips in the official materials:** Q3's statement is wrong ($\{2\}$ should be $\{3\}$; the instructor's solution flags this); Q5's one-to-one line writes $x + 2 = y - 2$; Q6 and Q7 call the functions $f$ instead of $g$ and $h$; Q8's one-to-one paragraph ends "so $f$ is onto" and the last line says "any integer $n$" instead of "any positive integer $n$".

> [!tip] Recipe card (L12 review slide, in our words)
> $A \subseteq B$: take arbitrary $x \in A$, show $x \in B$. $A = B$: both inclusions. $A \subset B$: inclusion plus a witness in $B - A$. Onto: take arbitrary $y$ in the codomain, find $x$ with $f(x) = y$. One-to-one: assume $f(x) = f(y)$, derive $x = y$. $|A| = |B|$: exhibit a bijection.

---

## Q1. $X = \{n \in \mathbb{N} \mid n \le 10\}$, $Y = \{n \in \mathbb{N} \mid \exists k \in \mathbb{N},\ n = k^2\}$

**(a) Set-builder for $X \cap Y$.** $X \cap Y = \{n \in \mathbb{N} \mid n \le 10 \land \exists k \in \mathbb{N},\ n = k^2\}$: intersection is conjunction of the membership conditions.

**(b) Roster.** $X \cap Y = \{0, 1, 4, 9\}$. (This course's $\mathbb{N}$ includes 0; $16 > 10$.)

**(c) A set $Z \subset X$ with $Z \cap Y = \varnothing$.** Simplest: $Z = \varnothing$, a subset of every set, proper because $X \ne \varnothing$; and $Z \cap Y \subseteq Z = \varnothing$. A less trivial choice: $Z = \{2\}$, since $2 \le 10$ and $1 \in X - Z$, and 2 is not a square ($1^2 = 1 < 2 < 4 = 2^2$). Even bolder: $Z = \{2, 3, 5, 6, 7, 8, 10\}$.

**Grader's eye.** In (c) the point needs both checks: properness (a witness in $X - Z$) and the empty intersection.

> [!question]- Exam twin: with $A = \{n \in \mathbb{Z} \mid -3 \le n \le 3\}$ and $B = \{n \in \mathbb{Z} \mid n \text{ odd}\}$, give $A - B$ in roster form.
> **Answer.** $\{-2, 0, 2\}$.

---

## Q2. If $b \mid a$ then $a\mathbb{Z} \subseteq b\mathbb{Z}$

**Concepts.** [[Subset and Set Equality Proofs]], [[Divisibility]] (transitivity).

**Strategy.** Element-chase: $x \in a\mathbb{Z}$ means $a \mid x$; combine with $b \mid a$.

**Worked solution.** Let $a, b$ be integers with $b \mid a$, so $a = bm$ for some integer $m$. Let $x \in a\mathbb{Z}$ be arbitrary; then $x = aj$ for some integer $j$. So $x = (bm)j = b(mj)$, and $mj$ is an integer. Hence $x \in b\mathbb{Z}$. Since $x$ was arbitrary, $a\mathbb{Z} \subseteq b\mathbb{Z}$.

**Grader's eye.** The official cites "if $b \mid a$ and $a \mid x$ then $b \mid x$" as known; writing out $x = b(mj)$ makes the step self-contained.

> [!question]- Exam twin: prove $6\mathbb{Z} \subseteq 2\mathbb{Z} \cap 3\mathbb{Z}$.
> **Answer.** $x = 6k = 2(3k) = 3(2k)$, so $x$ is in both.

---

## Q3. $P = $ primes, $P_{-1} = \{x \in \mathbb{Z} \mid x - 1 \in P\}$: find $P \cap P_{-1}$

**The statement as printed asks for $\{2\}$; that is false.** $2 \in P_{-1}$ would need $1 \in P$. The sample solution carries the correction $P \cap P_{-1} = \{3\}$: we need $x$ and $x - 1$ both prime, and $2, 3$ is the only such pair.

**Concepts.** [[Subset and Set Equality Proofs]] (two inclusions), [[Primes and Prime Factorization]], the class fact that 2 is the only even prime.

**Worked solution (for $\{3\}$).** *($\supseteq$)* 3 is prime and $3 - 1 = 2$ is prime, so $3 \in P \cap P_{-1}$. *($\subseteq$)* Let $x \in P \cap P_{-1}$; then $x$ and $x - 1$ are both prime, so $x \ge 3$. One of two consecutive integers is even. If $x$ is even, then $x > 2$ is an even prime, impossible. So $x - 1$ is even and prime, hence $x - 1 = 2$ and $x = 3$.

**Grader's eye.** Set equality needs both directions labelled. The parity argument is the proof idea.

> [!question]- Exam twin: prove $\{x \in \mathbb{Z} \mid x \text{ and } x + 2 \text{ and } x + 4 \text{ are all prime}\} = \{3\}$.
> **Answer.** One of $x, x+2, x+4$ is divisible by 3 (they cover all remainders mod 3), so that one must equal 3; $x = 3$ gives $3, 5, 7$; $x + 2 = 3$ or $x + 4 = 3$ give $x = 1$ or $-1$, not prime.

---

## Q4. $\mathcal{P}(X)$ is closed under union

**Concepts.** [[Set Closure]], [[Power Set]].

**Strategy.** Take two arbitrary members $S_1, S_2 \subseteq X$; show $S_1 \cup S_2 \subseteq X$ by element-chasing.

**Worked solution.** Let $X$ be any set and $S_1, S_2 \in \mathcal{P}(X)$, so $S_1 \subseteq X$ and $S_2 \subseteq X$. Let $y \in S_1 \cup S_2$. Then $y \in S_1$ or $y \in S_2$; in either case $y \in X$. So $S_1 \cup S_2 \subseteq X$, i.e. $S_1 \cup S_2 \in \mathcal{P}(X)$. Since $S_1, S_2$ were arbitrary, $\mathcal{P}(X)$ is closed under union.

**Grader's eye.** This is the template for practice midterm Q2 (closure of powers of 2 under multiplication), worth 25 points there: two arbitrary elements, unpack membership, compute, repack membership.

> [!question]- Exam twin: prove $\mathcal{P}(X)$ is closed under intersection and under set difference.
> **Answer.** If $y \in S_1 \cap S_2$ or $y \in S_1 - S_2$, then $y \in S_1 \subseteq X$.

---

## Q5. $f : \mathbb{Z} \to \mathbb{Z}$, $f(x) = x + 2$ is a bijection

**Worked solution.** *(Onto)* Let $y \in \mathbb{Z}$ and set $x = y - 2 \in \mathbb{Z}$; then $f(x) = y$. *(One-to-one)* If $f(x) = f(y)$ then $x + 2 = y + 2$, so $x = y$. Onto and one-to-one, so a bijection (inverse $f^{-1}(y) = y - 2$).

> [!note] Slip check
> The sample solution's one-to-one line reads "$x + 2 = y - 2$", then "subtracting 2 from both sides yields $x = y$". The intended equation is $x + 2 = y + 2$; as written, the algebra would give $x = y - 4$.

> [!question]- Exam twin: prove $f : \mathbb{R} \to \mathbb{R}$, $f(x) = 3x - 7$ is a bijection.
> **Answer.** Onto: $x = (y + 7)/3$. One-to-one: $3x - 7 = 3y - 7 \Rightarrow x = y$.

---

## Q6. $g : \mathbb{R} \to \mathbb{R}$, $g(x) = x^2$ is not onto

**Worked solution.** Take $y = -1$. For every real $x$, $g(x) = x^2 \ge 0 > -1$, so no $x$ maps to $-1$. Hence $g$ is not onto. (Negation of onto: $\exists y\, \forall x,\ g(x) \ne y$; see [[Negating Quantified Statements]].)

> [!note] Slip check
> The sample solution writes $f$ for $g$ here and $f$ for $h$ in Q7. Cosmetic, but on an exam keep the given names.

> [!question]- Exam twin: is $g$ one-to-one? Is $g : [0, \infty) \to [0, \infty)$ a bijection?
> **Answer.** No: $g(1) = g(-1)$. Yes for the restricted version: onto via $x = \sqrt{y}$, one-to-one since $x^2 = y^2$ with $x, y \ge 0$ forces $x = y$.

---

## Q7. $h : \mathbb{R} \to (0, \infty)$, $h(x) = e^x$ is one-to-one

**Worked solution.** Suppose $h(x) = h(y)$, i.e. $e^x = e^y$. Taking natural logs (valid since both sides are positive), $x = y$. So $h$ is one-to-one. (It is also onto $(0, \infty)$ via $x = \ln y$, so in fact a bijection.)

> [!question]- Exam twin: prove $k : \mathbb{Z} \to \mathbb{Z}$, $k(x) = x^3$ is one-to-one but not onto.
> **Answer.** $x^3 = y^3 \Rightarrow (x - y)(x^2 + xy + y^2) = 0$, and the second factor is 0 only when $x = y = 0$; so $x = y$. Not onto: no integer cube equals 2.

---

## Q8. $|n\mathbb{Z}| = |\mathbb{Z}|$ for every positive integer $n$

![[HW4-bijection-arrows.svg]]
*Notice: every element of $3\mathbb{Z}$ receives exactly one solid arrow (onto and one-to-one), and the dashed arrows are the inverse $y \mapsto y/3$, which exists precisely because $f$ is a bijection.*

**Concepts.** [[Set Cardinality]], [[Bijections and Inverses]].

**Strategy.** The hint says the bijection should mention $n$: $f(x) = nx$.

**Worked solution.** Let $n$ be a positive integer and define $f : \mathbb{Z} \to n\mathbb{Z}$ by $f(x) = nx$; $f(x) \in n\mathbb{Z}$ by definition. *(Onto)* Let $y \in n\mathbb{Z}$; then $y = nk$ for some integer $k$, and $f(k) = y$. *(One-to-one)* If $f(x) = f(y)$, then $nx = ny$; since $n \ne 0$, dividing gives $x = y$. So $f$ is a bijection and $|\mathbb{Z}| = |n\mathbb{Z}|$. (The inverse $g(y) = y/n$ from $n\mathbb{Z}$ to $\mathbb{Z}$ works equally well.)

> [!note] Slip check
> The sample solution's one-to-one paragraph concludes "so $f$ is onto" (should be one-to-one) and the final sentence says "for any integer $n$". For $n = 0$ the claim is false ($0\mathbb{Z} = \{0\}$), which is exactly why the division step needs $n \ne 0$.

> [!question]- Exam twin: prove $|\mathbb{N}| = |\{2, 4, 6, \dots\}|$, then prove $|\mathbb{Z}| = |\mathbb{N}|$.
> **Answer.** $x \mapsto 2x + 2$ is a bijection $\mathbb{N} \to \{2, 4, 6, \dots\}$. For $\mathbb{Z}$: $f(n) = n/2$ for even $n$ and $-(n+1)/2$ for odd $n$ maps $0, 1, 2, 3, 4, \dots$ to $0, -1, 1, -2, 2, \dots$, a bijection $\mathbb{N} \to \mathbb{Z}$ (see [[Countability]]).

## Common mistakes across HW4

> [!warning] What loses the point
> - Proving onto by plugging in a few values instead of solving for $x$ in terms of an arbitrary $y$.
> - Proving one-to-one "forwards" ($x = y \Rightarrow f(x) = f(y)$, which is true of every function).
> - In closure proofs, picking specific elements instead of arbitrary ones.
> - Dividing by a quantity without noting it is nonzero (Q8).

## Sources

- CS 810-B HW4 handout and HW4 sample solution, Fall 2026 (the sample solution itself flags the Q3 correction).
- CS 810-B L12 Midterm Review slides ("How do I prove..." recipe slide).
- Rosen §2.1, §2.2 (sets), §2.3 (functions), §2.5 (cardinality).

## Related

[[Homework Hub]] · [[HW3 Walkthrough]] · [[HW5 Walkthrough]] · [[Practice Midterm Walkthrough]] · [[Grader Insights]] · [[Exam Question Bank]] · [[Midterm Review Pack]] · [[Misconception Catalog]] · [[Functions]] · [[Proof Techniques Toolkit]]
