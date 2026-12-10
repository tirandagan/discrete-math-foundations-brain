---
type: "lecture"
title: "L11 Equivalence Relations"
domain: "Logic, proofs and foundational discrete mathematics (Stevens CS 810-B, Rosen 8th ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
module: 5
lecture: 11
rosen: "9.1, 9.5, 4.1"
tags:
  - "domain/logic-proofs-and-foundational-discrete-mathematics-at-the-gradua"
  - "type/lecture"
  - "confidence/evidence-based"
  - "module/5"
  - "topic/relations"
confidence: "evidence-based"
related:
  - "[[Equivalence Relations and Classes]]"
  - "[[Properties of Relations]]"
  - "[[Relations]]"
  - "[[Partial Orders]]"
  - "[[L10 Strong Induction and Relations]]"
  - "[[L12 Midterm Review]]"
source_urls:
  - "https://www.mheducation.com/highered/product/discrete-mathematics-applications-rosen/M9781259676512.html"
  - "https://mathshistory.st-andrews.ac.uk/Biographies/Gauss/"
  - "https://plato.stanford.edu/entries/set-theory/"
---

# L11 Equivalence Relations

**An equivalence relation is "the same as" made precise: reflexive, symmetric and transitive; and every such relation cuts its set into non-overlapping blocks, which is exactly what remainders do to the integers.**

Lecture 11 is the only lecture of Module 5. It restates relations and their four properties, proves property claims about two concrete relations (strings with the same first character; divisibility on $\mathbb{Z}$), defines equivalence relations and equivalence classes, and proves that every equivalence relation defines a partition. It closes with modular arithmetic as the main application: congruence mod $m$ is an equivalence relation, and its addition and multiplication properties let you replace numbers with more convenient members of the same class. The L12 review states that **modular arithmetic is not on the midterm**, but equivalence relations and relation properties are.

> [!abstract] At a glance
> - Review of multiple base cases: prove $P(b_{\min}), \dots, P(b_{\max})$, assume $P(n)$ for $b_{\min} \le n \le k$, $k \ge b_{\max}$ (slide 4).
> - Relation properties proved by arbitrary elements; disproved by one counterexample (slides 6 to 10).
> - **Equivalence relation** = reflexive + symmetric + transitive; class $[x] = \{y \in S \mid x \mathrel{R} y\}$ (slide 11).
> - **Theorem:** the classes of an equivalence relation form a partition (slide 12).
> - Congruence: $a \equiv b \pmod m$ iff $m \mid b - a$; modular reduction and successive squaring (slides 13 to 17; short deck slides 18 to 24). Not on the midterm.
> - Rosen §9.1, §9.5, §4.1. Builds on: [[L10 Strong Induction and Relations]], [[Divisibility]]. Unlocks: [[L12 Midterm Review]], [[Graph Isomorphism]], [[Partial Orders]].

## The story

Carl Friedrich Gauss opened his *Disquisitiones Arithmeticae* (1801) by introducing the notation $a \equiv b \pmod m$ and treating numbers with the same remainder as interchangeable for arithmetic purposes ([MacTutor: Gauss](https://mathshistory.st-andrews.ac.uk/Biographies/Gauss/)). The general idea behind it, grouping objects into classes of "equivalent" ones and then computing with the classes, became one of the standard constructions of set-based mathematics ([SEP: Set Theory](https://plato.stanford.edu/entries/set-theory/)). Clock arithmetic, file hashing and the parity checks you have been doing since L03 are all instances.

## Picture it

![[L11-equivalence-tiles-mod3.svg]]
*Notice: every integer lands in exactly one of the three bins, so the bins cover $\mathbb{Z}$ and never overlap; that is the partition the L11 theorem promises, and the wheel shows why: wrapping the number line onto 3 spokes stacks congruent numbers on the same spoke.*

## Core ideas

### Proving relation properties

The four properties (reflexive, symmetric, antisymmetric, transitive) were defined in [[L10 Strong Induction and Relations]]. Each is a universally quantified statement, so each proof begins with arbitrary elements.

> [!example] Same first character (slides 7 and 8)
> $R = \{(s,t) \mid s, t \text{ start with the same character}\}$ on non-empty ASCII strings.
> - **Reflexive.** Let $s$ be arbitrary; $s$ starts with its own first character, so $s \mathrel{R} s$.
> - **Symmetric.** If $s \mathrel{R} t$, then $s[1] = t[1]$, so $t[1] = s[1]$ and $t \mathrel{R} s$.
> - **Transitive.** If $s \mathrel{R} t$ and $t \mathrel{R} u$, then $s[1] = t[1] = u[1]$, so $s \mathrel{R} u$.
>
> So $R$ is an equivalence relation.

> [!example] Divisibility on $\mathbb{Z}$ (slides 9 and 10)
> - **Reflexive.** $x = x \cdot 1$, so $x \mid x$.
> - **Transitive.** If $x \mid y$ and $y \mid z$ then $y = jx$, $z = ky$, so $z = (jk)x$ and $x \mid z$.
> - **Not antisymmetric.** $2 \mid -2$ and $-2 \mid 2$ (each is $-1$ times the other), but $2 \ne -2$.
>
> Restricted to $\mathbb{N}$, divisibility *is* antisymmetric, which makes it a partial order: see [[Partial Orders]].

### Equivalence relations and partitions

> [!definition] Equivalence relation, class, partition (slide 11)
> An **equivalence relation** is a relation that is reflexive, symmetric and transitive. For $x \in S$, the **equivalence class** of $x$ is $[x] = \{y \in S \mid x \mathrel{R} y\}$. A collection $P \subseteq \mathcal{P}(S)$ is a **partition** of $S$ if every element of $S$ lies in some set of $P$ and no two different sets of $P$ overlap.

Examples: $=$ on $\{1,\dots,6\}$ gives singletons $\{\{1\},\dots,\{6\}\}$; "starts with the same letter" on English words gives one block per letter.

> [!theorem] Equivalence relations define partitions (slide 12)
> If $R$ is an equivalence relation on $S$, then $P = \{[x] \mid x \in S\}$ is a partition of $S$.

> [!example] Proof (rewritten from slide 12)
> Each $[x] \subseteq S$, so $P \subseteq \mathcal{P}(S)$. Each $x$ lies in $[x]$ by reflexivity, so $P$ covers $S$.
> For non-overlap, suppose two **distinct** classes $[a] \ne [b]$ share an element $c$, so $a \mathrel{R} c$ and $b \mathrel{R} c$.
> ($[a] \subseteq [b]$) Let $x \in [a]$, so $a \mathrel{R} x$, and by symmetry $x \mathrel{R} a$. Also $c \mathrel{R} b$ by symmetry. From $x \mathrel{R} a$, $a \mathrel{R} c$, $c \mathrel{R} b$, transitivity gives $x \mathrel{R} b$, so $b \mathrel{R} x$ and $x \in [b]$.
> ($[b] \subseteq [a]$) Symmetric argument.
> So $[a] = [b]$, contradicting distinctness. Hence classes never overlap and $P$ is a partition.

The proof uses all three properties, an equality-of-sets argument ([[Subset and Set Equality Proofs]]) and a [[Proof by Contradiction]]: it is a compact review of the whole first half of the course.

### Congruence and modular arithmetic (not on the midterm)

> [!definition] Congruence mod $m$ (slide 13)
> For $m > 0$, $M_m = \{(a,b) \mid m \mid b - a\}$ on $\mathbb{Z}$. Write $a \equiv b \pmod m$ iff $(a,b) \in M_m$, iff $a$ and $b$ have the same remainder mod $m$.

$M_2$ is an equivalence relation: $a - a = 0 = 2\cdot 0$; if $b - a = 2k$ then $a - b = 2(-k)$; if $b - a = 2j$ and $c - b = 2k$ then $c - a = 2(j + k)$. It has two classes, $[0]$ (evens) and $[1]$ (odds). Examples: $1 \equiv 4 \pmod 3$, $18 \equiv 2048 \pmod 5$.

> [!theorem] Modular reduction (slide 15)
> If $a \equiv r \pmod m$ then $a + b \equiv r + b$ and $ab \equiv rb \pmod m$.
> *Proof of the second:* $r - a = km$, so $rb - ab = (bk)m$.

> [!example] Reduce, then compute (slides 15 to 17)
> - $33\cdot 57 + 44 \pmod 9$: $33 \equiv -3$, $57 \equiv 3$, $44 \equiv -1$, so the value is $\equiv -9 - 1 = -10 \equiv 8$.
> - $32^4 + 62 \pmod 6$: $32 \equiv 2$, $62 \equiv 2$, so $2^4 + 2 = 18 \equiv 0$.
> - Successive squaring (short deck slide 24): $45^{27} \pmod{14}$. $45 \equiv 3$; $3^2 \equiv -5$, $3^4 \equiv -3$, $3^8 \equiv -5$, $3^{16} \equiv -3$; $27 = 16 + 8 + 2 + 1$, so $3^{27} \equiv 3(-5)(-5)(-3) = -225 \equiv -1 \equiv 13$.

## How it is tested

- **Midterm question 4** may ask you to prove or disprove that a relation is reflexive, symmetric, transitive or antisymmetric, or that it is an equivalence relation. The L12 review's relation exercise classifies all 16 relations on $\{0,1\}$. See [[L12 Midterm Review]] and [[Exam Question Bank]].
- **Excluded:** the L12 topic slide says "No modular arithmetic" for the midterm. Whether it appears on the final is not stated anywhere; see [[Exam Intelligence]].
- Equivalence classes reappear when isomorphism sorts graphs into classes in [[L14 Subgraphs and Isomorphism]].

## Common mistakes

> [!warning] Common mistake: proving properties with examples
> "$2 \mid 4$ and $4 \mid 8$ and $2 \mid 8$" does not prove transitivity. Use arbitrary $x, y, z$; only a *failure* is shown with specific values.

> [!warning] Common mistake: confusing $[x]$ with $x$
> $[x]$ is a set; $x \in [x]$. Two classes are either equal or disjoint, so $[0] = [3]$ for congruence mod 3.

> [!warning] Common mistake: forgetting reflexivity on the whole set
> Reflexive means **every** $x \in S$ has $x \mathrel{R} x$. $\{(1,1),(2,2)\}$ on $\{1,2,3\}$ is not reflexive.

> [!warning] Common mistake: thinking the midterm needs mod arithmetic
> It does not (L12). Spend that review time on relation-property proofs instead.

## Self-check

> [!question]- Q1. Define the equivalence class $[x]$.
> **Answer.** $[x] = \{y \in S \mid x \mathrel{R} y\}$.

> [!question]- Q2. What are the classes of congruence mod 3 on $\mathbb{Z}$?
> **Answer.** $[0] = \{\dots,-3,0,3,\dots\}$, $[1] = \{\dots,-2,1,4,\dots\}$, $[2] = \{\dots,-1,2,5,\dots\}$.

> [!question]- Q3. Is "$|x - y| \le 1$" on $\mathbb{R}$ an equivalence relation?
> **Answer.** No. Reflexive and symmetric, but not transitive: $0 R 1$, $1 R 2$, yet $|0 - 2| = 2 > 1$.

> [!question]- Q4. Prove that $M_3 = \{(a,b) \mid 3 \mid b - a\}$ is transitive.
> **Answer.** If $b - a = 3j$ and $c - b = 3k$, then $c - a = 3(j+k)$, so $3 \mid c - a$.

> [!question]- Q5. Simplify $16^{12} \pmod 7$.
> **Answer.** $16 \equiv 2$, $2^3 = 8 \equiv 1$, so $2^{12} = (2^3)^4 \equiv 1$.

> [!question]- Q6. Simplify $(19^{15} + 41^{36})^4 \pmod 5$.
> **Answer.** $19 \equiv -1$, $41 \equiv 1$: $(-1 + 1)^4 = 0$.

> [!question]- Q7. Why is divisibility on $\mathbb{Z}$ not an equivalence relation?
> **Answer.** It is not symmetric: $2 \mid 4$ but $4 \nmid 2$.

## Sources

- CS 810-B L11 *Equivalence relations: forming cliques with math* slides, Fall 2026, plain, short and in-class marked versions (successive squaring appears only in the short version).
- Rosen, 8th ed., §9.1 (Relations and Their Properties), §9.5 (Equivalence Relations), §4.1 (congruence).
- [MacTutor: Gauss](https://mathshistory.st-andrews.ac.uk/Biographies/Gauss/); [SEP: Set Theory](https://plato.stanford.edu/entries/set-theory/).

## Related

- Concepts: [[Equivalence Relations and Classes]] · [[Properties of Relations]] · [[Relations]] · [[Partial Orders]] · [[Divisibility]]
- Lectures: [[L10 Strong Induction and Relations]] · [[L12 Midterm Review]] · [[L14 Subgraphs and Isomorphism]]
- Practice: [[Exam Question Bank]] · [[Exam Intelligence]] · [[Proof Techniques Toolkit]] · [[Misconception Catalog]]
