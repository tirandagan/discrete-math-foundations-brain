---
type: "concept"
title: "Finite Automata"
domain: "Logic, proofs and foundational discrete mathematics (Stevens CS 810-B, Rosen 8th ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
module: 8
rosen: "13.2, 13.3, 13.4"
tags:
  - "domain/logic-proofs-and-foundational-discrete-mathematics-at-the-gradua"
  - "type/concept"
  - "confidence/evidence-based"
  - "module/8"
  - "topic/automata"
confidence: "evidence-based"
related:
  - "[[Deterministic Finite Automata]]"
  - "[[Regular Languages]]"
  - "[[Pumping Lemma]]"
  - "[[Computability]]"
  - "[[L23 Deterministic Finite Automata]]"
  - "[[L24 Regular Languages and the Pumping Lemma]]"
source_urls:
  - "https://www.mheducation.com/highered/product/discrete-mathematics-applications-rosen/M9781259676512.html"
  - "https://doi.org/10.1515/9781400882618-002"
  - "https://mathshistory.st-andrews.ac.uk/Biographies/Kleene/"
---

# Finite Automata

A finite automaton is a machine with a fixed, finite set of states that reads an input string one symbol at a time and, at the end, accepts or rejects it; it is the course's first and simplest model of computation. This hub routes to the Module 8 automata notes.

> [!definition] Finite automaton (CS 810-B L23, slide 13)
> A simplified model of computation on strings: the input is a string $w$ over a finite alphabet $\Sigma$, the output is a Boolean (accept or reject). The machine keeps only a current state, changes state on each symbol, and its answer depends on the state it ends in. The version the course uses is the **deterministic** finite automaton, also called a finite state machine.

## Route map

| If you need... | Go to |
|---|---|
| The 5-tuple $\langle\Sigma,Q,\delta,q_0,Q_{acc}\rangle$, state diagrams, tracing, design | [[Deterministic Finite Automata]] |
| $L(M)$, the Kleene star, which languages are regular | [[Regular Languages]] |
| Proving a language is **not** regular | [[Pumping Lemma]] |
| What machines more powerful than DFAs can and cannot do | [[Computability]], [[Halting Problem]] |
| The lectures | [[L23 Deterministic Finite Automata]], [[L24 Regular Languages and the Pumping Lemma]] |

## Intuition

"Finite" is the whole story. A DFA's only memory is which of its $|Q|$ states it is in, so it can remember at most $|Q|$ different things about the prefix it has read. That is enough to track a remainder mod 3, the parity of the 1s, or the last symbol, but not enough to count an unbounded number of 0s. Every positive result (a DFA exists) is a design problem: decide what must be remembered. Every negative result (no DFA exists) is a pigeonhole argument: too many things to remember, too few states.

## Picture

![[L23-dfa-anatomy-trace-anim.svg]]
*Notice: the token never carries any information except where it is; that is what finite memory looks like.*

```mermaid
flowchart LR
    A["Finite automaton (DFA)<br/>finite states, read once"] -->|"add an infinite read/write tape"| B["Turing machine"]
    A --> C["Regular languages"]
    B --> D["Decidable and recognizable languages"]
    C -->|"strictly smaller"| D
```

## Worked example

The language "binary strings with an even number of 1s" (L24, slide 11) needs one bit of memory: even or odd so far. Two states, $q_0$ (start, accepting) and $q_1$; 0 keeps the state, 1 swaps it. On $0110$: $q_0,q_0,q_1,q_0,q_0$, accept.

## Non-example

$\{0^n1^n\mid n\ge 0\}$ has no finite automaton: after reading $0^n$ the machine would need to remember $n$ exactly, for every $n$, which needs infinitely many states. The formal version is the [[Pumping Lemma]] proof in L24.

## Common mistakes

- Thinking a DFA can "count" without bound. It can count only up to a fixed number, or mod a fixed number.
- Treating a state diagram with missing arrows as complete. Determinism requires one arrow per state per symbol.
- Mixing up the machine $M$ and its language $L(M)$. Many different machines accept the same language.

## Where it appears

- [[L23 Deterministic Finite Automata]]: definition, acceptance, unique final state.
- [[L24 Regular Languages and the Pumping Lemma]]: regular languages, Kleene star, pumping lemma.
- [[L25 Countability and Diagonalization]]: more pumping proofs.
- [[L26 Computability and Reductions]]: Turing machines as the stronger model.

## On the exam

Module 8 has no released homework. The practice midterm's Q3 tested the logic of "regular" (see [[Practice Midterm Walkthrough]]). For the final, see [[Final Exam Review Pack]] and [[Exam Question Bank]].

## Sources

- CS 810-B L23 and L24 slides, Fall 2026.
- Rosen §13.2 to §13.4.
- Kleene 1956, *Representation of Events in Nerve Nets and Finite Automata*: https://doi.org/10.1515/9781400882618-002 · MacTutor Kleene: https://mathshistory.st-andrews.ac.uk/Biographies/Kleene/
- Canon seed: `references/canon/009-stephen-kleene-representation-of-events-in-nerve-nets-and-finite.md`.

## Related

[[Deterministic Finite Automata]] · [[Regular Languages]] · [[Pumping Lemma]] · [[Computability]] · [[Functions]] · [[Graphs]] · [[Course Map]]
