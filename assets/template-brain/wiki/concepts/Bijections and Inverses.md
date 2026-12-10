---
type: "concept"
title: "Bijections and Inverses"
domain: "Logic, proofs and foundational discrete mathematics (Stevens CS 810-B, Rosen 8th ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
module: 3
rosen: "2.3, 2.5"
tags:
  - "domain/logic-proofs-and-foundational-discrete-mathematics-at-the-gradua"
  - "type/concept"
  - "confidence/evidence-based"
  - "module/3"
  - "topic/functions"
confidence: "evidence-based"
related:
  - "[[One-to-One and Onto Functions]]"
  - "[[Set Cardinality]]"
  - "[[Functions]]"
  - "[[L07 Functions and Cardinality]]"
  - "[[HW4 Walkthrough]]"
source_urls:
  - "https://www.mheducation.com/highered/product/discrete-mathematics-applications-rosen/M9781259676512.html"
---

# Bijections and Inverses

A **bijection** is a function that is both one-to-one and onto, a perfect pairing of domain and codomain; equivalently, it is a function that can be run backwards. You prove it either by proving both properties or by exhibiting the inverse.

> [!definition] Bijection and inverse (CS 810-B L07 slide 13; Rosen §2.3)
> $f : D \to C$ is a **bijection** (one-to-one correspondence) iff it is one-to-one and onto. Then the **inverse** $f^{-1} : C \to D$ is defined by $f^{-1}(y) = x \iff f(x) = y$, and $f^{-1}(f(x)) = x$, $f(f^{-1}(y)) = y$.

> [!theorem] Inverse criterion
> $f : D \to C$ is a bijection iff there is a function $g : C \to D$ with $g(f(x)) = x$ for all $x \in D$ and $f(g(y)) = y$ for all $y \in C$.
> *Why:* $f(g(y)) = y$ gives onto (take $x = g(y)$); $g(f(x)) = x$ gives one-to-one (if $f(x) = f(x')$, apply $g$).

## Intuition

In the slides' analogy, a bijection means "every faculty member teaches exactly one course". The course-to-faculty map can then be reversed into a faculty-to-course map. The course's main use of bijections is to *define* equal size ([[Set Cardinality]]), so a bijection proof is also a cardinality proof.

## Picture

![[L07-hilbert-hotel-nZ-anim.svg]]
*Notice: guests $x$ go to rooms $3x$; the reverse arrows $y \mapsto y/3$ are the inverse, and their existence is what certifies the pairing as perfect.*

## Worked example: HW4 Q8, $|n\mathbb{Z}| = |\mathbb{Z}|$

Let $n$ be a positive integer, $n\mathbb{Z} = \{x \in \mathbb{Z} \mid \exists k \in \mathbb{Z},\ x = kn\}$, and $f : \mathbb{Z} \to n\mathbb{Z}$, $f(x) = nx$ (well defined: $nx$ is a multiple of $n$).

**Route 1: both properties.**
(Onto) Let $y \in n\mathbb{Z}$; then $y = nk$ for an integer $k$, and $f(k) = y$.
(One-to-one) If $nx = ny$ then, since $n \ne 0$, $x = y$.
So $f$ is a bijection and $|n\mathbb{Z}| = |\mathbb{Z}|$.

**Route 2: give the inverse.** $g : n\mathbb{Z} \to \mathbb{Z}$, $g(y) = y/n$. It lands in $\mathbb{Z}$ because $y = kn$ gives $g(y) = k$. Then $g(f(x)) = nx/n = x$ and $f(g(y)) = n(y/n) = y$. The HW4 solution notes that $g$ itself is also a valid bijection for the problem.

**L12 review (Rosen §2.3 #79b):** two $m$-element sets $S = \{s_1, \dots, s_m\}$ and $T = \{t_1, \dots, t_m\}$ are in bijection via $f(s_i) = t_i$; the inverse is $t_i \mapsto s_i$.

## Non-example

$f : \mathbb{R} \to \mathbb{R}$, $f(x) = x^2$ has no inverse: $f(-2) = f(2)$ (so "$f^{-1}(4)$" would need two values) and $-1$ is never hit. Restricting to $f : [0,\infty) \to [0,\infty)$ fixes both, with inverse $\sqrt{y}$.

## Proof template

```text
Claim: f : D → C, f(x) = ____, is a bijection.
(0) f is well defined: for each x ∈ D, f(x) ∈ C because ____.
Route 1:
(onto)  Let y ∈ C. Consider x = ____ ∈ D. f(x) = ____ = y.
(1-1)   Suppose f(x) = f(y). Then ____, so x = y.
Since f is one-to-one and onto, f is a bijection.
Route 2:
Define g : C → D by g(y) = ____ (check g(y) ∈ D).
g(f(x)) = ____ = x for all x ∈ D, and f(g(y)) = ____ = y for all y ∈ C.
So g = f⁻¹ and f is a bijection.
```

## Common mistakes

- Checking only one composition for the inverse route: both $g \circ f$ and $f \circ g$ must be identities.
- Forgetting that $g$ must map into $D$ (e.g. $y/n$ is an integer only because $y \in n\mathbb{Z}$).
- Proving onto and one-to-one but never stating "so $f$ is a bijection" (and, for cardinality, "so $|D| = |C|$").
- Writing $f^{-1}$ for a function that is not a bijection.

## Where it appears

- [[L07 Functions and Cardinality]] and the cardinality proofs at the start of [[L08 Mathematical Induction]].
- [[HW4 Walkthrough]] Q5 and Q8; L12 functions exercise ([[L12 Midterm Review]]).
- Later: [[Graph Isomorphism]] is a bijection between vertex sets that preserves edges; [[Countability]] is a bijection with $\mathbb{N}$.

## On the exam

"Prove $f$ is a bijection" or "prove $|A| = |B|$" is a standard midterm question 4. Label the parts (onto, one-to-one) or (inverse, both compositions). See [[Exam Question Bank]].

## Sources

- CS 810-B L07 slides 13 to 15, L08 slides 5 to 10, L12 slides 24 and 25, Fall 2026; HW4 Q5 and Q8 sample solutions.
- Rosen, 8th ed., §2.3 (Functions, inverse functions), §2.5 (Cardinality).

## Related

- [[One-to-One and Onto Functions]] · [[Set Cardinality]] · [[Functions]] · [[Graph Isomorphism]] · [[Countability]]
- [[L07 Functions and Cardinality]] · [[HW4 Walkthrough]] · [[Proof Techniques Toolkit]]
