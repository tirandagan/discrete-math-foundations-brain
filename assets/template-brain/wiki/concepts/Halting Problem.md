---
type: "concept"
title: "Halting Problem"
domain: "Logic, proofs and foundational discrete mathematics (Stevens CS 810-B, Rosen 8th ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
module: 8
rosen: "3.1, 13.5"
tags:
  - "domain/logic-proofs-and-foundational-discrete-mathematics-at-the-gradua"
  - "type/concept"
  - "confidence/evidence-based"
  - "module/8"
  - "topic/computability"
confidence: "evidence-based"
related:
  - "[[Computability]]"
  - "[[Problem Reductions]]"
  - "[[Diagonalization]]"
  - "[[Proof by Contradiction]]"
  - "[[L26 Computability and Reductions]]"
  - "[[Misconception Catalog]]"
source_urls:
  - "https://www.mheducation.com/highered/product/discrete-mathematics-applications-rosen/M9781259676512.html"
  - "https://doi.org/10.1112/plms/s2-42.1.230"
  - "https://plato.stanford.edu/entries/turing-machine/"
---

# Halting Problem

The halting problem asks, given a machine $M$ and an input $w$, whether $M$ eventually stops on $w$; it is recognizable (just run $M$ and wait) but undecidable (no machine can always answer, including "no").

> [!definition] Halting problem (CS 810-B L26, slide 10)
> $$L_h=\{\langle M,w\rangle\mid M\text{ halts on input }w\}$$
> where $\langle M,w\rangle$ is a binary encoding of the machine $M$ and the string $w$. "Halts" means $M$ accepts or rejects; the alternative is running forever.

## Intuition

Waiting is a one-sided test. If $M$ halts, you will see it eventually. If $M$ has not halted after a billion steps, you still do not know whether it never will. A decider would have to answer "never" with certainty in finite time, and the proof shows that ability would let you solve $L_u$, which in turn would let you beat the diagonal language $L_d$.

## Picture

![[L26-paradox-machine-md.svg]]
*Notice: the "do the opposite" wrapper is the same idea Rosen §3.1 uses for halting directly; the course applies it to $L_u$ and then reduces $L_u$ to $L_h$.*

## Proof 1: $L_h$ is recognizable (slide 11)

$M_h$: on input $\langle M,w\rangle$, simulate $M$ on $w$; accept if $M$ accepts or rejects. If $M$ halts on $w$, $M_h$ accepts. If not, $M_h$ runs forever and never accepts. So $L(M_h)=L_h$.

## Proof 2: $L_h$ is undecidable (slide 11)

Suppose $M_h$ **decides** $L_h$. Build $M_u$: on input $\langle M,w\rangle$,
1. run $M_h$ on $\langle M,w\rangle$;
2. if $M_h$ rejects ($M$ loops on $w$), reject;
3. otherwise $M$ halts on $w$, so run $M$ on $w$ to completion and accept or reject as $M$ does.

$M_u$ always halts, and it accepts exactly when $M$ accepts $w$. So $M_u$ decides $L_u$, which is undecidable. Contradiction; no $M_h$ exists.

This is a [[Problem Reductions|reduction]] from $L_u$ (known undecidable) to $L_h$ (new), wrapped in a [[Proof by Contradiction]].

## The classic one-step version (Rosen §3.1)

Rosen proves the same theorem directly: assume a procedure $H(P,I)$ that answers "halts" or "loops forever." Build $K(P)$: if $H(P,P)$ says "halts," loop forever; if it says "loops forever," halt. Then $K(K)$ halts iff $H(K,K)$ says it loops forever iff $K(K)$ does not halt. Contradiction. The course's route ($L_d\to L_u\to L_h$) uses the same self-reference but splits it into a diagonal step and a reduction step, which is the version to reproduce on a CS 810-B exam.

## Worked example: the chain

$$L_d\ \text{(unrecognizable)}\ \xrightarrow{\ M_d\text{ uses }M_u\ }\ L_u\ \text{(undecidable)}\ \xrightarrow{\ M_u\text{ uses }M_h\ }\ L_h\ \text{(undecidable)}$$

Each arrow reads "a decider for the right-hand problem would give a decider for the left-hand one."

## Non-example

"Does $M$ halt on $w$ within 1000 steps?" is decidable: simulate 1000 steps and answer. The bound is what makes the difference.

## Proof template (undecidable via reduction from $L_u$)

```
Suppose L is decidable, with decider D.
Build M_u: on input ⟨M, w⟩,
   [construct an input for D from ⟨M, w⟩], run D on it,
   [use D's answer, plus safe simulations, to decide whether M accepts w].
M_u always halts and accepts exactly when w ∈ L(M), so M_u decides L_u.
But L_u is undecidable. Contradiction, so L is undecidable.
```

## Common mistakes

- Running $M$ on $w$ **before** consulting $M_h$; then $M_u$ may loop and is not a decider.
- Concluding "halting is unrecognizable." It is recognizable; its complement is the unrecognizable one (if both were recognizable, $L_h$ would be decidable).
- Reducing $L_h$ to $L_u$ and claiming that shows $L_h$ undecidable: wrong direction.
- Thinking undecidable means "hard for some inputs." It means no single machine is correct on all inputs.

## Where it appears

[[L26 Computability and Reductions]] (exercise on slides 10 to 11). Background: [[Diagonalization]], [[Computability]].

## On the exam

The in-class exercise ("prove $L_h$ recognizable; prove it undecidable") is the most exam-shaped computability item in the materials. See [[Exam Question Bank]], [[Final Exam Review Pack]] and [[Misconception Catalog]].

## Sources

- CS 810-B L26 slides 8 to 11, Fall 2026.
- Rosen §3.1 (halting problem, informal proof) and §13.5 (Turing machine version).
- Turing 1936: https://doi.org/10.1112/plms/s2-42.1.230 · SEP Turing machines: https://plato.stanford.edu/entries/turing-machine/

## Related

[[Computability]] · [[Problem Reductions]] · [[Diagonalization]] · [[Proof by Contradiction]] · [[Countability]] · [[Misconception Catalog]]
