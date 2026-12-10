---
type: "lecture"
title: "L24 Regular Languages and the Pumping Lemma"
domain: "Logic, proofs and foundational discrete mathematics (Stevens CS 810-B, Rosen 8th ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
module: 8
lecture: 24
rosen: "13.3, 13.4"
tags:
  - "domain/logic-proofs-and-foundational-discrete-mathematics-at-the-gradua"
  - "type/lecture"
  - "confidence/evidence-based"
  - "module/8"
  - "topic/automata"
confidence: "evidence-based"
related:
  - "[[Regular Languages]]"
  - "[[Pumping Lemma]]"
  - "[[Deterministic Finite Automata]]"
  - "[[L23 Deterministic Finite Automata]]"
  - "[[L25 Countability and Diagonalization]]"
  - "[[Negating Quantified Statements]]"
source_urls:
  - "https://www.mheducation.com/highered/product/discrete-mathematics-applications-rosen/M9781259676512.html"
  - "https://doi.org/10.1515/9781400882618-002"
  - "https://mathshistory.st-andrews.ac.uk/Biographies/Kleene/"
---

# L24 Regular Languages and the Pumping Lemma

**A DFA has finitely many states, so on any long enough input it must loop, and that unavoidable loop is the weakness the pumping lemma exploits to prove that some languages are beyond every DFA.**

L24's slide title is "the limits of computation." It reviews DFAs, introduces the Kleene star, defines regular languages and proves several are regular, then turns the question around: which languages can no DFA accept? The answer runs through the pigeonhole principle and lands on the pumping lemma, a statement with four alternating quantifiers that the course uses only in its contrapositive form. That makes this lecture the place where Module 1's quantifier logic comes back to earn its keep.

> [!abstract] At a glance
> - **Kleene star** $L^*$: concatenations of zero or more strings of $L$; $\Sigma^*$ is every string, including $\varepsilon$.
> - $L(M)=\{w\in\Sigma^* \mid M \text{ accepts } w\}$; $L$ is **regular** iff some DFA accepts it.
> - $\varnothing$, $\Sigma^*$, $\{\varepsilon\}$ and every finite language are regular, so a nonregular language must be infinite.
> - Pigeonhole: a run on a string of length $\ge |Q|$ repeats a state, creating a loop that can be repeated.
> - **Pumping lemma** (exact course statement below) and its contrapositive, played as a game against an adversary.
> - Rosen §13.3 (Kleene star, language of a machine), §13.4 (language recognition).
> - Builds on: [[L23 Deterministic Finite Automata]], [[Negating Quantified Statements]], [[Proof by Contrapositive]]. Unlocks: [[L25 Countability and Diagonalization]].

## The story

The star in $L^*$ is named after Stephen Kleene, whose 1956 paper ([Kleene 1956](https://doi.org/10.1515/9781400882618-002)) showed that the languages finite automata recognize are exactly those built from single symbols using union, concatenation and the star. Once that class had a clean description, the natural next question was what lies outside it. A form of the pumping lemma appears in work by Yehoshua Bar-Hillel, Micha Perles and Eli Shamir in the early 1960s, and it became the standard first tool for proving a language nonregular. Kleene's life and work are summarized on [MacTutor](https://mathshistory.st-andrews.ac.uk/Biographies/Kleene/).

## Picture it

![[L24-pigeonhole-loop-anim.svg]]
*Notice: the repeat must happen inside the first $p$ symbols (that is where $|xy|\le p$ comes from), and the loop has at least one symbol (that is $|y|\ge 1$). Going round the loop zero, one or two times all end in the same accepting state.*

![[L24-pumping-adversary-game.svg]]
*Notice: you never choose $p$ or the split. You choose only $w$ and $i$, and a good $w$ (here $0^p1^p$) leaves the adversary no legal split that survives.*

## Core ideas

### Kleene star and regular languages

> [!definition] Kleene star and plus (L24, slide 6)
> For a language $L$: $L^*=\{w_1w_2\cdots w_n \mid n\ge 0,\ \forall j,\ w_j\in L\}$ and $L^+=\{w_1w_2\cdots w_n \mid n\ge 1,\ \forall j,\ w_j\in L\}$, where $w_1w_2$ is concatenation. On strings, the star means "repeat zero or more times": $(01)^*$ is $\varepsilon, 01, 0101,\dots$ and $01^*0$ is two 0s with any number of 1s between. $\Sigma^*$ is all strings over $\Sigma$, including the empty string $\varepsilon$ (also written $\lambda$).

> [!definition] Language of a machine, regular language (L24, slide 7)
> $L(M)=\{w\in\Sigma^*\mid M\text{ accepts }w\}$. A language $L$ is **regular** iff $L=L(M)$ for some DFA $M$.

> [!example] $\{w \mid w \text{ ends in } 1\}$ is regular (slide 7)
> Use the two-state machine with $Q_{acc}=\{q_1\}$, $\delta(q,1)=q_1$ and $\delta(q,0)=q_0$. ($\subseteq$) If $w$ ends in 1, the last step goes to $q_1$, which accepts. ($\supseteq$) If $w$ does not end in 1, either $w=\varepsilon$ (ends in $q_0$) or $w$ ends in 0 (ends in $q_0$); both reject.

> [!example] $\{\varepsilon\}$ is regular (slides 8 to 9)
> Take $Q=\{q_0,q_1\}$, $Q_{acc}=\{q_0\}$, and send every symbol from either state to $q_1$. ($\{\varepsilon\}\subseteq L(M)$) $q_0$ accepts, so $\varepsilon\in L(M)$. ($L(M)\subseteq\{\varepsilon\}$) A nonempty $w$ moves to $q_1$ on its first symbol and never leaves, so it is rejected. The companion exercise, $\varepsilon\in L(M)\iff q_0\in Q_{acc}$, is proved in [[L23 Deterministic Finite Automata]].

**More regular languages (slide 10).** $\varnothing$: one non-accepting state looping on everything. $\Sigma^*$: one accepting state looping on everything. **Any finite language**: make one state per prefix of a string in $L$, accept the members, and send every symbol that leaves the prefix tree to a **trap**, a non-accepting state that loops to itself on every input.

![[L24-finite-language-trap.svg]]
*Notice: 0 is both a member of $L$ and a prefix of 000 and 001, so its state is accepting and still has outgoing tree edges.*

### Why some languages are not regular

Finite languages are regular, so **every nonregular language is infinite** (slide 11). An infinite language has strings of every large length, in particular strings with at least $|Q|$ symbols. Reading $n\ge|Q|$ symbols visits $n+1>|Q|$ states, so by the **pigeonhole principle** some state repeats. The input between the two visits is a loop, and a loop can be skipped or repeated without changing where the run ends (slide 12). For the even-number-of-1s machine, the string 11 loops from $q_0$ back to $q_0$, so every string in $(11)^*$ is in the language.

### The pumping lemma (exact course statement)

> [!theorem] Pumping lemma (CS 810-B L24, slide 13)
> If $L$ is regular, there exists an integer $p$ such that for every $w\in L$ with $|w|\ge p$, there is some way to divide $w$ so that $w=xyz$, $|y|\ge 1$, $|xy|\le p$, and $xy^iz\in L$ for every $i\in\mathbb{N}$.

The slide marks the quantifiers: $\exists p\ \forall w\ \exists x,y,z\ \forall i$. Here $\mathbb{N}$ includes 0, so $i=0$ ("pump down", delete $y$) is allowed. Read the proof straight off the picture above: let $p=|Q|$, find the first repeated state within the first $p$ steps, and cut there. Full treatment in [[Pumping Lemma]].

> [!theorem] Contrapositive (slide 13): how nonregularity is proved
> If for every integer $p$ there exists some $w\in L$ with $|w|\ge p$ such that for every division $w=xyz$ with $|y|\ge 1$ and $|xy|\le p$ there is some $i\in\mathbb{N}$ with $xy^iz\notin L$, then $L$ is not regular.

Each quantifier flipped, and the final claim was negated. This is [[Negating Quantified Statements]] applied four times, and then [[Proof by Contrapositive]].

### Playing the game

The slides (14 to 15) frame the contrapositive as a game against the computer. The computer chooses every "for every" item ($p$, then the split); you choose every "there exists" item ($w$, then $i$); you win if $xy^iz\notin L$. You may need cases for how $w$ is split, and the most common winning choices are $i=2$ and $i=0$.

> [!example] $\{0^n1^n \mid n\ge 0\}$ is not regular (slide 16)
> Let $p$ be any integer. Choose $w=0^p1^p$, which is in $L$ with $|w|\ge p$. Let $w=xyz$ be any division with $|y|\ge 1$ and $|xy|\le p$. Since the first $p$ symbols are all 0s, $x$ and $y$ consist only of 0s, say $y=0^k$ with $k\ge 1$. Then $xy^2z=0^{p+k}1^p$ has more 0s than 1s, so $xy^2z\notin L$. By the pumping lemma, $L$ is not regular.

```mermaid
flowchart LR
    A["Adversary: any p"] --> B["You: w = 0^p 1^p"]
    B --> C["Adversary: any split, |y| >= 1, |xy| <= p"]
    C --> D["Forced: y = 0^k, k >= 1"]
    D --> E["You: i = 2, so 0^(p+k) 1^p is not in L"]
```

## How it is tested

The practice midterm already tested the logic underneath this lecture: its Q3 (30 points) asks you to formalize a simplified "regular iff pumpable" statement with a predicate $R(L)$ and then state "not regular." The walkthrough is in [[Practice Midterm Walkthrough]] and the quantifier flip is drawn in [[Pumping Lemma]]. For the final, expect "prove $L$ is not regular" in the four-line pattern above and "prove $L$ is regular" by giving a DFA. Practice: Rosen §13.5 exercises 6 to 8, 15, 16, 31, 32 (as recommended on the slides). See [[Exam Question Bank]] and [[Final Exam Review Pack]].

> [!exam] Inferred from course patterns
> A pumping proof has a fixed skeleton (arbitrary $p$, chosen $w$, arbitrary legal split, chosen $i$), so expect graders to reward the skeleton as "proof idea" and the membership check on $xy^iz$ as "fully correct."

## Common mistakes

- **Choosing $p$ yourself** ("let $p=3$"). The adversary picks $p$; your argument must work for every $p$.
- **Choosing the split.** You must handle every split allowed by $|y|\ge 1$ and $|xy|\le p$, not one convenient split.
- **Using the lemma to prove a language is regular.** The lemma is a necessary condition only. To prove regularity, build a DFA.
- **Picking $w\notin L$ or $|w|<p$.** Check both conditions out loud, as the lecture's proofs do.
- **Negating the side conditions.** In the contrapositive the conditions $|y|\ge 1$ and $|xy|\le p$ still restrict the split; only the quantifiers and the final claim flip.
- **Forgetting $i=0$.** Pumping down is often the only move that works (see the "more 0s than 1s" proof in [[L25 Countability and Diagonalization]]).

## Self-check

> [!question]- Q1. Is $\varepsilon\in L^*$ for every language $L$? Is it in $L^+$?
> **Answer.** Always in $L^*$ (take $n=0$). In $L^+$ only if $\varepsilon\in L$.

> [!question]- Q2. Why must every nonregular language be infinite?
> **Answer.** Every finite language is regular (prefix-tree DFA with a trap state). Contrapositive: nonregular implies not finite.

> [!question]- Q3. Write the pumping lemma's quantifier skeleton and its negation.
> **Answer.** $\exists p\,\forall w\in L_{|w|\ge p}\,\exists x,y,z_{\,|y|\ge1,|xy|\le p}\,\forall i\ \ xy^iz\in L$. Negation: $\forall p\,\exists w\,\forall x,y,z\,\exists i\ \ xy^iz\notin L$, with the same side conditions.

> [!question]- Q4. In the $0^n1^n$ proof, why are $x$ and $y$ all 0s?
> **Answer.** $|xy|\le p$ and the first $p$ symbols of $0^p1^p$ are 0s.

> [!question]- Q5. Would $i=0$ also finish the $0^n1^n$ proof?
> **Answer.** Yes: $xz=0^{p-k}1^p$ has fewer 0s than 1s, so it is not in $L$.

> [!question]- Q6. A classmate says "$w=0^31^3$ works for $\{0^n1^n\}$." What is wrong?
> **Answer.** $w$ must be built from $p$ so that $|w|\ge p$ for every $p$; a fixed string fails once the adversary picks $p>6$, and it does not force $y$ into the 0s.

> [!question]- Q7. Build a DFA for the finite language $\{1, 11\}$ over $\{0,1\}$.
> **Answer.** States $\varepsilon$ (start), $1$ (accept), $11$ (accept), trap. $\varepsilon\xrightarrow{1}1\xrightarrow{1}11$; every other transition, and every transition out of $11$, goes to trap; trap loops on 0 and 1.

## Sources

- CS 810-B L24 *The Pumping Lemma, or the limits of computation* slides, Fall 2026, plain, in-class marked and short versions: slides 4 to 16.
- Rosen §13.3 and §13.4.
- Kleene 1956: https://doi.org/10.1515/9781400882618-002 · MacTutor Kleene: https://mathshistory.st-andrews.ac.uk/Biographies/Kleene/

## Related

- [[Regular Languages]] · [[Pumping Lemma]] · [[Deterministic Finite Automata]] · [[Finite Automata]]
- [[L23 Deterministic Finite Automata]] · [[L25 Countability and Diagonalization]]
- [[Negating Quantified Statements]] · [[Proof by Contrapositive]] · [[Practice Midterm Walkthrough]] · [[Misconception Catalog]]
