---
type: "lecture"
title: "L05 Indirect Proofs"
domain: "Logic, proofs and foundational discrete mathematics (Stevens CS 810-B, Rosen 8th ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
module: 2
lecture: 5
rosen: "1.7, 1.8, 4.1, 4.3"
tags:
  - "domain/logic-proofs-and-foundational-discrete-mathematics-at-the-gradua"
  - "type/lecture"
  - "confidence/evidence-based"
  - "module/2"
  - "topic/indirect-proof"
confidence: "evidence-based"
related:
  - "[[Indirect Proof]]"
  - "[[Proof by Contrapositive]]"
  - "[[Proof by Contradiction]]"
  - "[[Proof by Cases]]"
  - "[[Proving If and Only If]]"
  - "[[L04 Proof Techniques and Divisibility]]"
  - "[[L06 Sets]]"
source_urls:
  - "https://www.mheducation.com/highered/product/discrete-mathematics-applications-rosen/M9781259676512.html"
  - "https://mathcs.clarku.edu/~djoyce/java/elements/elements.html"
  - "https://mathshistory.st-andrews.ac.uk/Biographies/Cantor/"
---

# L05 Indirect Proofs

**When the front door is locked, prove the contrapositive, assume the opposite and wait for a contradiction, or split the problem into cases you can each finish.** The question of the day asks how we can show that $Q$ follows from $P$ without assuming $P$. This lecture answers with four techniques beyond the direct proof: proof by cases, proving an "if and only if" in two directions, proof by contrapositive, and proof by contradiction. Along the way it proves that the quotient and remainder of the Division Algorithm are unique, a result HW3 then uses to show no integer is both odd and even.

> [!abstract] At a glance
> - **Divisibility is transitive**: $a \mid b$ and $b \mid c$ imply $a \mid c$ (slides 5 and 6).
> - **Cases**: split on an exhaustive list (trichotomy; the possible remainders) and prove each case (slides 7 to 9).
> - **If and only if**: prove $P \to Q$ and $Q \to P$ separately (slides 10 to 12).
> - **Contrapositive**: prove $\neg Q \to \neg P$, which is equivalent to $P \to Q$ (slides 13 to 15).
> - **Contradiction**: assume the claim is false and derive something impossible; used for nonexistence and uniqueness (slides 16 to 20).
> - Rosen §1.7, 1.8, 4.1, 4.3. Builds on: [[L04 Proof Techniques and Divisibility]], [[Conditional Statements]]. Unlocks: [[L06 Sets]], [[Subset and Set Equality Proofs]], [[L25 Countability and Diagonalization]].

## The story

The oldest famous proof by contradiction is about primes. Book IX, Proposition 20 of **Euclid's** *Elements* says that the primes are more than any assigned multitude: given any finite list of primes, there is a prime not on it ([Euclid's Elements, D. Joyce edition](https://mathcs.clarku.edu/~djoyce/java/elements/elements.html)). The argument (multiply the list together and add one) is the last slide of this lecture, and it is still the model for how to use the technique.

Over two thousand years later, **Georg Cantor** used the same pattern to show something far stranger: that some infinite sets are larger than others. In his 1891 diagonal argument he supposes a complete list of infinite binary sequences exists and builds a sequence that differs from the $n$-th entry in the $n$-th place, so it cannot be on the list ([MacTutor: Cantor](https://mathshistory.st-andrews.ac.uk/Biographies/Cantor/)). The course returns to it in [[L25 Countability and Diagonalization]] and [[Diagonalization]].

## Picture it

![[L05-proof-strategy-tree.svg]]
*Notice: the choice of technique is driven by the logical shape of the claim. A negative or "or" conclusion points to the contrapositive; "there is no" and "unique" point to contradiction; a hypothesis that naturally splits (remainder $0, 1, 2$; $x < y$ or $x > y$) points to cases.*

![[L05-uniqueness-squeeze-anim.svg]]
*Notice: $r - r'$ must be a multiple of $d$, but both remainders live in $[0, d)$, so their difference lives in the open window $(-d, d)$. The only multiple of $d$ inside that window is $0$, which collapses the two "different" answers into one.*

## Core ideas

### Warm-up: transitivity of divisibility

> [!example] If $a \mid b$ and $b \mid c$, then $a \mid c$ (slides 5 and 6)
> *Proof.* Suppose $a, b, c$ are integers with $a \mid b$ and $b \mid c$. By the definition of divisibility there exist integers $j$ and $k$ with $b = aj$ and $c = bk$. Then $c = bk = (aj)k = a(jk)$. Since $j$ and $k$ are integers, $jk$ is an integer. Therefore there exists an integer $i$, namely $i = jk$, such that $c = ai$, so $a \mid c$. $\blacksquare$

### Proof by cases

> [!definition] Proof by cases (slide 7; Rosen §1.8)
> If the hypothesis can be split into cases $C_1 \vee C_2 \vee \cdots \vee C_n$ that together cover every possibility, prove the conclusion separately under each $C_i$. Logically, $(C_1 \to Q) \wedge \cdots \wedge (C_n \to Q)$ together with $C_1 \vee \cdots \vee C_n$ yields $Q$.

The two standard sources of exhaustive cases are the **trichotomy principle** (for reals $x, y$, exactly one of $x < y$, $x = y$, $x > y$) and the **Division Algorithm** (the remainder on division by $d$ is one of $0, 1, \ldots, d - 1$).

> [!example] If $x \neq y$, then $|x - y| > 0$ (slide 7)
> Since $x \neq y$, trichotomy leaves two cases. (Case 1: $x > y$) Then $x - y > 0$, so $|x - y| = x - y > 0$. (Case 2: $x < y$) Then $x - y < 0$, so $|x - y| = -(x - y) > 0$. In either case $|x - y| > 0$. $\blacksquare$

> [!example] If $3 \nmid n$, then $n^2$ has remainder $1$ when divided by $3$ (slides 8 and 9)
> *Proof.* Let $n$ be an arbitrary integer with $3 \nmid n$. By the Division Algorithm, $n = 3q + r$ with $r \in \{0, 1, 2\}$; since $3 \nmid n$, $r \neq 0$.
> - (Case 1: $r = 1$) $n^2 = (3q + 1)^2 = 9q^2 + 6q + 1 = 3(3q^2 + 2q) + 1$. Since $3q^2 + 2q$ is an integer, the remainder is $1$.
> - (Case 2: $r = 2$) $n^2 = (3q + 2)^2 = 9q^2 + 12q + 4 = 3(3q^2 + 4q + 1) + 1$. Since $3q^2 + 4q + 1$ is an integer, the remainder is $1$.
>
> In both cases $n^2$ leaves remainder $1$. (Uniqueness of the remainder is what lets us read the remainder off the form $3(\cdot) + 1$.) $\blacksquare$

### Proving "if and only if"

> [!definition] Biconditional proofs (slide 10)
> To prove $P \leftrightarrow Q$, prove $P \to Q$ (label it $(\Rightarrow)$) and then $Q \to P$ (label it $(\Leftarrow)$). Each direction may use any technique.

> [!example] Same remainder iff $c \mid b - a$ (slide 10), for integers $a, b$ and $c > 0$
> $(\Rightarrow)$ Suppose $a$ and $b$ have the same remainder $r$ on division by $c$: $a = q_1c + r$ and $b = q_2c + r$. Then $b - a = (q_2 - q_1)c$, and $q_2 - q_1$ is an integer, so $c \mid b - a$.
>
> $(\Leftarrow)$ Suppose $c \mid b - a$, so $b - a = kc$ for an integer $k$. By the Division Algorithm $a = qc + r$ with $0 \le r < c$. Then $b = a + (b - a) = (q + k)c + r$. Since $q + k$ is an integer and $0 \le r < c$, uniqueness says $b$ has remainder $r$ too. $\blacksquare$

> [!example] An integer $n > 1$ is composite iff it is not prime (slides 11 and 12)
> Definitions: $n$ is **prime** iff $n > 1$ and its only positive factors are $1$ and $n$; $n$ is **composite** iff $n = ab$ for integers $a, b > 1$.
>
> $(\Rightarrow)$ If $n = ab$ with $a, b > 1$, then $a \neq 1$, and $a = n/b < n$, so $a \neq n$. So $n$ has a positive factor other than $1$ and $n$: it is not prime.
>
> $(\Leftarrow)$ If $n > 1$ is not prime, it has a positive factor $a$ with $a \neq 1$ and $a \neq n$, so $a > 1$ and $n = ab$ for some integer $b$. Since $n, a > 0$, $b > 0$; since $a \neq n$, $b = n/a \neq 1$; so $b > 1$. Hence $n$ is composite. $\blacksquare$

### Proof by contrapositive

> [!definition] Proof by contrapositive (slide 13; Rosen §1.7)
> To prove $P \to Q$, prove the equivalent statement $\neg Q \to \neg P$ directly. Say so in the first sentence.

> [!example] If $x + y \ge 2$, then $x \ge 1$ or $y \ge 1$ (slide 13)
> The hypothesis says nothing about $x$ or $y$ individually, so a direct proof stalls. Contrapositive (with De Morgan on the "or"): if $x < 1$ **and** $y < 1$, then $x + y < 2$. *Proof:* adding the inequalities, $x + y < 1 + 1 = 2$. $\blacksquare$

> [!example] If $n^2$ has remainder $1$ on division by $3$, then $3 \nmid n$ (slides 14 and 15)
> *Proof.* We prove the contrapositive: if $3 \mid n$, then $n^2$ does not have remainder $1$. Let $n$ be an integer with $3 \mid n$, so $n = 3k$ for some integer $k$. Then $n^2 = 9k^2 = 3(3k^2) + 0$. Since $3k^2$ is an integer, $3 \mid n^2$ and the remainder is $0$, not $1$. (The slide writes "$3 \mid k^2$"; it means $3 \mid n^2$.) $\blacksquare$

Together with the cases example above, this gives an iff: $3 \nmid n \iff n^2$ has remainder $1$ mod $3$.

### Proof by contradiction

> [!definition] Proof by contradiction (slide 16; Rosen §1.7)
> To prove $S$, assume $\neg S$ and derive a statement of the form $R \wedge \neg R$ (marked $\Rightarrow\Leftarrow$). Since a contradiction is never true, $\neg S$ is false, so $S$ holds.

> [!example] No even number greater than 2 is prime (slide 16)
> *Proof.* Suppose some even $n > 2$ is prime. Since $n$ is even, $n = 2k$ for an integer $k$, and $n > 2$ gives $k > 1$. So $n$ is a product of two integers greater than $1$: composite. But no number is both prime and composite (the iff above). $\Rightarrow\Leftarrow$ $\blacksquare$

> [!theorem] Uniqueness in the Division Algorithm (slides 17 and 18)
> *Proof.* We prove the claim by contradiction. Suppose some $a$ and $d > 0$ have two distinct quotient-remainder pairs $(q, r)$ and $(q', r')$, with $a = qd + r = q'd + r'$ and $0 \le r, r' < d$. Then $r - r' = d(q' - q)$, so $r - r'$ is an integer multiple of $d$. But $0 \le r, r' < d$ gives $-d < r - r' < d$, and the only multiple of $d$ in that range is $0$. So $r = r'$, hence $d(q' - q) = 0$, and since $d > 0$, $q' - q = 0$, so $q = q'$. This contradicts the assumption that the pairs were distinct. $\blacksquare$

> [!theorem] There are infinitely many primes (slide 20; Rosen §4.3)
> *Proof.* Suppose there are only finitely many primes $p_1, \ldots, p_n$. Let $N = p_1 p_2 \cdots p_n + 1$. Since $N > 1$, it has a prime factor $p$ (its smallest factor greater than $1$ is prime, the first exercise below). So $p = p_i$ for some $i$. Then $p_i \mid N$ and $p_i \mid p_1 \cdots p_n$, so $p_i$ divides their difference, $1$. But no prime divides $1$. $\Rightarrow\Leftarrow$ $\blacksquare$

> [!example] Two practice exercises (short deck slide 22)
> 1. *(Contradiction) The smallest factor $m > 1$ of a composite number $n$ is prime.* Suppose not. Then $m > 1$ is composite, $m = ab$ with $1 < a < m$. Since $a \mid m$ and $m \mid n$, transitivity gives $a \mid n$, so $a$ is a factor of $n$ greater than $1$ and smaller than $m$. $\Rightarrow\Leftarrow$
> 2. *(Contrapositive) A prime $p > 3$ has remainder $1$ or $5$ on division by $6$.* Contrapositive: if $p > 3$ has remainder $r \in \{0, 2, 3, 4\}$, then $p$ is not prime. If $r \in \{0, 2, 4\}$, $p = 6q + r = 2(3q + r/2)$, so $2 \mid p$ with $2 < p$. If $r = 3$, $p = 3(2q + 1)$, so $3 \mid p$ with $3 < p$. Either way $p$ has a factor other than $1$ and $p$.

## How it is tested

- **HW3** mixes all four techniques: no integer is both odd and even (contradiction, using uniqueness above), $x + y$ odd implies $x$ or $y$ odd (contrapositive), the quotient problem (cases via trichotomy). See [[HW3 Walkthrough]].
- **Midterm question 2** is a non-induction proof: proof idea points plus fully correct points. Naming the technique in your first sentence ("We prove the contrapositive...") makes the proof idea visible to the grader. See [[Exam Question Bank]] and [[Proof Techniques Toolkit]].
- These techniques return in every later module: set-equality proofs in [[L06 Sets]], one-to-one and onto proofs in [[L07 Functions and Cardinality]], and diagonalization in [[L25 Countability and Diagonalization]].

## Common mistakes

> [!warning] Common mistake: proving the converse instead of the contrapositive
> The contrapositive of $P \to Q$ is $\neg Q \to \neg P$. Proving $Q \to P$ or $\neg P \to \neg Q$ proves a different statement.

> [!warning] Common mistake: negating the conclusion wrongly
> The negation of "$x \ge 1$ or $y \ge 1$" is "$x < 1$ **and** $y < 1$" (De Morgan). Getting this wrong sinks the whole contrapositive.

> [!warning] Common mistake: missing a case
> Cases must be exhaustive. For remainders mod 3 you need $r = 0, 1, 2$ (or an argument that one is excluded).

> [!warning] Common mistake: proving only one direction of an iff
> A biconditional needs both $(\Rightarrow)$ and $(\Leftarrow)$; label them.

> [!warning] Common mistake: a "contradiction" proof that never contradicts anything
> If you assume $\neg Q$ and end by proving $Q$ directly from $P$ without using the assumption, you wrote a direct proof in disguise. Fine, but cleaner to write it directly.

More in [[Misconception Catalog]].

## Self-check

> [!question]- Q1. State the contrapositive of "if $n^2$ is even, then $n$ is even" and prove it.
> **Answer.** "If $n$ is odd, then $n^2$ is odd." With $n = 2k + 1$, $n^2 = 2(2k^2 + 2k) + 1$, which is odd.

> [!question]- Q2. Which technique fits "there is no largest integer"? Sketch it.
> **Answer.** Contradiction. Suppose $M$ is the largest integer; then $M + 1$ is an integer larger than $M$. $\Rightarrow\Leftarrow$

> [!question]- Q3. Prove by cases: $n^2 + n$ is even for every integer $n$.
> **Answer.** If $n = 2k$, $n^2 + n = 2(2k^2 + k)$. If $n = 2k + 1$, $n^2 + n = (2k + 1)(2k + 2) = 2(2k + 1)(k + 1)$. Even in both cases.

> [!question]- Q4. In the Division Algorithm uniqueness proof, why is $-d < r - r' < d$?
> **Answer.** From $0 \le r < d$ and $-d < -r' \le 0$, adding gives $-d < r - r' < d$.

> [!question]- Q5. What two things must an iff proof contain?
> **Answer.** A proof of $P \to Q$ and a proof of $Q \to P$.

> [!question]- Q6. Why is the contrapositive natural for "if $x + y \ge 2$ then $x \ge 1$ or $y \ge 1$"?
> **Answer.** The hypothesis gives no handle on $x$ or $y$ alone, while the negated conclusion ($x < 1$ and $y < 1$) gives two inequalities that simply add.

> [!question]- Q7. In Euclid's proof, why can't $p_i$ divide $N = p_1 \cdots p_n + 1$?
> **Answer.** It divides $p_1 \cdots p_n$, so it would divide the difference $N - p_1 \cdots p_n = 1$, but a prime is greater than $1$.

## Sources

- CS 810-B L05 Indirect Proofs slides ("or slipping in the back door"), Fall 2026, plain, in-class marked and short versions; slides 4 to 20; short deck review and exercise slides; in-class proof notes for slide 11.
- CS 810-B L04 short deck (cases, contrapositive and contradiction previews); Homework 3, Fall 2026.
- Rosen §1.7, §1.8, §4.1, §4.3 (infinitude of primes).
- [Euclid's Elements, D. Joyce edition](https://mathcs.clarku.edu/~djoyce/java/elements/elements.html) (Book IX, Proposition 20); [MacTutor: Cantor](https://mathshistory.st-andrews.ac.uk/Biographies/Cantor/).

## Related

- [[Indirect Proof]] · [[Proof by Contrapositive]] · [[Proof by Contradiction]] · [[Proof by Cases]] · [[Proving If and Only If]]
- [[Division Algorithm]] · [[Divisibility]] · [[Primes and Prime Factorization]] · [[Diagonalization]]
- Previous: [[L04 Proof Techniques and Divisibility]] · Next: [[L06 Sets]]
- Practice: [[HW3 Walkthrough]] · [[Exam Question Bank]] · [[Proof Techniques Toolkit]] · [[Misconception Catalog]]
