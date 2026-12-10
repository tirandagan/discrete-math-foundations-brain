---
type: "concept"
title: "Computability"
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
  - "[[Problem Reductions]]"
  - "[[Diagonalization]]"
  - "[[Countability]]"
  - "[[Finite Automata]]"
  - "[[L26 Computability and Reductions]]"
source_urls:
  - "https://www.mheducation.com/highered/product/discrete-mathematics-applications-rosen/M9781259676512.html"
  - "https://doi.org/10.1112/plms/s2-42.1.230"
  - "https://plato.stanford.edu/entries/computability/"
  - "https://plato.stanford.edu/entries/church-turing/"
  - "https://plato.stanford.edu/entries/turing-machine/"
---

# Computability

Computability asks which yes/no problems (languages) some Turing machine can solve: a language is decidable if a machine always halts with the right answer, recognizable if a machine accepts exactly its members but may run forever on the rest, and the course shows that some languages are neither and some are recognizable but not decidable. This hub routes to the L26 notes.

> [!definition] Turing machine, recognizable, decidable (CS 810-B L26, slides 5 to 6)
> - A **Turing machine** is like a DFA but has an infinite tape with a read/write head; transitions depend on state and tape symbol and can change state, write, move left or right, or accept/reject. It may loop forever.
> - $L(M)=\{w\in\Sigma^*\mid M\text{ accepts }w\}$ (looping counts as not accepting).
> - $L$ is **recognizable** if $L=L(M)$ for some TM $M$.
> - $L$ is **decidable** if some TM accepts every string in $L$ and rejects every string not in $L$.
>
> **Church-Turing thesis:** any computable function can be computed by a Turing machine.

## Route map

| If you need... | Go to |
|---|---|
| Why some languages have no machine at all ($L_d$) | [[Diagonalization]], [[Countability]] |
| The halting problem: recognizable but undecidable | [[Halting Problem]] |
| How to prove a new problem undecidable | [[Problem Reductions]] |
| The weaker model, and what it cannot do | [[Finite Automata]], [[Pumping Lemma]] |
| The lecture | [[L26 Computability and Reductions]] |

## Intuition

Two separate facts make computability work. **Counting:** every program is a finite binary string, so there are only countably many programs, while there are uncountably many languages ($\mathcal{P}(\Sigma^*)$). Most languages therefore have no program. **Self-reference:** programs can take programs as input, so you can build a program that does the opposite of what some claimed analyzer predicts about it. The first fact says unsolvable problems exist; the second names them.

## Picture

![[L26-language-classes-map.svg]]
*Notice: decidable sits strictly inside recognizable, and both are tiny compared with the uncountable set of all languages.*

## Worked example: decidable but not regular

$\{0^n1^n\mid n\ge0\}$ is not regular (pumping lemma) but is decidable. The lecture's TM (slide 5): mark the first unmarked 0; go to the end and mark the last unmarked 1; repeat until all 0s are marked; accept iff all 1s are marked (reject if a 1 is missing when needed). Every step makes progress, so it always halts.

## Key results (L26)

| Language | Status | Why |
|---|---|---|
| $L_d=\{\langle M\rangle\mid\langle M\rangle\notin L(M)\}$ | unrecognizable | diagonalization (slide 7) |
| $L_u=\{\langle M,w\rangle\mid w\in L(M)\}$ | recognizable, undecidable | universal TM simulates (slide 8); $M_d$ from $M_u$ decides $L_d$ (slide 9) |
| $L_h=\{\langle M,w\rangle\mid M\text{ halts on }w\}$ | recognizable, undecidable | simulate (slide 11); reduction from $L_u$ |
| $L_P=\{\langle M\rangle\mid L(M)\text{ has }P\}$, $P$ nontrivial | undecidable | Rice's theorem (slides 12 to 13) |

## Non-example

"$M$ accepts some string within 10 steps" is decidable: in 10 steps the head can see only the first 11 tape cells, so it suffices to simulate 10 steps on each of the finitely many strings of length at most 11. Rice's theorem does not apply because the property is about the machine's running time, not its language.

## Proof template: "$L$ is recognizable"

```
Proof. Consider the TM R: on input ⟨...⟩, simulate ____ and accept if ____.
If the input is in L, the simulation reaches ____ in finitely many steps, so R accepts.
If the input is not in L, R never accepts (it rejects or runs forever).
So L(R) = L, and L is recognizable.
```

## Common mistakes

- Saying a recognizer "rejects" strings outside $L$; it may loop.
- Treating the Church-Turing thesis as a proved theorem.
- Applying Rice's theorem to properties of the machine (states, steps, head moves) instead of its language.
- Reversing a reduction (see [[Problem Reductions]]).

## Where it appears

[[L26 Computability and Reductions]] (all of it); [[L25 Countability and Diagonalization]] (the tools); motivated by the limits of DFAs in [[L24 Regular Languages and the Pumping Lemma]].

## On the exam

The final exam was announced on L26 slide 14; its question mix is not in the materials. See [[Final Exam Review Pack]], [[Practice Final Exam]] and [[Exam Question Bank]].

## Sources

- CS 810-B L26 slides 4 to 14, Fall 2026.
- Rosen §13.5 (Turing machines), §3.1 (halting problem, informal).
- Turing 1936: https://doi.org/10.1112/plms/s2-42.1.230 · SEP: https://plato.stanford.edu/entries/computability/ · https://plato.stanford.edu/entries/church-turing/ · https://plato.stanford.edu/entries/turing-machine/
- Canon seed: `references/canon/011-alan-turing-on-computable-numbers-1936.md`.

## Related

[[Halting Problem]] · [[Problem Reductions]] · [[Diagonalization]] · [[Countability]] · [[Finite Automata]] · [[Regular Languages]] · [[Proof by Contradiction]] · [[Course Map]]
