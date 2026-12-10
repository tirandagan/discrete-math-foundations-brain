---
type: "concept"
title: "Power Set"
domain: "Logic, proofs and foundational discrete mathematics (Stevens CS 810-B, Rosen 8th ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
module: 3
rosen: "2.1"
tags:
  - "domain/logic-proofs-and-foundational-discrete-mathematics-at-the-gradua"
  - "type/concept"
  - "confidence/evidence-based"
  - "module/3"
  - "topic/sets"
confidence: "evidence-based"
related:
  - "[[Sets]]"
  - "[[Set Closure]]"
  - "[[Subset and Set Equality Proofs]]"
  - "[[Partial Orders]]"
  - "[[L06 Sets]]"
source_urls:
  - "https://www.mheducation.com/highered/product/discrete-mathematics-applications-rosen/M9781259676512.html"
---

# Power Set

The **power set** $\mathcal{P}(S)$ is the set of all subsets of $S$; its *elements are sets*, which is exactly why it trips people up.

> [!definition] Power set (CS 810-B L06, slide 11; Rosen §2.1)
> $\mathcal{P}(S) = \{A \mid A \subseteq S\}$. So $A \in \mathcal{P}(S) \iff A \subseteq S$. If $|S| = n$ then $|\mathcal{P}(S)| = 2^n$.

## Intuition

Build a subset by walking through $S$ and deciding, for each element, *in or out*. Two choices per element, $n$ elements, $2^n$ subsets. Always included: $\emptyset$ (all "out") and $S$ itself (all "in").

## Picture

![[L06-power-set-hasse-cube.svg]]
*Notice: the 8 subsets of $\{a, b, c\}$ sit on the corners of a cube; each edge adds one element, so climbing from $\emptyset$ to $\{a,b,c\}$ is a chain under $\subseteq$, the standard example of a [[Partial Orders|partial order]].*

## Worked example

$\mathcal{P}(\{a, b, c\}) = \{\emptyset, \{a\}, \{b\}, \{c\}, \{a,b\}, \{a,c\}, \{b,c\}, \{a,b,c\}\}$, 8 elements.

**HW4 Q4: $\mathcal{P}(X)$ is closed under union.** Let $S_1, S_2 \in \mathcal{P}(X)$, so $S_1 \subseteq X$ and $S_2 \subseteq X$. Let $y \in S_1 \cup S_2$. Then $y \in S_1$ or $y \in S_2$, and in either case $y \in X$. So $S_1 \cup S_2 \subseteq X$, i.e. $S_1 \cup S_2 \in \mathcal{P}(X)$. Notice the structure: a [[Set Closure]] proof whose inner step is a [[Subset and Set Equality Proofs|subset proof]].

**L12 review (Rosen §2.1 #22): $\mathcal{P}(A) = \mathcal{P}(B) \Rightarrow A = B$.** Contrapositive: if $A \ne B$, some $c$ is in one set but not the other, say $c \in A - B$. Then $\{c\} \in \mathcal{P}(A)$ but $\{c\} \notin \mathcal{P}(B)$, so the power sets differ.

## Non-example

$a \notin \mathcal{P}(\{a, b\})$: the elements of $\mathcal{P}(\{a,b\})$ are the sets $\emptyset, \{a\}, \{b\}, \{a,b\}$, not the letters. Likewise $\emptyset \in \mathcal{P}(S)$ always, but $\emptyset \in S$ only if $S$ literally contains the empty set as an element.

## Proof template (membership in a power set)

```text
Claim: A ∈ P(S).
This is equivalent to A ⊆ S.
Let x be an arbitrary element of A. ____ Therefore x ∈ S.
So A ⊆ S, and A ∈ P(S).
```

## Common mistakes

- Writing $\{a\} \subseteq \mathcal{P}(S)$ when you mean $\{a\} \in \mathcal{P}(S)$. (The first says $a \in \mathcal{P}(S)$.)
- Forgetting $\emptyset$ or $S$ when listing $\mathcal{P}(S)$; the count $2^n$ is your check.
- Computing $|\mathcal{P}(S)|$ as $2n$ or $n^2$.

## Where it appears

- Defined in [[L06 Sets]]; used in [[L11 Equivalence Relations]] (a partition is a subset of $\mathcal{P}(S)$).
- [[HW4 Walkthrough]] Q4; L12 sets exercise ([[L12 Midterm Review]]).
- Later: [[Counting]] ($2^n$ subsets), and in [[L25 Countability and Diagonalization]] Cantor's theorem that $|\mathcal{P}(S)| > |S|$ even for infinite $S$.

## On the exam

A natural midterm question 4: prove a power-set property (closure under $\cup$ or $\cap$, or the $\mathcal{P}(A) = \mathcal{P}(B)$ claim). See [[Exam Question Bank]].

## Sources

- CS 810-B L06 slide 11 and L12 slides 20, 22 and 23, Fall 2026; HW4 Q4 sample solution.
- Rosen, 8th ed., §2.1.

## Related

- [[Sets]] · [[Set Operations]] · [[Set Closure]] · [[Subset and Set Equality Proofs]] · [[Partial Orders]] · [[Diagonalization]]
- [[L06 Sets]] · [[HW4 Walkthrough]]
