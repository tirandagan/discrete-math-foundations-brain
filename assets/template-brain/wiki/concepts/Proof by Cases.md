---
type: "concept"
title: "Proof by Cases"
domain: "Logic, proofs and foundational discrete mathematics (Stevens CS 810-B, Rosen 8th ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
module: 2
rosen: "1.8"
tags:
  - "domain/logic-proofs-and-foundational-discrete-mathematics-at-the-gradua"
  - "type/concept"
  - "confidence/evidence-based"
  - "module/2"
  - "topic/proof-techniques"
confidence: "evidence-based"
related:
  - "[[Division Algorithm]]"
  - "[[Direct Proof]]"
  - "[[Proof by Contrapositive]]"
  - "[[L05 Indirect Proofs]]"
  - "[[HW3 Walkthrough]]"
  - "[[Proof Techniques Toolkit]]"
source_urls:
  - "https://www.mheducation.com/highered/product/discrete-mathematics-applications-rosen/M9781259676512.html"
---

# Proof by Cases

**A proof by cases splits the situation into a list of possibilities that together cover everything, proves the claim separately in each, and concludes it holds in every case.** Use it when no single argument works for all inputs but each "kind" of input is easy.

> [!definition] Proof by cases (L05 slide 7)
> If $P_1 \lor P_2 \lor \dots \lor P_n$ is true (the cases are **exhaustive**) and $P_i \to Q$ for each $i$, then $Q$. Logically: $\big[(P_1 \lor \dots \lor P_n) \land (P_1 \to Q) \land \dots \land (P_n \to Q)\big] \to Q$ is a tautology.

## Intuition

The two standard sources of exhaustive case lists in this course:
- **Trichotomy principle:** for any reals $x, y$, exactly one of $x < y$, $x = y$, $x > y$ holds.
- **The [[Division Algorithm]]:** dividing by $d$ leaves exactly one remainder $r \in \{0, 1, \dots, d - 1\}$, so "$n = dq + r$" splits every integer into $d$ cases (parity is the case $d = 2$).

The slides' trade-off: cases make big problems easier, but it is easy to forget a special case, and proofs get longer.

## Picture

![[L05-proof-strategy-tree.svg]]
*Notice: cases is the branch for claims whose behaviour depends on the input's type (sign, parity, remainder); each leaf needs its own small direct argument.*

```mermaid
flowchart LR
    A["3 ∤ n"] --> B["DA: r ∈ {0, 1, 2}"]
    B --> C["r = 0: excluded by 3 ∤ n"]
    B --> D["r = 1: n² = 3(3q² + 2q) + 1"]
    B --> E["r = 2: n² = 3(3q² + 4q + 1) + 1"]
    D --> F["remainder 1"]
    E --> F
```
*Notice: the hypothesis kills one case before any algebra, and the two surviving cases converge on the same conclusion.*

## Worked examples

> [!example] If $x \neq y$ then $|x - y| > 0$ (L05 slide 7)
> *Proof.* Let $x, y$ be arbitrary reals with $x \ne y$. By trichotomy, $x > y$ or $x < y$.
> (Case 1: $x > y$.) Then $x - y > 0$, so $|x - y| = x - y > 0$.
> (Case 2: $x < y$.) Then $x - y < 0$, so $|x - y| = -(x - y) > 0$.
> In either case $|x - y| > 0$. $\square$

> [!example] If $3 \nmid n$, then $n^2$ has remainder 1 when divided by 3 (L05 slides 8 and 9)
> *Proof.* Let $n$ be an arbitrary integer with $3 \nmid n$. By the Division Algorithm, $n = 3q + r$ with $0 \le r < 3$, so $r \in \{0, 1, 2\}$; since $3 \nmid n$, $r \neq 0$.
> (Case 1: $r = 1$.) $n^2 = (3q + 1)^2 = 9q^2 + 6q + 1 = 3(3q^2 + 2q) + 1$. Since $3q^2 + 2q$ is an integer, the remainder is 1.
> (Case 2: $r = 2$.) $n^2 = (3q + 2)^2 = 9q^2 + 12q + 4 = 3(3q^2 + 4q + 1) + 1$. Since $3q^2 + 4q + 1$ is an integer, the remainder is 1.
> So in every case $n^2$ leaves remainder 1. $\square$

> [!example] Review example (L05 short deck): if $x \neq 0$ then $x^2 > 0$
> Case $x > 0$: positive times positive is positive. Case $x < 0$: negative times negative is positive. Trichotomy plus $x \ne 0$ makes these exhaustive.

## Non-example

Checking $n = 1, 2, 4, 5$ is not a proof by cases; those are examples. Each case must cover an **infinite family** described symbolically ($n = 3q + 1$ for arbitrary $q$). Also, cases "$x > 0$" and "$x < 0$" are not exhaustive unless $x = 0$ has been excluded or handled.

## Proof template

```text
Claim: for all x [with property A], Q(x).
Proof. Let x be arbitrary [with property A].
       By [trichotomy / the Division Algorithm / parity], x falls into one of: C1, C2, ..., Ck.
       [Explain why any excluded case is impossible.]
       (Case 1: C1.) ... so Q(x).
       (Case 2: C2.) ... so Q(x).
       ...
       In every case Q(x) holds. Since x was arbitrary, the claim holds.  □
```

## Common mistakes

> [!warning] Common mistake
> - Missing a case (zero, equality, a remainder value) or using overlapping cases without noticing.
> - Not justifying why the case list is exhaustive (cite trichotomy or the DA).
> - Reusing one case's witness letter in the next case without restating it.
> - Ending without "in every case": the conclusion must be drawn once, after all cases.

## Where it appears

- [[L05 Indirect Proofs]] slides 7 to 9; mentioned in the L03 and L04 short decks.
- HW3 problems 3 and 7 (problem 7 hints at trichotomy for distinct positive integers), see [[HW3 Walkthrough]].
- Cases on parity or remainders show up again in induction proofs ([[Mathematical Induction]]) and in iff proofs ([[Proving If and Only If]]).

> [!exam] On the exam
> When a remainder or sign matters, name the source of your cases in the first lines: "By the Division Algorithm, $r$ is 0, 1 or 2." That sentence earns proof-idea credit; each case done carefully earns the fully-correct credit ([[Exam Question Bank]], [[Proof Techniques Toolkit]]).

## Sources

- CS 810-B L05 Indirect Proofs slides, Fall 2026, plain, in-class marked and short versions (slides 7 to 9, short-deck review slide); L03 and L04 short decks.
- Rosen §1.8 (exhaustive proof and proof by cases).

## Related

- [[Division Algorithm]] · [[Direct Proof]] · [[Proof by Contrapositive]] · [[Proving If and Only If]] · [[Even and Odd Integers]]
- [[L05 Indirect Proofs]] · [[HW3 Walkthrough]] · [[Proof Techniques Toolkit]]
