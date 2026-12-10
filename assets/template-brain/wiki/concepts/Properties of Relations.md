---
type: "concept"
title: "Properties of Relations"
domain: "Logic, proofs and foundational discrete mathematics (Stevens CS 810-B, Rosen 8th ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
module: 5
rosen: "9.1"
tags:
  - "domain/logic-proofs-and-foundational-discrete-mathematics-at-the-gradua"
  - "type/concept"
  - "confidence/evidence-based"
  - "module/5"
  - "topic/relations"
confidence: "evidence-based"
related:
  - "[[Relations]]"
  - "[[Equivalence Relations and Classes]]"
  - "[[Partial Orders]]"
  - "[[L11 Equivalence Relations]]"
  - "[[L12 Midterm Review]]"
source_urls:
  - "https://www.mheducation.com/highered/product/discrete-mathematics-applications-rosen/M9781259676512.html"
---

# Properties of Relations

A relation $R$ on $S$ can be **reflexive**, **symmetric**, **antisymmetric** and/or **transitive**; each property is a universally quantified statement, so each is proved with arbitrary elements and disproved with one specific counterexample.

> [!definition] The four properties (CS 810-B L10 short deck slide 21, L11 slide 6; Rosen §9.1)
> | Property | Statement | Example | Non-example |
> |---|---|---|---|
> | Reflexive | $\forall x \in S,\ x \mathrel{R} x$ | $\le$ on $\mathbb{R}$ | $<$ |
> | Symmetric | $\forall x, y,\ x \mathrel{R} y \to y \mathrel{R} x$ | even difference on $\mathbb{N}$ | $\le$ ($1 \le 2$, $2 \not\le 1$) |
> | Antisymmetric | $\forall x, y,\ (x \mathrel{R} y \wedge y \mathrel{R} x) \to x = y$ | $\le$ on $\mathbb{R}$ | $\mid$ on $\mathbb{Z}$ |
> | Transitive | $\forall x, y, z,\ (x \mathrel{R} y \wedge y \mathrel{R} z) \to x \mathrel{R} z$ | $\le$, $=$, $\mid$ | $\{(1,2),(2,3)\}$ |

## Intuition

In the digraph: reflexive = a loop at every node; symmetric = every arrow has a return arrow; antisymmetric = no return arrows between *distinct* nodes; transitive = every two-step path has a one-step shortcut. Symmetric and antisymmetric are not opposites: $=$ is both, and $\{(1,2),(2,1),(1,3)\}$ is neither.

## Picture

![[L10-relation-properties-digraphs.svg]]
*Notice: loops on the diagonal are irrelevant to symmetry and antisymmetry; those two properties only care about off-diagonal pairs.*

![[L12-sixteen-relations-grid.svg]]
*Notice: over the 16 relations on $\{0,1\}$, antisymmetric fails exactly when both $(0,1)$ and $(1,0)$ are present, and transitivity fails only for $R_6$, $R_7$, $R_{14}$.*

## Worked examples

**Divisibility on $\mathbb{Z}$** (L11 slides 9 and 10).
- *Reflexive.* Let $x \in \mathbb{Z}$. $x = x \cdot 1$, so $x \mid x$.
- *Transitive.* Let $x \mid y$ and $y \mid z$: $y = jx$, $z = ky$, so $z = (jk)x$ and $x \mid z$.
- *Not antisymmetric.* Consider $x = 2$, $y = -2$: $2 = (-1)(-2)$ and $-2 = (-1)(2)$, so $2 \mid -2$ and $-2 \mid 2$, but $2 \ne -2$.

**Even difference on $\mathbb{N}$**, $R = \{(x, y) \mid x - y \text{ even}\}$ (L10 short deck slide 22).
- *Symmetric.* If $x - y = 2a$ then $y - x = 2(-a)$.
- *Transitive.* If $x - y = 2a$ and $y - z = 2b$ then $x - z = 2(a + b)$.

**The 16 relations on $\{0,1\}$** (L12 slides 26 and 27, Rosen §9.1 #44), numbering $(0,0) = 1$, $(0,1) = 2$, $(1,0) = 4$, $(1,1) = 8$: reflexive $R_9, R_{11}, R_{13}, R_{15}$; symmetric $R_0, R_1, R_6, R_7, R_8, R_9, R_{14}, R_{15}$; antisymmetric all but $R_6, R_7, R_{14}, R_{15}$; transitive all but $R_6, R_7, R_{14}$.

## Non-example (vacuous truth)

$\emptyset$ on any nonempty $S$ is symmetric, antisymmetric and transitive (no pairs, so no hypothesis is ever satisfied) but **not reflexive**. Vacuous truth catches many students: see [[Conditional Statements]].

## Proof templates

```text
Reflexive:     Let x ∈ S be arbitrary. ____ so x R x.
Symmetric:     Let x, y ∈ S with x R y. Then ____ (unpack). So ____ i.e. y R x.
Antisymmetric: Let x, y ∈ S with x R y and y R x. Then ____ and ____. Hence x = y.
Transitive:    Let x, y, z ∈ S with x R y and y R z. Unpack both (fresh witnesses): ____.
               Combine: ____. So x R z.
Disproof:      Consider x = __ (, y = __, z = __). Then ____ holds but ____ fails.
```

## Common mistakes

- Proving a property with examples.
- Using the L12 slide 21 typo as a template: antisymmetry assumes $x R y$ **and $y R x$**, not $y R z$.
- Calling a relation reflexive because *some* elements relate to themselves; it must be all of $S$.
- Treating antisymmetric as "not symmetric".
- Using the same witness letter for both hypotheses in a transitivity proof.

## Where it appears

- [[L10 Strong Induction and Relations]], [[L11 Equivalence Relations]], [[L12 Midterm Review]].
- Combinations of properties define [[Equivalence Relations and Classes]] (R, S, T) and [[Partial Orders]] (R, A, T).

## On the exam

Midterm question 4 lists "reflexive, symmetric, transitive, antisymmetric" ([[L12 Midterm Review]]). Expect "prove $R$ is ... / is not ..." for a relation defined by divisibility, parity, strings or sets. See [[Exam Question Bank]].

## Sources

- CS 810-B L10 short deck slides 20 to 22, L11 slides 6 to 10, L12 slides 21, 26 and 27, Fall 2026.
- Rosen, 8th ed., §9.1.

## Related

- [[Relations]] · [[Equivalence Relations and Classes]] · [[Partial Orders]] · [[Divisibility]] · [[Conditional Statements]]
- [[L11 Equivalence Relations]] · [[L12 Midterm Review]] · [[Proof Techniques Toolkit]] · [[Misconception Catalog]]
