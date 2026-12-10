---
type: "concept"
title: "Proof by Contrapositive"
domain: "Logic, proofs and foundational discrete mathematics (Stevens CS 810-B, Rosen 8th ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
module: 2
rosen: "1.7"
tags:
  - "domain/logic-proofs-and-foundational-discrete-mathematics-at-the-gradua"
  - "type/concept"
  - "confidence/evidence-based"
  - "module/2"
  - "topic/proof-techniques"
confidence: "evidence-based"
related:
  - "[[Indirect Proof]]"
  - "[[Conditional Statements]]"
  - "[[Proof by Contradiction]]"
  - "[[Direct Proof]]"
  - "[[L05 Indirect Proofs]]"
  - "[[Proof Techniques Toolkit]]"
source_urls:
  - "https://www.mheducation.com/highered/product/discrete-mathematics-applications-rosen/M9781259676512.html"
---

# Proof by Contrapositive

**To prove $P \to Q$ by contrapositive, give a direct proof of the equivalent statement $\neg Q \to \neg P$: assume the conclusion is false and show the hypothesis must be false.** It is the tool of choice when the negated conclusion hands you something concrete to compute with and the original hypothesis does not.

> [!definition] Proof by contrapositive (L05 slide 13)
> Since $P \to Q \equiv \neg Q \to \neg P$ (see [[Conditional Statements]]), a direct proof of $\neg Q \to \neg P$ proves $P \to Q$. Structure: *Suppose $\neg Q$. ... Therefore $\neg P$.*

## Intuition

Some hypotheses are weak. "$x + y \ge 2$" says nothing about $x$ or $y$ individually, so a direct proof of "then $x \ge 1$ or $y \ge 1$" has no handle. Flip it: the negated conclusion "$x < 1$ and $y < 1$" gives two usable inequalities, and adding them finishes in one line. Likewise, a negative hypothesis such as $3 \nmid n$ is awkward, but the negated conclusion $3 \mid n$ gives $n = 3k$. The slides list the advantages: logically equivalent to a direct proof, and it lets you "work backwards".

Negating the conclusion correctly is half the work: use [[De Morgan's Laws]] ("$x \ge 1$ or $y \ge 1$" negates to "$x < 1$ and $y < 1$").

## Picture

![[L05-proof-strategy-tree.svg]]
*Notice: contrapositive is the branch to take when the conclusion's negation is concrete (an equation, a divisibility fact) and the hypothesis is not.*

## Worked examples

> [!example] If $x + y \ge 2$ then $x \ge 1$ or $y \ge 1$ (L05 slide 13)
> *Proof.* We prove the contrapositive: if $x < 1$ and $y < 1$, then $x + y < 2$. Let $x, y$ be arbitrary reals with $x < 1$ and $y < 1$. Adding the inequalities, $x + y < 1 + 1 = 2$. So the contrapositive holds, and therefore so does the claim. $\square$

> [!example] If $n^2$ has remainder 1 when divided by 3, then $3 \nmid n$ (L05 slides 14 and 15)
> *Proof.* We prove the contrapositive: if $3 \mid n$, then $n^2$ does not have remainder 1 when divided by 3. Let $n$ be an integer with $3 \mid n$. By the definition of divisibility, $n = 3k$ for some integer $k$. Then $n^2 = 9k^2 = 3(3k^2) + 0$. Since $3k^2$ is an integer, $3 \mid n^2$, and by uniqueness in the [[Division Algorithm]] the remainder of $n^2$ on division by 3 is $0$, not $1$. $\square$

> [!example] HW3 problem 6 shape: if $x + y$ is odd, then $x$ or $y$ is odd
> Contrapositive: if $x$ and $y$ are both even, then $x + y$ is even. That is a two-line direct proof with $x = 2j$, $y = 2k$ (keep the letters distinct). Write-up: [[HW3 Walkthrough]].

## Non-example

Proving $Q \to P$ (the converse) or $\neg P \to \neg Q$ (the inverse) does **not** prove $P \to Q$. For instance, "if $n$ is even then $n^2$ is even" does not follow from proving "if $n^2$ is even then $n$ is even", although both happen to be true.

## Proof template

```text
Claim: if P, then Q.
Proof. We prove the claim by contrapositive; i.e., if ¬Q, then ¬P.
       Let ____ be arbitrary such that ¬Q [state it concretely].
       By the definition of ____, ...
       ... [direct reasoning] ...
       Therefore ¬P, which proves the contrapositive and hence the claim.  □
```

## Common mistakes

> [!warning] Common mistake
> - Negating the conclusion wrongly (forgetting to swap "or" to "and").
> - Announcing contrapositive but then assuming $P$ as well, which turns it into a contradiction proof; that is legal but say so.
> - Ending at $\neg P$ without the closing sentence that links back to the original claim.
> - Proving the converse by accident.

## Where it appears

- [[L05 Indirect Proofs]] slides 13 to 15 (and the short-deck exercise: primes $p > 3$ leave remainder 1 or 5 on division by 6, see [[Primes and Prime Factorization]]).
- Transposition ("taking the contrapositive") is an inference rule in [[L02 Predicate Logic and Inference]].
- HW3 problem 6 ([[HW3 Walkthrough]]); later, one-to-one function proofs in [[L07 Functions and Cardinality]] often use it.

> [!exam] On the exam
> When the claim has a negative hypothesis ($3 \nmid n$, "not prime") or an "or" conclusion, contrapositive is usually the shortest correct route, which earns the "proof idea" points. State "We prove the contrapositive" explicitly ([[Exam Question Bank]], [[Proof Techniques Toolkit]]).

## Sources

- CS 810-B L05 Indirect Proofs slides, Fall 2026, plain, marked and short versions (slides 13 to 15; short-deck exercise 2).
- Rosen §1.7 (proof by contraposition).

## Related

- [[Indirect Proof]] · [[Conditional Statements]] · [[Proof by Contradiction]] · [[Direct Proof]] · [[De Morgan's Laws]]
- [[L05 Indirect Proofs]] · [[Proof Techniques Toolkit]] · [[HW3 Walkthrough]] · [[Misconception Catalog]]
