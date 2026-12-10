---
type: "homework"
title: "HW3 Walkthrough"
domain: "Logic, proofs and foundational discrete mathematics (Stevens CS 810-B, Rosen 8th ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
rosen: "1.7, 1.8, 4.1, 4.3"
tags:
  - "domain/logic-proofs-and-foundational-discrete-mathematics-at-the-gradua"
  - "type/homework"
  - "confidence/evidence-based"
  - "module/2"
  - "topic/proofs"
confidence: "evidence-based"
related:
  - "[[Homework Hub]]"
  - "[[L03 Introduction to Proofs]]"
  - "[[L04 Proof Techniques and Divisibility]]"
  - "[[L05 Indirect Proofs]]"
  - "[[Even and Odd Integers]]"
  - "[[Divisibility]]"
  - "[[Division Algorithm]]"
  - "[[Grader Insights]]"
source_urls:
  - "https://www.mheducation.com/highered/product/discrete-mathematics-applications-rosen/M9781259676512.html"
  - "https://mathcs.clarku.edu/~djoyce/java/elements/elements.html"
---

# HW3 Walkthrough

**HW3 is the first real proof set: existence by example, direct proof from the definitions of even, odd and divides, the Division Algorithm, contradiction and cases.** Due 09/21/2026, solve **at least 4 of 7** (maximum 4 points). These are the exact moves the midterm's non-induction proof question rewards (practice midterm Q1 is a divisibility proof); see [[Exam Intelligence]] and [[Proof Techniques Toolkit]].

> [!abstract] At a glance
> - Q1, Q2: [[Proof by Example and Counterexample|proof by example]] (exhibit the witness).
> - Q3, Q4: [[Direct Proof]] with the [[Division Algorithm]] ($a = qd + r$, $0 \le r < d$).
> - Q5, Q6: [[Proof by Contradiction]]; Q7: [[Proof by Cases]] using trichotomy.
> - Lectures: [[L03 Introduction to Proofs]], [[L04 Proof Techniques and Divisibility]], [[L05 Indirect Proofs]]. Rosen §1.7, §1.8, §4.1.
> - **Slip found:** Q3 and Q4 silently assume the divisor is positive (the Division Algorithm needs $d > 0$); for Q3, $y = 0$ or $y < 0$ is not covered. Not an error in the reasoning, but a hypothesis a careful grader would want stated.

> [!tip] The instructor's sentence templates (from the sample solution)
> "Let $x$ and $y$ be arbitrary even integers." · "By the definition of even numbers, there must exist integers $j$ and $k$ such that..." · "Since $j$, $q$ and $k$ are integers, $j - qk$ is an integer." · "There exists an integer $\ell$, namely $\ell = \dots$, such that..." · "$\Rightarrow\Leftarrow$ This is impossible, so..." Using these phrases is the fastest way to look "fully correct". More in [[Grader Insights]].

---

## Q1. Prove that 0 is even

**Concepts.** [[Even and Odd Integers]] ($n$ even iff $n = 2k$ for some integer $k$), proof by example.

**Strategy.** Name the witness $k = 0$.

**Worked solution.** Consider $k = 0$, an integer. Then $2k = 2 \cdot 0 = 0$. There exists an integer $k$ with $0 = 2k$, namely $k = 0$, so 0 is even by definition.

**Grader's eye.** The point needs the witness *and* the appeal to the definition. "0 is divisible by 2" alone just restates the claim.

> [!question]- Exam twin: prove that $-6$ is even and $-7$ is odd.
> **Answer.** $-6 = 2(-3)$ with $-3 \in \mathbb{Z}$; $-7 = 2(-4) + 1$ with $-4 \in \mathbb{Z}$.

---

## Q2. Prove 561 and 884 have a common factor greater than 1

**Concepts.** [[Divisibility]], [[Primes and Prime Factorization]].

**Strategy.** Factor both. $561 = 3 \cdot 11 \cdot 17$ and $884 = 2^2 \cdot 13 \cdot 17$; the shared prime is 17.

**Worked solution.** $561 = 17 \cdot 33$ and $884 = 17 \cdot 52$, with 33 and 52 integers, so $17 \mid 561$ and $17 \mid 884$. Since $17 > 1$, the numbers have a common factor greater than 1, namely 17.

**Grader's eye.** Show the two multiplications; the factor itself is the witness. (Euclid's algorithm also finds it: $884 = 1 \cdot 561 + 323$, $561 = 1 \cdot 323 + 238$, $323 = 1 \cdot 238 + 85$, $238 = 2 \cdot 85 + 68$, $85 = 1 \cdot 68 + 17$, $68 = 4 \cdot 17$.)

> [!question]- Exam twin: prove 391 and 323 share a factor greater than 1.
> **Answer.** $391 = 17 \cdot 23$ and $323 = 17 \cdot 19$, so 17 divides both.

---

## Q3. If $x$ and $y$ are even, the remainder of $x$ divided by $y$ is even

**Concepts.** [[Even and Odd Integers]], [[Division Algorithm]], [[Direct Proof]].

**Strategy.** Write $x = 2j$, $y = 2k$, $x = qy + r$; solve for $r$ and factor out 2.

**Worked solution.** Let $x$ and $y$ be arbitrary even integers with $y > 0$ (needed for the remainder to be defined). Then $x = 2j$ and $y = 2k$ for some integers $j, k$. By the Division Algorithm there are integers $q, r$ with $x = qy + r$ and $0 \le r < y$. Substituting, $2j = 2qk + r$, so $r = 2j - 2qk = 2(j - qk)$. Since $j, q, k$ are integers, $j - qk$ is an integer, so $r$ is even.

> [!note] Slip check
> The sample solution never says $y > 0$. With the course's Division Algorithm ($d > 0$) the remainder "of $x$ divided by $y$" only exists for positive $y$, so the hypothesis is implicit. Writing it explicitly costs one clause and closes the gap.

**Grader's eye.** Proof idea: introduce $q, r$ from the Division Algorithm and isolate $r$. Fully correct: both evenness witnesses named, integer closure stated, conclusion phrased with the definition.

> [!question]- Exam twin: prove that if $3 \mid x$ and $3 \mid y$ with $y > 0$, then $3 \mid (x \bmod y)$.
> **Answer.** $x = 3j$, $y = 3k$, $x = qy + r$ gives $r = 3(j - qk)$. (Note: the midterm excludes modular arithmetic, but "remainder" phrasing via the Division Algorithm is fair game.)

---

## Q4. If $z \mid x + y$ then $z \mid r_1 + r_2$, where $r_1 = x \bmod z$, $r_2 = y \bmod z$

**Concepts.** [[Divisibility]], [[Division Algorithm]].

**Strategy.** Write $x + y = kz$, $x = q_1z + r_1$, $y = q_2z + r_2$; subtract.

**Worked solution.** Suppose $z \mid x + y$ (with $z > 0$ so the remainders exist). Then $x + y = kz$ for some integer $k$. By the Division Algorithm, $x = q_1z + r_1$ and $y = q_2z + r_2$ with $0 \le r_1, r_2 < z$. Adding, $kz = q_1z + q_2z + r_1 + r_2$, so $r_1 + r_2 = (k - q_1 - q_2)z$. Since $k - q_1 - q_2$ is an integer, there exists an integer $\ell$, namely $\ell = k - q_1 - q_2$, with $r_1 + r_2 = \ell z$; hence $z \mid r_1 + r_2$.

**Bonus insight.** Because $0 \le r_1 + r_2 < 2z$, the only multiples of $z$ available are 0 and $z$, so in fact $r_1 + r_2 \in \{0, z\}$.

> [!question]- Exam twin: prove that if $z \mid x - y$ then $x$ and $y$ have the same remainder mod $z$ ($z > 0$).
> **Answer.** $x - y = kz$ and $x = q_1z + r_1$, $y = q_2z + r_2$ give $r_1 - r_2 = (k - q_1 + q_2)z$. Since $-z < r_1 - r_2 < z$, the multiple must be 0, so $r_1 = r_2$.

---

## Q5. No integer is both odd and even

**Concepts.** [[Proof by Contradiction]], [[Even and Odd Integers]], uniqueness in the [[Division Algorithm]].

**Strategy.** Assume $x = 2j = 2k + 1$ and derive a non-integer.

**Worked solution.** Suppose some integer $x$ is both even and odd. Then $x = 2j$ and $x = 2k + 1$ for integers $j, k$. So $2j = 2k + 1$, giving $j - k = \tfrac12$. But a difference of integers is an integer, and $\tfrac12$ is not. $\Rightarrow\Leftarrow$ So no integer is both odd and even.

**Alternative (official second proof).** Dividing $x$ by 2 would have two quotient-remainder pairs, $(j, 0)$ and $(k, 1)$, contradicting the uniqueness part of the Division Algorithm.

> [!question]- Exam twin: prove no integer is both a multiple of 3 and of the form $3k + 1$.
> **Answer.** $3j = 3k + 1$ gives $j - k = \tfrac13 \notin \mathbb{Z}$; contradiction.

---

## Q6. If $x + y$ is odd, then $x$ or $y$ is odd

**Concepts.** [[Proof by Contradiction]] (equally, [[Proof by Contrapositive]]), [[De Morgan's Laws]] for "not ($x$ odd or $y$ odd)".

**Strategy.** Negate the conclusion: both even. Then the sum is even, which clashes with Q5.

**Worked solution.** Suppose $x + y$ is odd but neither $x$ nor $y$ is odd. Every integer is even or odd, so $x = 2j$ and $y = 2k$. Then $x + y = 2(j + k)$ is even. By Q5 no integer is both even and odd, contradicting that $x + y$ is odd. $\Rightarrow\Leftarrow$

**Grader's eye.** The official cites a class result (sum of evens is even, L03 slide 12). Citing it is fine; re-deriving it in one line is safer. The negation "not ($x$ odd or $y$ odd)" must become "$x$ even **and** $y$ even".

> [!question]- Exam twin: prove that if $xy$ is even then $x$ or $y$ is even.
> **Answer.** Contrapositive: if both are odd, $x = 2j + 1$, $y = 2k + 1$, $xy = 2(2jk + j + k) + 1$ is odd.

---

## Q7. Distinct positive $x, y$: one of the two quotients is 0

**Concepts.** [[Proof by Cases]], [[Division Algorithm]] uniqueness.

**Strategy.** Trichotomy gives $x < y$ or $y < x$. In the first case $x = 0 \cdot y + x$ with $0 \le x < y$ is *the* division, so the quotient is 0.

**Worked solution.** Let $x \ne y$ be positive integers. By trichotomy, $x < y$ or $y < x$. *Case $x < y$:* $x = 0 \cdot y + x$ and $0 \le x < y$, so by uniqueness the quotient of $x$ by $y$ is 0. *Case $y < x$:* symmetric, the quotient of $y$ by $x$ is 0. In both cases one quotient is 0.

**Grader's eye.** The step that makes it "fully correct" is checking $0 \le x < y$, which is what licenses calling 0 *the* quotient (uniqueness).

> [!question]- Exam twin: prove that for any integer $n$, $n^2 + n$ is even.
> **Answer.** Cases on parity. $n = 2k$: $n^2 + n = 2(2k^2 + k)$. $n = 2k + 1$: $n^2 + n = (2k+1)(2k+2) = 2(2k+1)(k+1)$.

## Common mistakes across HW3

> [!warning] What loses the point
> - Proving with an example when the claim is universal (Q3, Q4 need arbitrary elements).
> - Reusing one letter for two witnesses: $x = 2k$ and $y = 2k$ silently forces $x = y$.
> - Ending with "$r = 2(j - qk)$" without saying $j - qk$ is an integer.
> - Negating "$x$ or $y$ is odd" as "$x$ or $y$ is even" in Q6.

## Sources

- CS 810-B HW3 handout and HW3 sample solution, Fall 2026.
- CS 810-B L03 slides (sum of evens, slide 12 as cited by the sample solution).
- Rosen §1.7, §1.8 (proof methods), §4.1 (divisibility, Division Algorithm), §4.3 (primes, Euclid's algorithm).

## Related

[[Homework Hub]] · [[HW2 Walkthrough]] · [[HW4 Walkthrough]] · [[Practice Midterm Walkthrough]] · [[Grader Insights]] · [[Exam Question Bank]] · [[Midterm Review Pack]] · [[Misconception Catalog]] · [[Indirect Proof]] · [[Proof Techniques Toolkit]]
