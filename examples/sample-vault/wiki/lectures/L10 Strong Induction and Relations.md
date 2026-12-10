---
type: "lecture"
title: "L10 Strong Induction and Relations"
domain: "Logic, proofs and foundational discrete mathematics (Stevens CS 810-B, Rosen 8th ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
module: 4
lecture: 10
rosen: "5.2, 4.1, 9.1"
tags:
  - "domain/logic-proofs-and-foundational-discrete-mathematics-at-the-gradua"
  - "type/lecture"
  - "confidence/evidence-based"
  - "module/4"
  - "topic/induction"
  - "topic/relations"
confidence: "evidence-based"
related:
  - "[[Strong Induction]]"
  - "[[Division Algorithm]]"
  - "[[Relations]]"
  - "[[Properties of Relations]]"
  - "[[L09 Strong Induction]]"
  - "[[L11 Equivalence Relations]]"
source_urls:
  - "https://www.mheducation.com/highered/product/discrete-mathematics-applications-rosen/M9781259676512.html"
  - "https://mathcs.clarku.edu/~djoyce/java/elements/elements.html"
  - "https://plato.stanford.edu/entries/set-theory/"
---

# L10 Strong Induction and Relations

**Prove enough consecutive base cases and the inductive step may reach back as far as it likes; and once you see a function as a set of ordered pairs, a relation is just a function with the "exactly one output" rule removed.**

Lecture 10 answers two questions posed on its first slide: how do you write a strong induction proof so that $P(k-1)$ (or $P(k-2)$, ...) is guaranteed to be available, and what is the "real" formal definition of a function? The first half develops strong induction with multiple base cases, proves the existence half of the [[Division Algorithm]] with $d$ base cases, and analyses a stone-splitting game. The second half defines relations as subsets of $S \times S$, recasts functions as special relations, and introduces the four relation properties that L11 builds on.

> [!abstract] At a glance
> - Strong IH: $P(n)$ for all $b \le n \le k$. With one base case, $P(k-1)$ is **not** guaranteed when $k = b$ (slide 10).
> - Prove base cases $b_{\min}, \dots, b_{\max}$ and assume $k \ge b_{\max}$: two base cases give $P(k-1)$, three give $P(k-2)$, and so on (slide 10).
> - Worked: every $n \in \mathbb{N}$ except 1 is $2i + 3j$; the Division Algorithm; splitting $n$ stones always takes $n-1$ turns (slides 11 to 17).
> - A **relation** on $S$ is any $R \subseteq S \times S$; a **function** $D \to C$ is a relation in $D \times C$ where each input has exactly one partner (short deck slide 20).
> - Reflexive, symmetric, antisymmetric, transitive (short deck slide 21).
> - Rosen §5.2, §4.1, §9.1. Builds on: [[L09 Strong Induction]], [[Functions]]. Unlocks: [[L11 Equivalence Relations]], [[Graphs]].

## The story

The Division Algorithm is older than the word "algorithm": Euclid's *Elements* (Book VII) repeatedly subtracts the smaller number from the larger, which is exactly the "subtract $d$ and fall back to a smaller case" idea in today's strong-induction proof ([Euclid's Elements, D. Joyce](https://mathcs.clarku.edu/~djoyce/java/elements/elements.html)). The other half of the lecture reflects a much later shift. Late nineteenth and early twentieth century set theory ([SEP: Set Theory](https://plato.stanford.edu/entries/set-theory/)) reduced mathematical objects to sets, and in that picture a function stops being a formula and becomes its *graph*: the set of input-output pairs. Relaxing the one-output rule gives relations, a single framework for $<$, "same parity", divisibility and later the edges of a graph.

## Picture it

![[L10-stamp-window-anim.svg]]
*Notice: the inductive step jumps back 5 (from $k+1$ to $k-4$), so the base cases must cover 5 consecutive values, 52 to 56; after that, every new tile is reached from a tile already shown to work.*

![[L10-relation-properties-digraphs.svg]]
*Notice: each property has a visual signature: loops on every node (reflexive), every arrow paired with its reverse (symmetric), no two-way pair between distinct nodes (antisymmetric), and every two-step path backed by a direct shortcut (transitive).*

## Core ideas

### Multiple base cases

> [!theorem] What the strong IH does and does not give (slide 10)
> With strong IH "$P(x)$ for all $b \le x \le k$, for some $k \ge b$" you get $P(k)$, and also $P(\lceil k/2 \rceil)$-type values when $b \in \{0,1\}$. You do **not** get $P(k-1)$: when $k = b$, $k - 1 < b$.
> **Fix:** prove base cases $P(b_{\min}), \dots, P(b_{\max})$ and state the IH for some $k \ge b_{\max}$. Then $k - j \ge b_{\min}$ whenever $j \le b_{\max} - b_{\min}$.

Rule of thumb: if the step builds $P(k+1)$ from $P(k+1-s)$, you need $s$ consecutive base cases. This is [[Strong Induction]]'s most tested variant.

> [!example] Twos and threes (slides 11 and 12)
> Claim: every natural number other than 1 is $2i + 3j$ with $i, j \in \mathbb{N}$.
> **Base cases.** $0 = 2(0) + 3(0)$, $2 = 2(1) + 3(0)$, $3 = 2(0) + 3(1)$.
> **IH.** Suppose every natural number from 2 up to $k$ can be so written, for some $k \ge 3$.
> **Step.** $k \ge 3$ gives $k - 1 \ge 2$, so $k - 1 = 2i + 3j$; then $k + 1 = 2(i+1) + 3j$.
> **Conclusion.** True for all $n \ge 2$ by strong induction, and for 0 by example.

Note the bookkeeping: the induction runs from 2 (bases 2 and 3, step reaching back 2), and 0 is handled separately because 1 breaks the chain.

> [!example] The Division Algorithm, existence (slides 13 to 15)
> For integers $a$ and $d > 0$ there are integers $q, r$ with $a = qd + r$ and $0 \le r < d$.
> Fix $d > 0$; strong induction on $a \ge 0$.
> **Base cases ($0 \le a < d$).** $a = 0\cdot d + a$.
> **IH.** Every nonnegative integer up to $k$ has a quotient and remainder, for some $k \ge d - 1$.
> **Step.** $k + 1 - d \le k$ (since $d \ge 1$) and $k + 1 - d \ge 0$ (since $k \ge d - 1$), so $k + 1 - d = qd + r$ with $0 \le r < d$. Then $k + 1 = (q+1)d + r$.
> Negative $a$ follow by a mirror-image induction downward using $k - 1 + d$.

Here there are $d$ base cases because the step reaches back $d$. (The slide states uniqueness too; the proof shown covers existence.)

> [!example] Splitting stones (slides 16 and 17)
> Players repeatedly split a pile of at least 2 stones into two nonempty piles. Claim: a pile of $n \ge 1$ stones always takes exactly $n - 1$ turns to reduce to $n$ single stones.
> **Base ($n = 1$).** No legal move, 0 turns.
> **IH.** Every pile of $1 \le n \le k$ stones takes $n - 1$ turns, for some $k \ge 1$.
> **Step.** The first move on $k+1$ stones makes piles $x, y \ge 1$ with $x + y = k+1$, so $x, y \le k$. Total turns: $1 + (x - 1) + (y - 1) = k$.

The step does not know *which* split happens, so it must handle an arbitrary split; strong induction is essential because $x$ and $y$ can be anything from 1 to $k$.

### Relations

> [!definition] Relation (short deck slide 20, repeated as L11 slide 5)
> A **relation** $R$ over a set $S$ is any subset $R \subseteq S \times S$; write $a \mathrel{R} b$ iff $(a,b) \in R$. A **binary relation between** $S$ and $T$ is a subset of $S \times T$.

Examples: $<$ on $\{1,2,3\}$ is $\{(1,2),(1,3),(2,3)\}$; "has the same parity" on $\mathbb{N}$ is $\{(0,0),(0,2),(2,0),(1,1),\dots\}$.

> [!definition] Functions are relations
> A function $f : D \to C$ is a relation $f \subseteq D \times C$ with one extra restriction: every $x \in D$ is related to **one and only one** $y \in C$. We write $f(x) = y$ for $(x,y) \in f$.

This is the "real" formal definition promised on slide 1. It also explains [[Functions]]' two failure modes: an input with no pair, or an input with two pairs.

> [!definition] Four properties (short deck slide 21)
> - **Reflexive:** $\forall x \in S,\ x \mathrel{R} x$. Example: $\le$ on $\mathbb{R}$.
> - **Symmetric:** $x \mathrel{R} y \to y \mathrel{R} x$. Example: "has an even difference" on $\mathbb{N}$. Non-example: $\le$ ($1 \le 2$ but $2 \not\le 1$).
> - **Antisymmetric:** $(x \mathrel{R} y \wedge y \mathrel{R} x) \to x = y$. Example: $\le$.
> - **Transitive:** $(x \mathrel{R} y \wedge y \mathrel{R} z) \to x \mathrel{R} z$. Example: $\le$.

> [!example] Even difference is transitive (short deck slide 22)
> $R = \{(x,y) \mid x - y \text{ is even}\}$ on $\mathbb{N}$. Let $x \mathrel{R} y$ and $y \mathrel{R} z$, so $x - y = 2a$ and $y - z = 2b$. Then $x - z = (x - y) + (y - z) = 2(a + b)$, even, so $x \mathrel{R} z$.

Each property is a universally quantified implication, so each proof starts "let $x, y, z$ be arbitrary with ..." and each disproof is one counterexample. Full templates in [[Properties of Relations]].

## How it is tested

- **Midterm question 3** (induction) can be a multiple-base-case problem; the L12 review lists the multi-base IH form "suppose $P(n)$ for all $b_{\min} \le n \le k$, for some $k \ge b_{\max}$".
- **HW5 Q4** is this lecture's stamp pattern with 14- and 5-minute puzzles: five base cases (52 to 56) and a step from $k - 4$. See [[HW5 Walkthrough]].
- **Midterm question 4** may be a relation-property proof (reflexive, symmetric, transitive, antisymmetric). See [[Exam Question Bank]] and [[L12 Midterm Review]].

## Common mistakes

> [!warning] Common mistake: too few base cases
> Using $P(k-4)$ with only base case 52 fails at $k = 52$: $k - 4 = 48$ was never proved. Count how far back the step reaches.

> [!warning] Common mistake: IH bound set to $b_{\min}$
> The IH must say "for some $k \ge b_{\max}$" (e.g. $k \ge 56$), otherwise $k - 4 \ge 52$ is not guaranteed.

> [!warning] Common mistake: choosing the split in the stones proof
> You may not assume the player splits off one stone. The step must work for an arbitrary split $x + y = k+1$.

> [!warning] Common mistake: treating antisymmetric as "not symmetric"
> They are independent: equality is both symmetric and antisymmetric; $\{(1,2),(2,1),(1,3)\}$ is neither.

## Self-check

> [!question]- Q1. Your step proves $P(k+1)$ from $P(k-2)$. How many base cases, and what is the IH bound?
> **Answer.** Three consecutive base cases $b, b+1, b+2$; IH "for all $b \le n \le k$, for some $k \ge b+2$".

> [!question]- Q2. Which amounts can be made from 4- and 5-cent stamps, from 12 up? Sketch the proof.
> **Answer.** All $n \ge 12$. Bases $12 = 3\cdot4$, $13 = 2\cdot 4 + 5$, $14 = 4 + 2\cdot 5$, $15 = 3\cdot 5$; step from $k - 3$ by adding a 4-cent stamp, IH for some $k \ge 15$.

> [!question]- Q3. Write the relation $\le$ on $\{1,2,3\}$ as a set of pairs.
> **Answer.** $\{(1,1),(1,2),(1,3),(2,2),(2,3),(3,3)\}$.

> [!question]- Q4. Is $\{(1,2),(2,3)\}$ on $\{1,2,3\}$ transitive?
> **Answer.** No: $1 R 2$ and $2 R 3$ but $(1,3) \notin R$.

> [!question]- Q5. Which relations in $\{0,1\} \times \{a,b\}$ are functions $\{0,1\} \to \{a,b\}$?
> **Answer.** Exactly those with one pair starting at 0 and one starting at 1: $\{(0,a),(1,a)\}$, $\{(0,a),(1,b)\}$, $\{(0,b),(1,a)\}$, $\{(0,b),(1,b)\}$.

> [!question]- Q6. Prove "has an even difference" on $\mathbb{N}$ is symmetric.
> **Answer.** If $x - y = 2a$ then $y - x = 2(-a)$, even, so $y R x$.

## Sources

- CS 810-B L10 *Relations: making friends with math* slides, Fall 2026, plain, short and in-class marked versions, plus in-class proof notes for slide 8. The relations slides appear only in the short version (slides 20 to 22) and are repeated in L11.
- Rosen, 8th ed., §5.2 (Strong Induction), §4.1 (Divisibility and the Division Algorithm), §9.1 (Relations and Their Properties).
- [Euclid's Elements, D. Joyce](https://mathcs.clarku.edu/~djoyce/java/elements/elements.html); [SEP: Set Theory](https://plato.stanford.edu/entries/set-theory/).

## Related

- Concepts: [[Strong Induction]] · [[Division Algorithm]] · [[Relations]] · [[Properties of Relations]] · [[Functions]]
- Lectures: [[L09 Strong Induction]] · [[L11 Equivalence Relations]] · [[L12 Midterm Review]]
- Practice: [[HW5 Walkthrough]] · [[Exam Question Bank]] · [[Proof Techniques Toolkit]] · [[Misconception Catalog]]
