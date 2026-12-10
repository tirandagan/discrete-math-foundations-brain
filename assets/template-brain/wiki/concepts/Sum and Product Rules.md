---
type: "concept"
title: "Sum and Product Rules"
domain: "Logic, proofs and foundational discrete mathematics (Stevens CS 810-B, Rosen 8th ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
module: 7
rosen: "6.1"
tags:
  - "domain/logic-proofs-and-foundational-discrete-mathematics-at-the-gradua"
  - "type/concept"
  - "confidence/evidence-based"
  - "module/7"
  - "topic/counting"
confidence: "evidence-based"
related:
  - "[[Counting]]"
  - "[[Counting Trees]]"
  - "[[Set Operations]]"
  - "[[Set Cardinality]]"
  - "[[Inclusion-Exclusion]]"
  - "[[L19 Combinatorics]]"
source_urls:
  - "https://www.mheducation.com/highered/product/discrete-mathematics-applications-rosen/M9781259676512.html"
---

# Sum and Product Rules

**Add the counts of disjoint alternatives; multiply the counts of independent stages.** The subtraction and division rules round out the four basic counting principles of L19.

> [!definition] The four rules (CS 810-B L19, slides 8, 9, 14, 15; Rosen §6.1)
> - **Sum rule.** If a task can be done in one of two mutually exclusive ways, with $n_1$ and $n_2$ options, there are $n_1 + n_2$ outcomes. In set language: if $A \cap B = \varnothing$ then $|A \cup B| = |A| + |B|$.
> - **Product rule.** If a task is a sequence of two independent stages with $n_1$ and $n_2$ options, there are $n_1n_2$ outcomes: $|A \times B| = |A|\,|B|$.
> - **Subtraction rule.** If $n$ outcomes include $x$ with a property, $n - x$ lack it (count the complement). Equivalently, if a count of $n$ lists $x$ outcomes twice, there are $n - x$ distinct outcomes.
> - **Division rule.** If a count of $n$ lists every distinct outcome exactly $x$ times, there are $n/x$ distinct outcomes.

## Intuition

All four are statements about the leaves of a [[Counting Trees|counting tree]]. The sum rule: a vertex's leaf count is the sum over its children. The product rule: if a vertex has $n$ children and each child's subtree has $\ell$ leaves, the vertex has $n\ell$. The subtraction and division rules fix overcounting after the fact. In terms of [[Set Operations]], the sum rule is the cardinality of a disjoint union and the subtraction rule is two-set [[Inclusion-Exclusion]].

## Picture

![[L19-sum-vs-product-rule.svg]]
*Notice: the left tree splits once into disjoint branches (add), while the right tree has the same fan-out at every level (multiply).*

## Worked examples

> [!example] One of each rule
> - **Sum.** A dessert is a pie with one of $f$ fillings or a cake with one of $i$ icings: $f + i$ desserts (slide 8).
> - **Product.** Case-sensitive passwords of length 8 from 26 + 26 + 10 = 62 symbols: $62^8 = 218{,}340{,}105{,}584{,}896$.
> - **Subtraction.** Four draws with replacement from 9 balls (3 colors times 3 numbers): at least one yellow $= 9^4 - 6^4 = 5265$ (slide 14).
> - **Division.** Four people around a round table, rotations identical: $4!/4 = 6$ (slide 15).

> [!example] Mixing rules: license plates
> Plates with 3 letters then 3 digits, *or* 2 letters then 4 digits: $26^3 \cdot 10^3 + 26^2 \cdot 10^4 = 17{,}576{,}000 + 6{,}760{,}000 = 24{,}336{,}000$. Product inside each format, sum across the two disjoint formats.

## Non-examples

- **Dependent stages.** Three dice totaling 10: the number of options for the second die depends on the first, so "6 times something" is wrong. Use a tree (27).
- **Overlapping alternatives.** Strings of length 4 over $\{0,1\}$ that start with 1 *or* end with 1: $8 + 8 = 16$ double-counts the 4 strings that do both. The right count is $16 - 4 = 12$ (or $2^4 - 2^2 = 12$ by complement).

## Template: decide which rule

```
1. Write one outcome as a sequence of decisions: (d1, d2, ..., dk).
2. Does the number of options for each di stay the same whatever came before?
     yes -> product rule: n1 * n2 * ... * nk
     no  -> split into cases (sum rule) or draw a counting tree
3. Are the cases disjoint?  yes -> add.  no -> inclusion-exclusion.
4. Did I count each true outcome the same number x of times?  -> divide by x.
5. Is the complement easier ("at least one" -> "none")?  -> subtract.
```

## Common mistakes

- Adding counts of cases that overlap.
- Multiplying when later options depend on earlier ones.
- Using the division rule when the overcount is not uniform (some outcomes counted more often than others).
- Forgetting that "at least one" is almost always easiest by complement. See [[Misconception Catalog]].

## Where it appears

- [[L19 Combinatorics]] slides 8 to 15 and every counting problem after that; the derivations of [[Permutations]] and [[Combinations]] are product and division rule arguments.
- HW7 Q8 to Q12; see [[HW7 Walkthrough]].
- Building recurrences in [[L20 Recurrences]]: sum over the last step, product for (last-step choices) times (ways to do the rest).

## On the exam

> [!exam] Inferred from course patterns (confidence: practitioner)
> The final exam's format, scope and date are not in the course materials. Name the rule at each stage ("by the product rule ..."). Unsupported numbers can lose credit, as on the midterm, where answers without supporting work could get none. See [[Exam Question Bank]].

## Sources

- CS 810-B L19 Combinatorics slides 8, 9, 14, 15, Fall 2026; review slide 4 of L20.
- Rosen §6.1.

## Related

- [[Counting]] · [[Counting Trees]] · [[Inclusion-Exclusion]] · [[Permutations]] · [[Set Cardinality]] · [[Set Operations]] · [[L19 Combinatorics]]
