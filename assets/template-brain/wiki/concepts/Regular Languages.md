---
type: "concept"
title: "Regular Languages"
domain: "Logic, proofs and foundational discrete mathematics (Stevens CS 810-B, Rosen 8th ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
module: 8
rosen: "13.3, 13.4"
tags:
  - "domain/logic-proofs-and-foundational-discrete-mathematics-at-the-gradua"
  - "type/concept"
  - "confidence/evidence-based"
  - "module/8"
  - "topic/automata"
confidence: "evidence-based"
related:
  - "[[Deterministic Finite Automata]]"
  - "[[Pumping Lemma]]"
  - "[[Finite Automata]]"
  - "[[L24 Regular Languages and the Pumping Lemma]]"
  - "[[Set Closure]]"
  - "[[Sets]]"
source_urls:
  - "https://www.mheducation.com/highered/product/discrete-mathematics-applications-rosen/M9781259676512.html"
  - "https://doi.org/10.1515/9781400882618-002"
---

# Regular Languages

A language $L$ is regular iff some DFA accepts exactly the strings in $L$; regular languages are the problems a finite-memory machine can solve.

> [!definition] Language, $L(M)$, regular (CS 810-B L24, slides 6 to 7)
> - A **language** is a set of strings over $\Sigma$, that is, a subset of $\Sigma^*$.
> - $L(M)=\{w\in\Sigma^*\mid M\text{ accepts }w\}$.
> - $L$ is **regular** iff $L=L(M)$ for some DFA $M$.
>
> **Kleene star:** $L^*=\{w_1w_2\cdots w_n\mid n\ge 0,\ \forall j,\ w_j\in L\}$. **Kleene plus:** the same with $n\ge 1$. On strings, $(01)^*$ means zero or more copies of 01 and $01^*0$ means 0, any number of 1s, then 0. $\Sigma^*$ is every string over $\Sigma$, including the empty string $\varepsilon$ (or $\lambda$).

## Intuition

A language is just a [[Sets|set]] of strings, so "is $w\in L$?" is a yes/no question. Regular languages are exactly the questions you can answer in one left-to-right pass with a bounded amount of memory, independent of the input length.

## What the course proves is regular

| Language | Why it is regular (L24 slides 7 to 10) |
|---|---|
| strings ending in 1 | 2-state DFA tracking the last symbol |
| strings not ending in 1 | same DFA, accepting state swapped (L23) |
| $\{\varepsilon\}$ | accept at $q_0$, every symbol goes to a dead $q_1$ |
| $\varnothing$ | one non-accepting state looping on everything |
| $\Sigma^*$ | one accepting state looping on everything |
| any finite language | prefix-tree DFA plus a trap state |
| even number of 1s | 2-state parity DFA (slide 11) |

![[L24-finite-language-trap.svg]]
*Notice: the trap state is what makes a finite language's DFA complete; it absorbs every string that has left the prefix tree.*

## Closure, as the course presents it

The course's closure content is the Kleene star and plus operations on languages, and the facts in the table: the trivial languages and all finite languages are regular, so **every nonregular language is infinite** (L24, slide 11). Beyond the slides, two closure facts follow directly from the DFA definition and are useful sanity checks:

- **Complement.** If $M$ accepts $L$, swapping accepting and non-accepting states accepts $\Sigma^*-L$. (The L23 and L24 machines for "ends in 1" and "does not end in 1" are exactly this swap.)
- **Kleene's theorem** (Rosen §13.4): the regular languages are exactly those built from $\varnothing$, $\{\varepsilon\}$ and single symbols by union, concatenation and star. So regular languages are closed under all three.

Compare [[Set Closure]] from Module 3: "closed under an operation" means applying it never leaves the set.

## Worked example

Is $L=\{w\in\{0,1\}^*\mid w\text{ contains the substring }11\}$ regular? Yes. Remember how many consecutive 1s you have just seen, capped at 2: states $s_0$ (start), $s_1$, $s_2$ (accepting). From $s_0$ or $s_1$, a 0 returns to $s_0$; a 1 moves $s_0\to s_1\to s_2$; $s_2$ loops on everything.

## Non-example

$\{0^n1^n\}$, palindromes, "more 0s than 1s" and $\{0^n\mid n\text{ prime}\}$ are not regular (L24, L25), each by the [[Pumping Lemma]].

## Proof template: "$L$ is regular"

```
Proof. Consider the DFA M = ⟨Σ, Q, δ, q0, Q_acc⟩ given by [diagram or table].
(L ⊆ L(M)) Let w ∈ L. [Show the run ends in Q_acc.]
(L(M) ⊆ L) Let w ∉ L. [Show the run ends outside Q_acc.]
Hence L = L(M), so L is regular.
```

## Common mistakes

- Treating "infinite" as "nonregular." $\Sigma^*$ and $(01)^*$ are infinite and regular.
- Using the pumping lemma to prove regularity. It only ever proves nonregularity.
- Forgetting $\varepsilon\in L^*$ for every $L$, even $L=\varnothing$.

## Where it appears

[[L24 Regular Languages and the Pumping Lemma]] (main), [[L23 Deterministic Finite Automata]] (first example), [[L25 Countability and Diagonalization]] (nonregular examples), [[L26 Computability and Reductions]] (regular is a subclass of decidable).

## On the exam

The practice midterm Q3 asked you to formalize a statement about regularity with a predicate $R(L)$ and to state "not regular" (see [[Practice Midterm Walkthrough]]). For the final, see [[Exam Question Bank]] and [[Final Exam Review Pack]].

## Sources

- CS 810-B L24 slides 6 to 11; L23 extended deck slides 16 to 20, Fall 2026.
- Rosen §13.3 (Kleene closure, language of a machine), §13.4 (Kleene's theorem).
- Kleene 1956: https://doi.org/10.1515/9781400882618-002

## Related

[[Deterministic Finite Automata]] · [[Finite Automata]] · [[Pumping Lemma]] · [[Sets]] · [[Set Closure]] · [[Subset and Set Equality Proofs]] · [[Computability]]
