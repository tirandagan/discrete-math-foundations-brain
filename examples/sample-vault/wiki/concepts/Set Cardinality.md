---
type: "concept"
title: "Set Cardinality"
domain: "Logic, proofs and foundational discrete mathematics (Stevens CS 810-B, Rosen 8th ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
module: 3
rosen: "2.5"
tags:
  - "domain/logic-proofs-and-foundational-discrete-mathematics-at-the-gradua"
  - "type/concept"
  - "confidence/evidence-based"
  - "module/3"
  - "topic/functions"
confidence: "evidence-based"
related:
  - "[[Bijections and Inverses]]"
  - "[[Countability]]"
  - "[[Sets]]"
  - "[[L07 Functions and Cardinality]]"
  - "[[L25 Countability and Diagonalization]]"
source_urls:
  - "https://www.mheducation.com/highered/product/discrete-mathematics-applications-rosen/M9781259676512.html"
  - "https://mathshistory.st-andrews.ac.uk/Biographies/Cantor/"
---

# Set Cardinality

The **cardinality** $|S|$ of a set is its size, and two sets have the *same* cardinality exactly when there is a bijection between them. This definition works for infinite sets, where it produces surprises such as $|\mathbb{N}| = |\mathbb{Z}|$.

> [!definition] Cardinality (CS 810-B L07, slide 15; Rosen §2.5)
> $|S_1| = |S_2|$ iff there exists a bijection between $S_1$ and $S_2$ (in either direction). For a natural number $n$, $|S| = n$ iff $|S| = |[n]|$, where $[n] = \{1, \dots, n\}$.

## Intuition

Counting a finite set *is* building a bijection with $[n]$: "one, two, three, ..." pairs each element with a number. Cantor's insight ([MacTutor: Cantor](https://mathshistory.st-andrews.ac.uk/Biographies/Cantor/)) was to keep the pairing and drop the counting. For infinite sets a proper subset can be just as large as the whole: the evens are a proper subset of $\mathbb{Z}$, yet $|E| = |\mathbb{Z}|$.

## Picture

![[L07-hilbert-hotel-nZ-anim.svg]]
*Notice: the multiples of 3 look "three times sparser", but every integer still gets its own multiple-of-3 room and every such room is used, so the two sets are the same size.*

## Worked examples

**$|E| = |\mathbb{Z}|$** (L06 slide 30, L08 slide 6). $f : \mathbb{Z} \to E$, $f(x) = 2x$. Onto: $y \in E$ means $y = 2x$, so $f(x) = y$. One-to-one: $2x = 2y \Rightarrow x = y$.

**$|\mathbb{N}| = |\mathbb{Z}|$** (L08 slides 7 to 10). $f(n) = \frac{n+1}{2}$ ($n$ odd), $-\frac n2$ ($n$ even) lists $\mathbb{Z}$ as $0, 1, -1, 2, -2, \dots$
1. Function into $\mathbb{Z}$: $2k \mapsto -k$, $2k + 1 \mapsto k + 1$.
2. Onto, by cases: $y \le 0$ is hit by the even number $-2y$; $y > 0$ by the odd number $2y - 1$.
3. One-to-one, by parity cases: equal parities give $x = y$ by algebra; mixed parities are impossible (odd inputs give outputs $> 0$, even inputs give outputs $\le 0$).

**$|n\mathbb{Z}| = |\mathbb{Z}|$** (HW4 Q8): $f(x) = nx$; see [[Bijections and Inverses]].

**Finite sets with $m$ elements** (L12, Rosen §2.3 #79b): $s_i \mapsto t_i$.

## Non-example (slide 16)

The constant map $f(n) = w$ from $\{1, \dots, 6\}$ to $\{u, v, w, x, y, z\}$ is not a bijection. That does **not** prove $|S_1| \ne |S_2|$; the pairing $1 \mapsto u, \dots, 6 \mapsto z$ shows they are equal. Equal cardinality needs *one* bijection; different cardinality needs a proof that *no* bijection exists, the job of [[Diagonalization]].

## Proof template

```text
Claim: |A| = |B|.
Consider f : A → B defined by f(x) = ____.
(well defined) For each x ∈ A, f(x) ∈ B because ____.
(onto) Let y ∈ B. Then ____, so x = ____ ∈ A has f(x) = y.
(one-to-one) Suppose f(x) = f(x'). Then ____, so x = x'.
Since f is a bijection between A and B, |A| = |B|.
```

## Common mistakes

- Concluding $|A| \ne |B|$ because one particular function fails.
- Reasoning "$A \subset B$, so $|A| < |B|$": false for infinite sets ($E \subset \mathbb{Z}$, $|E| = |\mathbb{Z}|$).
- Skipping the well-definedness check for piecewise formulas.
- Forgetting the final sentence linking the bijection to the cardinality claim.

## Where it appears

- [[L06 Sets]] (slides 27 to 33), [[L07 Functions and Cardinality]], [[L08 Mathematical Induction]] (opening review).
- [[HW4 Walkthrough]] Q8.
- Later: countable versus uncountable sets in [[Countability]] and [[L25 Countability and Diagonalization]]; finite cardinalities are the subject of [[Counting]].

## On the exam

The L12 hub slide lists "set cardinality" under midterm question 4. Expect "prove $|A| = |B|$" with a natural bijection to find. See [[Exam Question Bank]] and [[L12 Midterm Review]].

## Sources

- CS 810-B L06 slides 27 to 33, L07 slides 15 and 16, L08 slides 4 to 10, L12 slides 21, 24 and 25, Fall 2026; HW4 Q8 sample solution.
- Rosen, 8th ed., §2.5 (Cardinality of Sets).
- [MacTutor: Cantor](https://mathshistory.st-andrews.ac.uk/Biographies/Cantor/).

## Related

- [[Bijections and Inverses]] · [[One-to-One and Onto Functions]] · [[Countability]] · [[Diagonalization]] · [[Sets]]
- [[L07 Functions and Cardinality]] · [[L25 Countability and Diagonalization]] · [[HW4 Walkthrough]]
