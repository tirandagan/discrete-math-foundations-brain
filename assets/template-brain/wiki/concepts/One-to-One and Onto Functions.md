---
type: "concept"
title: "One-to-One and Onto Functions"
domain: "Logic, proofs and foundational discrete mathematics (Stevens CS 810-B, Rosen 8th ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
module: 3
rosen: "2.3"
tags:
  - "domain/logic-proofs-and-foundational-discrete-mathematics-at-the-gradua"
  - "type/concept"
  - "confidence/evidence-based"
  - "module/3"
  - "topic/functions"
confidence: "evidence-based"
related:
  - "[[Functions]]"
  - "[[Bijections and Inverses]]"
  - "[[Set Cardinality]]"
  - "[[L07 Functions and Cardinality]]"
  - "[[HW4 Walkthrough]]"
source_urls:
  - "https://www.mheducation.com/highered/product/discrete-mathematics-applications-rosen/M9781259676512.html"
---

# One-to-One and Onto Functions

A function is **one-to-one** (injective) if different inputs always give different outputs, and **onto** (surjective) if every element of the codomain is hit. Each property has a fixed quantifier recipe, and the recipes are what graders check.

> [!definition] One-to-one and onto (CS 810-B L07, slides 13 and 14; Rosen §2.3)
> For $f : D \to C$:
> - **onto** iff range $=$ codomain iff $\forall y \in C\ \exists x \in D,\ f(x) = y$;
> - **one-to-one** iff every element of the range is hit by only one domain element iff $\forall x, y \in D,\ f(x) = f(y) \to x = y$.

## Intuition

Read the arrow diagram from the codomain side. Onto: **no target is missed**. One-to-one: **no target is hit twice**. In the course analogy (courses $\to$ faculty), onto means every faculty member teaches, one-to-one means nobody teaches two courses.

The negations, via [[Negating Quantified Statements]]:
- not onto: $\exists y \in C\ \forall x \in D,\ f(x) \ne y$ (one missed target);
- not one-to-one: $\exists x, y \in D,\ x \ne y \wedge f(x) = f(y)$ (one collision).

## Picture

![[L07-function-arrow-gallery.svg]]
*Notice: panels 2 and 3 are mirror failures: panel 2 misses a target (not onto) but has no collisions; panel 3 has a collision (not one-to-one) but misses nothing.*

## Worked examples (HW4)

**Q5: $f : \mathbb{Z} \to \mathbb{Z}$, $f(x) = x + 2$ is onto and one-to-one.**
(Onto) Let $y \in \mathbb{Z}$. Take $x = y - 2$; $x \in \mathbb{Z}$ and $f(x) = (y - 2) + 2 = y$.
(One-to-one) If $f(x) = f(y)$ then $x + 2 = y + 2$, so $x = y$.

**Q6: $g : \mathbb{R} \to \mathbb{R}$, $g(x) = x^2$ is not onto.** Consider $y = -1$. For every real $x$, $x^2 \ge 0 > -1$, so $g(x) \ne -1$.

**Q7: $h : \mathbb{R} \to (0, \infty)$, $h(x) = e^x$ is one-to-one.** If $e^x = e^y$, taking natural logs gives $x = y$.

## Non-example

$f : \mathbb{Z} \to \mathbb{Z}$, $f(x) = 2x$ is one-to-one but **not onto**: solving $2x = 1$ gives $x = \tfrac12 \notin \mathbb{Z}$. The same formula with codomain $E$ (the evens) *is* onto. Codomain choice changes the answer.

## Proof template

```text
(f is onto) Let y be an arbitrary element of C.
   Scratch work: solve f(x) = y for x, giving x = ____.
   Consider x = ____. Note x ∈ D because ____.
   Then f(x) = ____ = y. So every y ∈ C has a preimage, and f is onto.

(f is one-to-one) Let x, y ∈ D and suppose f(x) = f(y).
   By the definition of f, ____ = ____.
   Therefore x = y (algebra: ____). So f is one-to-one.

(not onto) Consider y = ____ ∈ C. For every x ∈ D, f(x) ____ ≠ y.
(not one-to-one) Consider x = __ and y = __. x ≠ y but f(x) = f(y) = __.
```

## Common mistakes

- Starting an onto proof from $x$ ("$f(3) = 5$") instead of an arbitrary $y$.
- Not checking that the solved $x$ is in the domain.
- Proving "$x = y \Rightarrow f(x) = f(y)$" (true for every function) instead of the converse.
- Dividing by something that could be zero in a one-to-one proof (e.g. $nx = ny$ needs $n \ne 0$).
- Ending with the wrong label (the HW4 sample solution's Q8 concludes "so $f$ is onto" after the one-to-one part). Make each conclusion match its part.

## Where it appears

- [[L06 Sets]] slides 25 and 26, [[L07 Functions and Cardinality]] slides 13 and 14, L12 slide 21.
- [[HW4 Walkthrough]] Q5 to Q8.
- Later: one-to-one maps underlie [[Countability]]; the pigeonhole idea in [[Counting]] says no one-to-one map exists from a bigger finite set to a smaller one.

## On the exam

Midterm question 4 can be "prove $f$ is one-to-one / onto / a bijection" or "prove $f$ is not ...". Proof-idea points for the correct quantifier skeleton; fully-correct points for the algebra and the domain check. See [[Exam Question Bank]].

## Sources

- CS 810-B L06 slides 24 to 26, L07 slides 12 to 14, L12 slide 21, Fall 2026; HW4 and sample solution.
- Rosen, 8th ed., §2.3.

## Related

- [[Functions]] · [[Bijections and Inverses]] · [[Set Cardinality]] · [[Negating Quantified Statements]] · [[Countability]]
- [[L07 Functions and Cardinality]] · [[HW4 Walkthrough]] · [[Misconception Catalog]]
