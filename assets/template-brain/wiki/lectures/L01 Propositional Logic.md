---
type: "lecture"
title: "L01 Propositional Logic"
domain: "Logic, proofs and foundational discrete mathematics (Stevens CS 810-B, Rosen 8th ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
module: 1
lecture: 1
rosen: "1.1, 1.2, 1.3, 1.4"
tags:
  - "domain/logic-proofs-and-foundational-discrete-mathematics-at-the-gradua"
  - "type/lecture"
  - "confidence/evidence-based"
  - "module/1"
  - "topic/propositional-logic"
confidence: "evidence-based"
related:
  - "[[Propositional Logic]]"
  - "[[Truth Tables and Logical Equivalence]]"
  - "[[De Morgan's Laws]]"
  - "[[Conditional Statements]]"
  - "[[Predicate Logic and Quantifiers]]"
  - "[[L02 Predicate Logic and Inference]]"
  - "[[HW1 Walkthrough]]"
source_urls:
  - "https://www.mheducation.com/highered/product/discrete-mathematics-applications-rosen/M9781259676512.html"
  - "https://plato.stanford.edu/entries/boole/"
  - "https://www.gutenberg.org/ebooks/15114"
  - "https://mathshistory.st-andrews.ac.uk/Biographies/De_Morgan/"
---

# L01 Propositional Logic

**Logic is what you already do when you argue, written down precisely enough that a table of T's and F's can check it.** The first lecture turns everyday sentences into symbols built from five connectives, then uses truth tables to decide when two sentences say the same thing. Two skills from this hour run through the entire course: translating between English and logic, and negating a statement cleanly, so that every $\neg$ sits on a single proposition. Every proof you write later is an argument about statements of exactly this shape.

> [!abstract] At a glance
> - A **proposition** is a statement that is either true or false; questions, commands and open formulas like $x^2 + 2x + 1$ are not (slide 7).
> - Five connectives: $\neg$, $\wedge$, $\vee$, $\to$, $\leftrightarrow$. Precedence, tightest first: $\neg$, $\wedge$, $\vee$, $\to$, $\leftrightarrow$ (Rosen §1.1; HW1 notes).
> - **Truth tables** decide equivalence: two formulas are equivalent exactly when their columns match on every row (slide 11).
> - **De Morgan's laws** and the conditional negation $\neg(P \to Q) \equiv P \wedge \neg Q$ let you push $\neg$ inward (slides 14 to 16).
> - A first look at **predicates and quantifiers** and the "everyone who" ($\forall \ldots \to$) versus "someone who" ($\exists \ldots \wedge$) rule (slides 17 to 20).
> - Rosen §1.1 to 1.4. Builds on: nothing but careful reading. Unlocks: [[L02 Predicate Logic and Inference]], [[Logical Inference]], [[L03 Introduction to Proofs]].

## The story

In 1854 the English mathematician **George Boole** published *An Investigation of the Laws of Thought* ([Project Gutenberg](https://www.gutenberg.org/ebooks/15114)). His bold move was to treat reasoning as algebra: symbols stand for classes or propositions, and the rules of valid argument become equations you can manipulate ([SEP: George Boole](https://plato.stanford.edu/entries/boole/)). A few years earlier, **Augustus De Morgan** had written *Formal Logic* (1847), and the two rules for negating "and" and "or" now carry his name ([MacTutor: De Morgan](https://mathshistory.st-andrews.ac.uk/Biographies/De_Morgan/)).

Neither man could have guessed the payoff. Boole's two-valued algebra is the algebra of every digital circuit and every `if` statement you have written. The slide deck's framing captures the spirit of the course: make logic more like math (symbols and rules), then make math more like logic (proofs as chains of justified steps).

## Picture it

![[L01-connective-truth-heatmap.svg]]
*Notice: the $P \to Q$ column is false in exactly one row, $P$ true and $Q$ false. The two rows where $P$ is false are "vacuously true", which is why a conditional with a false hypothesis can never be a counterexample.*

![[L01-conditional-square.svg]]
*Notice: the conditional and its contrapositive always share a truth column, and so do the converse and the inverse. The conditional and its converse do not, which is the root of the most common logical fallacy.*

![[L01-de-morgan-venn-anim.svg]]
*Notice: shading "outside $P \cup Q$" gives the same region as "outside $P$ and outside $Q$". The bottom strip runs the HW1 #1 negation step by step, flipping each $\wedge$ and $\vee$ as the $\neg$ moves inward.*

## Core ideas

### Propositions and connectives

> [!definition] Proposition (slide 7; Rosen §1.1)
> A **proposition** is a declarative statement that is either true or false, but not both. Simple propositions get capital letters $P, Q, R$.

"$1 + 1 = 1$" is a proposition (a false one). "How is everyone this afternoon?" is not, and neither is "$x^2 + 2x + 1$", which has no truth value until it becomes a claim about $x$.

| Connective | Symbol | True exactly when | English cue |
|---|---|---|---|
| Negation | $\neg P$ | $P$ is false | not, it is not the case that |
| Conjunction | $P \wedge Q$ | both are true | and, but, although |
| Disjunction | $P \vee Q$ | at least one is true (inclusive) | or |
| Implication | $P \to Q$ | not ($P$ true and $Q$ false) | if $P$ then $Q$; $Q$ if $P$; $P$ only if $Q$ |
| Biconditional | $P \leftrightarrow Q$ | both true or both false | if and only if, exactly when |

> [!tip] Precedence is a convention you must know
> Read $\neg$ first, then $\wedge$, then $\vee$, then $\to$, then $\leftrightarrow$ (Rosen §1.1, "Precedence of Logical Operators"). The homework states it outright: $P \wedge R \to Q \wedge R$ means $(P \wedge R) \to (Q \wedge R)$, and $P \wedge Q \leftrightarrow R \vee \neg P$ means $(P \wedge Q) \leftrightarrow (R \vee \neg P)$ (HW1 #2 and #10). When in doubt, add parentheses; nobody loses points for clarity.

### Translating English into logic

The slides pair five sentences with ten candidate formulas (slides 9 and 10). The answers are left to class discussion, so here is one defensible matching, with the reasoning that matters more than the letter:

> [!example] Matching sentences to formulas
> 1. "Socrates is a man, and if Socrates is a man, he is mortal." With $P$ = man, $Q$ = mortal: $P \wedge (P \to Q)$. The comma-and joins two facts.
> 2. "I could not stop for Death, so he kindly stopped for me." With $P$ = I stop, $Q$ = he stops: $\neg P \wedge Q$. "So" asserts both halves; the causal flavor is lost, and that is fine.
> 3. "I'll go to the dance tonight unless I have too much homework." With $P$ = dance, $Q$ = homework: Rosen reads "$P$ unless $Q$" as $\neg Q \to P$ (equivalently $P \vee Q$); a speaker who also means "and if I do have homework I won't go" intends $P \leftrightarrow \neg Q$. Say which reading you use.
> 4. "I'm not ready yet, but if I am, I'll let you know." $\neg P \wedge (P \to Q)$; "but" is just "and".
> 5. "$f(x) > 0$ if $x$ is even and $f(x) \le 0$ otherwise." With $P$ = "$f(x) > 0$", $Q$ = "$x$ is even": $(Q \to P) \wedge (\neg Q \to \neg P)$, which is equivalent to $P \leftrightarrow Q$.

### Truth tables, equivalence, tautology, contradiction

> [!definition] Truth table and equivalence (slide 11; Rosen §1.3)
> A **truth table** lists the value of a compound proposition for every combination of values of its simple propositions ($2^n$ rows for $n$ letters). Two propositions are **logically equivalent**, written $A \equiv B$, when their columns agree on every row. A **tautology** is always true; a **contradiction** is always false.

The first equivalence the course uses constantly: $P \to Q \equiv \neg P \vee Q$. Check it on four rows: both columns are false only when $P$ is true and $Q$ is false.

> [!example] "I'm not ready yet, but if I am, I'll let you know" (slides 12 and 13)
> | $P$ | $Q$ | $\neg P$ | $P \to Q$ | $\neg P \wedge (P \to Q)$ |
> |---|---|---|---|---|
> | T | T | F | T | F |
> | T | F | F | F | F |
> | F | T | T | T | T |
> | F | F | T | T | T |
>
> The last column equals the $\neg P$ column, so the whole sentence is equivalent to "I'm not ready yet." The promise adds no information while the speaker is not ready.

### De Morgan's laws and negating conditionals

> [!theorem] De Morgan's laws (slides 14 and 15; Rosen §1.3)
> $$\neg(P \vee Q) \equiv \neg P \wedge \neg Q \qquad \neg(P \wedge Q) \equiv \neg P \vee \neg Q$$
> The negation distributes onto each part, and the connective flips.

> [!theorem] Negating conditionals (slide 16)
> $$\neg(P \to Q) \equiv P \wedge \neg Q \qquad \neg(P \leftrightarrow Q) \equiv P \leftrightarrow \neg Q$$

The intuition for the first: the only way to break the promise "if $P$ then $Q$" is for $P$ to happen and $Q$ not to. A negated conditional is therefore an **and**, never another **if**. Both identities are verified by four-row truth tables in the slides; see [[Conditional Statements]] for the full family of converse, inverse and contrapositive.

> [!example] Simplify a negation so $\neg$ only touches letters (HW1 #1 style)
> Negate $\neg P \wedge (Q \vee R)$:
> $$\neg\big(\neg P \wedge (Q \vee R)\big) \equiv \neg\neg P \vee \neg(Q \vee R) \equiv P \vee (\neg Q \wedge \neg R).$$
> Each line applies one law (De Morgan, then double negation and De Morgan again). Showing the lines is what earns the point.

### A first look at predicates

> [!definition] Predicate and quantifiers (slide 17)
> A **predicate** is a proposition with blanks, such as $E(x)$: "$x$ is even". The **universal quantifier** $\forall x$ says the predicate holds for every value in the domain; the **existential quantifier** $\exists x$ says it holds for at least one.

The translation rule of thumb from slide 18: **"everyone who" pairs $\forall$ with $\to$, "someone who" pairs $\exists$ with $\wedge$.** "Everyone who is tired needs a nap" is $\forall x\,(T(x) \to N(x))$; "someone who is tired needs a nap" is $\exists x\,(T(x) \wedge N(x))$. With $H(x)$ = "$x$ studies hard", $A(x)$ = "$x$ gets an A" and $C(x,y)$ = "$x$ copies $y$'s answers" (slides 19 and 20):

- "Everyone who studies hard gets an A": $\forall x\,(H(x) \to A(x))$.
- "No one who copies an answer gets an A": $\forall x\,\forall y\,(C(x,y) \to \neg A(x))$. Copying from *anyone* disqualifies you, so both quantifiers are universal.
- $\forall x\,(H(x) \wedge A(x))$: "everyone studies hard and everyone gets an A", a much stronger claim than the first bullet.

Predicates and nested quantifiers get the full treatment in [[L02 Predicate Logic and Inference]] and [[Predicate Logic and Quantifiers]].

## How it is tested

- **HW1** (choose 5 of 10) is this lecture plus the start of L02: negate and simplify formulas (#1, #2), translate formulas with the predicate "$x$ is twice as large as $y$" into English (#3 to #8), and settle equivalence with truth tables (#9, #10). See [[HW1 Walkthrough]].
- **Midterm question 1 is formal logic** (L12): translation, negation, or an inference chain. Answers without supporting work may get no credit, so show each rewriting step. Practice items live in [[Exam Question Bank]].
- A truth-table equivalence proof must show **all $2^n$ rows** and point to the rows that agree or the row that differs.

## Common mistakes

> [!warning] Common mistake: negating a conditional into another conditional
> $\neg(P \to Q)$ is **not** $\neg P \to \neg Q$ (that is the inverse). It is $P \wedge \neg Q$.

> [!warning] Common mistake: leaving a negation outside parentheses
> $\neg(Q \vee R)$ is not simplified. The instructions require every $\neg$ to sit on a single proposition: $\neg Q \wedge \neg R$.

> [!warning] Common mistake: forgetting to flip the connective
> $\neg(P \wedge Q) \equiv \neg P \wedge \neg Q$ is false (try $P$ true, $Q$ false). The connective must flip to $\vee$.

> [!warning] Common mistake: ignoring precedence
> Reading $P \wedge R \to Q \wedge R$ as $P \wedge (R \to Q) \wedge R$ changes the formula. Conjunction binds tighter than implication.

> [!warning] Common mistake: using $\wedge$ with "everyone who"
> $\forall x\,(T(x) \wedge N(x))$ claims everyone is tired. The universal "who" clause is a hypothesis, so it needs $\to$.

More traps are collected in [[Misconception Catalog]].

## Self-check

> [!question]- Q1. Is "$x + 2 = 5$" a proposition?
> **Answer.** No. Its truth depends on $x$; it is a predicate. "There is an integer $x$ with $x + 2 = 5$" is a (true) proposition.

> [!question]- Q2. Fully parenthesize $\neg P \vee Q \to R \leftrightarrow S$.
> **Answer.** $\big(((\neg P) \vee Q) \to R\big) \leftrightarrow S$, using the order $\neg, \wedge, \vee, \to, \leftrightarrow$.

> [!question]- Q3. Negate $(P \vee \neg Q) \wedge (Q \vee R)$ and simplify.
> **Answer.** $\neg(P \vee \neg Q) \vee \neg(Q \vee R) \equiv (\neg P \wedge Q) \vee (\neg Q \wedge \neg R)$ (L02 slide 4).

> [!question]- Q4. Show $P \to Q \equiv \neg P \vee Q$ in one sentence.
> **Answer.** Both are false in exactly one row ($P$ true, $Q$ false) and true in the other three, so the columns match.

> [!question]- Q5. Are $(P \to Q) \to R$ and $P \to (Q \to R)$ equivalent?
> **Answer.** No. On the row $P = Q = R =$ false, the first is $\text{T} \to \text{F} = $ F while the second is T (false hypothesis). One differing row suffices (HW1 #9).

> [!question]- Q6. Negate $P \leftrightarrow Q$ without a leading $\neg$.
> **Answer.** $P \leftrightarrow \neg Q$ (equivalently $\neg P \leftrightarrow Q$, or "exactly one of $P, Q$ is true").

> [!question]- Q7. Translate "Someone who studies hard does not get an A" with $H$ and $A$.
> **Answer.** $\exists x\,(H(x) \wedge \neg A(x))$. "Someone who" takes $\wedge$.

> [!question]- Q8. Is $P \vee \neg P$ a tautology, a contradiction, or neither? What about $P \wedge \neg P$?
> **Answer.** $P \vee \neg P$ is a tautology; $P \wedge \neg P$ is a contradiction, and it is the shape of the $\Rightarrow\Leftarrow$ you reach in [[Proof by Contradiction]].

## Sources

- CS 810-B L01 Propositional Logic slides ("Propositional Logic, or formalizing what you already know"), Fall 2026, plain, in-class marked and short versions; slides 7 to 20. The deck carries the old "CS 135" header.
- CS 810-B Homework 1 and instructor sample solution, Fall 2026 (precedence notes in #2 and #10).
- Rosen §1.1 (including "Precedence of Logical Operators"), §1.2, §1.3, §1.4.
- [SEP: George Boole](https://plato.stanford.edu/entries/boole/); Boole, *The Laws of Thought* ([Gutenberg 15114](https://www.gutenberg.org/ebooks/15114)); [MacTutor: Augustus De Morgan](https://mathshistory.st-andrews.ac.uk/Biographies/De_Morgan/).

## Related

- [[Propositional Logic]] · [[Truth Tables and Logical Equivalence]] · [[De Morgan's Laws]] · [[Conditional Statements]]
- [[Predicate Logic and Quantifiers]] · [[Negating Quantified Statements]]
- Next: [[L02 Predicate Logic and Inference]] · Course hub: [[Course Map]] · [[Start Here]]
- Practice: [[HW1 Walkthrough]] · [[Exam Question Bank]] · [[Misconception Catalog]] · [[Notation and Formula Sheet]]
