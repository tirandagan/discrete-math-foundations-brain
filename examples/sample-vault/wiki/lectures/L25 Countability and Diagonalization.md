---
type: "lecture"
title: "L25 Countability and Diagonalization"
domain: "Logic, proofs and foundational discrete mathematics (Stevens CS 810-B, Rosen 8th ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-17"
module: 8
lecture: 25
rosen: "2.5, 13.4"
tags:
  - "domain/logic-proofs-and-foundational-discrete-mathematics-at-the-gradua"
  - "type/lecture"
  - "confidence/evidence-based"
  - "module/8"
  - "topic/countability"
confidence: "evidence-based"
related:
  - "[[Countability]]"
  - "[[Diagonalization]]"
  - "[[Pumping Lemma]]"
  - "[[Set Cardinality]]"
  - "[[L24 Regular Languages and the Pumping Lemma]]"
  - "[[L26 Computability and Reductions]]"
source_urls:
  - "https://www.mheducation.com/highered/product/discrete-mathematics-applications-rosen/M9781259676512.html"
  - "https://mathshistory.st-andrews.ac.uk/Biographies/Cantor/"
  - "https://plato.stanford.edu/entries/set-theory/"
---

# L25 Countability and Diagonalization

**Some infinite sets can be listed one element at a time and some cannot, and the proof that the reals cannot is a single clever move: walk down the diagonal of any proposed list and change every digit.**

L25's slide title is "Intro to computability," and its question of the day is "what kinds of problems can't be solved by any machine?" To get there it does two things. First it finishes the pumping lemma with three more nonregularity proofs, each showing a different winning move. Then it switches to sizes of infinite sets: a set is countable if it is finite or matches $\mathbb{N}$ one to one, and $\mathbb{Z}$ and $\mathbb{Q}$ turn out to be countable while $[0,1)$ is not. That last proof, Cantor's diagonal argument, is the template L26 reuses to show some problems have no algorithm at all.

> [!abstract] At a glance
> - Three pumping proofs: more 0s than 1s (pump down, $i=0$), palindromes (pump up, $i=2$), $0^n$ with $n$ prime ($i=n+1$).
> - **Countable**: finite, or the same cardinality as $\mathbb{N}$ (a bijection with $\mathbb{N}$ exists).
> - $2\mathbb{N}$, $\mathbb{Z}$ and $\mathbb{Q}$ are countable; so are subsets, and finite unions and products, of countable sets.
> - **Diagonalization** (Cantor, 1891): no bijection $\mathbb{N}\to[0,1)$ exists, so $[0,1)$ and $\mathbb{R}$ are uncountable.
> - Rosen §2.5 (cardinality of sets), §13.4 (exercises on nonregular languages).
> - Builds on: [[Pumping Lemma]], [[Bijections and Inverses]], [[Set Cardinality]], [[Proof by Contradiction]]. Unlocks: [[L26 Computability and Reductions]].

## The story

Georg Cantor was the first to show that infinite sets come in different sizes. He proved the real numbers cannot be listed in 1874 by an argument about nested intervals, and in 1891 published a short paper, *Über eine elementare Frage der Mannigfaltigkeitslehre*, with the much simpler diagonal argument that L25 presents (the lecture slide credits "Georg Cantor (1891)"). The diagonal method later became a general tool: Turing used the same idea in 1936 to show some problems are unsolvable, which is where L26 goes next. Cantor's biography is on [MacTutor](https://mathshistory.st-andrews.ac.uk/Biographies/Cantor/), and the [SEP entry on set theory](https://plato.stanford.edu/entries/set-theory/) gives the wider context. The canon note for the 1891 paper is folded into [[Diagonalization]].

## Picture it

![[L25-z-and-q-enumeration-anim.svg]]
*Notice: listing $\mathbb{Z}$ "left to right" would never reach the negatives, but zig-zagging around 0 reaches every integer at a finite position. The rational grid works the same way along anti-diagonals.*

![[L25-diagonal-flip-anim.svg]]
*Notice: the new number $x$ is built one digit per row, and digit $i$ is chosen to disagree with row $i$ at exactly the place where row $i$ crosses the diagonal.*

## Core ideas

### Three more pumping proofs

All three follow the lecture's template from [[L24 Regular Languages and the Pumping Lemma]]: arbitrary $p$, chosen $w$, arbitrary legal split, chosen $i$.

> [!example] More 0s than 1s is not regular: pump down (slides 6 to 7)
> Let $p$ be arbitrary and choose $w=0^{p+1}1^p$, which has more 0s than 1s and length $\ge p$. For any split with $|y|\ge 1$, $|xy|\le p$, $y$ is 1 to $p$ zeros. Then $xy^0z=0^{p+1-|y|}1^p$ has at most $p$ zeros and exactly $p$ ones, so it does not have more 0s than 1s: $xy^0z\notin L$. By the pumping lemma, $L$ is not regular.

Why $i=0$: pumping up only adds 0s, which keeps the string in $L$. When the language is "more of something," shrinking is the attack.

> [!example] Palindromes $\{w \mid w=w^R\}$ are not regular (slides 8 to 9)
> Let $p$ be arbitrary and choose $w=0^p10^p$ (a palindrome, length $\ge p$). Any legal $y$ is 1 to $p$ zeros from the first block. Then $xy^2z=0^{p+|y|}10^p$ has more 0s before the 1 than after, so it is not its own reverse: $xy^2z\notin L$.

(The in-class scratch version used $1^p01^p$ instead; same argument with the symbols swapped.) The single 1 acts as a marker so that pumping visibly unbalances the two halves.

> [!example] $\{0^n \mid n \text{ prime}\}$ is not regular (slides 10 to 11)
> Let $p$ be arbitrary. There are infinitely many primes, so let $n$ be a prime with $n\ge p$ (and $n\ge 2$); choose $w=0^n$. Any legal $y$ is $0^{|y|}$ with $1\le|y|\le p$. In general $|xy^iz|=n+(i-1)|y|$. Choose $i=n+1$: $|xy^{n+1}z|=n+n|y|=n(1+|y|)$, a product of two factors each at least 2, hence not prime. So $xy^{n+1}z\notin L$.

The scratch-work line $|xy^iz|=n+(i-1)|y|$ is the move to remember: write the pumped length as a formula in $i$, then pick $i$ to break the property. (The slide's typed proof says "since $|xy|\ge p$"; it means $|xy|\le p$.) Uses [[Primes and Prime Factorization]].

### Countable sets

> [!definition] Countable (L25, slide 12)
> A set is **countable** if it is finite or has the same cardinality as $\mathbb{N}$, that is, if there is a bijection $f:\mathbb{N}\to S$. A set that is infinite and not countable is **uncountable** (L26, slide 4).

Same cardinality means a bijection exists, as defined in [[L07 Functions and Cardinality]] and [[Set Cardinality]]. A bijection from $\mathbb{N}$ is just a list $f(0),f(1),f(2),\dots$ in which every element appears exactly once.

> [!example] $2\mathbb{N}=\{x\in\mathbb{N}\mid \exists k\in\mathbb{N},\ x=2k\}$ is countable (slide 12)
> Let $f:\mathbb{N}\to2\mathbb{N}$, $f(x)=2x$. (Onto) If $y\in 2\mathbb{N}$ then $y=2k$ for some $k\in\mathbb{N}$, and $f(k)=y$. (One-to-one) If $f(x)=f(y)$ then $2x=2y$, so $x=y$.

So a proper subset of $\mathbb{N}$ can be the same size as $\mathbb{N}$, which is the signature of infinite sets.

> [!theorem] The integers are countable (slide 13)
> $f:\mathbb{N}\to\mathbb{Z}$, $f(n)=\dfrac{n}{2}$ if $n$ is even, $f(n)=\dfrac{-1-n}{2}$ if $n$ is odd, is a bijection.

*Proof.* (Onto) Let $y\in\mathbb{Z}$. Case $y\ge 0$: $2y$ is even and $f(2y)=y$. Case $y<0$: $-1-2y$ is a positive odd number and $f(-1-2y)=\frac{-1-(-1-2y)}{2}=y$. (One-to-one) Suppose $f(x)=f(y)$. Even inputs give values $\ge 0$ and odd inputs give values $<0$, so $x,y$ have the same parity. Both even: $x/2=y/2$, so $x=y$. Both odd: $(-1-x)/2=(-1-y)/2$, so $x=y$. $\blacksquare$

This is a model [[Proof by Cases]] and a standard [[One-to-One and Onto Functions]] check.

**Closure facts (slide 12, proofs omitted in lecture).** Any subset of a countable set is countable. Any union or Cartesian product of finitely many countable sets is countable. $\mathbb{Q}$ is countable: Rosen §2.5 lists positive fractions $p/q$ in a grid and walks the anti-diagonals ($p+q=2,3,4,\dots$), skipping fractions already listed, then interleaves 0 and negatives.

### Diagonalization: $[0,1)$ is uncountable

> [!theorem] Cantor (L25, slides 14 to 15)
> There is no bijection $f:\mathbb{N}\to[0,1)$. Corollary: $\mathbb{R}$ is uncountable (it contains an uncountable subset).

*Proof (by contradiction).* Suppose $f:\mathbb{N}\to[0,1)$ is a bijection. Each $f(i)$ has integer part 0; write $d_{ij}$ for the $(j+1)$st digit after the decimal point of $f(i)$, so $f(i)=0.d_{i0}d_{i1}d_{i2}\cdots$. Define $x=0.e_0e_1e_2\cdots$ where
$$e_i=\begin{cases}2 & \text{if } d_{ii}=1,\\ 1 & \text{if } d_{ii}\ne 1.\end{cases}$$
Then $x\in[0,1)$. For every $i$, $e_i\ne d_{ii}$, so $x$ and $f(i)$ differ in digit $i$, so $x\ne f(i)$. Hence $x$ is not in the range of $f$, and $f$ is not onto, contradicting that $f$ is a bijection. $\blacksquare$

Why only the digits 1 and 2: some reals have two decimal expansions ($0.0999\ldots=0.1000\ldots$). Because $x$ uses no 0s or 9s, it has only one expansion, so "differs in a digit" really does mean "is a different number." The general pattern is in [[Diagonalization]].

## How it is tested

> [!warning] Not on the final exam
> CS 810-B L27 slide 2 lists the skills the final tests and adds "NO COMPUTABILITY"; countability and diagonalization are not on the list either. Study this lecture for understanding, not for the final. See [[L27 Final Exam Review]].

Module 8 has no released homework. The countability material connects to the cardinality questions of [[L07 Functions and Cardinality]], so a "show this set is countable" question on the final would be a bijection proof: define $f$, prove onto, prove one-to-one, exactly like the $\mathbb{Z}$ proof. The pumping proofs follow L24's skeleton. Slides recommend Rosen §13.5 exercises 6 to 8, 15, 16, 31, 32. See [[Exam Question Bank]], [[Practice Final Exam]] and [[Final Exam Review Pack]].

> [!exam] Inferred from course patterns
> The midterm's Q4 slot was "a set, function or relation question." A countability bijection proof is the Module 8 version of that slot and would plausibly be scored as proof idea (the right $f$) plus fully correct (both properties).

## Common mistakes

- **Pumping up a "more 0s" language.** Adding 0s keeps the string in $L$; pump down ($i=0$).
- **Fixed $n$ in the primes proof.** The prime must be chosen at least $p$, after the adversary picks $p$.
- **Proving only one of onto and one-to-one.** A bijection needs both; the $\mathbb{Z}$ proof does each with cases.
- **"Infinite means uncountable."** $\mathbb{N}$, $\mathbb{Z}$, $\mathbb{Q}$ are infinite and countable.
- **Diagonal argument on $\mathbb{N}$ or $\mathbb{Q}$.** Flipping digits of a list of rationals produces a number that need not be rational, so no contradiction arises for $\mathbb{Q}$.
- **Assuming the list misses something without building it.** The proof must construct $x$ explicitly.

## Self-check

> [!question]- Q1. Compute $f(0),\dots,f(5)$ for the lecture's $f:\mathbb{N}\to\mathbb{Z}$.
> **Answer.** $0,-1,1,-2,2,-3$.

> [!question]- Q2. Which $n$ does $f$ send to $-7$?
> **Answer.** $n=-1-2(-7)=13$; check: $(-1-13)/2=-7$.

> [!question]- Q3. Why does $i=2$ fail for "more 0s than 1s" with $w=0^{p+1}1^p$?
> **Answer.** $xy^2z$ adds zeros, so it still has more 0s than 1s and stays in $L$.

> [!question]- Q4. Apply the diagonal rule to $f(0)=0.5000\ldots$, $f(1)=0.1111\ldots$, $f(2)=0.3141\ldots$. First three digits of $x$?
> **Answer.** $d_{00}=5\Rightarrow e_0=1$; $d_{11}=1\Rightarrow e_1=2$; $d_{22}=4\Rightarrow e_2=1$. $x=0.121\ldots$

> [!question]- Q5. Prove the set of odd natural numbers is countable.
> **Answer.** $f(n)=2n+1$. Onto: an odd $y$ is $2k+1$, so $f(k)=y$. One-to-one: $2x+1=2y+1\Rightarrow x=y$.

> [!question]- Q6. In the primes proof, why is $n(1+|y|)$ not prime?
> **Answer.** $n\ge 2$ and $1+|y|\ge 2$, so it has a factor strictly between 1 and itself.

> [!question]- Q7. Why is $\mathbb{R}$ uncountable once $[0,1)$ is?
> **Answer.** A subset of a countable set is countable; contrapositive, a superset of an uncountable set is uncountable.

## Sources

- CS 810-B L25 *Intro to computability* slides, Fall 2026, plain and in-class marked versions: slides 4 to 15.
- Rosen §2.5 (cardinality of sets), §13.4.
- MacTutor Cantor: https://mathshistory.st-andrews.ac.uk/Biographies/Cantor/ · SEP set theory: https://plato.stanford.edu/entries/set-theory/

## Related

- [[Countability]] · [[Diagonalization]] · [[Set Cardinality]] · [[Bijections and Inverses]]
- [[Pumping Lemma]] · [[L24 Regular Languages and the Pumping Lemma]] · [[L26 Computability and Reductions]]
- [[L07 Functions and Cardinality]] · [[Proof by Contradiction]] · [[Proof by Cases]] · [[Misconception Catalog]]
