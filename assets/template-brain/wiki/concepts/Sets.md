---
type: "concept"
title: "Sets"
domain: "Logic, proofs and foundational discrete mathematics (Stevens CS 810-B, Rosen 8th ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
module: 3
rosen: "2.1, 2.2"
tags:
  - "domain/logic-proofs-and-foundational-discrete-mathematics-at-the-gradua"
  - "type/concept"
  - "confidence/evidence-based"
  - "module/3"
  - "topic/sets"
confidence: "evidence-based"
related:
  - "[[L06 Sets]]"
  - "[[Set Operations]]"
  - "[[Subset and Set Equality Proofs]]"
  - "[[Power Set]]"
  - "[[Set Closure]]"
  - "[[Set Cardinality]]"
source_urls:
  - "https://www.mheducation.com/highered/product/discrete-mathematics-applications-rosen/M9781259676512.html"
  - "https://plato.stanford.edu/entries/set-theory/"
---

# Sets

A **set** is an unordered collection of distinct objects, and nearly every object in this course (number systems, functions, relations, graphs, languages) is a set with extra structure. This hub gives the core vocabulary and routes you to the finer notes.

> [!definition] Set (CS 810-B L06, slide 9; Rosen §2.1)
> A set is an unordered collection of objects, its **elements**, in which each element is counted once. $x \in S$ means $x$ is an element of $S$. Two sets are equal iff they have the same elements: $S = T \iff \forall x\,(x \in S \leftrightarrow x \in T)$.

## Intuition

A set answers one question about every object: *in or out?* Order and repetition are invisible, so $\{1,7,3,3,9,5,3\} = \{1,3,5,7,9\}$. Because "in or out" is a predicate, every statement about sets translates into [[Predicate Logic and Quantifiers]], and every set proof is a logic proof in disguise.

## Map of the set notes

| If you need to ... | Go to |
|---|---|
| use $\cup, \cap, -, ^c, \times$ and Venn diagrams | [[Set Operations]] |
| prove $A \subseteq B$, $A = B$, $A \ne B$, $A \subset B$ | [[Subset and Set Equality Proofs]] |
| work with $\mathcal{P}(S)$, the set of all subsets | [[Power Set]] |
| prove a set is (or is not) closed under an operation | [[Set Closure]] |
| compare sizes, including infinite ones | [[Set Cardinality]] |
| treat functions and relations as sets of pairs | [[Functions]] · [[Relations]] |

## Notation

- **Roster:** $\{o, s, c, a, r\}$, $\{1, 4, 9, 16, \dots\}$.
- **Set builder:** $\{x \in U \mid \text{condition on } x\}$, e.g. $\{x \in \mathbb{Z} \mid \exists k \in \mathbb{Z},\ x = 2k\}$.
- **Standard sets:** $\emptyset$, universe $U$, $\mathbb{N} = \{0, 1, 2, \dots\}$ (0 included in this course), $\mathbb{Z}$, $\mathbb{Q}$, $\mathbb{R}$, $[n] = \{1, \dots, n\}$, $(a, b)$, $[a, b]$.

## Picture

![[L06-venn-region-atlas.svg]]
*Notice: the universe box matters only for complement; every other operation is decided inside the two circles.*

## Worked example

Let $E = \{x \in \mathbb{N} \mid x \text{ even}\}$ and $C = \{x \in \mathbb{N} \mid x \text{ composite}\}$ (L06 slides 12 and 13).
- $3 \notin E$ because $3 = 2(1) + 1$ is odd.
- $(3, 4) \in E^c \times C$ because $3 \in E^c$ and $4 = 2 \cdot 2 \in C$.
- $E - C = \{0, 2\}$: every even number $\ge 4$ is composite.

## Non-example

"The set of all sets that do not contain themselves" is not a legitimate set (Russell's paradox; [SEP: Set Theory](https://plato.stanford.edu/entries/set-theory/)). The course avoids such trouble by always writing set-builder notation over a known universe: $\{x \in \mathbb{Z} \mid \dots\}$.

## Proof template (membership)

```text
Claim: a ∈ S, where S = {x ∈ U | Q(x)}.
1. Note a ∈ U.
2. Show Q(a) holds: ____ (unpack the condition, give any witnesses).
3. Therefore a ∈ S by the definition of S.
(For a ∉ S: show Q(a) fails.)
```

## Common mistakes

- Treating $\{1, 2\}$ and $(1, 2)$ as the same thing: sets are unordered, pairs are ordered.
- Writing $\mathbb{N}$ as starting at 1: in CS 810-B, $0 \in \mathbb{N}$.
- Confusing $\in$ with $\subseteq$: $1 \in \{1, 2\}$ but $\{1\} \subseteq \{1, 2\}$. See [[Power Set]].
- Proving facts about all elements with a few examples. See [[Misconception Catalog]].

## Where it appears

- [[L06 Sets]] (definitions, proofs, closure) and [[L07 Functions and Cardinality]] (De Morgan for sets, cardinality).
- [[L10 Strong Induction and Relations]] and [[L11 Equivalence Relations]] (relations as subsets of $S \times S$, partitions).
- Later: vertex and edge sets in [[Graphs]], languages in [[Regular Languages]], countable sets in [[Countability]].
- Homework: [[HW4 Walkthrough]] Q1 to Q4.

## On the exam

Midterm question 4 is "a set, function or relation question", and the L12 review leads with *subsets, set equality, set inequality*. The practice version was a closure proof. See [[L12 Midterm Review]] and [[Exam Question Bank]].

## Sources

- CS 810-B L06 and L07 slides, Fall 2026; L12 review slides 20 and 21.
- Rosen, 8th ed., §2.1 and §2.2.
- Canon seed file: `references/canon/001-kenneth-h-rosen-discrete-mathematics-and-its-applications-8th-ed.md`

## Related

- [[Set Operations]] · [[Subset and Set Equality Proofs]] · [[Power Set]] · [[Set Closure]] · [[Set Cardinality]]
- [[Functions]] · [[Relations]] · [[Predicate Logic and Quantifiers]]
- [[L06 Sets]] · [[L07 Functions and Cardinality]] · [[Proof Techniques Toolkit]]
