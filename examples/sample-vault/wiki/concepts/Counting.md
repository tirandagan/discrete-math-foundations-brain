---
type: "concept"
title: "Counting"
domain: "Logic, proofs and foundational discrete mathematics (Stevens CS 810-B, Rosen 8th ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
module: 7
rosen: "6.1, 6.3, 6.5, 8.5"
tags:
  - "domain/logic-proofs-and-foundational-discrete-mathematics-at-the-gradua"
  - "type/concept"
  - "confidence/evidence-based"
  - "module/7"
  - "topic/counting"
  - "hub"
confidence: "evidence-based"
related:
  - "[[L19 Combinatorics]]"
  - "[[Counting Trees]]"
  - "[[Sum and Product Rules]]"
  - "[[Permutations]]"
  - "[[Combinations]]"
  - "[[Permutations with Repetition]]"
  - "[[Stars and Bars]]"
  - "[[Inclusion-Exclusion]]"
  - "[[Recurrences]]"
source_urls:
  - "https://www.mheducation.com/highered/product/discrete-mathematics-applications-rosen/M9781259676512.html"
---

# Counting

**Counting (enumerative combinatorics) finds the size of a finite set without listing it, by modeling each object as a sequence of choices and applying a few rules.** This is the hub for the first half of Module 7. It tells you which tool to reach for and routes you to the note that teaches it.

> [!definition] The counting problem
> Given a description of a finite set $S$ (passwords, committees, payments, functions), find $|S|$. Every technique below either builds a [[Bijections and Inverses|bijection]] between $S$ and a set that is easy to count, or splits $S$ into pieces whose sizes combine by addition or multiplication (see [[Set Cardinality]]).

## Intuition

Before any formula, settle the model. L19 opens with three questions: **Are repeats allowed? Does order matter? Are the objects distinguishable?** Three dice totaling 10 give 27 outcomes if the dice are rolled in order, but only 6 if you record the multiset of faces. Most counting errors are model errors, not arithmetic errors.

## Picture

![[L19-order-repetition-grid.svg]]
*Notice: the two yes/no questions select one of four formulas, and the strip at the bottom handles arrangements of identical copies.*

## Which tool? A routing map

```mermaid
flowchart TB
    A["Describe one object as a sequence of choices"] --> B{"Do later options depend on earlier picks?"}
    B -- "yes" --> T["Counting tree or case split (sum rule)"]
    B -- "no" --> C{"Does order matter?"}
    C -- "yes" --> D{"Repeats allowed?"}
    D -- "no" --> P["k-permutations (n)_k"]
    D -- "yes, unlimited" --> S["n^k (product rule)"]
    D -- "fixed copies of each type" --> M["multinomial n!/(n1!...nk!)"]
    C -- "no" --> E{"Repeats allowed?"}
    E -- "no" --> CB["combinations C(n,k)"]
    E -- "yes" --> SB["stars and bars C(n+k-1,k-1)"]
    A --> F{"Overlapping cases or 'at least one'?"}
    F -- "yes" --> IE["complement or inclusion-exclusion"]
```

| Sub-concept | Use it when | Core formula |
|---|---|---|
| [[Counting Trees]] | choices depend on history; you must *show* all outcomes | count leaves |
| [[Sum and Product Rules]] | disjoint cases (add), independent stages (multiply), complements, uniform overcounts (divide) | $n_1 + n_2$, $n_1n_2$, $n - x$, $n/x$ |
| [[Permutations]] | ordered, no repeats | $n!$, $(n)_k = \frac{n!}{(n-k)!}$ |
| [[Combinations]] | unordered, no repeats (subsets) | $\binom{n}{k}$ |
| [[Permutations with Repetition]] | arranging items with identical copies; or sequences with reuse | $\frac{n!}{n_1!\cdots n_k!}$; $n^k$ |
| [[Stars and Bars]] | unordered with repeats (multisets, integer solutions, nondecreasing functions) | $\binom{n+k-1}{k-1}$ |
| [[Inclusion-Exclusion]] | union of overlapping sets | alternating sum of intersections |

## Worked example: one question, four models

Pick 3 items from 8 kinds.
- Ordered, no repeats (podium): $(8)_3 = 336$.
- Unordered, no repeats (committee): $\binom{8}{3} = 56$.
- Ordered, repeats (3-letter code over 8 letters): $8^3 = 512$.
- Unordered, repeats (3 donuts from 8 kinds): $\binom{10}{3} = 120$.

## Non-example

"How many ways to pay 40 cents" is not a single formula question until you decide whether order matters. If it does, the choices depend on the running total, so you need a [[Counting Trees|tree]] or a [[Recurrences|recurrence]]; if it does not, it becomes a small case analysis on the number of quarters.

## Common mistakes

- Choosing a formula before deciding order, repetition and distinguishability.
- Adding overlapping cases; multiplying dependent stages.
- Dividing by $k!$ when repeats are allowed.
- Ignoring supply limits in stars-and-bars problems. More in [[Misconception Catalog]].

## Where it appears

- [[L19 Combinatorics]] (all of the above); exercises finished in [[L20 Recurrences]] slides 5 to 9.
- Counting recurrences (split on the last step) in [[L20 Recurrences]] and [[Recurrences]].
- HW7 Q8 to Q13; see [[HW7 Walkthrough]].
- Earlier modules: $|\mathcal{P}(S)| = 2^{|S|}$ ([[Power Set]]), counting functions $|B|^{|A|}$ ([[Functions]]), graph automorphisms ([[Graph Isomorphism]]).

## On the exam

> [!exam] Inferred from course patterns (confidence: practitioner)
> The final exam's format, scope and date are not in the course materials. Counting questions reward a stated model and a named rule at each step more than a simplified number. Practice: [[Exam Question Bank]], [[Final Exam Review Pack]], [[Module Quizzes]]; formulas on one page: [[Notation and Formula Sheet]].

## Sources

- CS 810-B L19 Combinatorics slides (short version) and L20 Recurrences slides 4 to 9 (review and worked exercises), Fall 2026.
- Rosen §6.1, §6.3, §6.5, §8.5.
- Canon seed file: `references/canon/001-kenneth-h-rosen-discrete-mathematics-and-its-applications-8th-ed.md`

## Related

- [[L19 Combinatorics]] · [[Counting Trees]] · [[Sum and Product Rules]] · [[Permutations]] · [[Combinations]] · [[Permutations with Repetition]] · [[Stars and Bars]] · [[Inclusion-Exclusion]]
- [[Recurrences]] · [[Course Map]] · [[Start Here]]
