---
type: "concept"
title: "Countability"
domain: "Logic, proofs and foundational discrete mathematics (Stevens CS 810-B, Rosen 8th ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
module: 8
rosen: "2.5"
tags:
  - "domain/logic-proofs-and-foundational-discrete-mathematics-at-the-gradua"
  - "type/concept"
  - "confidence/evidence-based"
  - "module/8"
  - "topic/countability"
confidence: "evidence-based"
related:
  - "[[Set Cardinality]]"
  - "[[Bijections and Inverses]]"
  - "[[Diagonalization]]"
  - "[[L25 Countability and Diagonalization]]"
  - "[[L07 Functions and Cardinality]]"
  - "[[Computability]]"
source_urls:
  - "https://www.mheducation.com/highered/product/discrete-mathematics-applications-rosen/M9781259676512.html"
  - "https://mathshistory.st-andrews.ac.uk/Biographies/Cantor/"
---

# Countability

A set is countable if it is finite or can be put in one-to-one correspondence with $\mathbb{N}$, which is the same as saying its elements can be listed $f(0),f(1),f(2),\dots$ with every element appearing exactly once; an infinite set that cannot be listed this way is uncountable.

> [!definition] Countable and uncountable (CS 810-B L25, slide 12; L26, slide 4)
> - $S$ is **countable** if $S$ is finite or $|S|=|\mathbb{N}|$, that is, there is a bijection $f:\mathbb{N}\to S$.
> - $S$ is **uncountable** if $S$ is infinite and its cardinality is strictly greater than that of $\mathbb{N}$.
>
> In this course $\mathbb{N}=\{0,1,2,\dots\}$.

## Intuition

"Countable" means "listable." You do not need a formula that is easy to compute, just a rule that reaches every element at some finite position. The trick with infinite sets is the order: listing $\mathbb{Z}$ as $0,1,2,\dots$ never reaches $-1$, but zig-zagging $0,-1,1,-2,2,\dots$ reaches everything. Cardinality via bijections is from [[L07 Functions and Cardinality]] and [[Set Cardinality]].

## Picture

![[L25-z-and-q-enumeration-anim.svg]]
*Notice: both listings visit every element after finitely many steps; that, and nothing more, is what a bijection with $\mathbb{N}$ requires.*

## The course's catalogue

| Countable (L25 slide 12, L26 slide 4) | Uncountable (L25 slides 14 to 15, L26 slide 4) |
|---|---|
| any finite set, e.g. $\{1,2,3\}$ | $[0,1)$ (diagonalization) |
| $\mathbb{N}$, $2\mathbb{N}$ (evens) | $\mathbb{R}$ |
| $\mathbb{Z}$ | $\mathcal{P}(\mathbb{N})$ |
| $\mathbb{Q}$ (proof omitted in lecture) | any superset of an uncountable set |
| subsets of countable sets | |
| finite unions and products of countable sets | |
| $\Sigma^*$ (all finite strings over a finite alphabet) | $\mathcal{P}(\Sigma^*)$ (all languages) |

## Worked example: $\mathbb{Z}$ is countable (L25, slide 13)

$f(n)=n/2$ for even $n$, $f(n)=(-1-n)/2$ for odd $n$.

- **Onto.** For $y\ge0$, $f(2y)=y$. For $y<0$, $-1-2y$ is odd and positive, and $f(-1-2y)=y$.
- **One-to-one.** Even inputs give values $\ge0$, odd inputs give values $<0$, so $f(x)=f(y)$ forces equal parity; then each formula is invertible, so $x=y$.

## Worked example: $\mathbb{Q}$ is countable (Rosen §2.5)

Arrange positive fractions $p/q$ in a grid (column $p$, row $q$) and walk the anti-diagonals $p+q=2,3,4,\dots$, skipping any fraction equal to one already listed ($2/2$, $2/4$, ...). Every positive rational $p/q$ appears on diagonal $p+q$, after finitely many steps: $1, 2, \tfrac12, \tfrac13, 3, 4, \tfrac32, \tfrac23, \tfrac14, \dots$ Then list $0, r_1, -r_1, r_2, -r_2,\dots$ for all of $\mathbb{Q}$.

## Non-example

$[0,1)$ is infinite but not countable: Cantor's diagonal argument builds, from any proposed list, a number the list misses ([[Diagonalization]]).

## Proof template: "$S$ is countable"

```
Proof. Define f : ℕ → S by f(n) = ____.
(Well-defined) f(n) ∈ S for every n ∈ ℕ because ____.
(Onto) Let y ∈ S. [Cases if needed.] Then n = ____ ∈ ℕ and f(n) = y.
(One-to-one) Suppose f(x) = f(y). [Cases if needed.] Then ____, so x = y.
So f is a bijection and S is countable.
```

Alternative shortcut the course allows: show $S$ is a subset of a known countable set, or a finite union or product of countable sets.

## Common mistakes

- Equating "infinite" with "uncountable."
- Proving only onto, or only one-to-one. See [[One-to-One and Onto Functions]] and [[Bijections and Inverses]].
- Listing in an order that never finishes one part (all positives before any negatives).
- Forgetting to check that $f(n)$ actually lands in $S$.

## Where it appears

[[L25 Countability and Diagonalization]] (definitions, $2\mathbb{N}$, $\mathbb{Z}$), [[L26 Computability and Reductions]] (TMs and $\Sigma^*$ are countable, languages are not, so some languages are unrecognizable; see [[Computability]]). Background: [[L07 Functions and Cardinality]], [[Power Set]].

## On the exam

A countability proof is a bijection proof, the same skill as the midterm's set/function question (Q4 slot). See [[Exam Question Bank]] and [[Final Exam Review Pack]] (final scope inferred).

## Sources

- CS 810-B L25 slides 12 to 13 and L26 slides 4 and 6, Fall 2026.
- Rosen §2.5 (cardinality of sets; positive rationals countable).
- MacTutor Cantor: https://mathshistory.st-andrews.ac.uk/Biographies/Cantor/

## Related

[[Set Cardinality]] · [[Bijections and Inverses]] · [[One-to-One and Onto Functions]] · [[Diagonalization]] · [[Power Set]] · [[Computability]] · [[Proof by Cases]]
