---
type: "homework"
title: "HW5 Walkthrough"
domain: "Logic, proofs and foundational discrete mathematics (Stevens CS 810-B, Rosen 8th ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
rosen: "5.1, 5.2, 8.1, 8.3"
tags:
  - "domain/logic-proofs-and-foundational-discrete-mathematics-at-the-gradua"
  - "type/homework"
  - "confidence/evidence-based"
  - "module/4"
  - "topic/induction"
confidence: "evidence-based"
related:
  - "[[Homework Hub]]"
  - "[[L08 Mathematical Induction]]"
  - "[[L09 Strong Induction]]"
  - "[[L10 Strong Induction and Relations]]"
  - "[[Mathematical Induction]]"
  - "[[Strong Induction]]"
  - "[[Recurrences]]"
  - "[[Grader Insights]]"
source_urls:
  - "https://www.mheducation.com/highered/product/discrete-mathematics-applications-rosen/M9781259676512.html"
  - "https://plato.stanford.edu/entries/peano-arithmetic/"
---

# HW5 Walkthrough

**HW5 is six induction proofs: closed forms for a recurrence and an alternating sum, a divisibility claim, two strong-induction arguments and a MergeSort cost bound.** Due 10/09/2026, solve **at least 3 of 6** (maximum 3 points). It is the direct rehearsal for midterm question type 3, scored as proof structure (5) + proof idea (10) + fully correct (10) on the practice midterm; see [[Exam Intelligence]] and [[Practice Midterm Walkthrough]].

> [!abstract] At a glance
> - Q1, Q3, Q6: weak [[Mathematical Induction]] on a recurrence or sum; Q2: induction for divisibility.
> - Q4, Q5: [[Strong Induction]] (multiple base cases; sum over all smaller cases).
> - Lectures: [[L08 Mathematical Induction]], [[L09 Strong Induction]], [[L10 Strong Induction and Relations]]; previews [[Recurrences]] ([[L20 Recurrences]]).
> - **Slips found in the sample solution** (all typographical; every final result is right, verified numerically): Q1's first step line, Q3's Case 2 value of $f(k+1)$, Q5's "$P(k-3)$" for sums starting with 3, and several Q6 lines. The Q6 *assignment* note also has a typo ($8\lg x$ should be $8x$). Details below.

![[HW5-induction-rubric.svg]]
*Notice: the structure points sit on the scaffolding (labelled base case, IH "for some $k$"), the proof-idea points sit on the step where the IH is substituted, and the fully-correct points sit on exact algebra and the closing sentence.*

> [!tip] The instructor's induction template
> "(Base case: $n = b$) ... so the claim holds when $n = b$. (Inductive step) Suppose [claim] for some integer $k \ge b$, and consider [the $k+1$ case]. ... Therefore [claim] for all $n \ge b$ by induction." For strong induction: "Suppose [claim] for all $n$ from $b$ up to $k$, for some $k \ge b_{\max}$."

---

## Q1. $f(0) = 1$, $f(n) = f(n-1) + 3n^2 - n + 1$; prove $f(n) = n^3 + n^2 + n + 1$

(The plain-text copy of the handout garbles the recurrence; the intended one is $f(n) = f(n-1) + 3n^2 - n + 1$ for $n > 0$, which we checked against $n^3 + n^2 + n + 1$ for $n$ up to 60.)

**Concepts.** [[Mathematical Induction]], [[Recurrences]].

**Strategy.** Apply the recurrence at $k + 1$, substitute the IH, expand, regroup as $(k+1)^3 + (k+1)^2 + (k+1) + 1$.

**Worked solution.** *Base case ($n = 0$):* $f(0) = 1 = 0^3 + 0^2 + 0 + 1$. *Inductive step:* suppose $f(k) = k^3 + k^2 + k + 1$ for some integer $k \ge 0$. Since $k + 1 > 0$,
$$
\begin{aligned}
f(k+1) &= f(k) + 3(k+1)^2 - (k+1) + 1\\
&= (k^3 + k^2 + k + 1) + (3k^2 + 6k + 3) - k\\
&= k^3 + 4k^2 + 6k + 4\\
&= (k^3 + 3k^2 + 3k + 1) + (k^2 + 2k + 1) + (k + 1) + 1\\
&= (k+1)^3 + (k+1)^2 + (k+1) + 1.
\end{aligned}
$$
So $f(n) = n^3 + n^2 + n + 1$ for all $n \in \mathbb{N}$ by induction.

> [!note] Slip check
> The sample solution's first step line reads "$f(k+1) = f(k) + 2(k+1)^2 - 2(k+1)$". That is not the recurrence. The next line, $(k^3 + k^2 + k + 1) + (3k^2 + 6k + 3) - k$, is the correct expansion of $f(k) + 3(k+1)^2 - (k+1) + 1$ (since $-(k+1) + 1 = -k$), so only the first line is a typo.

> [!question]- Exam twin: $g(0) = 0$, $g(n) = g(n-1) + 2n - 1$; prove $g(n) = n^2$.
> **Answer.** Base $g(0) = 0$. Step: $g(k+1) = k^2 + 2(k+1) - 1 = k^2 + 2k + 1 = (k+1)^2$.

---

## Q2. $5^{2n} + 7$ is a multiple of 8 for $n \ge 1$

**Concepts.** [[Mathematical Induction]], [[Divisibility]].

**Strategy.** Use the hint: $5^{2(k+1)} = 25 \cdot 5^{2k} = 25(5^{2k} + 7) - 25 \cdot 7$.

**Worked solution.** *Base ($n = 1$):* $25 + 7 = 32 = 8 \cdot 4$. *Step:* suppose $5^{2k} + 7 = 8x$ for some integer $x$, $k \ge 1$. Then
$$5^{2k+2} + 7 = 25 \cdot 5^{2k} + 7 = 25(5^{2k} + 7) - 175 + 7 = 25 \cdot 8x - 168 = 8(25x - 21).$$
Since $25x - 21$ is an integer, $8 \mid 5^{2(k+1)} + 7$. By induction the claim holds for all $n \ge 1$.

**Grader's eye.** The proof idea is "write the $k+1$ expression in terms of the $k$ expression"; fully correct needs the integer witness $25x - 21$ named.

> [!question]- Exam twin: prove $3 \mid 4^n - 1$ for all $n \ge 0$.
> **Answer.** Base $4^0 - 1 = 0$. Step: $4^{k+1} - 1 = 4(4^k - 1) + 3 = 4 \cdot 3x + 3 = 3(4x + 1)$.

---

## Q3. $1 - 2 + 3 - \dots \pm n = f(n)$, with $f(n) = \frac{n+1}{2}$ for odd $n$, $-\frac{n}{2}$ for even $n$

**Concepts.** Induction with [[Proof by Cases]] inside the step.

**Strategy.** The sign of the new term depends on the parity of $k + 1$, so split on the parity of $k$.

**Worked solution.** *Base ($n = 1$):* the sum is 1 and $f(1) = 2/2 = 1$. *Step:* suppose the sum up to $k$ equals $f(k)$ for some $k \ge 1$.
- *Case $k$ even:* the sum up to $k$ is $-k/2$, and $k + 1$ is odd so the next term is $+(k+1)$: $-\frac{k}{2} + (k+1) = \frac{k+2}{2} = f(k+1)$.
- *Case $k$ odd:* the sum up to $k$ is $\frac{k+1}{2}$, and the next term is $-(k+1)$: $\frac{k+1}{2} - (k+1) = -\frac{k+1}{2} = f(k+1)$ since $k + 1$ is even.

So the formula holds for all $n \ge 1$ by induction.

> [!note] Slip check
> In Case 2 the sample solution states "$f(k+1) = -\frac{k-1}{2}$". The correct value is $-\frac{k+1}{2}$, which is also what its own computation ends with.

> [!question]- Exam twin: prove $\sum_{i=1}^{n} (-1)^i i^2 = (-1)^n \frac{n(n+1)}{2}$.
> **Answer.** Base $n = 1$: $-1 = -1$. Step: $(-1)^k \frac{k(k+1)}{2} + (-1)^{k+1}(k+1)^2 = (-1)^{k+1}(k+1)\left(k + 1 - \frac{k}{2}\right) = (-1)^{k+1}\frac{(k+1)(k+2)}{2}$.

---

## Q4. 14-minute Sudokus and 5-minute word searches fill any flight of at least 52 minutes

**Concepts.** [[Strong Induction]] with several base cases (the stamp or postage pattern of [[L09 Strong Induction]]).

**Strategy.** Adding one word search adds 5 minutes, so reach $k + 1$ from $k - 4$. That needs five consecutive base cases, 52 to 56.

**Worked solution.** *Bases:* $52 = 3 \cdot 14 + 2 \cdot 5$; $53 = 2 \cdot 14 + 5 \cdot 5$; $54 = 1 \cdot 14 + 8 \cdot 5$; $55 = 11 \cdot 5$; $56 = 4 \cdot 14$. *Step:* suppose every length from 52 up to $k$ can be filled, for some $k \ge 56$. Then $k - 4 \ge 52$, so $k - 4 = 14x + 5y$ for some nonnegative integers $x, y$, and $k + 1 = 14x + 5(y + 1)$. By strong induction every flight of at least 52 minutes can be filled.

**Fact check.** 52 is sharp: 51 is not of the form $14a + 5b$ (largest non-representable value $14 \cdot 5 - 14 - 5 = 51$), and a brute-force search confirms that 41, 46 and 51 are the only failures above 40.

**Grader's eye.** Structure points need all five base cases, because the step reaches back 5. Using only one base case is the classic deduction.

> [!question]- Exam twin: prove every amount of postage of at least 12 cents can be made from 4- and 5-cent stamps.
> **Answer.** Bases $12 = 3 \cdot 4$, $13 = 2 \cdot 4 + 5$, $14 = 4 + 2 \cdot 5$, $15 = 3 \cdot 5$. Step for $k \ge 15$: $k + 1 = (k - 3) + 4$ with $k - 3 \ge 12$.

---

## Q5. The number of compositions of $n$ is $P(n) = 2^{n-1}$

**Concepts.** [[Strong Induction]], [[Sum and Product Rules|sum rule]].

**Strategy.** Classify sums for $k + 1$ by their first part $j \in \{1, \dots, k+1\}$; the rest is a composition of $k + 1 - j$ (or empty when $j = k + 1$).

**Worked solution.** *Base ($n = 1$):* only "1", so $P(1) = 1 = 2^0$. *Step:* suppose $P(n) = 2^{n-1}$ for all $1 \le n \le k$. A composition of $k + 1$ starting with $j \le k$ continues with any composition of $k + 1 - j$: $P(k + 1 - j)$ ways. Starting with $j = k + 1$ there is 1 way. So
$$P(k+1) = 1 + \sum_{i=1}^{k} P(i) = 1 + (2^0 + 2^1 + \dots + 2^{k-1}) = 1 + (2^k - 1) = 2^k.$$
So $P(n) = 2^{n-1}$ for all $n \ge 1$.

> [!note] Slip check
> The sample solution says "$P(k-3)$ sums that start with a 3". A first part of 3 leaves $k + 1 - 3 = k - 2$, so it should be $P(k-2)$ (followed by $P(k-3)$ for a first part of 4). The displayed sum is right. Also, the plain-text handout garbles Hint 2; it is $1 + 2 + \dots + 2^n = 2^{n+1} - 1$.

> [!question]- Exam twin: compositions of $n$ using only parts 1 and 2 number $F_{n+1}$ (Fibonacci). Prove it by strong induction.
> **Answer.** $C(1) = 1$, $C(2) = 2$; for $n \ge 3$ the first part is 1 or 2, so $C(n) = C(n-1) + C(n-2)$, matching $F_{n+1} = F_n + F_{n-1}$.

---

## Q6. MergeSort on $2^n$ elements costs at most $2^n(10n + 8) - 6$

**Restated.** One element costs 2 operations; an array of size $m$ costs at most $10m + 6$ plus two recursive calls on size $m/2$. Prove the bound for size $2^n$, $n \ge 0$.

**Concepts.** [[Mathematical Induction]], divide-and-conquer [[Recurrences]] (Rosen §8.3).

**Worked solution.** *Base ($n = 0$, size 1):* $2^0(0 + 8) - 6 = 2$, matching the 2 operations. *Step:* suppose size $2^k$ costs at most $2^k(10k + 8) - 6$, for some $k \ge 0$. Size $2^{k+1}$ costs at most
$$10 \cdot 2^{k+1} + 6 + 2\big(2^k(10k + 8) - 6\big) = 2^{k+1}(10k + 18) - 6 = 2^{k+1}\big(10(k+1) + 8\big) - 6.$$
So the bound holds for all $n \ge 0$ by induction. (With equality in the recurrence $M(0) = 2$, $M(n) = 10 \cdot 2^n + 6 + 2M(n-1)$, the bound is exact; checked for $n \le 14$.)

> [!note] Slip check
> Assignment: "takes 2 operations on an array of size $n$" means size 1; and the closing note "$10x\lg x + 8\lg x - 6$" should read $10x\lg x + 8x - 6$ (substitute $x = 2^n$ into $2^n(10n + 8) - 6$). Sample solution: the base case ends "when $n = 1$" (should be $n = 0$), one line has $10n + 8$ where $10k + 8$ is meant, and the last sentence restates the bound as $2^k(10k + 8) - 6$ for arrays of size $2^n$ (should be $2^n(10n + 8) - 6$).

> [!question]- Exam twin: $T(1) = 1$, $T(2^n) = 2T(2^{n-1}) + 2^n$. Prove $T(2^n) = 2^n(n + 1)$.
> **Answer.** Base $T(1) = 1 = 2^0 \cdot 1$. Step: $2 \cdot 2^k(k + 1) + 2^{k+1} = 2^{k+1}(k + 2)$.

## Common mistakes across HW5

> [!warning] What loses structure or correctness points
> - IH stated "for all $k$" (that is the conclusion) instead of "for some $k \ge b$".
> - Proving $P(k+1)$ without ever invoking $P(k)$.
> - Too few base cases in strong induction (Q4 needs 5).
> - Starting at the wrong base ($n = 1$ in Q2 and Q3; $n = 0$ in Q1 and Q6).
> - Working backwards from $P(k+1)$ to a true statement without reversible steps.

## Sources

- CS 810-B HW5 handout and HW5 sample solution, Fall 2026.
- CS 810-B L08, L09 slides (induction and strong induction templates); L12 review (base-case rules).
- Rosen §5.1, §5.2 (induction, strong induction), §8.1, §8.3 (recurrences, divide and conquer). All six results checked numerically in Python.

## Related

[[Homework Hub]] · [[HW4 Walkthrough]] · [[HW7 Walkthrough]] · [[Practice Midterm Walkthrough]] · [[Grader Insights]] · [[Exam Question Bank]] · [[Midterm Review Pack]] · [[Misconception Catalog]] · [[Proof Techniques Toolkit]] · [[Solving Recurrences by Unrolling]]
