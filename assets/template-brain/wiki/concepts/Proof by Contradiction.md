---
type: "concept"
title: "Proof by Contradiction"
domain: "Logic, proofs and foundational discrete mathematics (Stevens CS 810-B, Rosen 8th ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
module: 2
rosen: "1.7, 1.8, 4.3"
tags:
  - "domain/logic-proofs-and-foundational-discrete-mathematics-at-the-gradua"
  - "type/concept"
  - "confidence/evidence-based"
  - "module/2"
  - "topic/proof-techniques"
confidence: "evidence-based"
related:
  - "[[Indirect Proof]]"
  - "[[Proof by Contrapositive]]"
  - "[[Division Algorithm]]"
  - "[[Primes and Prime Factorization]]"
  - "[[Diagonalization]]"
  - "[[L05 Indirect Proofs]]"
source_urls:
  - "https://www.mheducation.com/highered/product/discrete-mathematics-applications-rosen/M9781259676512.html"
  - "https://mathshistory.st-andrews.ac.uk/Biographies/Cantor/"
  - "https://mathcs.clarku.edu/~djoyce/java/elements/elements.html"
---

# Proof by Contradiction

**To prove a claim by contradiction, assume it is false, reason forward as in a direct proof, and derive something impossible (a statement and its negation); the assumption must then be wrong, so the claim is true.** It is the natural way to prove that something does **not** exist or is **unique**.

> [!definition] Proof by contradiction (L05 slide 16)
> To prove $S$: assume $\neg S$ and derive a contradiction $R \land \neg R$. Since $\neg S \to (R \land \neg R)$ can only be true when $\neg S$ is false, $S$ holds. For $S = (P \to Q)$, the assumption is $\neg(P \to Q) \equiv P \land \neg Q$: assume the hypothesis **and** the negated conclusion. The symbol $\Rightarrow\Leftarrow$ marks the contradiction.

## Intuition

You cannot point at "no even prime above 2", but you can imagine one and watch it fall apart. The slides note the method's strengths: it can show something does not exist, and it is useful when you do not yet know whether the claim is true (if no contradiction appears, you may find a counterexample instead). The costs: direct and contrapositive proofs are usually simpler, and contradiction proofs can be harder to read.

Compared with [[Proof by Contrapositive]]: contrapositive assumes only $\neg Q$ and must reach the specific target $\neg P$; contradiction assumes $P \land \neg Q$ and may reach **any** impossibility.

## Picture

![[L05-uniqueness-squeeze-anim.svg]]
*Notice: the difference $r - r'$ is trapped strictly between $-d$ and $d$, where the only multiple of $d$ is 0, so two "different" remainders collapse into one: the contradiction.*

## Worked examples

> [!example] No even number greater than 2 is prime (L05 slide 16)
> *Proof.* Suppose, for contradiction, that some even $n > 2$ is prime. Since $n$ is even, $n = 2k$ for an integer $k$; since $n > 2$, $k > 1$. Then $n$ is a product of two integers greater than 1, so $n$ is composite. But no integer greater than 1 is both prime and composite. $\Rightarrow\Leftarrow$ $\square$

> [!example] Uniqueness of quotient and remainder (L05 slide 18)
> *Proof.* We prove the claim by contradiction. Suppose some $a$ and $d > 0$ have two distinct pairs $(q, r)$ and $(q', r')$ with $a = qd + r = q'd + r'$ and $0 \le r, r' < d$. Then $r - r' = d(q' - q)$ is a multiple of $d$, and $-d < r - r' < d$, so $r - r' = 0$. Then $d(q' - q) = 0$ with $d > 0$, so $q' - q = 0$. Thus $(q, r) = (q', r')$, contradicting distinctness. $\square$ (Details in [[Division Algorithm]].)

> [!example] Infinitely many primes (Euclid; L05 slide 20)
> Assume the primes are exactly $p_1, \dots, p_n$; then $p_1 \cdots p_n + 1$ has a prime factor that divides both it and $p_1 \cdots p_n$, hence divides 1. $\Rightarrow\Leftarrow$ Full proof in [[Primes and Prime Factorization]]; the argument is Proposition 20 of Book IX of Euclid's *Elements* ([D. Joyce edition](https://mathcs.clarku.edu/~djoyce/java/elements/elements.html)).

> [!story] A famous contradiction: Cantor's diagonal argument
> In 1891 Georg Cantor showed that the infinite binary sequences cannot be listed: assume a complete list, then build a sequence that differs from the $n$-th listed sequence in its $n$-th place. It is on no row of the list, contradicting completeness ([MacTutor: Cantor](https://mathshistory.st-andrews.ac.uk/Biographies/Cantor/)). The course returns to this in [[Diagonalization]] and [[L25 Countability and Diagonalization]].

## Non-example

A "contradiction proof" that never uses its assumption is really a direct proof in disguise; rewrite it directly. And reaching a contradiction from **extra** unjustified assumptions proves nothing about the claim.

## Proof template

```text
Claim: S   (often: there is no x with property A; or: the ____ is unique).
Proof. We prove the claim by contradiction. Suppose that ¬S;
       i.e., [state the negation precisely, e.g. "there exist distinct ... such that ..."].
       By the definition of ____, ...
       ... [direct reasoning] ...
       Thus R. But we also know ¬R [say why]. ⇒⇐
       Therefore our assumption was false, and S holds.  □
```

## Common mistakes

> [!warning] Common mistake
> - Negating the claim wrongly, especially "unique" (negation: there exist **two different** objects with the property) or "for all" (negation: there exists one).
> - Never naming the contradiction; write the two clashing statements and $\Rightarrow\Leftarrow$.
> - Using contradiction where a direct or contrapositive proof is shorter; graders reward clarity.
> - Concluding $q - q' = 0$ from $d(q - q') = 0$ without $d \neq 0$.

## Where it appears

- [[L05 Indirect Proofs]] slides 16 to 20, plus the short-deck exercise "the smallest factor greater than 1 of a composite number is prime".
- HW3 problem 5 (no integer is both odd and even, hint: use DA uniqueness), see [[HW3 Walkthrough]] and [[Even and Odd Integers]].
- Later: the pumping-lemma argument in [[Pumping Lemma]] and diagonal proofs in [[Diagonalization]] are contradiction proofs.

> [!exam] On the exam
> Non-existence and uniqueness claims on the non-induction proof question call for contradiction. Open with "Suppose, for contradiction, ..." and state the negation precisely; that sentence alone often carries the proof-idea credit ([[Exam Question Bank]], [[Proof Techniques Toolkit]]).

## Sources

- CS 810-B L05 Indirect Proofs slides, Fall 2026, plain, in-class marked and short versions (slides 16 to 20).
- Rosen §1.7 (proof by contradiction), §4.3 (infinitude of primes); Cantor's 1891 diagonal paper, via the MacTutor biography linked above.

## Related

- [[Indirect Proof]] · [[Proof by Contrapositive]] · [[Division Algorithm]] · [[Primes and Prime Factorization]] · [[Diagonalization]]
- [[L05 Indirect Proofs]] · [[L25 Countability and Diagonalization]] · [[Proof Techniques Toolkit]] · [[HW3 Walkthrough]]
