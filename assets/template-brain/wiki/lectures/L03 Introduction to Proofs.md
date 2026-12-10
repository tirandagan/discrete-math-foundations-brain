---
type: "lecture"
title: "L03 Introduction to Proofs"
domain: "Logic, proofs and foundational discrete mathematics (Stevens CS 810-B, Rosen 8th ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
module: 2
lecture: 3
rosen: "1.6, 1.7, 1.8"
tags:
  - "domain/logic-proofs-and-foundational-discrete-mathematics-at-the-gradua"
  - "type/lecture"
  - "confidence/evidence-based"
  - "module/2"
  - "topic/direct-proof"
confidence: "evidence-based"
related:
  - "[[Direct Proof]]"
  - "[[Even and Odd Integers]]"
  - "[[Proof by Example and Counterexample]]"
  - "[[Logical Inference]]"
  - "[[L02 Predicate Logic and Inference]]"
  - "[[L04 Proof Techniques and Divisibility]]"
  - "[[Proof Techniques Toolkit]]"
source_urls:
  - "https://www.mheducation.com/highered/product/discrete-mathematics-applications-rosen/M9781259676512.html"
  - "https://mathcs.clarku.edu/~djoyce/java/elements/elements.html"
  - "https://mathshistory.st-andrews.ac.uk/Biographies/Euclid/"
---

# L03 Introduction to Proofs

**A proof is a logical derivation written in sentences: the same chain of justified steps as in L02, with definitions doing the work that premises did.** The slides call proof writing "the single most important skill you will learn this semester", and this lecture lays the foundation: what makes an argument count as a proof, the direct method for claims of the form $P \to Q$, the word "arbitrary" that lets a finite argument cover infinitely many cases, and a set of stock phrases that make proofs easier to write and to grade.

> [!abstract] At a glance
> - A proof must be **valid** (every step is a premise, an inference, algebra, a definition or a theorem), **clear** (premises stated first, each step traceable) and **precise** (no "probably"); the best proofs are also **elegant** (slide 7).
> - **Direct proof** of $P \to Q$: assume $P$, derive $Q$ (slide 8).
> - **Universal claims** need an *arbitrary* element; one numeric example only proves an existential (slides 10 to 12).
> - **Definition-driven proofs**: unpack "even" and "odd" into "there exists an integer $k$ with...", do algebra, repack (slides 12, 16).
> - A seven-step process for *finding* a proof, and stock phrases for *writing* it (slides 9, 13).
> - Rosen §1.7 and 1.8. Builds on: [[L02 Predicate Logic and Inference]]. Unlocks: [[L04 Proof Techniques and Divisibility]], [[L05 Indirect Proofs]], [[L08 Mathematical Induction]].

## The story

Mathematics has been written as definitions, assumptions and proofs at least since **Euclid's** *Elements*, compiled in Alexandria around 300 BCE ([MacTutor: Euclid](https://mathshistory.st-andrews.ac.uk/Biographies/Euclid/)). Each proposition in the *Elements* is justified only by definitions, postulates and earlier propositions, the same rule this course states as "you may use anything proven in class or on a homework" ([Euclid's Elements, D. Joyce edition](https://mathcs.clarku.edu/~djoyce/java/elements/elements.html)). Books VII to IX of the *Elements* even treat the material of the next two lectures: even and odd numbers, divisibility and primes.

The L03 deck's subtitle calls proof "a foolproof engine for truth". The engine is the inference rules of [[Logical Inference]]; the fuel is definitions.

## Picture it

![[L03-proof-anatomy.svg]]
*Notice: the conclusion is written at the bottom of the page before anything else. Forward reasoning unpacks the definitions of the premises, backward reasoning asks what would be enough for the goal, and the proof is done when the two meet at "$j + k + 1$ is an integer".*

![[L03-arbitrary-vs-example.svg]]
*Notice: the left column picks $x = 1, y = 2$ and can only end with existential generalization, so it proves "some pair works". The right column says "let $x$ and $y$ be arbitrary" and ends with universal generalization, which is what the claim needs.*

## Core ideas

### What counts as a proof

> [!definition] Proof (slide 7)
> A **proof** is a convincing mathematical argument for the truth of a claim. Every statement in it must be a premise, a logical inference, an algebraic manipulation, or a definition or theorem. You may use anything proven in class or on a homework.

"Clear" has a practical meaning for grading: state your assumptions at the start, and make each sentence either follow from the previous one or say what it follows from ("by the definition of odd", "since $k$ is an integer").

### Direct proof

> [!definition] Direct proof (slide 8; Rosen §1.7)
> To prove $P \to Q$ directly, **assume $P$** and derive **$Q$** through a chain of valid steps.

> [!example] If $m$ and $n$ are positive integers, then $mn$ is positive (slide 8)
> *Proof.* Since $m$ and $n$ are positive, $m > 0$ and $n > 0$. By the definition of multiplication, $mn = n + n + \cdots + n$ ($m$ terms). Each term exceeds $0$, so the sum exceeds $0 + 0 + \cdots + 0 = 0$. Hence $mn > 0$. $\blacksquare$

Direct proofs are easy to follow and need no setup; their weakness is that some true statements resist them, which motivates [[L05 Indirect Proofs]].

### Universal claims need "arbitrary"

Most theorems are universal: "for every odd $x$ and $y$...". By universal generalization (see [[L02 Predicate Logic and Inference]]) we must establish the claim for *every* value, usually infinitely many, yet the proof must be finite. The trick: argue about one element about which you assume nothing except the hypothesis. If the argument never used anything special about it, it works for all of them.

> [!warning] The bad proof (slides 10 and 11)
> Claim: if $x \le y$ are real, then $x \le \frac{x+y}{2} \le y$. "Proof": let $x = 1$, $y = 2$; then $\frac{x+y}{2} = 1.5$ and $1 \le 1.5 \le 2$. Written as a derivation, the last available step is **existential generalization**: it shows $\exists x\,\exists y\,(x \le \frac{x+y}{2} \le y)$, which is not the claim.

> [!example] The good proof (slides 14 and 15)
> *Proof.* We prove the claim directly. Let $x$ and $y$ be arbitrary real numbers with $x \le y$. Adding $x$ to both sides gives $2x \le x + y$; dividing by $2$ gives $x \le \frac{x+y}{2}$. Similarly, adding $y$ to both sides of $x \le y$ gives $x + y \le 2y$, so $\frac{x+y}{2} \le y$. $\blacksquare$

### Definition-driven proofs: even and odd

> [!definition] Even, odd, closure (slide 16; Rosen §1.7)
> An integer $x$ is **even** if there exists an integer $k$ with $x = 2k$. It is **odd** if there exists an integer $k$ with $x = 2k + 1$. **Closure of the integers**: sums, differences and products of integers are integers.

These definitions are existential statements, so every proof about parity has the same three moves: **unpack** (existential instantiation: name the $k$), **compute**, **repack** (existential generalization: exhibit the new integer). Details in [[Even and Odd Integers]].

> [!example] The sum of two odd numbers is even (slide 12)
> *Proof.* Let $x$ and $y$ be arbitrary odd numbers. By the definition of odd, there exist integers $j$ and $k$ such that $x = 2j + 1$ and $y = 2k + 1$. Then
> $$x + y = (2j + 1) + (2k + 1) = 2(j + k + 1).$$
> Since $j$ and $k$ are integers, $j + k + 1$ is an integer. Thus there exists an integer $z$, namely $z = j + k + 1$, such that $x + y = 2z$, so $x + y$ is even. $\blacksquare$

Note the two different letters $j$ and $k$: $x$ and $y$ are different numbers, so their witnesses must be named separately (the fresh-constant rule from L02, in prose).

> [!example] The square of an even number is even (slide 16 and the in-class proof)
> *Proof.* Suppose $x$ is even. By the definition of even numbers, there exists an integer $k$ such that $x = 2k$. Then $x^2 = (2k)^2 = 4k^2 = 2(2k^2)$. Since $k$ is an integer, $2k^2$ is an integer. So there is an integer $j$ with $x^2 = 2j$, namely $j = 2k^2$, and $x^2$ is even by definition. $\blacksquare$

The other three exercises on slide 16 (square of an odd number is odd; $n$ even implies $mn$ even; $n$ odd implies $3n + 1$ even) are worked in [[L04 Proof Techniques and Divisibility]].

### How to find a proof, and how to write it

> [!tip] The seven-step process (slide 9)
> 1. Write out the premises. 2. Write out relevant definitions and theorems. 3. Write the conclusion (at the bottom of the page). 4. Reason forward from the premises. 5. Reason backward from the conclusion: what would make it true? 6. Repeat 4 and 5 until the two sides meet. 7. Write the proof from start to finish, dropping dead ends.

> [!tip] Stock phrases (slide 13)
> **Opening**: "We prove [the claim] by [strategy]." "Suppose that..." "Let $x$ be an arbitrary [thing] such that..." "Consider..." **Middle**: "By the definition of..., ..." "Since..., ..." "Without loss of generality, let..." **Closing**: "Thus / therefore, [the claim]." The repack sentence "there exists an integer $z$, namely $z = \ldots$, such that..." is the instructor's signature move.

## How it is tested

- **HW3** (choose 4 of 7) is the first homework of written proofs: parity, divisibility, and the Division Algorithm. See [[HW3 Walkthrough]].
- **Midterm question 2** is a non-induction proof scored as **proof idea** points plus **fully correct** points (practice midterm: 10 + 10 for a divisibility proof, 15 + 10 for a closure proof). The idea points reward the right unpack, compute, repack plan even if the algebra slips. See [[Practice Midterm Walkthrough]] and [[Exam Question Bank]].
- A proof that substitutes numbers for a universal claim earns no "fully correct" credit, however neat the arithmetic.

## Common mistakes

> [!warning] Common mistake: proving a universal claim with an example
> Picking $x = 3, y = 5$ proves only that some pair works. Use "let $x$ and $y$ be arbitrary".

> [!warning] Common mistake: one letter for two witnesses
> Writing $x = 2k + 1$ and $y = 2k + 1$ silently assumes $x = y$. Use $j$ and $k$.

> [!warning] Common mistake: forgetting to say the witness is an integer
> "$x + y = 2(j + k + 1)$, so it is even" skips the step that makes it a proof: $j + k + 1$ is an integer by closure.

> [!warning] Common mistake: starting from the conclusion
> Backward reasoning is for scratch work. The written proof must start at the premises; a chain that begins with what you want to show proves nothing unless every step reverses.

> [!warning] Common mistake: vague words
> "Probably", "it looks like", "clearly works for big numbers" are not steps. Precision is one of the three requirements.

See [[Misconception Catalog]] for more.

## Self-check

> [!question]- Q1. What three properties must every proof have, according to the course?
> **Answer.** Valid, clear and precise. (Elegant is desirable, not required.)

> [!question]- Q2. Which inference rule does "let $x$ be arbitrary" set up, and which rule does a specific example lead to?
> **Answer.** Arbitrary leads to universal generalization; a specific example leads only to existential generalization.

> [!question]- Q3. Prove: the difference of two even numbers is even.
> **Answer.** Let $x, y$ be arbitrary even numbers, so $x = 2j$ and $y = 2k$ for integers $j, k$. Then $x - y = 2(j - k)$, and $j - k$ is an integer by closure. So there exists an integer $m$, namely $m = j - k$, with $x - y = 2m$; hence $x - y$ is even.

> [!question]- Q4. Prove: if $n$ is odd, then $n + 1$ is even.
> **Answer.** Let $n$ be an arbitrary odd number, so $n = 2k + 1$ for some integer $k$. Then $n + 1 = 2k + 2 = 2(k + 1)$, and $k + 1$ is an integer, so $n + 1$ is even (L04 slide 13).

> [!question]- Q5. In a direct proof of $P \to Q$, what may you assume and what must you show?
> **Answer.** Assume $P$; show $Q$. You may also use definitions, algebra and anything already proven in class or homework.

> [!question]- Q6. Is "$x^2 \ge 0$ for $x = -3, 0, 4$, so for all reals" a proof?
> **Answer.** No. Universal generalization needs an argument for an arbitrary real, for instance by cases on the sign of $x$.

## Sources

- CS 810-B L03 Mathematical Proof slides ("a foolproof engine for truth"), Fall 2026, plain, in-class marked and short versions; slides 4 to 16; in-class proof notes for slide 16.
- CS 810-B L02 short deck (proof definition and direct-proof slides) and L04 slides 4 to 6 (review and proof advice).
- Rosen §1.6 (universal generalization), §1.7, §1.8.
- [MacTutor: Euclid](https://mathshistory.st-andrews.ac.uk/Biographies/Euclid/); [Euclid's Elements, D. Joyce edition](https://mathcs.clarku.edu/~djoyce/java/elements/elements.html).

## Related

- [[Direct Proof]] · [[Even and Odd Integers]] · [[Proof by Example and Counterexample]] · [[Logical Inference]]
- Previous: [[L02 Predicate Logic and Inference]] · Next: [[L04 Proof Techniques and Divisibility]]
- Practice: [[HW3 Walkthrough]] · [[Exam Question Bank]] · [[Proof Techniques Toolkit]] · [[Misconception Catalog]]
