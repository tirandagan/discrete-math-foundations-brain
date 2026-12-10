---
type: "concept"
title: "Indirect Proof"
domain: "Logic, proofs and foundational discrete mathematics (Stevens CS 810-B, Rosen 8th ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
module: 2
rosen: "1.7, 1.8"
tags:
  - "domain/logic-proofs-and-foundational-discrete-mathematics-at-the-gradua"
  - "type/concept"
  - "confidence/evidence-based"
  - "module/2"
  - "topic/indirect-proof"
confidence: "evidence-based"
related:
  - "[[L05 Indirect Proofs]]"
  - "[[Proof by Contrapositive]]"
  - "[[Proof by Contradiction]]"
  - "[[Proof by Cases]]"
  - "[[Proving If and Only If]]"
  - "[[Diagonalization]]"
source_urls:
  - "https://www.mheducation.com/highered/product/discrete-mathematics-applications-rosen/M9781259676512.html"
  - "https://mathshistory.st-andrews.ac.uk/Biographies/Cantor/"
  - "https://mathcs.clarku.edu/~djoyce/java/elements/elements.html"
---

# Indirect Proof

**An indirect proof establishes a claim without marching straight from its hypothesis to its conclusion: either by proving an equivalent statement (the contrapositive) or by showing that the claim's negation leads to an impossibility (contradiction).** The L05 deck's subtitle, "slipping in the back door", is exactly right: when the front door ([[Direct Proof]]) is locked, these are the other entrances.

> [!definition] The two indirect methods (CS 810-B L05 slides 13 and 16; Rosen §1.7)
> - **Contrapositive**: to prove $P \to Q$, prove $\neg Q \to \neg P$ directly. Valid because $P \to Q \equiv \neg Q \to \neg P$.
> - **Contradiction**: to prove $S$, assume $\neg S$ and derive some $R \wedge \neg R$ ($\Rightarrow\Leftarrow$). Valid because $\neg S \to \text{False}$ forces $S$.
>
> L05 teaches them together with two structural techniques that combine with any method: [[Proof by Cases]] and [[Proving If and Only If]].

## Intuition

The contrapositive changes *which* facts you get to start from: instead of a weak hypothesis like "$x + y \ge 2$", you start from the negated conclusion "$x < 1$ and $y < 1$", which is much easier to use. Contradiction gives you *extra* facts for free: you assume both the hypothesis and the negated conclusion, and you win as soon as anything breaks. That makes it the natural tool for claims that something does not exist or is unique, where there is no object to compute with directly.

## Picture

![[L05-proof-strategy-tree.svg]]
*Notice: the tree branches on the logical shape of the claim, not on the topic. "No such $x$" and "unique" lead to contradiction; a negated or "or" conclusion leads to the contrapositive.*

## Route map

| Claim looks like | Technique | Course example |
|---|---|---|
| $P \to Q$ with a negative or "or" conclusion | [[Proof by Contrapositive]] | $x + y \ge 2 \Rightarrow x \ge 1 \vee y \ge 1$; $n^2 \equiv 1 \pmod 3 \Rightarrow 3 \nmid n$ |
| "there is no...", "unique", "infinitely many" | [[Proof by Contradiction]] | no even prime $> 2$; Division Algorithm uniqueness; infinitely many primes |
| hypothesis splits into finitely many situations | [[Proof by Cases]] | $3 \nmid n \Rightarrow n^2$ has remainder $1$ |
| $P \leftrightarrow Q$ | [[Proving If and Only If]] | composite iff not prime |

## Worked example

> [!example] Contrapositive (L05 slide 13)
> *Claim.* If $x$ and $y$ are reals with $x + y \ge 2$, then $x \ge 1$ or $y \ge 1$.
> *Proof.* We prove the contrapositive: if $x < 1$ and $y < 1$, then $x + y < 2$. Suppose $x < 1$ and $y < 1$. Adding, $x + y < 1 + 1 = 2$. $\blacksquare$

> [!example] Contradiction (L05 slide 16)
> *Claim.* No even number greater than $2$ is prime.
> *Proof.* Suppose some even $n > 2$ is prime. Then $n = 2k$ for an integer $k > 1$, so $n$ is a product of two integers greater than $1$ and is composite. But no number is both prime and composite. $\Rightarrow\Leftarrow$ $\blacksquare$

> [!story] The most famous proof by contradiction in this course
> Georg Cantor's diagonal argument (1891) supposes that all infinite binary sequences can be listed, then builds a sequence that differs from the $n$-th listed sequence in its $n$-th entry. That sequence is not on the list, contradicting completeness, so the set is uncountable ([MacTutor: Cantor](https://mathshistory.st-andrews.ac.uk/Biographies/Cantor/)). You will meet it in [[L25 Countability and Diagonalization]] and [[Diagonalization]], and its descendant, the undecidability of the halting problem, in [[L26 Computability and Reductions]].

## Non-example

Assuming $\neg Q$, never using it, and deriving $Q$ from $P$ is a direct proof wearing a contradiction costume. It is not wrong, but write it as a direct proof. Proving $Q \to P$ (the converse) or $\neg P \to \neg Q$ (the inverse) does **not** prove $P \to Q$; see [[Conditional Statements]].

## Proof templates

```text
Contrapositive.
Proof. We prove the contrapositive: if [¬Q], then [¬P].
Suppose [¬Q]. ... (direct argument) ... Therefore [¬P].  ∎

Contradiction.
Proof. We prove the claim by contradiction. Suppose [the claim is false: ¬S].
... (derive consequences) ...
This contradicts [an earlier line / a known fact]. Hence [S].  ∎
```

## Common mistakes

> [!warning] Common mistake: mis-negating the conclusion
> The negation of "$x \ge 1$ or $y \ge 1$" is "$x < 1$ and $y < 1$". Use [[De Morgan's Laws]] and [[Negating Quantified Statements]] carefully.

> [!warning] Common mistake: not announcing the method
> Start with "We prove the contrapositive" or "Suppose, for contradiction, that...". Graders award proof-idea points for a visible plan.

> [!warning] Common mistake: no explicit contradiction
> End by naming the two statements that clash ("this contradicts that $(q, r)$ and $(q', r')$ were distinct").

## Where it appears

- [[L05 Indirect Proofs]] (taught); previewed in the L04 short deck.
- [[HW3 Walkthrough]]: no integer is both odd and even (contradiction), $x + y$ odd implies $x$ or $y$ odd (contrapositive).
- Later: [[L07 Functions and Cardinality]] (one-to-one proofs often go by contrapositive), [[L17 MST Algorithms and Correctness]] (exchange arguments by contradiction), [[L24 Regular Languages and the Pumping Lemma]] (non-regularity by contradiction).

> [!exam] On the exam
> Midterm question 2 (non-induction proof) often rewards choosing the right indirect method; the plan earns the proof-idea points. See [[Proof Techniques Toolkit]] and [[Exam Question Bank]].

## Sources

- CS 810-B L05 Indirect Proofs slides, Fall 2026 (plain, marked and short versions), slides 7 to 20; L04 short deck.
- Rosen §1.7, §1.8.
- [MacTutor: Georg Cantor](https://mathshistory.st-andrews.ac.uk/Biographies/Cantor/); [Euclid's Elements, D. Joyce edition](https://mathcs.clarku.edu/~djoyce/java/elements/elements.html) (Book IX, Proposition 20).
- Canon seed file: `references/canon/005-georg-cantor-uber-eine-elementare-frage-der-mannigfaltigkeitsleh.md`.

## Related

- [[L05 Indirect Proofs]] · [[Proof by Contrapositive]] · [[Proof by Contradiction]] · [[Proof by Cases]] · [[Proving If and Only If]]
- [[Direct Proof]] · [[Diagonalization]] · [[Proof Techniques Toolkit]] · [[Misconception Catalog]]
