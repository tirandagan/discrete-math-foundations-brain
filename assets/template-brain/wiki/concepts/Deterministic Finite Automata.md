---
type: "concept"
title: "Deterministic Finite Automata"
domain: "Logic, proofs and foundational discrete mathematics (Stevens CS 810-B, Rosen 8th ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
module: 8
rosen: "13.3"
tags:
  - "domain/logic-proofs-and-foundational-discrete-mathematics-at-the-gradua"
  - "type/concept"
  - "confidence/evidence-based"
  - "module/8"
  - "topic/automata"
confidence: "evidence-based"
related:
  - "[[Finite Automata]]"
  - "[[Regular Languages]]"
  - "[[L23 Deterministic Finite Automata]]"
  - "[[L24 Regular Languages and the Pumping Lemma]]"
  - "[[Functions]]"
  - "[[Mathematical Induction]]"
source_urls:
  - "https://www.mheducation.com/highered/product/discrete-mathematics-applications-rosen/M9781259676512.html"
  - "https://doi.org/10.1147/rd.32.0114"
---

# Deterministic Finite Automata

A deterministic finite automaton (DFA) is a 5-tuple $\langle\Sigma,Q,\delta,q_0,Q_{acc}\rangle$ whose transition function sends each (state, symbol) pair to exactly one next state; it accepts a string when the unique run from $q_0$ ends in an accepting state.

> [!definition] DFA and acceptance (CS 810-B L23, slide 14; L24, slide 4)
> - $\Sigma$: finite alphabet. $Q$: finite set of states. $q_0\in Q$: start state. $Q_{acc}\subseteq Q$: accepting states.
> - $\delta : Q\times\Sigma\to Q$: transition function.
> - $M$ accepts $w=\sigma_1\cdots\sigma_n$ iff there are states $r_0,\dots,r_n$ with $r_0=q_0$, $\delta(r_{i-1},\sigma_i)=r_i$ for $1\le i\le n$, and $r_n\in Q_{acc}$.
>
> **State diagram:** a directed labeled graph; start state marked by an arrow from nowhere; accepting states drawn as double circles.

## Intuition

"Deterministic" means no choices: $\delta$ is a [[Functions|function]], so from any state each symbol leads to one place. That gives exactly one run per input, which the course proves by induction (below). Reading a DFA is like walking a [[Graphs|graph]] whose edges are labeled by symbols: the input string tells you which edge to take at each step.

## Picture

![[L23-dfa-divisible-by-3.svg]]
*Notice: the transition rule $\delta(r_j,b)=r_{(2j+b)\bmod 3}$ is a formula, not a list of special cases; good DFA designs usually are.*

## Worked example: design, then prove

**Task.** Strings over $\{0,1\}$ that end in 1 (L24, slide 7).

1. *What to remember:* was the last symbol a 1? Two states: $q_0$ ("no", start) and $q_1$ ("yes", accepting).
2. *Transitions:* on 1 go to $q_1$, on 0 go to $q_0$, from either state.
3. *Proof that $L(M)=L$:* if $w$ ends in 1, the last step lands in $q_1$, accept. If not, $w=\varepsilon$ (stays in $q_0$) or ends in 0 (lands in $q_0$), reject.

**Trace.** On $0101$: $q_0\to q_0\to q_1\to q_0\to q_1$. Accept.

## Non-example

A diagram where $q_0$ has two arrows labeled 1 (to different states), or none, is not a DFA: $\delta$ would not be a function. (Such machines, NFAs, appear in Rosen §13.3 but are not part of CS 810-B.)

## Proof template: "every DFA has one final state" (L24, slide 5)

```
Claim: for every string w, M has exactly one final state after reading w.
Proof by induction on |w|.
Base (w = ε): M starts in exactly one state, q0, so the final state is q0.
Step: assume every string of length k (k ≥ 0) has a unique final state.
  Let |w| = k+1, w = u σ with |u| = k.
  By the IH, u leads to a unique state q_k.
  Since δ : Q × Σ → Q is a function, δ(q_k, σ) is exactly one state.
  So w has exactly one final state.
Corollary: M accepts w iff that final state is in Q_acc.
```

## Proof template: "$L(M)=L$"

```
(L ⊆ L(M)) Let w ∈ L be arbitrary. [Track the run; show it ends in Q_acc.]
(L(M) ⊆ L) Let w ∉ L be arbitrary (contrapositive). [Show the run ends outside Q_acc.]
Cases are usually by the last symbol, or by w = ε versus nonempty.
```

## Common mistakes

- Omitting transitions that "never matter." Add a trap state instead.
- Forgetting that $\varepsilon$ is accepted iff $q_0\in Q_{acc}$.
- Judging acceptance by states visited mid-run.
- Swapping the argument order of $\delta$ halfway through a proof (L23 slide 14 writes $\Sigma\times Q$, L24 writes $Q\times\Sigma$; pick one).

## Where it appears

[[L23 Deterministic Finite Automata]] (definition, multiples of 3), [[L24 Regular Languages and the Pumping Lemma]] (proofs of regularity, trap states), and as the weaker model in [[L26 Computability and Reductions]]. Proof skills: [[Mathematical Induction]], [[Subset and Set Equality Proofs]].

## On the exam

No released homework covers DFAs. Expect trace, design and prove-the-language questions on the final; see [[Exam Question Bank]] and [[Final Exam Review Pack]].

## Sources

- CS 810-B L23 slides 13 to 16 and L24 slides 4 to 10, Fall 2026.
- Rosen §13.3.
- Rabin and Scott 1959, *Finite Automata and Their Decision Problems*: https://doi.org/10.1147/rd.32.0114
- Canon seed: `references/canon/010-michael-rabin-and-dana-scott-finite-automata-and-their-decision.md`.

## Related

[[Finite Automata]] · [[Regular Languages]] · [[Pumping Lemma]] · [[Functions]] · [[Graphs]] · [[Mathematical Induction]] · [[Subset and Set Equality Proofs]]
