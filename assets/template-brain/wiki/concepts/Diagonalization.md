---
type: "concept"
title: "Diagonalization"
domain: "Logic, proofs and foundational discrete mathematics (Stevens CS 810-B, Rosen 8th ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
module: 8
rosen: "2.5, 13.5"
tags:
  - "domain/logic-proofs-and-foundational-discrete-mathematics-at-the-gradua"
  - "type/concept"
  - "confidence/evidence-based"
  - "module/8"
  - "topic/countability"
confidence: "evidence-based"
related:
  - "[[Countability]]"
  - "[[Proof by Contradiction]]"
  - "[[Halting Problem]]"
  - "[[L25 Countability and Diagonalization]]"
  - "[[L26 Computability and Reductions]]"
  - "[[Set Cardinality]]"
source_urls:
  - "https://www.mheducation.com/highered/product/discrete-mathematics-applications-rosen/M9781259676512.html"
  - "https://mathshistory.st-andrews.ac.uk/Biographies/Cantor/"
  - "https://plato.stanford.edu/entries/set-theory/"
---

# Diagonalization

Diagonalization is a proof by contradiction that defeats any claimed complete list by building a new object that differs from the $i$-th item in its $i$-th position; Cantor used it to show $[0,1)$ is uncountable, and L26 reuses it to build a language no Turing machine recognizes.

> [!definition] Cantor's diagonal argument (CS 810-B L25, slides 14 to 15)
> Suppose $f:\mathbb{N}\to[0,1)$ is a bijection, and write $f(i)=0.d_{i0}d_{i1}d_{i2}\cdots$. Let $x=0.e_0e_1e_2\cdots$ with $e_i=2$ if $d_{ii}=1$ and $e_i=1$ if $d_{ii}\ne1$. Then $x\in[0,1)$ but $x\ne f(i)$ for every $i$ (they differ at digit $i$), so $f$ is not onto. Contradiction. Hence $[0,1)$, and therefore $\mathbb{R}$, is uncountable.

## Intuition

Lay the list out as a table: row $i$ is the $i$-th item, column $j$ is its $j$-th "feature." Any single object can be checked against row $i$ at one position, and the diagonal gives each row its own private position. Change every diagonal entry and you get an object that disagrees with every row somewhere, so it cannot be any row. The only thing that varies between applications is what the rows and columns are.

## Picture

![[L25-diagonal-flip-anim.svg]]
*Notice: $x$ is not "a little different from everything"; it is different from row $i$ at exactly position $i$, which is all the proof needs.*

## Two uses in the course

| | Cantor (L25) | Unrecognizable language (L26, slide 7) |
|---|---|---|
| Rows | the listed reals $f(0), f(1), \dots$ | all Turing machines $M$ |
| Columns | digit positions $0,1,2,\dots$ | all strings, including each $\langle M\rangle$ |
| Entry | digit $d_{ij}$ | 1 if $M$ accepts the string, else 0 |
| Flip | $e_i\ne d_{ii}$ | $\langle M\rangle\in L_d$ iff $\langle M\rangle\notin L(M)$ |
| Conclusion | $x$ is on no row: $[0,1)$ uncountable | $L_d$ is no machine's language: unrecognizable |

The L26 version: for any TM $M$, if $\langle M\rangle\in L(M)$ then $\langle M\rangle\notin L_d$, and if $\langle M\rangle\notin L(M)$ then $\langle M\rangle\in L_d$. Either way $L(M)\ne L_d$. That one fact powers the whole chain in [[Problem Reductions]] and the [[Halting Problem]].

## Worked example

List: $f(0)=0.1415\ldots$, $f(1)=0.3133\ldots$, $f(2)=0.5000\ldots$, $f(3)=0.7182\ldots$ Diagonal digits $1,1,0,2$ give $e=2,2,1,1$, so $x=0.2211\ldots$, which differs from $f(0)$ in digit 0, $f(1)$ in digit 1, and so on.

## Non-example

Diagonalizing a list of rationals produces a real number that need not be rational, so there is no contradiction: $\mathbb{Q}$ really is countable ([[Countability]]). Diagonalization works only when the flipped object is guaranteed to belong to the set being listed.

## Why the digits 1 and 2

Some reals have two decimal expansions, $0.0999\ldots=0.1000\ldots$. If $x$ were allowed 0s and 9s, "differs in a digit" might not mean "different number." Using only 1 and 2 rules this out.

## Proof template

```
Suppose, for contradiction, that f : ℕ → S is onto (a complete list).
Write each f(i) by its features: f(i) has feature j equal to d_ij.
Define x by: feature i of x = something ≠ d_ii.
Check x ∈ S.
For every i, x and f(i) differ at feature i, so x ≠ f(i).
So x is not in the range of f, contradicting onto. Hence no such f exists.
```

## Common mistakes

- Forgetting to check that the constructed object is in the set (e.g. a valid real in $[0,1)$).
- Changing digits off the diagonal; the proof needs one guaranteed disagreement per row.
- Concluding "the list was badly chosen." The argument works for every list, which is the point.
- Mixing up the conclusion: diagonalization shows "not onto," which rules out a bijection.

## Where it appears

[[L25 Countability and Diagonalization]] (Cantor), [[L26 Computability and Reductions]] ($L_d$, the contrary machine $M_d$). Logic pattern: [[Proof by Contradiction]].

## On the exam

Likely asked as "explain or reproduce the diagonal argument" or as the first step of an undecidability argument; see [[Exam Question Bank]] and [[Final Exam Review Pack]] (final scope inferred).

## Sources

- CS 810-B L25 slides 14 to 15 and L26 slides 4 and 7, Fall 2026.
- Rosen §2.5 (Cantor diagonalization argument).
- MacTutor Cantor: https://mathshistory.st-andrews.ac.uk/Biographies/Cantor/ · SEP set theory: https://plato.stanford.edu/entries/set-theory/
- Canon seed: `references/canon/005-georg-cantor-uber-eine-elementare-frage-der-mannigfaltigkeitsleh.md`.

## Related

[[Countability]] · [[Set Cardinality]] · [[Proof by Contradiction]] · [[Halting Problem]] · [[Computability]] · [[Problem Reductions]] · [[Indirect Proof]]
