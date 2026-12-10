---
type: "concept"
title: "Problem Reductions"
domain: "Logic, proofs and foundational discrete mathematics (Stevens CS 810-B, Rosen 8th ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
module: 8
rosen: "13.5"
tags:
  - "domain/logic-proofs-and-foundational-discrete-mathematics-at-the-gradua"
  - "type/concept"
  - "confidence/evidence-based"
  - "module/8"
  - "topic/computability"
confidence: "evidence-based"
related:
  - "[[Halting Problem]]"
  - "[[Computability]]"
  - "[[Proof by Contradiction]]"
  - "[[Proof by Contrapositive]]"
  - "[[L26 Computability and Reductions]]"
  - "[[Misconception Catalog]]"
source_urls:
  - "https://www.mheducation.com/highered/product/discrete-mathematics-applications-rosen/M9781259676512.html"
  - "https://plato.stanford.edu/entries/computability/"
---

# Problem Reductions

A reduction from problem $A$ to problem $B$ shows how to solve $A$ using a solver for $B$ as a subroutine; to prove a new problem $B$ undecidable, you reduce a problem $A$ already known to be undecidable **to** $B$, so that a decider for $B$ would give an impossible decider for $A$.

> [!definition] Reduction as a proof strategy (CS 810-B L26, slide 9)
> To prove $L$ unrecognizable or undecidable, by contradiction:
> 1. Suppose $L$ were recognizable or decidable.
> 2. Use its recognizer or decider to recognize or decide a language already known not to be.
> 3. Contradiction.
>
> The slide notes the same strategy proves NP-hardness and is a general problem-solving method.

## Direction matters

Write "$A$ reduces to $B$" when a solver for $B$ yields a solver for $A$. What you prove is the implication
$$B\text{ decidable}\ \to\ A\text{ decidable},$$
and what you use is its contrapositive, $A$ undecidable $\to$ $B$ undecidable ([[Proof by Contrapositive]]). So the known-hard problem is $A$, on the **left**, and the new problem is $B$. If you reverse it (solve the new problem using a solver for the hard one) you have only shown the new problem is no harder than the hard one, which says nothing: a powerful subroutine can solve easy problems too.

## Picture

![[L26-reduction-direction.svg]]
*Notice: "if B were solvable, then A would be." The arrow always starts at the problem you already know is impossible.*

## Worked example: the course chain

| Known hard $A$ | New $B$ | Construction (L26) |
|---|---|---|
| $L_d$ (unrecognizable) | $L_u$ | $M_d$: run $M_u$ on $\langle M,\langle M\rangle\rangle$, flip the answer (slide 9) |
| $L_u$ | $L_h$ | $M_u$: ask $M_h$; if it halts, run $M$ and copy the answer (slide 11) |
| $L_u$ | $L_P$ (nontrivial $P$) | build $A$ with $L(A)=L_-$ or $\varnothing$ depending on whether $M$ accepts $w$; ask $M_P$ about $\langle A\rangle$ (Rice, slide 13) |

## Worked example: $L_{ne}=\{\langle M\rangle\mid L(M)\ne\varnothing\}$ is undecidable

(An exercise on the extended L26 deck.) **By Rice:** "nonempty" is a property of $L(M)$, and it is nontrivial ($\Sigma^*$ has it, $\varnothing$ does not). **Directly, reducing $L_u$ to $L_{ne}$:** suppose $D$ decides $L_{ne}$. On $\langle M,w\rangle$, build $A_{M,w}$: "on any input $x$, ignore $x$, run $M$ on $w$, accept if $M$ accepts." Then $L(A_{M,w})=\Sigma^*$ if $M$ accepts $w$ and $\varnothing$ otherwise. Run $D$ on $\langle A_{M,w}\rangle$ and copy its answer. This decides $L_u$. Contradiction.

## Non-example (the wrong direction)

"I can solve $L_{ne}$ using a decider for $L_h$, so $L_{ne}$ is undecidable." Wrong: this reduces $L_{ne}$ to $L_h$, the reverse of what is needed. It shows $L_{ne}$ is no harder than $L_h$, which is consistent with $L_{ne}$ being easy.

## Proof template

```
Goal: B is undecidable.
Known: A is undecidable.
Suppose, for contradiction, D_B decides B.
Build D_A: on input a (an instance of A),
   transform a into an instance b of B   [this step must always halt],
   run D_B on b,
   output [D_B's answer, or its opposite].
Show: a ∈ A  iff  D_A accepts a; and D_A always halts.
So D_A decides A, contradicting that A is undecidable. Hence B is undecidable.
```

## Common mistakes

- **Reversing the direction** (the big one). Ask: "which decider am I pretending to have?" It must be the one for the new problem.
- Building a transformation that might itself loop. The construction of $A_{M,w}$ only writes down a machine; it never runs $M$.
- Forgetting to argue the constructed decider always halts.
- Getting the answer's polarity wrong. If $D_B$ answers the complement question, flip it, as in the Rice proof.

## Where it appears

[[L26 Computability and Reductions]] (slides 9 to 13). Used for [[Halting Problem]], Rice's theorem, and in later courses for NP-hardness. Logic background: [[Proof by Contradiction]], [[Conditional Statements]].

## On the exam

Expect at most a short reduction if computability is tested on the final; the format is not in the materials. See [[Exam Question Bank]], [[Final Exam Review Pack]] and [[Misconception Catalog]].

## Sources

- CS 810-B L26 slides 9 to 13 and the extended deck's Rice exercise slides, Fall 2026.
- Rosen §13.5.
- SEP computability: https://plato.stanford.edu/entries/computability/

## Related

[[Halting Problem]] · [[Computability]] · [[Diagonalization]] · [[Proof by Contradiction]] · [[Proof by Contrapositive]] · [[Conditional Statements]] · [[Misconception Catalog]]
