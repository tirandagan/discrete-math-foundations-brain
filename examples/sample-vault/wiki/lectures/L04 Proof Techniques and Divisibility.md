---
type: "lecture"
title: "L04 Proof Techniques and Divisibility"
domain: "Logic, proofs and foundational discrete mathematics (Stevens CS 810-B, Rosen 8th ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
module: 2
lecture: 4
rosen: "1.7, 1.8, 4.1, 4.3"
tags:
  - "domain/logic-proofs-and-foundational-discrete-mathematics-at-the-gradua"
  - "type/lecture"
  - "confidence/evidence-based"
  - "module/2"
  - "topic/divisibility"
  - "topic/direct-proof"
confidence: "evidence-based"
related:
  - "[[Proof by Example and Counterexample]]"
  - "[[Even and Odd Integers]]"
  - "[[Divisibility]]"
  - "[[Division Algorithm]]"
  - "[[Primes and Prime Factorization]]"
  - "[[L03 Introduction to Proofs]]"
  - "[[L05 Indirect Proofs]]"
source_urls:
  - "https://www.mheducation.com/highered/product/discrete-mathematics-applications-rosen/M9781259676512.html"
  - "https://mathcs.clarku.edu/~djoyce/java/elements/elements.html"
  - "https://mathshistory.st-andrews.ac.uk/Biographies/Euclid/"
---

# L04 Proof Techniques and Divisibility

**Existence claims need one good example; universal claims need an arbitrary element; and number theory gives both kinds of claim a precise vocabulary to work with.** The lecture opens with the question of the day, "Does Professor Hendrix actually expect us to be able to write proofs?" (yes), and answers it with practice: proof by example for $\exists$ claims, more direct proofs about parity, and the first definitions of elementary number theory: the Division Algorithm, quotient and remainder, divisibility and factors. These definitions are the raw material for nearly every proof on HW3 and midterm question 2.

> [!abstract] At a glance
> - Inference review: **instantiation** goes general to specific, **generalization** goes specific to general; UG needs every element, EI allows no extra assumptions (slide 4).
> - **Proof by example**: to prove $\exists x\,P(x)$, exhibit one $c$ and verify $P(c)$; end with "namely $c$" (slides 7 to 11).
> - **Direct proof practice**: $n$ odd implies $n + 1$ even; product of odds is odd; $n$ even implies $mn$ even; $n$ odd implies $3n + 1$ even (slides 12 to 16).
> - **Division Algorithm**: for $d > 0$ there are unique $q, r$ with $a = qd + r$ and $0 \le r < d$ (slide 17).
> - **Divisibility**: $a \mid b$ iff $b = ak$ for some integer $k$, iff $b$ leaves remainder $0$ on division by $a$ (slide 18).
> - Rosen §1.7, 1.8, 4.1, 4.3. Builds on: [[L03 Introduction to Proofs]]. Unlocks: [[L05 Indirect Proofs]], [[Equivalence Relations and Classes]], [[L11 Equivalence Relations]].

## The story

Division with remainder is as old as arithmetic, and Euclid's *Elements* already builds number theory on it: Book VII begins with definitions, including one number "measuring" another (our $a \mid b$), and its first propositions give the repeated-subtraction procedure we now call the Euclidean algorithm ([Euclid's Elements, D. Joyce edition](https://mathcs.clarku.edu/~djoyce/java/elements/elements.html); [MacTutor: Euclid](https://mathshistory.st-andrews.ac.uk/Biographies/Euclid/)).

The name "Division Algorithm" is a historical accident. Rosen remarks that the statement "is not really an algorithm" and keeps the traditional name anyway (Rosen §4.1, Theorem 2). It is a **theorem** with two parts, existence and uniqueness. The course proves uniqueness by contradiction in [[L05 Indirect Proofs]] and leaves existence for induction (Rosen defers it to §5.2).

## Picture it

![[L04-division-number-line.svg]]
*Notice: the multiples of $d = 6$ cut the number line into blocks of length $6$; every integer $a$ sits in exactly one block $[qd, qd + d)$, and its offset from the block's left end is the remainder. For $a = -23$ the block starts at $-24$, so $r = 1$, not $-5$.*

## Core ideas

### Proof by example

> [!definition] Proof by example (slide 7)
> To prove $\exists x\,P(x)$, find a specific value $c$ and show $P(c)$. Logically this is existential generalization: $P(c) \to \exists x\,P(x)$.

It is usually the shortest kind of proof, and it can only ever show existence. Its mirror image is the **counterexample**: one $c$ with $\neg P(c)$ disproves $\forall x\,P(x)$, because $\neg\forall x\,P(x) \equiv \exists x\,\neg P(x)$. See [[Proof by Example and Counterexample]].

> [!example] Three existence proofs (slides 7 to 11)
> - *There is a number that is both even and prime.* $2 = 2 \cdot 1$ is even, and its only positive factors are $1$ and $2$, so it is prime. Hence such a number exists, namely $2$.
> - *There is a positive integer $x$ with $x^2 - x = 12$.* Consider $x = 4$: $4^2 - 4 = 16 - 4 = 12$. So such an $x$ exists, namely $x = 4$.
> - *$91$ is composite.* Consider $a = 7$ and $b = 13$: both exceed $1$ and $7 \cdot 13 = 91$. So there exist integers $a, b > 1$ with $ab = 91$, namely $7$ and $13$.

> [!example] An example that hides a universal claim (slides 8 and 9)
> *Prove there is a positive real $k$ such that $x^2 \ge 19x$ for all $x \ge k$.*
>
> The claim is $\exists k\,\forall x\,(x \ge k \to x^2 \ge 19x)$: you choose $k$, then must handle **every** $x \ge k$. *Proof.* Consider $k = 19$ and let $x \ge 19$ be arbitrary. Then $x > 0$, so multiplying both sides of $x \ge 19$ by $x$ preserves the inequality: $x^2 \ge 19x$. Hence such a $k$ exists, namely $k = 19$. $\blacksquare$
>
> At $x = 19$ both sides equal $19^2 = 361$ (one version of the slide misprints this as $384$). Any $k > 19$ also works, with the same justification.

### Direct proofs about parity

The definitions from [[Even and Odd Integers]]: $x$ is even iff $x = 2k$ for some integer $k$; odd iff $x = 2k + 1$ for some integer $k$. Closure: sums, differences and products of integers are integers.

> [!example] If $n$ is odd, then $n + 1$ is even (slides 12 and 13)
> The slide shows the scratch version first (premise at the top, conclusion at the bottom, fill in the middle) and then the polished proof:
>
> *Proof.* Let $n$ be an arbitrary odd number. By the definition of odd numbers, there is some integer $k$ such that $n = 2k + 1$. Consider $n + 1$: $n + 1 = (2k + 1) + 1 = 2(k + 1)$. Since $k$ is an integer, $k + 1$ is an integer. There exists an integer $j$ such that $n + 1 = 2j$, namely $j = k + 1$. Therefore $n + 1$ is even by the definition of even numbers. $\blacksquare$

> [!example] The product of two odd numbers is odd (slide 15)
> *Proof.* Let $x$ and $y$ be arbitrary odd numbers, so $x = 2j + 1$ and $y = 2k + 1$ for some integers $j, k$. Then
> $$xy = (2j + 1)(2k + 1) = 4jk + 2j + 2k + 1 = 2(2jk + j + k) + 1.$$
> Since $j$ and $k$ are integers, $2jk + j + k$ is an integer, so $xy$ is odd. As $x$ and $y$ were arbitrary, the product of any two odd numbers is odd. $\blacksquare$

> [!example] If $n$ is even, then $mn$ is even for every integer $m$ (slide 16)
> *Proof.* Let $n$ be an arbitrary even number and $m$ an arbitrary integer. Then $n = 2k$ for some integer $k$, so $mn = m(2k) = 2(mk)$. Since $m$ and $k$ are integers, $mk$ is an integer, so $mn$ is even. $\blacksquare$

> [!example] If $n$ is odd, then $3n + 1$ is even (slides 14 and 16), two ways
> *Direct.* Let $n = 2k + 1$. Then $3n + 1 = 6k + 4 = 2(3k + 2)$, and there exists an integer $t$, namely $t = 3k + 2$, with $3n + 1 = 2t$.
>
> *Reusing theorems.* $3$ and $n$ are odd, so $3n$ is odd (product of odds); one more than an odd number is even (slide 13), so $3n + 1$ is even. This is legal because the course rule lets you cite anything already proven in class.

### The Division Algorithm

> [!theorem] The Division Algorithm (slide 17; Rosen §4.1, Theorem 2)
> For all integers $a$ and $d$ with $d > 0$, there exist integers $q$ and $r$ such that
> $$a = qd + r \quad\text{and}\quad 0 \le r < d.$$
> Moreover, $q$ and $r$ are **unique**. They are called the **quotient** and **remainder** of $a$ divided by $d$.

| $a$ | $d = 6$ | $d = 15$ |
|---|---|---|
| $13$ | $13 = 2(6) + 1$ | $13 = 0(15) + 13$ |
| $45$ | $45 = 7(6) + 3$ | $45 = 3(15) + 0$ |
| $-23$ | $-23 = -4(6) + 1$ | $-23 = -2(15) + 7$ |

The negative row is where students slip: $-23 = -3(6) - 5$ is a true equation, but $-5$ is not a legal remainder, so the quotient must drop to $-4$. The condition $0 \le r < d$ is exactly what makes the pair unique. Full treatment, including the uniqueness proof, in [[Division Algorithm]].

### Divisibility and factors

> [!definition] Divisibility (slide 18; Rosen §4.1)
> An integer $a$ **divides** an integer $b$, written $a \mid b$, iff there exists an integer $k$ such that $b = ak$. Equivalently, the remainder when $b$ is divided by $a$ is $0$. We write $a \nmid b$ otherwise ($5 \mid 15$, $7 \nmid 23$). The **factors** of a natural number $n$ are the integers $m$ with $m \mid n$.

(The slide's "remainder of $a$ divided by $b$" has the roles reversed; L05 slide 4 states it correctly, with a proof of the equivalence: if $b = ak$ then $b = ak + 0$, and if the remainder is $0$ then $b = qa$.)

The slide's factor tree splits $240 = 24 \cdot 10$, then $24 = 4 \cdot 6$ and $10 = 2 \cdot 5$, down to $240 = 2^4 \cdot 3 \cdot 5$; see [[Primes and Prime Factorization]].

> [!example] If $a \mid b$, then $ac \mid bc$ for any integer $c$ (short deck)
> *Proof.* Let $a, b, c$ be arbitrary integers with $a \mid b$. By the definition of divisibility, $b = ak$ for some integer $k$. Then $bc = (ak)c = (ac)k$. So there exists an integer, namely $k$, with $bc = (ac)k$, and $ac \mid bc$. $\blacksquare$

The same unpack, compute, repack rhythm proves the practice midterm's $a \mid b + 1 \Rightarrow a \mid b^2 - 1$ (multiply $b + 1 = ak$ by $b - 1$) and the transitivity of divisibility in [[L05 Indirect Proofs]]. More in [[Divisibility]].

## How it is tested

- **HW3** asks you to prove $0$ is even, find a common factor of $561$ and $884$ (a proof by example), and reason about remainders and quotients. See [[HW3 Walkthrough]].
- **Midterm question 2** (non-induction proof) was a divisibility proof on the practice midterm: 10 points for the proof idea (unpack $a \mid b + 1$, multiply, repack) and 10 for full correctness. See [[Practice Midterm Walkthrough]] and [[Exam Question Bank]].
- L12 says there is **no modular arithmetic on the midterm**: you need divisibility, quotient and remainder, but not congruence calculations.

## Common mistakes

> [!warning] Common mistake: a proof by example for a universal claim
> An example proves $\exists$. For $\forall$, let the element be arbitrary. A counterexample, however, does disprove a $\forall$.

> [!warning] Common mistake: confusing $a \mid b$ with $a / b$
> $a \mid b$ is a statement (true or false); $a / b$ is a number. $3 \mid 12$ is true, and it says $12 = 3 \cdot 4$.

> [!warning] Common mistake: negative remainders
> The remainder satisfies $0 \le r < d$ even when $a < 0$. Many programming languages' `%` operator disagrees for negative $a$ (Rosen §4.1 remark).

> [!warning] Common mistake: algebra that does not factor out the 2
> $(2j + 1)(2k + 1) = 4jk + 2j + 2k + 1 = 2(2jk + j + k) + 1$. Writing $2(jk + j + k) + 1$ is an arithmetic slip that a grader will catch.

> [!warning] Common mistake: forgetting "namely"
> End an existence step by naming the witness ("namely $t = 3k + 2$") and saying why it is an integer.

## Self-check

> [!question]- Q1. Prove that there is an integer $n$ with $n^2 = 2n$ and $n \neq 0$.
> **Answer.** Consider $n = 2$: $2^2 = 4 = 2 \cdot 2$, and $2 \neq 0$. So such an integer exists, namely $n = 2$.

> [!question]- Q2. Find $q$ and $r$ for $a = -7$, $d = 3$.
> **Answer.** $-7 = (-3)(3) + 2$, so $q = -3$, $r = 2$.

> [!question]- Q3. Disprove: "every odd number is prime".
> **Answer.** Counterexample: $9 = 2 \cdot 4 + 1$ is odd, and $9 = 3 \cdot 3$ is composite.

> [!question]- Q4. Prove: the square of an odd number is odd.
> **Answer.** Let $x = 2k + 1$ for an integer $k$. Then $x^2 = 4k^2 + 4k + 1 = 2(2k^2 + 2k) + 1$, and $2k^2 + 2k$ is an integer, so $x^2$ is odd.

> [!question]- Q5. Prove: $n$ is even iff $2 \mid n$.
> **Answer.** Both say there is an integer $k$ with $n = 2k$ (definition of even; definition of divisibility with $a = 2$), so each direction is immediate.

> [!question]- Q6. Does $0 \mid 0$? Does $5 \mid 0$?
> **Answer.** $5 \mid 0$ since $0 = 5 \cdot 0$; every nonzero integer divides $0$. The slide's definition does not exclude $a = 0$, so under it $0 \mid 0$ as well ($0 = 0 \cdot k$). Rosen's definition requires $a \neq 0$, so state which convention you use if it ever matters.

> [!question]- Q7. Why is $k = 19$ a valid choice in the $x^2 \ge 19x$ problem but $k = 10$ is not?
> **Answer.** For $k = 10$ the claim must hold for $x = 15$, but $225 < 285$. For $k = 19$, every $x \ge 19$ gives $x^2 \ge 19x$.

## Sources

- CS 810-B L04 Proof Techniques slides ("more and less direct"), Fall 2026, plain, in-class marked and short versions; slides 4 to 18, and the in-class proof notes for slide 14.
- CS 810-B L05 slide 4 (divisibility review); practice midterm question 1 (divisibility proof and rubric); L12 midterm review (scope).
- Rosen §1.7, §1.8, §4.1 (Theorem 2 and its remark; Definition 2), §4.3.
- [Euclid's Elements, D. Joyce edition](https://mathcs.clarku.edu/~djoyce/java/elements/elements.html); [MacTutor: Euclid](https://mathshistory.st-andrews.ac.uk/Biographies/Euclid/).

## Related

- [[Proof by Example and Counterexample]] · [[Even and Odd Integers]] · [[Divisibility]] · [[Division Algorithm]] · [[Primes and Prime Factorization]] · [[Direct Proof]]
- Previous: [[L03 Introduction to Proofs]] · Next: [[L05 Indirect Proofs]]
- Practice: [[HW3 Walkthrough]] · [[Exam Question Bank]] · [[Proof Techniques Toolkit]] · [[Misconception Catalog]]
