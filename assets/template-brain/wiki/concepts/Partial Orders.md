---
type: "concept"
title: "Partial Orders"
domain: "Logic, proofs and foundational discrete mathematics (Stevens CS 810-B, Rosen 8th ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
module: 5
rosen: "9.6"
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
  - "[[Power Set]]"
  - "[[Equivalence Relations and Classes]]"
  - "[[L11 Equivalence Relations]]"
source_urls:
  - "https://www.mheducation.com/highered/product/discrete-mathematics-applications-rosen/M9781259676512.html"
---

# Partial Orders

A **partial order** is a relation that is reflexive, **antisymmetric** and transitive; it ranks elements the way $\le$ ranks numbers, except that some pairs may be incomparable. It is the "ordering" counterpart of an equivalence relation, which swaps antisymmetric for symmetric.

> [!note] Scope
> The lectures define antisymmetry and use $\le$ as its standard example (L10 and L11), and the midterm topic list includes antisymmetric, but the slides do not name partial orders. This note follows Rosen §9.6 to show where antisymmetry leads.

> [!definition] Partial order (Rosen §9.6)
> A relation $\preceq$ on $S$ is a **partial order** if it is reflexive, antisymmetric and transitive; $(S, \preceq)$ is a **poset**. Elements $a, b$ are **comparable** if $a \preceq b$ or $b \preceq a$. If every pair is comparable, $\preceq$ is a **total order**.

## Intuition

Partial orders describe "comes before or equals": prerequisites, task dependencies, containment. Antisymmetry rules out two *different* elements each coming before the other; transitivity makes "before" chain. Unlike $\le$ on numbers, $\subseteq$ leaves $\{a\}$ and $\{b\}$ unordered, which is why it is only *partial*.

## Picture

![[L06-power-set-hasse-cube.svg]]
*Notice: this is the Hasse diagram of $(\mathcal{P}(\{a,b,c\}), \subseteq)$: only the "covering" edges are drawn, reflexive loops and transitive shortcuts are implied, and same-level subsets such as $\{a\}$ and $\{b\}$ are incomparable.*

## Worked examples

- $(\mathbb{R}, \le)$: reflexive, antisymmetric, transitive (L10/L11 slide examples), and total.
- $(\mathcal{P}(S), \subseteq)$: $A \subseteq A$; $A \subseteq B \wedge B \subseteq A \Rightarrow A = B$ (that is the definition of set equality, [[Subset and Set Equality Proofs]]); $\subseteq$ is transitive. Not total once $|S| \ge 2$.
- **Divisibility on the positive integers.** Reflexive and transitive (L11 slides 9 and 10). Antisymmetric: if $a \mid b$ and $b \mid a$ with $a, b > 0$, then $b = ja$ and $a = kb$, so $a = jka$, $jk = 1$, and $j = k = 1$ (positive integers), hence $a = b$. Not total: $2 \nmid 3$ and $3 \nmid 2$.
- Among the 16 relations on $\{0,1\}$ ([[L12 Midterm Review]]), the partial orders are $R_9$ (equality), $R_{11}$ and $R_{13}$ (the two total orders).

## Non-example

Divisibility on all of $\mathbb{Z}$ is **not** a partial order: $2 \mid -2$ and $-2 \mid 2$ with $2 \ne -2$ breaks antisymmetry (L11 slide 10). Restricting the set changes the answer. Also $<$ is not a partial order (not reflexive); Rosen calls such relations strict orders.

## Proof template

```text
Claim: ⪯ is a partial order on S.
(Reflexive)     Let x ∈ S. ____ so x ⪯ x.
(Antisymmetric) Let x, y ∈ S with x ⪯ y and y ⪯ x. ____ Therefore x = y.
(Transitive)    Let x, y, z ∈ S with x ⪯ y and y ⪯ z. ____ so x ⪯ z.
Hence ⪯ is a partial order.
(Not total)     Consider a = __, b = __: neither a ⪯ b nor b ⪯ a.
```

## Common mistakes

- Proving "not symmetric" instead of antisymmetric.
- Forgetting the domain: divisibility is a partial order on $\mathbb{Z}^+$ (or $\mathbb{N}$) but not on $\mathbb{Z}$.
- Assuming every two elements are comparable.

## Where it appears

- Antisymmetry in [[L10 Strong Induction and Relations]], [[L11 Equivalence Relations]] and the [[L12 Midterm Review]] relation exercise.
- [[Power Set]] lattices; dependency orderings resemble the directed acyclic structures later in [[Graphs]] and [[Depth-First Search]].

## On the exam

Partial orders by name are not listed for the midterm, but antisymmetry proofs are (question 4). Practising the three-part partial-order proof covers that skill. See [[Exam Question Bank]].

## Sources

- CS 810-B L10 short deck slide 21, L11 slides 6 and 9 to 10, L12 slides 21, 26 and 27, Fall 2026.
- Rosen, 8th ed., §9.6 (Partial Orderings).

## Related

- [[Properties of Relations]] · [[Equivalence Relations and Classes]] · [[Relations]] · [[Power Set]] · [[Divisibility]]
- [[L11 Equivalence Relations]] · [[L12 Midterm Review]]
