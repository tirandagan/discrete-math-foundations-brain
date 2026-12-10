---
type: "concept"
title: "Inclusion-Exclusion"
domain: "Logic, proofs and foundational discrete mathematics (Stevens CS 810-B, Rosen 8th ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
module: 7
rosen: "6.1, 8.5"
tags:
  - "domain/logic-proofs-and-foundational-discrete-mathematics-at-the-gradua"
  - "type/concept"
  - "confidence/evidence-based"
  - "module/7"
  - "topic/counting"
confidence: "evidence-based"
related:
  - "[[Counting]]"
  - "[[Sum and Product Rules]]"
  - "[[Set Operations]]"
  - "[[Combinations]]"
  - "[[One-to-One and Onto Functions]]"
  - "[[L19 Combinatorics]]"
source_urls:
  - "https://www.mheducation.com/highered/product/discrete-mathematics-applications-rosen/M9781259676512.html"
---

# Inclusion-Exclusion

**To count a union of overlapping sets, add the sizes of the sets, subtract the pairwise overlaps, add back the triple overlaps, and keep alternating.**

> [!definition] Principle of inclusion-exclusion (CS 810-B L19, slide 20; Rosen §8.5 Theorem 1)
> For two sets, $|P \cup Q| = |P| + |Q| - |P \cap Q|$. For three,
> $$|A \cup B \cup C| = |A| + |B| + |C| - |A \cap B| - |A \cap C| - |B \cap C| + |A \cap B \cap C|.$$
> In general,
> $$\Big|\bigcup_{i=1}^{n} P_i\Big| = \sum_{\varnothing \ne X \subseteq \{P_1, \dots, P_n\}} (-1)^{|X|+1}\Big|\bigcap_{P_i \in X} P_i\Big|.$$

## Intuition

The plain sum rule needs disjoint sets. When sets overlap, adding their sizes counts an element in two sets twice; subtracting pairwise intersections fixes that, but an element in all three sets was added 3 times and subtracted 3 times, so it must be added back once. In general an element lying in exactly $j$ of the sets is counted $\binom{j}{1} - \binom{j}{2} + \binom{j}{3} - \dots = 1$ time, by the binomial theorem applied to $(1 - 1)^j = 0$.

## Picture

![[L19-inclusion-exclusion-venn.svg]]
*Notice: track any one region across the three steps; its running count always ends at exactly 1.*

## Worked examples

> [!example] Divisibility
> Integers in $1..100$ divisible by 2, 3 or 5: $50 + 33 + 20 - 16 - 10 - 6 + 3 = 74$. The intersections are multiples of $\operatorname{lcm}$s: 6, 10, 15, 30 (see [[Divisibility]]).

> [!example] Proper colorings of a 4-cycle (L19 exercise, answer in L20 marked slide 9)
> Color the 4 vertices of a cycle with 7 colors so adjacent vertices differ. Let $P_e$ be the colorings where edge $e$'s endpoints match. Forcing any $t$ chosen edges to match leaves $4 - t$ free color classes when $t \le 2$, and forces all four vertices equal when $t \ge 3$. So
> $$7^4 - \binom41 7^3 + \binom42 7^2 - \binom43 7 + \binom44 7 = 2401 - 1372 + 294 - 28 + 7 = 1302.$$

> [!example] Onto functions
> Functions from a 4-element set onto a 3-element set: all $3^4$ functions minus those missing at least one output. Missing a given output: $2^4$; missing two given outputs: $1^4$; missing all three: 0. So $3^4 - \binom31 2^4 + \binom32 1^4 = 81 - 48 + 3 = 36$ (see [[One-to-One and Onto Functions]]).

## Non-example

If the sets are pairwise disjoint, all intersection terms are 0 and the formula collapses to the sum rule. Inclusion-exclusion is also unnecessary when the complement is easy: "at least one yellow in 4 draws" is faster as $9^4 - 6^4$ than as a union of four events.

## Proof template (region argument)

```
Claim: |A1 ∪ ... ∪ An| = alternating sum of intersection sizes.
1. Take any element x of the union; say x lies in exactly j >= 1 of the sets.
2. x is counted in C(j,1) single-set terms, C(j,2) pair terms, ...,
   with signs +, -, +, ...
3. Net count: C(j,1) - C(j,2) + ... = 1 - (1 - 1)^j = 1.
4. Elements outside the union are counted 0 times.
5. So the right side counts each element of the union exactly once.
```

## Common mistakes

- **Stopping after the pairs.** For three sets, the triple term is required.
- **Wrong sign pattern.** Odd-size intersections are added, even-size subtracted.
- **Computing intersections wrongly.** "Divisible by 6 and 10" is divisible by 30, not 60.
- **Forgetting to subtract from the total** when the question asks for elements in *none* of the sets (or for valid colorings, as above). See [[Misconception Catalog]].

## Where it appears

- [[L19 Combinatorics]] slides 20 and 21; L20 marked slides 7 to 9.
- Two-set version is the subtraction rule of [[Sum and Product Rules]].
- Rosen §8.5 and §8.6 (derangements, onto functions).

## On the exam

> [!exam] Inferred from course patterns (confidence: practitioner)
> The final exam's format, scope and date are not in the course materials. A coloring or divisibility union is a natural short exam item. Define your sets in words first ("let $P_e$ be ..."), then write the alternating sum. See [[Exam Question Bank]] and [[Final Exam Review Pack]].

## Sources

- CS 810-B L19 Combinatorics slides 20 and 21, Fall 2026; L20 Recurrences marked slides 7 to 9.
- Rosen §6.1 (subtraction rule), §8.5 Theorem 1.

## Related

- [[Counting]] · [[Sum and Product Rules]] · [[Set Operations]] · [[Combinations]] · [[Divisibility]] · [[One-to-One and Onto Functions]] · [[L19 Combinatorics]]
