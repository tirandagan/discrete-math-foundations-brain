---
type: "concept"
title: "Set Operations"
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
  - "[[Sets]]"
  - "[[Subset and Set Equality Proofs]]"
  - "[[De Morgan's Laws]]"
  - "[[L06 Sets]]"
  - "[[L07 Functions and Cardinality]]"
source_urls:
  - "https://www.mheducation.com/highered/product/discrete-mathematics-applications-rosen/M9781259676512.html"
---

# Set Operations

Set operations build new sets from old ones, and each one is a logical connective applied to membership: union is "or", intersection is "and", complement is "not", difference is "and not".

> [!definition] The operations (CS 810-B L06, slides 10 and 11; Rosen §2.2)
> | Operation | Symbol | Membership rule |
> |---|---|---|
> | Union | $S \cup T$ | $x \in S \vee x \in T$ |
> | Intersection | $S \cap T$ | $x \in S \wedge x \in T$ |
> | Difference | $S - T$ or $S \setminus T$ | $x \in S \wedge x \notin T$ |
> | Complement | $S^c$ or $\overline{S}$ | $x \in U \wedge x \notin S$ |
> | Cartesian product | $S \times T$ | pairs $(u, v)$ with $u \in S$, $v \in T$ |
> | Power set | $\mathcal{P}(S)$ | $A \subseteq S$ |

## Intuition

Because each operation *is* a connective, every law of [[Truth Tables and Logical Equivalence]] has a set version: distributivity, absorption and, most usefully, [[De Morgan's Laws]]: $(S \cup T)^c = S^c \cap T^c$ and $(S \cap T)^c = S^c \cup T^c$. Complement is the only operation that depends on the universe $U$: the complement of the evens is the odds inside $\mathbb{Z}$, but contains $\tfrac12$ inside $\mathbb{R}$.

## Picture

![[L06-venn-region-atlas.svg]]
*Notice: difference $S - T$ is intersection with a complement, $S \cap T^c$; the bottom strip shows both sides of De Morgan's law shading the same region.*

## Worked example

HW4 Q1: $X = \{n \in \mathbb{N} \mid n \le 10\}$, $Y = \{n \in \mathbb{N} \mid \exists k \in \mathbb{N},\ n = k^2\}$.
- Set builder: $X \cap Y = \{n \in \mathbb{N} \mid n \le 10 \wedge \exists k \in \mathbb{N},\ n = k^2\}$ (just "and" the two conditions).
- Roster: $X \cap Y = \{0, 1, 4, 9\}$.
- A set $Z \subset X$ with $Z \cap Y = \emptyset$: $Z = \emptyset$ works (proper because $X \neq \emptyset$), as does $Z = \{2\}$.

Products: $(3, 4) \in E^c \times C$ (odd first coordinate, composite second; L06 slide 13). $|S \times T| = |S|\cdot|T|$ for finite sets, which reappears in [[Sum and Product Rules]].

## Non-example

$\{1, 2\} \times \{3\} = \{(1, 3), (2, 3)\}$, not $\{1, 2, 3\}$; and $S \times T \ne T \times S$ in general, because pairs are ordered.

## Proof template (identity between operations)

```text
Claim: LHS = RHS for all sets S, T.
(⊆) Let x ∈ LHS. Translate membership to logic: ____.
    Apply a logical law (De Morgan, distributive, ...): ____.
    Translate back: x ∈ RHS.
(⊇) Let x ∈ RHS. ... so x ∈ LHS.
Since LHS ⊆ RHS and RHS ⊆ LHS, LHS = RHS.
```

The full worked case, $(S \cup T)^c = S^c \cap T^c$, is in [[L07 Functions and Cardinality]].

## Common mistakes

- Reading $S - T$ as "remove one element": it removes every element of $T$.
- Forgetting the universe when taking complements.
- Treating $\times$ as commutative.
- Using a Venn diagram as a proof: it is evidence for intuition, not a proof. Write the element argument.

## Where it appears

- [[L06 Sets]] (definitions and examples), [[L07 Functions and Cardinality]] (De Morgan for sets).
- [[HW4 Walkthrough]] Q1 and Q3 ($P \cap P_{-1}$).
- Later: [[Inclusion-Exclusion]] counts $|A \cup B|$; [[Complement Graphs]] use edge-set complements.

## On the exam

Expect to describe a combined set in roster and set-builder form or to prove an identity by element chasing on midterm question 4. See [[Exam Question Bank]].

## Sources

- CS 810-B L06 slides 10 to 13 and L07 slides 4 to 6, Fall 2026; HW4 and its sample solution.
- Rosen, 8th ed., §2.1 and §2.2.

## Related

- [[Sets]] · [[Subset and Set Equality Proofs]] · [[Power Set]] · [[De Morgan's Laws]] · [[Inclusion-Exclusion]]
- [[L06 Sets]] · [[L07 Functions and Cardinality]] · [[HW4 Walkthrough]]
