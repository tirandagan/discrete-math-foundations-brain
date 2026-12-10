---
type: "lecture"
title: "L06 Sets"
domain: "Logic, proofs and foundational discrete mathematics (Stevens CS 810-B, Rosen 8th ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
module: 3
lecture: 6
rosen: "2.1, 2.2"
tags:
  - "domain/logic-proofs-and-foundational-discrete-mathematics-at-the-gradua"
  - "type/lecture"
  - "confidence/evidence-based"
  - "module/3"
  - "topic/sets"
confidence: "evidence-based"
related:
  - "[[Sets]]"
  - "[[Set Operations]]"
  - "[[Subset and Set Equality Proofs]]"
  - "[[Set Closure]]"
  - "[[Power Set]]"
  - "[[L05 Indirect Proofs]]"
  - "[[L07 Functions and Cardinality]]"
source_urls:
  - "https://www.mheducation.com/highered/product/discrete-mathematics-applications-rosen/M9781259676512.html"
  - "https://plato.stanford.edu/entries/set-theory/"
  - "https://mathshistory.st-andrews.ac.uk/Biographies/Cantor/"
---

# L06 Sets

**A set is just a bag of distinct things, but proving facts about a set always comes down to one move: pick an arbitrary element and chase it through the definitions.**

Lecture 6 opens Module 3 (mathematical foundations). After a short warm-up on indirect proofs, it fixes the vocabulary of sets (roster and set-builder notation, the standard number sets, the operations), then turns that vocabulary into *proof strategies*: how to show a set is empty, that one set sits inside another, that two sets are equal, and that a set is *closed* under an operation. These are the moves you reuse for functions, relations, graphs and languages for the rest of the course, and one of the four midterm questions is built on them.

> [!abstract] At a glance
> - A set is an unordered collection in which each element counts once: $\{1,7,3,3,9,5,3\} = \{1,3,5,7,9\}$ (slide 9).
> - Notation: roster $\{0,1,4,9,\dots\}$ versus set builder $\{x \in \mathbb{Z} \mid \exists k\in\mathbb{Z},\ x = 2k\}$; operations $\in, \notin, S^c, \cap, \cup, -, \subseteq, \subset, \times, \mathcal{P}$ (slides 10 and 11).
> - Every set proof is a quantified statement in disguise: $S_1 \subseteq S_2 \iff \forall x \in S_1,\ x \in S_2$ (slide 15).
> - Set equality is two subset proofs: $S_1 = S_2 \iff S_1 \subseteq S_2 \wedge S_2 \subseteq S_1$ (slides 16 to 18).
> - Closure: $S$ is closed under $\star$ if $a \star b \in S$ for all $a,b\in S$; one counterexample breaks it (slides 19 to 23).
> - Rosen §2.1, §2.2. Builds on: [[L05 Indirect Proofs]], [[Predicate Logic and Quantifiers]]. Unlocks: [[L07 Functions and Cardinality]], [[Relations]], [[Graphs]].

## The story

Sets look like the most obvious idea in mathematics, but they were only made into a theory in the 1870s, when Georg Cantor needed a precise way to talk about infinite collections of real numbers ([MacTutor: Cantor](https://mathshistory.st-andrews.ac.uk/Biographies/Cantor/)). His freewheeling "any property defines a set" approach then ran into trouble: around 1901 Bertrand Russell showed that the "set of all sets that do not contain themselves" cannot consistently exist. Modern set theory ([SEP: Set Theory](https://plato.stanford.edu/entries/set-theory/)) repairs this by building new sets *out of an existing set*. That is exactly why this course writes $\{x \in \mathbb{Z} \mid \dots\}$ rather than $\{x \mid \dots\}$: the elements are always drawn from a known universe.

## Picture it

![[L06-venn-region-atlas.svg]]
*Notice: each operation is a rule for which regions to shade; complement depends on the universe box $U$, and the bottom strip shows De Morgan's law for sets as two identical shadings.*

![[L06-element-chasing-anim.svg]]
*Notice: an equality proof is two separate trips, one in each direction; in each trip the element is unpacked with one set's definition and repacked with the other's.*

## Core ideas

### Notation and the standard sets

> [!definition] Set, roster and set builder (slide 9)
> A **set** is an unordered collection of objects in which each element is included only once. **Roster notation** lists elements, $\{o,s,c,a,r\}$; **set-builder notation** describes them, $\{x^2 \mid x \in \mathbb{Z}\}$ or $\{x \in \mathbb{N} \mid x \text{ is even}\}$.

The course's standard sets (slide 11): $\mathbb{N} = \{0,1,2,\dots\}$ (note that $0 \in \mathbb{N}$ in this course), $\mathbb{Z}$, $\mathbb{Q}$, $\mathbb{R}$, the counting set $[n] = \{1,\dots,n\}$, open and closed ranges $(a,b)$ and $[a,b]$, the power set $\mathcal{P}(S) = \{A \mid A \subseteq S\}$ and the Cartesian product $S_1 \times S_2 = \{(u,v) \mid u \in S_1, v \in S_2\}$. The operations are collected in [[Set Operations]].

> [!example] Membership and products (slides 12 and 13)
> Let $E = \{x \in \mathbb{N} \mid x \text{ is even}\}$ and $C = \{x \in \mathbb{N} \mid x \text{ is composite}\}$.
> 1. $3 \notin E$: $3 = 2(1)+1$ is odd, and odd numbers are not even.
> 2. $(3,4) \in E^c \times C$: $3 \notin E$ so $3 \in E^c$; $4 = 2\cdot 2$ with both factors $>1$, so $4 \in C$. A pair belongs to a product exactly when each coordinate belongs to its factor.
> 3. $E - C = \{x \in \mathbb{N} \mid x \text{ even and not composite}\} = \{0, 2\}$. (0 and 2 are even; every even number $\ge 4$ is $2\cdot(x/2)$ with both factors $> 1$.)

Membership proofs are just "check the definition": to show $x \in S$, show $x$ satisfies the condition after the bar; to show $x \notin S$, show it fails.

### Proof strategies for sets

> [!theorem] The set-proof dictionary (slide 15)
> - $S = \emptyset \iff \forall x \in U,\ x \notin S$, and $S = U \iff \forall x \in U,\ x \in S$.
> - $S_1 \subseteq S_2 \iff \forall x \in S_1,\ x \in S_2$.
> - $S_1 \subset S_2 \iff S_1 \subseteq S_2$ and $\exists x \in S_2$ with $x \notin S_1$.
> - $S_1 = S_2 \iff S_1 \subseteq S_2$ and $S_2 \subseteq S_1$.
> - $S_1 \ne S_2$: exhibit a property that differs, usually an element of one that is not in the other.

Because $\subseteq$ is a universal statement, it is proved the same way as any $\forall$ claim in [[Direct Proof]]: "Let $x$ be an arbitrary element of $S_1$." Details are in [[Subset and Set Equality Proofs]].

> [!example] Subset and equality (slides 16 to 18)
> Let $S = \{x \in \mathbb{Z} \mid \exists k \in \mathbb{Z},\ x = 2k\}$, $T = \{x \in \mathbb{Z} \mid \exists k \in \mathbb{Z},\ x = 4k\}$, $V = \{x \in S \mid \exists k \in S,\ x = 2k\}$.
>
> **$T \subseteq S$.** Let $x \in T$. Then $x = 4k$ for some integer $k$, so $x = 2(2k)$, and $2k$ is an integer. So $x \in S$.
>
> **$T = V$.** ($\subseteq$) Let $x \in T$, so $x = 4k = 2(2k)$. Since $2k$ is even, $2k \in S$, and $x$ is even, so $x \in V$. ($\supseteq$) Let $y \in V$. Then $y = 2k$ for some $k \in S$, and $k = 2j$ for an integer $j$, so $y = 4j$ and $y \in T$. Both inclusions hold, so $T = V$.

Notice how each direction has the same rhythm: *arbitrary element, unpack the definition (get a witness $k$), algebra, repack into the other definition*. That rhythm is what graders look for.

### Closure

> [!definition] Closed under an operation (slide 19)
> A set $S$ is **closed** under an operation $\star$ if performing $\star$ on elements of $S$ always produces an element of $S$: $\forall a, b \in S,\ a \star b \in S$. The **closure** of $S$ under $\star$ is the smallest superset of $S$ that is closed under $\star$.

Slide 19's table: $\mathbb{N}$ is closed under $+$ and $\times$ but not $-$ or $\div$; $\mathbb{Z}$ adds $-$; $\mathbb{Q}$ and $\mathbb{R}$ are closed under all four (division by nonzero numbers). Tiny examples matter too: $\{1\}$ is closed under multiplication but not addition, and $\{0,1,2\}$ is closed under $f(x) = x^2 - x$ since $f(0)=0$, $f(1)=0$, $f(2)=2$.

> [!example] Evens are closed under addition (slides 20 and 21)
> Let $a, b \in E = \{n \in \mathbb{Z} \mid n \text{ even}\}$. Then $a = 2j$ and $b = 2k$ for integers $j,k$, so $a + b = 2(j+k)$ with $j + k \in \mathbb{Z}$. Hence $a + b \in E$, and since $a,b$ were arbitrary, $E$ is closed under $+$.

> [!example] The interval $(0,1)$ (slides 22 and 23)
> **Closed under $\times$.** If $0 < x < 1$ and $0 < y < 1$ then $0 < xy$, and $xy < 1$ because both factors are below 1. So $xy \in (0,1)$.
> **Not closed under $+$.** One counterexample suffices: $0.8, 0.9 \in (0,1)$ but $0.8 + 0.9 = 1.7 \notin (0,1)$.

More in [[Set Closure]], including the practice-midterm problem on powers of 2.

### Preview: functions and cardinality

The second half of the deck (slides 24 to 33) introduces functions, onto, one-to-one, bijections and cardinality. L07 repeats that material, so it is written up in [[L07 Functions and Cardinality]].

## How it is tested

- **Midterm question 4** is "a set, function or relation question". The L12 review lists *subsets, set equality, set inequality* first. The practice midterm's version was a closure proof ("powers of 2 are closed under multiplication", 25 points: proof idea 15, fully correct 10). See [[Practice Midterm Walkthrough]] and [[Exam Question Bank]].
- **HW4** questions 1 to 4 are set problems: set-builder versus roster for $X \cap Y$, $a\mathbb{Z} \subseteq b\mathbb{Z}$ when $b \mid a$, $P \cap P_{-1}$ (primes whose predecessor is prime) and closure of $\mathcal{P}(X)$ under union. See [[HW4 Walkthrough]].
- Graders give the "proof idea" points for the right skeleton (arbitrary element, unpack, repack) and the "fully correct" points for clean justification of each step.

## Common mistakes

> [!warning] Common mistake: checking examples instead of an arbitrary element
> Showing $8 \in T$ and $8 \in S$ proves nothing about $T \subseteq S$. Fix: start with "Let $x$ be an arbitrary element of $T$."

> [!warning] Common mistake: proving only one direction of equality
> $T \subseteq V$ alone does not give $T = V$. Fix: label two parts, ($\subseteq$) and ($\supseteq$), and conclude with both.

> [!warning] Common mistake: reusing the same witness letter
> Unpacking $x \in T$ and $y \in V$ both as "$= 2k$" silently forces them to be related. Fix: a fresh letter ($k$, $j$, $m$) for every existential you unpack.

> [!warning] Common mistake: proving closure with examples
> "$2+4 = 6$ is even" is not a closure proof. A closure claim is universal, so use arbitrary elements; only the *negation* (not closed) is proved by a single example. See [[Proof by Example and Counterexample]].

> [!warning] Common mistake: confusing $\in$ and $\subseteq$
> $\{a\} \subseteq \{a,b\}$ but $\{a\} \notin \{a,b\}$; $\{a\} \in \mathcal{P}(\{a,b\})$. See [[Power Set]].

## Self-check

> [!question]- Q1. Write $\{0,1,4,9,16,\dots\}$ in set-builder notation.
> **Answer.** $\{n \in \mathbb{N} \mid \exists k \in \mathbb{N},\ n = k^2\}$.

> [!question]- Q2. With $X = \{n \in \mathbb{N} \mid n \le 10\}$ and $Y$ the perfect squares in $\mathbb{N}$, list $X \cap Y$.
> **Answer.** $\{0, 1, 4, 9\}$ (HW4 Q1b).

> [!question]- Q3. What two things must you show to prove $S_1 \subset S_2$?
> **Answer.** $S_1 \subseteq S_2$ (arbitrary element argument) and one specific $x \in S_2 - S_1$.

> [!question]- Q4. Is $\mathbb{N}$ closed under subtraction? Justify.
> **Answer.** No: $1, 2 \in \mathbb{N}$ but $1 - 2 = -1 \notin \mathbb{N}$. One counterexample settles it.

> [!question]- Q5. Prove that if $b \mid a$ then $a\mathbb{Z} \subseteq b\mathbb{Z}$, where $n\mathbb{Z} = \{x \in \mathbb{Z} \mid \exists k\in\mathbb{Z},\ x = kn\}$.
> **Answer.** Let $x \in a\mathbb{Z}$, so $x = ja$. Since $b \mid a$, $a = mb$, so $x = (jm)b$ with $jm \in \mathbb{Z}$, hence $x \in b\mathbb{Z}$ (HW4 Q2).

> [!question]- Q6. Prove that the odd integers are closed under multiplication.
> **Answer.** Let $a = 2j+1$, $b = 2k+1$. Then $ab = 4jk + 2j + 2k + 1 = 2(2jk + j + k) + 1$, odd since $2jk+j+k \in \mathbb{Z}$.

> [!question]- Q7. Is $(0,1)$ closed under $f(x) = 1 - x$?
> **Answer.** Yes: if $0 < x < 1$ then $0 < 1 - x < 1$.

## Sources

- CS 810-B L06 *Sets and functions: the foundations of mathematics* slides, Fall 2026, plain, short and in-class marked versions, plus the in-class proof notes for slide 5.
- Rosen, *Discrete Mathematics and Its Applications*, 8th ed., §2.1 (Sets) and §2.2 (Set Operations).
- [SEP: Set Theory](https://plato.stanford.edu/entries/set-theory/); [MacTutor: Cantor](https://mathshistory.st-andrews.ac.uk/Biographies/Cantor/).

## Related

- Concepts: [[Sets]] · [[Set Operations]] · [[Subset and Set Equality Proofs]] · [[Power Set]] · [[Set Closure]] · [[De Morgan's Laws]]
- Lectures: [[L05 Indirect Proofs]] · [[L07 Functions and Cardinality]] · [[L12 Midterm Review]]
- Practice: [[HW4 Walkthrough]] · [[Exam Question Bank]] · [[Proof Techniques Toolkit]] · [[Misconception Catalog]]
