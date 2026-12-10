---
type: "concept"
title: "Pumping Lemma"
domain: "Logic, proofs and foundational discrete mathematics (Stevens CS 810-B, Rosen 8th ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
module: 8
rosen: "1.4, 1.5, 13.4"
tags:
  - "domain/logic-proofs-and-foundational-discrete-mathematics-at-the-gradua"
  - "type/concept"
  - "confidence/evidence-based"
  - "module/8"
  - "topic/automata"
  - "topic/quantifiers"
confidence: "evidence-based"
related:
  - "[[Regular Languages]]"
  - "[[Negating Quantified Statements]]"
  - "[[Practice Midterm Walkthrough]]"
  - "[[L24 Regular Languages and the Pumping Lemma]]"
  - "[[L25 Countability and Diagonalization]]"
  - "[[Proof by Contrapositive]]"
source_urls:
  - "https://www.mheducation.com/highered/product/discrete-mathematics-applications-rosen/M9781259676512.html"
---

# Pumping Lemma

The pumping lemma says every regular language has a length $p$ beyond which each of its strings contains a nonempty loop that can be skipped or repeated without leaving the language; it is a **necessary** condition for regularity, so the course uses it only in contrapositive form, to prove languages are **not** regular.

> [!definition] Pumping lemma, exact course statement (CS 810-B L24, slide 13)
> If $L$ is regular, there exists an integer $p$ such that for every $w\in L$ with $|w|\ge p$, there is some way to divide $w$ so that $w=xyz$, $|y|\ge 1$, $|xy|\le p$, and $xy^iz\in L$ for every $i\in\mathbb{N}$.
>
> In symbols:
> $$R(L)\ \to\ \exists p\ \forall w\in L\,\big(|w|\ge p\ \to\ \exists x,y,z\,[\,w=xyz\wedge|y|\ge1\wedge|xy|\le p\wedge\forall i\in\mathbb{N}\ \ xy^iz\in L\,]\big)$$
> Quantifier skeleton: $\exists p\ \forall w\ \exists x,y,z\ \forall i$.

## Intuition

Take a DFA with $p=|Q|$ states. Reading the first $p$ symbols of $w$ visits $p+1$ states, so by pigeonhole some state repeats. The input between the two visits is a loop: that is $y$. It is nonempty ($|y|\ge1$), it sits inside the first $p$ symbols ($|xy|\le p$), and going around it any number of times, including zero, ends in the same accepting state.

![[L24-pigeonhole-loop-anim.svg]]
*Notice: $x$ leads into the loop, $y$ is the loop, $z$ leads out; the lemma's three conditions are read straight off this picture.*

## Why negating it flips every quantifier

To prove $L$ is not regular you prove the negation of the lemma's conclusion and apply [[Proof by Contrapositive]]. Negation moves left to right through the quantifiers using $\neg\exists x\,P\equiv\forall x\,\neg P$ and $\neg\forall x\,P\equiv\exists x\,\neg P$ ([[Negating Quantified Statements]]), so each of the four quantifiers changes type:

$$\forall p\ \exists w\in L\,\big(|w|\ge p\ \wedge\ \forall x,y,z\,[\,(w=xyz\wedge|y|\ge1\wedge|xy|\le p)\to\exists i\in\mathbb{N}\ \ xy^iz\notin L\,]\big)$$

Two details matter. First, $\neg(A\to B)\equiv A\wedge\neg B$, so "$|w|\ge p\to\ldots$" becomes "$|w|\ge p\wedge\ldots$": the chosen $w$ must still be long. Second, $\neg(C\wedge\forall i\,P)\equiv C\to\exists i\,\neg P$, so the side conditions on the split stay as a restriction ("for every split **satisfying** $|y|\ge1$ and $|xy|\le p$"); they are not negated. Only the quantifiers and the final membership flip. In words, this is exactly the slide's contrapositive: for every $p$, there exists $w\in L$ with $|w|\ge p$, such that for every division with $|y|\ge1$ and $|xy|\le p$, there is some $i$ with $xy^iz\notin L$.

![[L24-pumping-quantifier-flip.svg]]
*Notice: the amber side conditions appear in both rows unchanged; the tile colors and quantifiers are what flip.*

## The adversary game

The slides turn the negation into a game (L24, slides 14 to 15): the computer picks every "for every" item, you pick every "there exists" item. Turn order follows the quantifier order: adversary picks $p$; you pick $w$; adversary picks the split; you pick $i$. You win if $xy^iz\notin L$. Most common winning picks: $i=2$ and $i=0$.

![[L24-pumping-adversary-game.svg]]
*Notice: because you move second at each level, your $w$ may depend on $p$, and your $i$ may depend on the split.*

## Worked example

$L=\{0^n1^n\mid n\ge0\}$ (L24, slide 16). For any $p$, take $w=0^p1^p$. Any legal split has $y=0^k$, $k\ge1$, inside the first $p$ zeros. Then $xy^2z=0^{p+k}1^p\notin L$. By the pumping lemma, $L$ is not regular. More in [[L25 Countability and Diagonalization]]: pump down for "more 0s than 1s," $0^p10^p$ for palindromes, $i=n+1$ for primes.

## Non-example (what the lemma cannot do)

Passing the pumping test does not make a language regular; some nonregular languages satisfy the pumping condition. To prove regularity, build a DFA ([[Regular Languages]]).

## Proof template

```
Claim: L is not regular.
Proof. Let p be an arbitrary integer.
Consider w = ____ (built from p). Note w ∈ L and |w| ≥ p.
Let w = xyz be an arbitrary division with |y| ≥ 1 and |xy| ≤ p.
Then y must consist of ____ (use |xy| ≤ p).
Consider x y^i z with i = ____. It equals ____, which is not in L because ____.
By the pumping lemma, L is not regular.
```

## Connection: practice midterm Q3

Practice midterm Q3 (30 points) gives a **simplified** statement, "$L$ is regular iff for any $s\in L$ there are some $x,y,z$ with $s=xyz$ and $xy^iz\in L$ for any $i\ge0$," and asks (a) to write it in formal logic with predicate $R(L)$ and (b) to state "not regular." Full walkthrough in [[Practice Midterm Walkthrough]].

- (a) $\forall L\ \big(R(L)\leftrightarrow\forall s\in L\ \exists x\,\exists y\,\exists z\,(s=xyz\wedge\forall i\ge0,\ xy^iz\in L)\big)$
- (b) $\neg R(L)\leftrightarrow\exists s\in L\ \forall x\,\forall y\,\forall z\,(s\ne xyz\vee\exists i\ge0,\ xy^iz\notin L)$

In English (the sample solution's wording): $L$ contains some $s$ such that for any $x,y,z$ with $s=xyz$, there is some $i\ge0$ with $xy^iz\notin L$. Same skill as the real lemma: four quantifiers, four flips, and $\wedge$ becomes $\vee$ by [[De Morgan's Laws]].

> [!warning] Two cautions about Q3
> 1. The Q3 statement is a logic exercise, not the pumping lemma. It drops $p$, $|y|\ge1$ and $|xy|\le p$; with $y=\varepsilon$ every language would satisfy its right side. Do not quote it as the lemma on the final.
> 2. Negating a restricted quantifier $\forall s\in L$ gives $\exists s\in L$, that is $\exists s\,(s\in L\wedge\ldots)$. The posted sample solution's symbolic line writes "$s\notin L\vee\ldots$" inside the body, which would let any string outside $L$ satisfy it; trust its English version, which keeps $s\in L$.

## Common mistakes

- Choosing $p$, or choosing one convenient split. Both belong to the adversary.
- Negating the side conditions $|y|\ge1$, $|xy|\le p$.
- Choosing a fixed $w$ (like $0^31^3$) instead of one built from $p$.
- Forgetting that $i=0$ is allowed.
- Claiming a language is regular because it "pumps." See [[Misconception Catalog]].

## Where it appears

[[L24 Regular Languages and the Pumping Lemma]] (statement, game, $0^n1^n$), [[L25 Countability and Diagonalization]] (three more proofs). Logic background: [[L02 Predicate Logic and Inference]], [[Predicate Logic and Quantifiers]].

## On the exam

The quantifier side was tested on the practice midterm (Q3). Pumping proofs are a natural final-exam item; see [[Exam Question Bank]] and [[Final Exam Review Pack]] (final-exam scope is inferred, not stated in the materials).

## Sources

- CS 810-B L24 slides 11 to 16; L25 slides 4 to 11; practice midterm and sample solution Q3, Fall 2026.
- Rosen §1.4 and §1.5 (negating quantifiers), §13.4 (nonregular languages via pigeonhole; pumping lemma in the exercises).

## Related

[[Regular Languages]] · [[Deterministic Finite Automata]] · [[Negating Quantified Statements]] · [[Proof by Contrapositive]] · [[Proof by Contradiction]] · [[Practice Midterm Walkthrough]] · [[Misconception Catalog]]
