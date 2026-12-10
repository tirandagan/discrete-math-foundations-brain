---
type: "concept"
title: "Relations"
domain: "Logic, proofs and foundational discrete mathematics (Stevens CS 810-B, Rosen 8th ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
module: 5
rosen: "9.1, 9.5, 9.6"
tags:
  - "domain/logic-proofs-and-foundational-discrete-mathematics-at-the-gradua"
  - "type/concept"
  - "confidence/evidence-based"
  - "module/5"
  - "topic/relations"
confidence: "evidence-based"
related:
  - "[[L10 Strong Induction and Relations]]"
  - "[[L11 Equivalence Relations]]"
  - "[[Properties of Relations]]"
  - "[[Equivalence Relations and Classes]]"
  - "[[Partial Orders]]"
  - "[[Functions]]"
source_urls:
  - "https://www.mheducation.com/highered/product/discrete-mathematics-applications-rosen/M9781259676512.html"
---

# Relations

A **relation** on a set $S$ is any set of ordered pairs from $S \times S$; it records which elements are "related". Functions, orderings, equivalences and even graphs are all relations with extra conditions. This hub defines relations and routes to the property, equivalence and order notes.

> [!definition] Relation (CS 810-B L10 short deck slide 20, L11 slide 5; Rosen §9.1)
> A **relation** $R$ over a set $S$ is any subset $R \subseteq S \times S$. We write $a \mathrel{R} b$ iff $(a, b) \in R$. A **binary relation between** $S$ and $T$ is any subset of $S \times T$.

## Intuition

A relation is a yes/no table: for each ordered pair, are they related? Draw it as a digraph (an arrow $a \to b$ for each pair) or a 0/1 matrix. Nothing is required: $\emptyset$ and $S \times S$ are both relations. Properties are optional extras that some relations have.

## Map of the relation notes

| If you need to ... | Go to |
|---|---|
| prove or disprove reflexive, symmetric, antisymmetric, transitive | [[Properties of Relations]] |
| work with equivalence relations, classes and partitions | [[Equivalence Relations and Classes]] |
| work with orderings ($\le$, $\subseteq$, divisibility on $\mathbb{N}$) | [[Partial Orders]] |
| see functions as relations | [[Functions]] |
| see relations as graphs | [[Graphs]] |

## Picture

![[L10-relation-properties-digraphs.svg]]
*Notice: each property is a pattern in the digraph (loops, paired arrows, no paired arrows, shortcuts) and a pattern in the matrix (full diagonal, mirror symmetry, no mirrored off-diagonal pair, closure under two-step paths).*

## Worked examples

- $<$ on $\{1, 2, 3\}$ is $\{(1,2), (1,3), (2,3)\}$.
- "Has the same parity" on $\mathbb{N}$ is $\{(0,0), (0,2), (2,0), (2,2), (1,1), (1,3), \dots\}$; it is an equivalence relation with two classes.
- **Functions are relations** (L10 short deck slide 20): $f : D \to C$ is a relation $f \subseteq D \times C$ with the extra restriction that each $x \in D$ is related to one and only one $y \in C$.
- **Divisibility** on $\mathbb{Z}$ is reflexive and transitive but not symmetric and not antisymmetric ($2 \mid -2$, $-2 \mid 2$); on $\mathbb{N}$ it is a partial order (L11 slides 9 and 10).

## Non-example

$\{(1, 2), (2, 3)\}$ is a relation on $\{1, 2, 3\}$ but **not a function** $\{1,2,3\} \to \{1,2,3\}$, since 3 has no partner; it is also **not transitive**, since $(1, 3)$ is missing.

## Proof template (membership)

```text
Claim: a R b, where R = {(x, y) | Q(x, y)}.
Check Q(a, b): ____. Therefore (a, b) ∈ R, i.e. a R b.
(For a not-R b: show Q(a, b) fails.)
```

## Common mistakes

- Treating relations as symmetric by default: $(a,b)$ and $(b,a)$ are different pairs.
- Forgetting that a relation is a *set*, so "the relation $\le$ on $\{1,2\}$" is the specific set $\{(1,1),(1,2),(2,2)\}$.
- Assuming every relation must have some property; most have none.

## Where it appears

- [[L10 Strong Induction and Relations]] (definition, properties), [[L11 Equivalence Relations]] (proofs, equivalence relations, partitions), [[L12 Midterm Review]] (all 16 relations on $\{0,1\}$).
- Later: graphs as symmetric irreflexive relations ([[Graphs]]), isomorphism as an equivalence relation on graphs ([[Graph Isomorphism]]).

## On the exam

The L12 hub lists "reflexive, symmetric, transitive, antisymmetric" under midterm question 4. See [[Exam Question Bank]].

## Sources

- CS 810-B L10 short deck slides 20 to 22, L11 slides 5 to 13, L12 slides 20, 21, 26 and 27, Fall 2026.
- Rosen, 8th ed., §9.1, §9.5, §9.6.
- Canon seed file: `references/canon/001-kenneth-h-rosen-discrete-mathematics-and-its-applications-8th-ed.md`

## Related

- [[Properties of Relations]] · [[Equivalence Relations and Classes]] · [[Partial Orders]] · [[Functions]] · [[Graphs]] · [[Sets]]
- [[L10 Strong Induction and Relations]] · [[L11 Equivalence Relations]] · [[L12 Midterm Review]]
