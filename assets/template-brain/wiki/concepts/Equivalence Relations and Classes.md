---
type: "concept"
title: "Equivalence Relations and Classes"
domain: "Logic, proofs and foundational discrete mathematics (Stevens CS 810-B, Rosen 8th ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
module: 5
rosen: "9.5"
tags:
  - "domain/logic-proofs-and-foundational-discrete-mathematics-at-the-gradua"
  - "type/concept"
  - "confidence/evidence-based"
  - "module/5"
  - "topic/relations"
confidence: "evidence-based"
related:
  - "[[Properties of Relations]]"
  - "[[Relations]]"
  - "[[L11 Equivalence Relations]]"
  - "[[Graph Isomorphism]]"
  - "[[Divisibility]]"
source_urls:
  - "https://www.mheducation.com/highered/product/discrete-mathematics-applications-rosen/M9781259676512.html"
---

# Equivalence Relations and Classes

An **equivalence relation** is a relation that is reflexive, symmetric and transitive; it groups a set into **equivalence classes** of mutually related elements, and those classes always form a **partition**.

> [!definition] Equivalence relation, class, partition (CS 810-B L11, slide 11; Rosen §9.5)
> $R$ on $S$ is an **equivalence relation** iff it is reflexive, symmetric and transitive. The **equivalence class** of $x$ is $[x] = \{y \in S \mid x \mathrel{R} y\}$. $P \subseteq \mathcal{P}(S)$ is a **partition** of $S$ iff every element of $S$ is in some set of $P$ and no two distinct sets of $P$ overlap.

> [!theorem] Classes form a partition (L11 slide 12)
> If $R$ is an equivalence relation on $S$, then $\{[x] \mid x \in S\}$ is a partition of $S$. In particular any two classes are either equal or disjoint.

## Intuition

An equivalence relation is a notion of "the same for present purposes": same first letter, same parity, same remainder mod $m$, isomorphic graphs. Reflexive, symmetric and transitive are exactly the properties that make "same" behave sensibly, and they guarantee the classes are clean, non-overlapping bins.

## Picture

![[L11-equivalence-tiles-mod3.svg]]
*Notice: each integer tile lands in exactly one of three bins; picking any tile in a bin and collecting everything related to it reproduces the same bin.*

## Worked example: same first character (L11 slides 7 and 8)

$R = \{(s, t) \mid s, t \text{ start with the same character}\}$ on non-empty ASCII strings.
- **Reflexive.** Every $s$ starts with its own first character.
- **Symmetric.** $s[1] = t[1] \Rightarrow t[1] = s[1]$.
- **Transitive.** $s[1] = t[1]$ and $t[1] = u[1]$ give $s[1] = u[1]$.

So $R$ is an equivalence relation; its classes are "strings starting with a", "strings starting with b", and so on (one per character).

**Congruence mod 2** (L11 slide 13): $M_2 = \{(a, b) \mid 2 \mid b - a\}$ on $\mathbb{Z}$ is an equivalence relation ($a - a = 0$; $b - a = 2k \Rightarrow a - b = 2(-k)$; $c - a = (c - b) + (b - a)$) with classes $[0]$ and $[1]$. Modular arithmetic beyond this is not on the midterm.

## Non-example

$|x - y| \le 1$ on $\mathbb{R}$ is reflexive and symmetric but **not transitive** ($0 R 1$, $1 R 2$, but $|0 - 2| = 2$), so its "classes" would overlap. Divisibility on $\mathbb{Z}$ is not an equivalence relation either: it is not symmetric ($2 \mid 4$, $4 \nmid 2$).

## Proof template

```text
Claim: R is an equivalence relation on S.
(Reflexive)  Let x ∈ S. ____ so x R x.
(Symmetric)  Let x, y ∈ S with x R y. ____ so y R x.
(Transitive) Let x, y, z ∈ S with x R y and y R z. ____ so x R z.
Since R is reflexive, symmetric and transitive, it is an equivalence relation.
(Classes) [a] = {y ∈ S | a R y} = ____ (describe each class).
```

## Common mistakes

- Proving only two of the three properties.
- Treating $[x]$ as an element rather than a set ($x \in [x]$; $[0] = [3]$ mod 3).
- In the partition proof, forgetting to use symmetry when chaining $x R a$, $a R c$, $c R b$.
- Spending midterm review time on modular arithmetic (excluded) instead of property proofs.

## Where it appears

- [[L11 Equivalence Relations]] (definitions, partition theorem, congruence), [[L12 Midterm Review]] (review slide 20).
- Later: graph isomorphism is an equivalence relation on graphs ([[Graph Isomorphism]]); congruence classes return in counting and recurrence problems.

## On the exam

A midterm question 4 can ask you to prove that a relation is an equivalence relation, or to describe its classes. See [[Exam Question Bank]] and [[Properties of Relations]].

## Sources

- CS 810-B L11 slides 7, 8 and 11 to 13, L12 slide 20, Fall 2026.
- Rosen, 8th ed., §9.5 (Equivalence Relations).

## Related

- [[Properties of Relations]] · [[Relations]] · [[Partial Orders]] · [[Divisibility]] · [[Graph Isomorphism]] · [[Power Set]]
- [[L11 Equivalence Relations]] · [[L12 Midterm Review]] · [[Exam Question Bank]]
