---
type: "lecture"
title: "L07 Functions and Cardinality"
domain: "Logic, proofs and foundational discrete mathematics (Stevens CS 810-B, Rosen 8th ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
module: 3
lecture: 7
rosen: "2.2, 2.3, 2.5"
tags:
  - "domain/logic-proofs-and-foundational-discrete-mathematics-at-the-gradua"
  - "type/lecture"
  - "confidence/evidence-based"
  - "module/3"
  - "topic/functions"
confidence: "evidence-based"
related:
  - "[[Functions]]"
  - "[[One-to-One and Onto Functions]]"
  - "[[Bijections and Inverses]]"
  - "[[Set Cardinality]]"
  - "[[L06 Sets]]"
  - "[[L08 Mathematical Induction]]"
source_urls:
  - "https://www.mheducation.com/highered/product/discrete-mathematics-applications-rosen/M9781259676512.html"
  - "https://mathshistory.st-andrews.ac.uk/Biographies/Cantor/"
  - "https://mathshistory.st-andrews.ac.uk/Biographies/Dedekind/"
  - "https://mathshistory.st-andrews.ac.uk/Biographies/Hilbert/"
---

# L07 Functions and Cardinality

**Two sets have the same size exactly when you can pair their elements off perfectly, and proving a pairing is perfect means proving two separate things: nobody is left out (onto) and nobody is doubled up (one-to-one).**

Lecture 7 finishes the set toolkit with a full equality proof (De Morgan's law for sets) and more closure practice, then defines functions, range, onto, one-to-one and bijection, each with an exact quantified proof recipe. It ends by *defining* cardinality through bijections, which lets the course compare infinite sets: the even integers turn out to be exactly as numerous as all the integers. The worked cardinality proofs (slides 29 to 33 of the L06 deck, revisited at the start of L08) are included here because they belong to this idea.

> [!abstract] At a glance
> - Set equality by element chasing: $(S \cup T)^c = S^c \cap T^c$ (slides 5 and 6).
> - A **function** $f : D \to C$ maps every element of the domain to exactly one element of the codomain; the **range** is the part of $C$ actually hit (slides 12 and 13).
> - Onto: $\forall y \in C\ \exists x \in D,\ f(x) = y$. One-to-one: $\forall x, y \in D,\ f(x) = f(y) \to x = y$ (slide 14).
> - Bijection = one-to-one and onto. $|S_1| = |S_2|$ iff a bijection exists; $|S| = n$ iff $|S| = |[n]|$ (slide 15).
> - A single function that fails to be a bijection proves nothing about sizes (slide 16).
> - Rosen §2.2, §2.3, §2.5. Builds on: [[L06 Sets]], [[Predicate Logic and Quantifiers]]. Unlocks: [[L08 Mathematical Induction]], [[Relations]], [[Countability]], [[Graph Isomorphism]].

## The story

Georg Cantor's decisive idea in the 1870s and 1880s was to stop counting and start *matching*: two collections are the same size if their members can be paired off one to one, whether or not you can count them ([MacTutor: Cantor](https://mathshistory.st-andrews.ac.uk/Biographies/Cantor/)). Richard Dedekind turned the strangest consequence into a definition: a set is infinite precisely when it can be matched with a proper part of itself, as the integers can be matched with the even integers ([MacTutor: Dedekind](https://mathshistory.st-andrews.ac.uk/Biographies/Dedekind/)). David Hilbert later popularised the idea with a hotel that has infinitely many rooms, all occupied, that can still take new guests by shifting everyone along ([MacTutor: Hilbert](https://mathshistory.st-andrews.ac.uk/Biographies/Hilbert/)). HW4's $|n\mathbb{Z}| = |\mathbb{Z}|$ is a small Hilbert hotel.

## Picture it

![[L07-function-arrow-gallery.svg]]
*Notice: "not a function" fails on the domain side (an element with zero or two arrows), while one-to-one and onto are conditions on the codomain side (no target hit twice, no target missed).*

![[L07-hilbert-hotel-nZ-anim.svg]]
*Notice: every integer guest $x$ is sent to room $3x$, every multiple-of-3 room receives exactly one guest, and dividing by 3 sends each guest back, so the arrows can be reversed: that reversibility is what a bijection is.*

## Core ideas

### One more equality proof: De Morgan for sets

> [!theorem] De Morgan's law for sets (slides 5 and 6)
> For any sets $S$ and $T$, $(S \cup T)^c = S^c \cap T^c$.

> [!example] Proof by element chasing
> ($\subseteq$) Let $x \in (S \cup T)^c$. Then $x \notin S \cup T$, so $x \notin S$ and $x \notin T$. Hence $x \in S^c$ and $x \in T^c$, so $x \in S^c \cap T^c$.
> ($\supseteq$) Let $x \in S^c \cap T^c$. Then $x \notin S$ and $x \notin T$, so $x$ is not in $S \cup T$, i.e. $x \in (S \cup T)^c$.
> Both inclusions hold, so the sets are equal.

The proof is the logical [[De Morgan's Laws]] $\neg(P \vee Q) \equiv \neg P \wedge \neg Q$ applied to "$x \in S$" and "$x \in T$". (The marked slide's final line says $S^c \cup T^c$; it should read $S^c \cap T^c$, as the theorem states.)

### Closure, again

The deck repeats L06's closure material (slides 7 to 11) because it is midterm-relevant: evens under $+$, $(0,1)$ closed under $\times$, not under $+$ (the in-class version used $0.5 + 0.6 = 1.1$). See [[Set Closure]].

### Functions

> [!definition] Function, range, onto, one-to-one, bijection (slides 12 and 13)
> A **function** is a well-defined mapping from a **domain** $D$ to a **codomain** $C$ in which every element of $D$ is mapped to exactly one element of $C$. The **range** is the set of elements of $C$ that are mapped to by some element of $D$. $f$ is **onto** iff range $=$ codomain; **one-to-one** iff every element of the range is hit by only one element of the domain; a **bijection** iff it is both.

The slide analogy: courses (domain) to faculty (codomain) via "is taught by". It is a function because every course has one and only one instructor. Onto means every faculty member teaches something; one-to-one means no one teaches two courses; a bijection means every faculty member teaches exactly one course.

> [!theorem] Proof recipes (slide 14)
> - **Onto:** let $y \in C$ be arbitrary; *find* $x \in D$ (usually by solving $f(x) = y$) and verify $x \in D$ and $f(x) = y$.
> - **One-to-one:** let $x, y \in D$ with $f(x) = f(y)$; derive $x = y$.
> - **Bijection:** do both, in clearly labelled parts.
> - **Not onto:** exhibit one $y \in C$ with $f(x) \ne y$ for every $x$. **Not one-to-one:** exhibit $x \ne y$ with $f(x) = f(y)$.

> [!example] HW4 Q5 to Q7 in miniature
> - $f : \mathbb{Z} \to \mathbb{Z}$, $f(x) = x + 2$ is a bijection. Onto: given $y$, take $x = y - 2 \in \mathbb{Z}$; $f(x) = y$. One-to-one: $x + 2 = y + 2 \Rightarrow x = y$.
> - $g : \mathbb{R} \to \mathbb{R}$, $g(x) = x^2$ is not onto: $y = -1$ has no preimage since $x^2 \ge 0$.
> - $h : \mathbb{R} \to (0,\infty)$, $h(x) = e^x$ is one-to-one: $e^x = e^y \Rightarrow x = y$ by taking $\ln$.

Note how the codomain matters: $x^2$ as a map $\mathbb{R} \to [0,\infty)$ *is* onto. Details in [[One-to-One and Onto Functions]].

### Cardinality via bijections

> [!definition] Cardinality (slide 15)
> $|S_1| = |S_2|$ iff there exists a bijection between $S_1$ and $S_2$. A finite set has $|S| = n$ iff $|S| = |[n]|$, i.e. iff it can be paired with $\{1,\dots,n\}$.

Slide 16 asks: the constant map $f(n) = w$ from $\{1,\dots,6\}$ to $\{u,v,w,x,y,z\}$ is not a bijection. Does that show the sets have different sizes? **No.** Cardinality asks whether *some* bijection exists; one failed attempt says nothing. (The pairing $1\mapsto u, \dots, 6 \mapsto z$ works.) To prove sizes *differ* you must show no bijection can exist, which is the job of [[Diagonalization]] later.

> [!example] $|E| = |\mathbb{Z}|$ for the even integers $E$ (L06 slide 30, L08 slide 6)
> Let $f : \mathbb{Z} \to E$, $f(x) = 2x$. (Well defined: $2x$ is even.)
> **Onto.** Let $y \in E$. Then $y = 2x$ for some integer $x$, and $f(x) = y$.
> **One-to-one.** If $f(x) = f(y)$ then $2x = 2y$, so $x = y$.
> So $f$ is a bijection and $|E| = |\mathbb{Z}|$, even though $E \subset \mathbb{Z}$.

> [!example] $|\mathbb{N}| = |\mathbb{Z}|$ (L06 slides 31 to 33, L08 slides 7 to 10)
> Let $f(n) = \frac{n+1}{2}$ for odd $n$ and $f(n) = -\frac{n}{2}$ for even $n$, so $0,1,2,3,4,\dots \mapsto 0, 1, -1, 2, -2, \dots$
> 1. **It is a function into $\mathbb{Z}$:** $n = 2k$ gives $-k$; $n = 2k+1$ gives $k + 1$.
> 2. **Onto**, by cases on $y$: if $y \le 0$, $x = -2y$ is an even natural number with $f(x) = y$; if $y > 0$, $x = 2y - 1$ is an odd natural number with $f(x) = y$.
> 3. **One-to-one**, by four parity cases: even/even gives $-x/2 = -y/2$; odd/odd gives $(x+1)/2 = (y+1)/2$; mixed parity is impossible because odd inputs give positive outputs and even inputs give outputs $\le 0$.

The instructor's habit worth copying: when the formula is piecewise, *first* check that $f$ really lands in the codomain, then do onto and one-to-one in labelled parts. More in [[Set Cardinality]] and [[Bijections and Inverses]].

## How it is tested

- **Midterm question 4** lists "onto, one-to-one, set cardinality". A typical item: prove a given function is a bijection, or prove two sets have equal cardinality by building one. The L12 review example asks for a bijection between any two $m$-element sets. See [[L12 Midterm Review]] and [[Exam Question Bank]].
- **HW4** Q5 (bijection), Q6 (not onto), Q7 (one-to-one) and Q8 ($|n\mathbb{Z}| = |\mathbb{Z}|$ via $f(x) = nx$) come straight from this lecture. See [[HW4 Walkthrough]].
- Cardinality returns in [[L25 Countability and Diagonalization]], where bijections with $\mathbb{N}$ define countable sets.

## Common mistakes

> [!warning] Common mistake: proving onto by plugging in $x$
> Computing $f(3)$ shows nothing about onto. Fix: start from an arbitrary $y$ in the codomain, solve for $x$, then check $x$ is in the domain.

> [!warning] Common mistake: forgetting the domain check in onto proofs
> For $f : \mathbb{Z} \to \mathbb{Z}$, $f(x) = 2x$, solving gives $x = y/2$, which is not an integer when $y$ is odd. So $f$ is not onto $\mathbb{Z}$. Always state why your $x$ lies in $D$.

> [!warning] Common mistake: proving one-to-one backwards
> "If $x = y$ then $f(x) = f(y)$" is true of every function. The one-to-one direction is $f(x) = f(y) \Rightarrow x = y$.

> [!warning] Common mistake: concluding $|A| \ne |B|$ from one bad function
> Slide 16's point. Failing to be a bijection disqualifies that function, not the sets.

> [!warning] Common mistake: writing "f is onto" at the end of a one-to-one proof
> The HW4 sample solution itself slips here. Label each part and make the concluding sentence match.

## Self-check

> [!question]- Q1. State the quantified definitions of onto and one-to-one.
> **Answer.** Onto: $\forall y \in C\ \exists x \in D,\ f(x) = y$. One-to-one: $\forall x,y \in D,\ f(x) = f(y) \to x = y$.

> [!question]- Q2. Is $f : \mathbb{N} \to \mathbb{N}$, $f(n) = n + 1$ onto? one-to-one?
> **Answer.** One-to-one ($n+1 = m+1 \Rightarrow n = m$) but not onto: $0$ has no preimage in $\mathbb{N}$.

> [!question]- Q3. Is $g : \mathbb{Z} \to \mathbb{Z}$, $g(x) = x^2$ one-to-one?
> **Answer.** No: $g(-1) = g(1) = 1$ with $-1 \ne 1$.

> [!question]- Q4. Prove $|n\mathbb{Z}| = |\mathbb{Z}|$ for a positive integer $n$.
> **Answer.** $f : \mathbb{Z} \to n\mathbb{Z}$, $f(x) = nx$. Onto: $y \in n\mathbb{Z}$ means $y = nk$, so $f(k) = y$. One-to-one: $nx = ny \Rightarrow x = y$ since $n \neq 0$. A bijection exists, so the cardinalities agree (HW4 Q8).

> [!question]- Q5. Under $f(n) = (n+1)/2$ (odd), $-n/2$ (even), which natural number maps to $-4$? to $4$?
> **Answer.** $-4 \leftarrow 8$ (since $-8/2 = -4$); $4 \leftarrow 7$ (since $8/2 = 4$).

> [!question]- Q6. Why does the constant function on slide 16 not show $|S_1| \ne |S_2|$?
> **Answer.** Equal cardinality needs *some* bijection; one non-bijection is irrelevant. A different function pairs them perfectly.

> [!question]- Q7. Prove $f : \mathbb{R} \to \mathbb{R}$, $f(x) = 3x - 5$ is a bijection.
> **Answer.** Onto: given $y$, $x = (y+5)/3 \in \mathbb{R}$ and $f(x) = y$. One-to-one: $3x - 5 = 3y - 5 \Rightarrow x = y$.

## Sources

- CS 810-B L07 *Functions: connecting with mathematics* slides, Fall 2026, plain, short and in-class marked versions; cardinality worked proofs from the L06 and L08 decks.
- Rosen, 8th ed., §2.2 (Set Operations), §2.3 (Functions), §2.5 (Cardinality of Sets).
- [MacTutor: Cantor](https://mathshistory.st-andrews.ac.uk/Biographies/Cantor/), [Dedekind](https://mathshistory.st-andrews.ac.uk/Biographies/Dedekind/), [Hilbert](https://mathshistory.st-andrews.ac.uk/Biographies/Hilbert/).

## Related

- Concepts: [[Functions]] · [[One-to-One and Onto Functions]] · [[Bijections and Inverses]] · [[Set Cardinality]] · [[Set Closure]] · [[Countability]]
- Lectures: [[L06 Sets]] · [[L08 Mathematical Induction]] · [[L10 Strong Induction and Relations]] · [[L25 Countability and Diagonalization]]
- Practice: [[HW4 Walkthrough]] · [[Exam Question Bank]] · [[Proof Techniques Toolkit]] · [[Misconception Catalog]]
