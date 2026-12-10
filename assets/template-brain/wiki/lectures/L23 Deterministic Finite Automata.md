---
type: "lecture"
title: "L23 Deterministic Finite Automata"
domain: "Logic, proofs and foundational discrete mathematics (Stevens CS 810-B, Rosen 8th ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
module: 8
lecture: 23
rosen: "13.3"
tags:
  - "domain/logic-proofs-and-foundational-discrete-mathematics-at-the-gradua"
  - "type/lecture"
  - "confidence/evidence-based"
  - "module/8"
  - "topic/automata"
confidence: "evidence-based"
related:
  - "[[Deterministic Finite Automata]]"
  - "[[Finite Automata]]"
  - "[[Regular Languages]]"
  - "[[L22 Nonhomogeneous Recurrences]]"
  - "[[L24 Regular Languages and the Pumping Lemma]]"
source_urls:
  - "https://www.mheducation.com/highered/product/discrete-mathematics-applications-rosen/M9781259676512.html"
  - "https://doi.org/10.1515/9781400882618-002"
  - "https://doi.org/10.1147/rd.32.0114"
  - "https://mathshistory.st-andrews.ac.uk/Biographies/Kleene/"
---

# L23 Deterministic Finite Automata

**A deterministic finite automaton is the simplest possible computer: it reads a string one symbol at a time, keeps nothing but its current state, and answers yes or no at the end.**

L23 opens Module 8. The first half finishes the recurrence unit with more practice on nonhomogeneous linear recurrences (see [[L22 Nonhomogeneous Recurrences]]). The second half introduces automata: machines whose input is a string and whose output is accept or reject. The DFA is the first model of computation in the course, and every later question in the module (which languages a DFA can recognize, which problems no machine at all can solve) is phrased in terms of it.

> [!abstract] At a glance
> - An **alphabet** $\Sigma$ is a finite set of symbols; inputs are strings over $\Sigma$, usually $\Sigma=\{0,1\}$.
> - A **DFA** is a 5-tuple $\langle \Sigma, Q, \delta, q_0, Q_{acc}\rangle$ with a finite state set $Q$ and a transition function $\delta : Q\times\Sigma\to Q$.
> - A **state diagram** draws states as circles, transitions as labeled arrows, the start state with an arrow from nowhere, and accepting states with a double circle.
> - $M$ accepts $w=\sigma_1\cdots\sigma_n$ iff the run that starts at $q_0$ and follows $\delta$ ends in $Q_{acc}$.
> - Every DFA has exactly one final state on each input (an induction proof).
> - Rosen §13.3 (finite-state machines with no output).
> - Builds on: [[Functions]], [[Mathematical Induction]], [[Graphs]]. Unlocks: [[L24 Regular Languages and the Pumping Lemma]], [[Regular Languages]].

## The story

Finite automata came out of an unusual question: what can a network of idealized on/off neurons compute? Stephen Kleene took up that question in his paper on *Representation of Events in Nerve Nets and Finite Automata* ([Kleene 1956](https://doi.org/10.1515/9781400882618-002)) and showed that the "events" such finite machines can recognize are exactly the ones you can build from single symbols with union, concatenation and repetition (his star operation, which we meet in L24). A few years later Michael Rabin and Dana Scott wrote *Finite Automata and Their Decision Problems* ([Rabin and Scott 1959](https://doi.org/10.1147/rd.32.0114)), which set out the clean state-and-transition model used today and studied what questions about such machines can be answered mechanically. Kleene's biography is on [MacTutor](https://mathshistory.st-andrews.ac.uk/Biographies/Kleene/). The canon notes for both papers live under [[Finite Automata]] and [[Deterministic Finite Automata]].

## Picture it

![[L23-dfa-anatomy-trace-anim.svg]]
*Notice: the machine has only two states, so after reading any input it "remembers" just one bit: whether the last symbol was a 1. The token's path q₀, q₀, q₁, q₁, q₀ is exactly the state sequence in the acceptance definition.*

![[L23-dfa-divisible-by-3.svg]]
*Notice: the three states are the three possible remainders mod 3. The machine never stores the number itself, only its remainder, because appending a bit $b$ turns value $v$ into $2v+b$.*

## Core ideas

### Warm-up: finishing nonhomogeneous recurrences

The lecture's first half drills the four-step method for $a_n = c_1a_{n-1}+\cdots+c_ka_{n-k}+f(n)$ with $f(n)=(b_0+\cdots+b_xn^x)s^n$: characteristic polynomial, roots, general form with the extra $n^m$ factor (where $m$ is the multiplicity of $s$ as a root), then solve for constants. The worked answers, for checking your own work:

| Recurrence | General form | Solution |
|---|---|---|
| $a_n=6a_{n-1}-9a_{n-2}+4$, $a_0=2, a_1=7$ | $d_13^n+d_2n3^n+e_0$ | $3^n+n3^n+1$ |
| $b_n=4b_{n-1}-4b_{n-2}+2^{n+1}$, $b_0=0,b_1=-2$ | $(d_1+d_2n+e_0n^2)2^n$ | $(n^2-2n)2^n$ |
| $H_n=2H_{n-1}+1$, $H_0=0$ | $d_12^n+e_0$ | $2^n-1$ |
| $g_n=2g_{n-1}+2^n$, $g_0=-1$ | $(d_1+e_0n)2^n$ | $(n-1)2^n$ |
| $f_n=3f_{n-1}-2f_{n-2}+2$, $f_0=4,f_1=3$ | $d_1+d_22^n+e_0n$ | $3+2^n-2n$ |

The slide's lesson on the $b_n$ example: without the $n^m$ factor, the $e_0 2^n$ term would merge with $d_12^n$ and you could not fit the initial conditions. Full method in [[Nonhomogeneous Recurrences]]. The Master Theorem is shown but labeled "not on the exam."

### Automata as yes/no machines

> [!definition] Automaton, alphabet (CS 810-B L23, slide 13)
> An automaton is a simplified model of computation on strings. Input: a string $w$. Output: a Boolean (accept or reject). The **alphabet** $\Sigma$ is the finite set of characters that input strings are made from.

Typical questions: "is $w$ a valid email address?", or over $\{0,1\}$, "is $w$ the binary form of a multiple of 3?" A DFA (also called a finite state machine, FSM) answers such a question by keeping a single current state, moving to a new state on each character, and accepting or rejecting based on the state it is in after the last character.

> [!definition] DFA (CS 810-B L23, slide 14)
> A DFA is a 5-tuple $M=\langle \Sigma, Q, \delta, q_0, Q_{acc}\rangle$ where $Q$ is a finite set of states, $q_0\in Q$ is the start state, $Q_{acc}\subseteq Q$ are the accepting states (the machine rejects if it ends in $Q - Q_{acc}$), and $\delta$ is the transition function. L24 writes it as $\delta : Q\times\Sigma\to Q$, so $\delta(q,\sigma)$ is "where you go from $q$ on $\sigma$." (Slide 14 of L23 writes the domain as $\Sigma\times Q$; same function, arguments swapped.)

Because $\delta$ is a **function**, each state has exactly one outgoing transition per symbol. That is what "deterministic" means, and it is why a state diagram must show $|Q|\cdot|\Sigma|$ arrows (see [[Functions]]).

> [!definition] Acceptance (L23, slide 14)
> $M$ accepts $w=\sigma_1\sigma_2\cdots\sigma_n$ (each $\sigma_i\in\Sigma$) iff there is a sequence of states $r_0, r_1,\dots,r_n$ with $r_0=q_0$, $\delta(r_{i-1},\sigma_i)=r_i$ for $1\le i\le n$, and $r_n\in Q_{acc}$.

(The slide reuses the names $q_0, q_1, \dots$ for the run; we write $r_i$ to avoid confusing the run with the machine's state names.)

> [!example] The lecture's machine
> $M=\langle\{0,1\},\{q_0,q_1\},\delta,q_0,\{q_0\}\rangle$ with $\delta(q,0)=q_0$ and $\delta(q,1)=q_1$ for both states. On $w=010$: $\delta(q_0,0)=q_0$, $\delta(q_0,1)=q_1$, $\delta(q_1,0)=q_0\in Q_{acc}$, so $M$ accepts. In general the final state is $q_1$ exactly when the last symbol is 1, so $L(M)$ is the set of strings that do **not** end in 1 (including $\varepsilon$).

### Exactly one final state

> [!theorem] Unique final state (L23 extended deck, slide 15; repeated in L24, slide 5)
> For every DFA $M$ and every string $w$, $M$ has one and only one final state after processing $w$.

*Proof (induction on $|w|$).* Base case $w=\varepsilon$: $M$ has exactly one start state, so its final state is $q_0$. Inductive step: assume every string of length $k\ge 0$ has a unique final state, and let $|w|=k+1$ with last symbol $\sigma$. The first $k$ symbols lead to a unique state $q_k$. Since $\delta: Q\times\Sigma\to Q$ is a function, $\delta(q_k,\sigma)$ is a single, defined element of $Q$, so $w$ has exactly one final state. $\blacksquare$

**Corollary.** $M$ accepts $w$ iff the final state of $w$ is in $Q_{acc}$. This is what lets us talk about "the" run. The proof is a clean use of [[Mathematical Induction]] on string length.

### Proving what a DFA accepts

To show $L(M)=L$ you prove two inclusions, exactly as in [[Subset and Set Equality Proofs]].

> [!example] $L=\{w\in\{0,1\}^* \mid w \text{ does not end in } 1\}$ is regular (L23 extended deck, slide 16)
> Use the machine $M$ above. ($L\subseteq L(M)$) Let $w$ not end in 1. If $w=\varepsilon$, $M$ ends in $q_0$, which accepts. Otherwise $w$ ends in 0, and $\delta(q_0,0)=\delta(q_1,0)=q_0$, so $M$ ends in $q_0$ and accepts. ($L(M)\subseteq L$, by contrapositive) Let $w$ end in 1. Since $\delta(q_0,1)=\delta(q_1,1)=q_1$, $M$ ends in $q_1\notin Q_{acc}$ and rejects.

### Designing a DFA: binary multiples of 3

The slides pose "is $w$ a multiple of 3?" as a sample DFA question; here is one standard construction. Ask what the machine must remember: only the value of the prefix mod 3. Make states $r_0,r_1,r_2$, start and accept at $r_0$, and set $\delta(r_j,b)=r_{(2j+b)\bmod 3}$.

> [!example] Trace $w=1001$ (nine)
> $r_0\xrightarrow{1}r_1\xrightarrow{0}r_2\xrightarrow{0}r_1\xrightarrow{1}r_0$. Ends in $r_0$: accept. For $101$ (five): $r_0\to r_1\to r_2\to r_2$: reject.

Correctness is an induction on $|w|$: "after reading $w$, the machine is in $r_{\text{value}(w)\bmod 3}$." The inductive step is the identity $\text{value}(wb)=2\,\text{value}(w)+b$.

## How it is tested

No released homework covers Module 8 (HW7 stops at recurrences; see [[Homework Hub]]). The slides recommend Rosen §13.3 exercises 12, 14, 16 to 22 and 23 to 39 as practice. Expect DFA questions on the final in three shapes: trace a machine on an input, design a machine for a described language, and prove $L(M)=L$ by double inclusion. See [[Exam Question Bank]], [[Practice Final Exam]] and [[Final Exam Review Pack]].

> [!exam] Inferred from course patterns
> The midterm scored proofs as "proof idea" plus "fully correct" points. A "prove this DFA accepts exactly $L$" question would likely be scored the same way: the idea is the two inclusions, full credit needs the transition facts that justify each one.

## Common mistakes

- **Missing transitions.** Every state needs one arrow per symbol. If a string should be rejected forever, send it to a trap state (L24) instead of leaving the arrow out.
- **Forgetting $\varepsilon$.** The empty string is accepted iff $q_0\in Q_{acc}$. In the lecture machine, $\varepsilon\in L(M)$ because $q_0$ accepts.
- **Accepting based on the path, not the end.** Passing through an accepting state mid-string means nothing; only the state after the last symbol counts.
- **Proving one inclusion only.** Showing every string in $L$ is accepted does not rule out accepting extra strings.
- **Confusing $\delta(q,\sigma)$ argument order.** Pick $Q\times\Sigma$ (as L24 does) and stay consistent.

## Self-check

> [!question]- Q1. Name the five parts of a DFA.
> **Answer.** Alphabet $\Sigma$, finite state set $Q$, transition function $\delta : Q\times\Sigma\to Q$, start state $q_0$, accepting states $Q_{acc}\subseteq Q$.

> [!question]- Q2. Trace the lecture machine ($Q_{acc}=\{q_0\}$) on $1101$. Accept or reject?
> **Answer.** $q_0\xrightarrow{1}q_1\xrightarrow{1}q_1\xrightarrow{0}q_0\xrightarrow{1}q_1$. Ends in $q_1$: reject (it ends in 1).

> [!question]- Q3. In the multiples-of-3 DFA, where does $1100$ end?
> **Answer.** $r_0\to r_1\to r_0\to r_0\to r_0$. Accept, and indeed $1100_2=12$.

> [!question]- Q4. Which single fact about $\delta$ makes the unique-final-state proof work?
> **Answer.** $\delta$ is a function $Q\times\Sigma\to Q$: defined on every pair and single-valued, so each step produces exactly one next state.

> [!question]- Q5. Draw a DFA over $\{0,1\}$ for "even number of 1s."
> **Answer.** Two states $q_0$ (start, accepting) and $q_1$. On 0 stay put; on 1 swap. $q_0$ means "even so far."

> [!question]- Q6. Prove: for any DFA $M$, $\varepsilon\in L(M)$ iff $q_0\in Q_{acc}$.
> **Answer.** The run on $\varepsilon$ has no steps, so its final state is $q_0$. ($\Rightarrow$) If $M$ accepts $\varepsilon$, the final state $q_0$ is accepting. ($\Leftarrow$) If $q_0\in Q_{acc}$, the final state of $\varepsilon$ is accepting, so $M$ accepts. This is a [[Proving If and Only If]] proof in two lines.

> [!question]- Q7. How many arrows does a complete state diagram with 5 states over $\{0,1\}$ have?
> **Answer.** $5\times 2=10$, one per (state, symbol) pair; self-loops count.

## Sources

- CS 810-B L23 *Introduction to Automata Theory* slides, Fall 2026: plain, in-class marked, and extended ("short") versions. Slide 13 (automata), slide 14 (formal definition); the extended deck adds slides 15 to 16, which L24 presents in class.
- Rosen §13.3 (finite-state machines with no output); recurrence warm-up per Rosen §8.2.
- Kleene 1956: https://doi.org/10.1515/9781400882618-002 · Rabin and Scott 1959: https://doi.org/10.1147/rd.32.0114 · MacTutor Kleene: https://mathshistory.st-andrews.ac.uk/Biographies/Kleene/

## Related

- [[Deterministic Finite Automata]] · [[Finite Automata]] · [[Regular Languages]]
- [[L22 Nonhomogeneous Recurrences]] · [[Nonhomogeneous Recurrences]] · [[L24 Regular Languages and the Pumping Lemma]]
- [[Mathematical Induction]] · [[Functions]] · [[Subset and Set Equality Proofs]] · [[Course Map]]
