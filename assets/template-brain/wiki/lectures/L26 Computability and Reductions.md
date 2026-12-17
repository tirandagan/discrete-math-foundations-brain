---
type: "lecture"
title: "L26 Computability and Reductions"
domain: "Logic, proofs and foundational discrete mathematics (Stevens CS 810-B, Rosen 8th ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-17"
module: 8
lecture: 26
rosen: "2.5, 13.5"
tags:
  - "domain/logic-proofs-and-foundational-discrete-mathematics-at-the-gradua"
  - "type/lecture"
  - "confidence/evidence-based"
  - "module/8"
  - "topic/computability"
confidence: "evidence-based"
related:
  - "[[Computability]]"
  - "[[Halting Problem]]"
  - "[[Problem Reductions]]"
  - "[[Diagonalization]]"
  - "[[L25 Countability and Diagonalization]]"
  - "[[Final Exam Review Pack]]"
source_urls:
  - "https://www.mheducation.com/highered/product/discrete-mathematics-applications-rosen/M9781259676512.html"
  - "https://doi.org/10.1112/plms/s2-42.1.230"
  - "https://plato.stanford.edu/entries/turing-machine/"
  - "https://plato.stanford.edu/entries/church-turing/"
  - "https://plato.stanford.edu/entries/computability/"
  - "https://mathshistory.st-andrews.ac.uk/Biographies/Turing/"
---

# L26 Computability and Reductions

**There are only countably many programs but uncountably many problems, so most problems have no algorithm, and with one diagonal trick and a chain of reductions you can name specific ones, starting with the halting problem.**

L26 is the last content lecture of the course, and it answers L25's question of the day: what could unsolvable problems possibly have to do with countability? It upgrades the DFA to the Turing machine, separates *recognizing* a language from *deciding* it, uses diagonalization to build a language no machine recognizes, and then uses **problem reductions** to spread that impossibility to the universal language, the halting problem, and (via Rice's theorem) every nontrivial question about what a program accepts.

> [!abstract] At a glance
> - A **Turing machine** is a DFA with an infinite read/write tape; it can move both ways and may run forever.
> - **Recognizable**: $L=L(M)$ for some TM. **Decidable**: some TM accepts $L$ and rejects everything else (always halts).
> - Countably many TMs, uncountably many languages: some language is unrecognizable. Concretely, $L_d=\{\langle M\rangle \mid \langle M\rangle\notin L(M)\}$.
> - $L_u=\{\langle M,w\rangle\mid w\in L(M)\}$ is recognizable (universal TM) but undecidable.
> - The **halting problem** $L_h=\{\langle M,w\rangle\mid M \text{ halts on } w\}$ is recognizable but undecidable, by reduction from $L_u$.
> - **Rice's theorem**: every nontrivial property of recognizable languages is undecidable.
> - Rosen §13.5 (Turing machines), §2.5 (countability). Builds on: [[L25 Countability and Diagonalization]], [[Proof by Contradiction]]. Unlocks: the final exam.

## The story

In 1928 David Hilbert asked for a mechanical procedure that would decide whether any given statement of logic is provable, the *Entscheidungsproblem*. To answer "no," someone first had to say precisely what a mechanical procedure is. Alan Turing did that in *On Computable Numbers, with an Application to the Entscheidungsproblem* ([Turing 1936](https://doi.org/10.1112/plms/s2-42.1.230)): he described an idealized clerk with a tape, a finite set of states and simple rules, showed that one such machine can simulate any other (the universal machine behind $L_u$), and used a diagonal argument to show some questions about machines cannot be settled by any machine. Alonzo Church reached the same negative answer by a different route the same year; the shared claim that their notions capture "computable" is the Church-Turing thesis ([SEP](https://plato.stanford.edu/entries/church-turing/)). The halting problem as stated in L26 is a later, cleaner phrasing of Turing's idea, and Rice's theorem dates from the early 1950s. See also [SEP on Turing machines](https://plato.stanford.edu/entries/turing-machine/), [SEP on computability](https://plato.stanford.edu/entries/computability/), and [Turing on MacTutor](https://mathshistory.st-andrews.ac.uk/Biographies/Turing/).

## Picture it

![[L26-language-classes-map.svg]]
*Notice: the nonregular languages proved in L24 and L25 are all still decidable; the jump to "no algorithm" happens only at the outer rings, where $L_u$, $L_h$ and $L_d$ live.*

![[L26-paradox-machine-md.svg]]
*Notice: the only hypothetical piece is the amber decider $M_u$. Everything else is ordinary programming, so when the contradiction arrives it can only be blamed on $M_u$.*

![[L26-reduction-direction.svg]]
*Notice: every arrow in the bottom chain starts at a problem already known to be hard and points at the new one.*

## Core ideas

### Turing machines

> [!definition] Turing machine (L26, slide 5)
> Like a DFA, but with an infinitely long tape and a read/write head. The tape initially holds the input. Each transition depends on the current state and the symbol under the head, and either changes state, writes a symbol and moves left or right, or accepts or rejects.

In practice TMs are described in pseudocode. The lecture's TM for $\{0^n1^n\}$: mark the first 0; move to the end and mark the last 1; repeat until all 0s are marked; accept if all 1s are marked. So $\{0^n1^n\}$, nonregular by L24, is decidable. TMs are at least as powerful as a modern computer (proof omitted), and the **Church-Turing thesis** says any computable function can be computed by a TM.

### Recognizable versus decidable

> [!definition] Recognizable and decidable (L26, slide 6)
> A TM may loop forever, and $L(M)=\{w\in\Sigma^*\mid M\text{ accepts }w\}$, so $w\notin L(M)$ if $M$ loops on $w$. A language is **recognizable** if it is $L(M)$ for some TM $M$. It is **decidable** if some TM accepts the strings in $L$ and rejects all others.

Every TM can be encoded as a binary string $\langle M\rangle$, and every binary string can be read as a TM (malformed strings count as a machine that rejects everything). So TMs can be listed, which makes the set of TMs countable.

> [!theorem] Some languages are unrecognizable (L26, slides 6 to 7)
> *Counting version.* $\Sigma^*$ is countable ($\varepsilon,0,1,00,01,\dots$), but the languages are $\mathcal{P}(\Sigma^*)$, which is uncountable (see [[Power Set]], [[Countability]]). Countably many machines cannot cover uncountably many languages.
>
> *Diagonal version.* Tabulate whether each machine accepts each string. Let $L_d=\{\langle M\rangle \mid \langle M\rangle\notin L(M)\}$. For any TM $M$: if $\langle M\rangle\in L(M)$ then $\langle M\rangle\notin L_d$; if $\langle M\rangle\notin L(M)$ then $\langle M\rangle\in L_d$. Either way $L(M)\ne L_d$. No TM accepts $L_d$.

This is Cantor's flip from [[Diagonalization]]: row $M$ and column $\langle M\rangle$ meet on the diagonal, and $L_d$ disagrees with every row there.

### The universal language

> [!theorem] $L_u=\{\langle M,w\rangle \mid w\in L(M)\}$ is recognizable (slide 8)
> On input $\langle M,w\rangle$: write $q_0$ and $w$ on the tape, mark the head position, then repeatedly look up the transition in $\langle M\rangle$ for the current state and symbol and apply it, until $M$ accepts or rejects.

This simulator is a universal TM. It might not be a decider: if $M$ loops on $w$, so does the simulation.

### Problem reductions

> [!definition] Reduction as a proof strategy (slide 9)
> To prove $L$ unrecognizable or undecidable: suppose $L$ were recognizable or decidable; use its recognizer or decider as a subroutine to recognize or decide a language already known not to be; contradiction. (The same idea proves NP-hardness, and it is a general problem-solving strategy.)

Direction is everything: you reduce the **known-hard** problem **to** the new one. Details in [[Problem Reductions]].

> [!theorem] $L_u$ is undecidable (slide 9)
> Suppose $M_u$ decides $L_u$. Build $M_d$: on input $\langle M\rangle$, run $M_u$ on $\langle M,\langle M\rangle\rangle$; accept if $M_u$ rejects, reject if $M_u$ accepts. $M_d$ always halts, and $M_d$ accepts $\langle M\rangle$ iff $\langle M\rangle\notin L(M)$. So $M_d$ decides $L_d$, which is not even recognizable. Contradiction.

### The halting problem

> [!theorem] $L_h=\{\langle M,w\rangle\mid M\text{ halts on input }w\}$ (slides 10 to 11)
> **Recognizable.** $M_h$: on $\langle M,w\rangle$, simulate $M$ on $w$ and accept if $M$ accepts or rejects. If $M$ halts, $M_h$ accepts; otherwise $M_h$ runs forever and does not accept. So $L(M_h)=L_h$.
>
> **Undecidable.** Suppose $M_h$ decides $L_h$. Build $M_u$: on $\langle M,w\rangle$, run $M_h$; if it rejects, reject; otherwise $M$ is guaranteed to halt on $w$, so run $M$ on $w$ and answer as it does. If $M$ accepts $w$, $M_u$ accepts; if not, $M_u$ rejects; it always halts. So $M_u$ decides $L_u$. Contradiction.

Here $L_u$ is the known-hard problem and $L_h$ the new one; the decider for $L_h$ is the subroutine. More in [[Halting Problem]].

### Rice's theorem

> [!theorem] Rice's theorem (slides 12 to 13)
> Every nontrivial property of recognizable languages is undecidable. A property is a set $L_P=\{\langle M\rangle\mid L(M)\text{ has property }P\}$; nontrivial means at least one recognizable language has it and at least one does not.

**Examples** (undecidable): $\{\langle M\rangle\mid M\text{ accepts a string}\}$, $\{\langle M\rangle\mid L(M)\text{ is finite}\}$, $\{\langle M\rangle\mid L(M)\text{ is regular}\}$. **Not covered** (these are about the machine's behavior, not its language, and are decidable): "accepts a string within 10 steps," "never moves left on $w$." **Trivial** (decidable by a machine that accepts everything or nothing): "$L(M)$ is recognizable," "$|L(M)|<0$."

*Proof sketch (reduction from $L_u$).* Assume $\varnothing$ has $P$ and some recognizable $L_-$ (accepted by $M_-$) does not; otherwise swap roles. Suppose $M_P$ decides $L_P$. On $\langle M,w\rangle$, build machine $A$: on input $x$, simulate $M$ on $w$; if it accepts, run $M_-$ on $x$. Then $L(A)=L_-$ if $M$ accepts $w$ and $L(A)=\varnothing$ otherwise. Run $M_P$ on $\langle A\rangle$: it rejects exactly when $M$ accepts $w$, so answering the opposite of $M_P$ decides $L_u$. (The slide says "accept or reject as it does," which decides the complement of $L_u$; that is equally impossible, since swapping answers turns one decider into the other.)

## How it is tested

> [!warning] Not on the final exam
> CS 810-B L27 slide 2 lists the skills the final tests and adds "NO COMPUTABILITY"; decidability, reductions and the halting problem are off the final. L27 slide 27 also moves the start time to 4:15 pm (two hours, Burchard 430). See [[L27 Final Exam Review]].

The closing slide (slide 14) announces the final exam: 4:30 pm Tuesday, December 15, with one page of prepared notes allowed (double-sided) and a practice final to be posted on Canvas; the recommended reading is "review!!!" The extended deck adds Rice's theorem exercises: show $L_{ne}=\{\langle M\rangle\mid L(M)\ne\varnothing\}$, $\{\langle M\rangle\mid M \text{ accepts all strings in } 1^*\}$ and $\{\langle M,q_i\rangle\mid M\text{ never enters }q_i\}$ are undecidable. See [[Practice Final Exam]], [[Final Exam Review Pack]], [[Notes Sheet Guide]] and [[Exam Question Bank]].

> [!exam] Inferred from course patterns
> Question format and scope of the final are not in the materials. If computability appears, the likeliest asks mirror the in-class exercise: prove a language recognizable (give a simulating machine) and prove it undecidable (reduce $L_u$ or $L_h$ to it, scored as proof idea plus fully correct).

## Common mistakes

- **Reducing the wrong way.** Using a decider for $L_u$ to decide the new problem proves nothing. Build a decider for the known-hard problem from one for the new problem.
- **Recognizer equals decider.** A recognizer may loop on strings outside $L$; $L_u$ and $L_h$ are recognizable yet undecidable.
- **Running $M$ before asking $M_h$.** In the $L_h$ proof, $M$ is run only after $M_h$ says it halts; otherwise $M_u$ might loop.
- **Applying Rice to machine behavior.** "Halts within 10 steps" is about the machine, not the language, so Rice says nothing (and it is decidable).
- **Treating the Church-Turing thesis as a theorem.** It is a claim about the informal notion "computable" and cannot be proved.

## Self-check

> [!question]- Q1. Define recognizable and decidable. Which implies which?
> **Answer.** Recognizable: $L=L(M)$ for some TM. Decidable: some TM accepts $L$ and rejects every other string. Decidable implies recognizable, not conversely.

> [!question]- Q2. Why does a countability argument show unrecognizable languages exist?
> **Answer.** TMs are encoded by binary strings, so there are countably many; languages are subsets of the countable $\Sigma^*$, and $\mathcal{P}(\Sigma^*)$ is uncountable.

> [!question]- Q3. Is $\langle M_d\rangle\in L_d$? (Here $M_d$ is any machine claimed to accept $L_d$.)
> **Answer.** If yes, then $\langle M_d\rangle\notin L(M_d)=L_d$; if no, then $\langle M_d\rangle\in L_d$. Both contradict, so no such $M_d$ exists.

> [!question]- Q4. In proving $L_h$ undecidable, which problem plays "known hard" and which plays "new"?
> **Answer.** $L_u$ is known hard; $L_h$ is new. A decider for $L_h$ is used to build a decider for $L_u$.

> [!question]- Q5. Use Rice's theorem: is $\{\langle M\rangle\mid L(M)\text{ is finite}\}$ decidable?
> **Answer.** No. Finiteness is a property of $L(M)$, and it is nontrivial ($\varnothing$ is finite, $\Sigma^*$ is not).

> [!question]- Q6. Is $\{\langle M\rangle\mid M \text{ has exactly 5 states}\}$ decidable? Does Rice apply?
> **Answer.** Decidable: read the encoding and count. Rice does not apply; it is a property of the machine, not of $L(M)$.

## Sources

- CS 810-B L26 *Computability* slides, Fall 2026, plain, in-class marked and extended versions: slides 4 to 14 (the title slide says "Lecture 25," a typo; the extended deck adds the Rice exercise slides).
- Rosen §13.5 (Turing machines), §2.5.
- Turing 1936: https://doi.org/10.1112/plms/s2-42.1.230 · SEP: https://plato.stanford.edu/entries/turing-machine/ · https://plato.stanford.edu/entries/church-turing/ · https://plato.stanford.edu/entries/computability/ · MacTutor Turing: https://mathshistory.st-andrews.ac.uk/Biographies/Turing/

## Related

- [[Computability]] · [[Halting Problem]] · [[Problem Reductions]] · [[Diagonalization]] · [[Countability]]
- [[L25 Countability and Diagonalization]] · [[L24 Regular Languages and the Pumping Lemma]] · [[Finite Automata]]
- [[Proof by Contradiction]] · [[Power Set]] · [[Final Exam Review Pack]] · [[Misconception Catalog]]
