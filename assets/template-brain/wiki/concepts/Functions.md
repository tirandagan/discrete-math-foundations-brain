---
type: "concept"
title: "Functions"
domain: "Logic, proofs and foundational discrete mathematics (Stevens CS 810-B, Rosen 8th ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
module: 3
rosen: "2.3, 2.5, 9.1"
tags:
  - "domain/logic-proofs-and-foundational-discrete-mathematics-at-the-gradua"
  - "type/concept"
  - "confidence/evidence-based"
  - "module/3"
  - "topic/functions"
confidence: "evidence-based"
related:
  - "[[L07 Functions and Cardinality]]"
  - "[[One-to-One and Onto Functions]]"
  - "[[Bijections and Inverses]]"
  - "[[Set Cardinality]]"
  - "[[Relations]]"
  - "[[Sets]]"
source_urls:
  - "https://www.mheducation.com/highered/product/discrete-mathematics-applications-rosen/M9781259676512.html"
---

# Functions

A **function** $f : D \to C$ assigns to every element of its domain $D$ exactly one element of its codomain $C$; formally it is a set of ordered pairs with that "exactly one" property. This hub covers the definition and routes to the proof-heavy sub-notes.

> [!definition] Function (CS 810-B L06 slide 24, L07 slide 12; L10 short deck slide 20; Rosen §2.3)
> A function is a well-defined mapping between a **domain** $D$ and a **codomain** $C$ such that every element of $D$ is mapped to exactly one element of $C$. Formally, $f \subseteq D \times C$ is a [[Relations|relation]] with $\forall x \in D\ \exists!\, y \in C,\ (x, y) \in f$; we write $f(x) = y$.
> The **range** (image) of $f$ is $\{y \in C \mid \exists x \in D,\ f(x) = y\}$, the part of $C$ actually hit.

## Intuition

The slides' analogy: domain = courses, codomain = faculty, $f$ = "is taught by". It is a function because every course has one and only one instructor. Some faculty may teach nothing (they are outside the range), and some may teach several courses; both are allowed for a function. Whether they happen is what *onto* and *one-to-one* measure.

## Map of the function notes

| If you need to ... | Go to |
|---|---|
| prove or disprove onto / one-to-one | [[One-to-One and Onto Functions]] |
| prove a bijection, or use an inverse function | [[Bijections and Inverses]] |
| compare set sizes (including infinite sets) | [[Set Cardinality]] |
| see functions as special relations | [[Relations]] |
| count functions between finite sets | [[Sum and Product Rules]] |

## Picture

![[L07-function-arrow-gallery.svg]]
*Notice: the first panel fails the definition of a function (an input with two arrows, another with none); the other three are functions, distinguished only by what happens on the codomain side.*

## Worked example: checking that a formula really is a function

$f : \mathbb{N} \to \mathbb{Z}$, $f(n) = \frac{n+1}{2}$ if $n$ odd, $-\frac n2$ if $n$ even (L08 slide 8). Before anything else, show it is a function into $\mathbb{Z}$:
- every $n \in \mathbb{N}$ is even or odd, so exactly one rule applies (each input gets exactly one output);
- $n = 2k \Rightarrow f(n) = -k \in \mathbb{Z}$; $n = 2k+1 \Rightarrow f(n) = k + 1 \in \mathbb{Z}$.

The instructor does this step explicitly "as it is not immediately obvious". Do the same whenever a function is piecewise or its outputs might leave the codomain.

## Non-example

$g(x) = \sqrt{x}$ as a "function" $\mathbb{R} \to \mathbb{R}$ is not well defined: negative inputs have no output. $h(x) = \pm\sqrt{x}$ on $[0, \infty)$ is not a function either: positive inputs have two outputs. Fix the first by shrinking the domain to $[0, \infty)$.

## Proof template (well-definedness)

```text
Claim: f : D → C given by ____ is a function.
1. Every x ∈ D is covered by exactly one case of the rule: ____.
2. In each case, f(x) ∈ C: ____.
Therefore f assigns each element of D exactly one element of C.
```

## Common mistakes

- Confusing **range** with **codomain**: the codomain is declared, the range is computed. Onto means they coincide.
- Ignoring the declared domain and codomain: $x^2$ is onto $[0,\infty)$ but not onto $\mathbb{R}$.
- Thinking a function must be one-to-one: many inputs may share an output.

## Where it appears

- [[L06 Sets]] (first definitions), [[L07 Functions and Cardinality]] (proof strategies, cardinality), [[L10 Strong Induction and Relations]] (functions as relations).
- [[HW4 Walkthrough]] Q5 to Q8.
- Later: recursively defined functions in [[Recurrences]], the transition function of [[Deterministic Finite Automata]], and maps between vertex sets in [[Graph Isomorphism]].

## On the exam

Midterm question 4 lists "onto, one-to-one, set cardinality" ([[L12 Midterm Review]]). See [[Exam Question Bank]].

## Sources

- CS 810-B L06 slides 24 to 26, L07 slides 12 to 14, L08 slides 4 and 8, L10 short deck slide 20, L12 slide 20, Fall 2026.
- Rosen, 8th ed., §2.3 (Functions), §2.5 (Cardinality), §9.1 (Relations).
- Canon seed file: `references/canon/001-kenneth-h-rosen-discrete-mathematics-and-its-applications-8th-ed.md`

## Related

- [[One-to-One and Onto Functions]] · [[Bijections and Inverses]] · [[Set Cardinality]] · [[Relations]] · [[Sets]]
- [[L07 Functions and Cardinality]] · [[HW4 Walkthrough]] · [[Proof Techniques Toolkit]]
