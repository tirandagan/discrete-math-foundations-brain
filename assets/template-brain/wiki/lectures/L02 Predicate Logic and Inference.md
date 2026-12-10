---
type: "lecture"
title: "L02 Predicate Logic and Inference"
domain: "Logic, proofs and foundational discrete mathematics (Stevens CS 810-B, Rosen 8th ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
module: 1
lecture: 2
rosen: "1.4, 1.5, 1.6"
tags:
  - "domain/logic-proofs-and-foundational-discrete-mathematics-at-the-gradua"
  - "type/lecture"
  - "confidence/evidence-based"
  - "module/1"
  - "topic/predicate-logic"
  - "topic/inference"
confidence: "evidence-based"
related:
  - "[[Predicate Logic and Quantifiers]]"
  - "[[Negating Quantified Statements]]"
  - "[[Logical Inference]]"
  - "[[L01 Propositional Logic]]"
  - "[[L03 Introduction to Proofs]]"
  - "[[HW2 Walkthrough]]"
source_urls:
  - "https://www.mheducation.com/highered/product/discrete-mathematics-applications-rosen/M9781259676512.html"
  - "https://plato.stanford.edu/entries/frege/"
  - "https://mathshistory.st-andrews.ac.uk/Biographies/Frege/"
  - "https://plato.stanford.edu/entries/logic-classical/"
---

# L02 Predicate Logic and Inference

**A formal argument is a numbered list where every line is either a premise or follows from earlier lines by a named rule, and nothing else is allowed.** This lecture finishes the language of logic (quantifiers, how they swap under negation, why their order matters) and then turns it into a machine for producing true statements: rules of inference for propositions and for predicates. The line-numbered derivations you learn here are the skeleton inside every prose proof from [[L03 Introduction to Proofs]] onward, and they are the subject of HW2 and of midterm question 1.

> [!abstract] At a glance
> - **De Morgan for quantifiers**: $\neg\forall x\,P(x) \equiv \exists x\,\neg P(x)$ and $\neg\exists x\,P(x) \equiv \forall x\,\neg P(x)$. Quantifiers swap, the $\neg$ moves inward (slide 5).
> - **Order matters**: $\forall x\,\exists y\,T(x,y)$ and $\exists x\,\forall y\,T(x,y)$ say very different things (HW1 #4, #5, #8).
> - **Propositional rules**: modus ponens, modus tollens, disjunctive and hypothetical syllogism, transposition, simplification, conjunction, resolution (slide 10).
> - **Predicate rules**: universal and existential instantiation and generalization, with two cautions: UG needs an *arbitrary* element, EI needs a *fresh* constant (slides 13, 16, 17).
> - **Fallacies** that look like rules: converse, denying the antecedent, affirming the consequent, "or means not both".
> - Rosen §1.4 to 1.6. Builds on: [[L01 Propositional Logic]]. Unlocks: [[L03 Introduction to Proofs]], [[Direct Proof]], [[HW2 Walkthrough]].

## The story

For two thousand years, the logic taught in schools was Aristotle's syllogism ("all men are mortal; Socrates is a man; so Socrates is mortal"). It could not express a sentence like "every number has a number twice as large", because that needs one quantifier *inside the scope of another*. In 1879 **Gottlob Frege** published the *Begriffsschrift* ("concept script"), a formal language with variables and a quantifier that could be nested to any depth ([SEP: Frege](https://plato.stanford.edu/entries/frege/); [MacTutor: Frege](https://mathshistory.st-andrews.ac.uk/Biographies/Frege/)). His notation was a two-dimensional tree that never caught on; the $\forall$ and $\exists$ symbols we use came later. But the idea of a fully explicit deductive system, where every inference is checked against a rule, is his, and it is the ancestor of what logicians now call classical first-order logic ([SEP: Classical Logic](https://plato.stanford.edu/entries/logic-classical/)).

## Picture it

![[L02-quantifier-game-board.svg]]
*Notice: read a quantifier prefix as a game. $\forall$ is your adversary's move and $\exists$ is yours. In $\forall x\,\exists y$ you answer after seeing $x$ (pick $y = x/2$, always win); in $\exists x\,\forall y$ you must commit first, and the adversary picks a $y$ that breaks you.*

![[L02-negation-staircase-anim.svg]]
*Notice: the $\neg$ walks down one step at a time, and every step uses exactly one named rule. Each quantifier it passes flips, and when it hits the arrow the conditional turns into an "and".*

![[L02-inference-rule-pieces.svg]]
*Notice: a rule is a puzzle piece with fixed slots. Modus ponens needs $P$ and $P \to Q$; feeding it $Q$ and $P \to Q$ (affirming the consequent) does not snap together.*

![[L02-inference-chain-anim.svg]]
*Notice: every line cites the earlier lines it uses. Universal instantiation appears three times, each time choosing a specific $n$, while the bogus derivation on the side reuses the constant $m$ from one existential instantiation in another.*

## Core ideas

### Quantifiers under negation

> [!theorem] De Morgan's laws for quantifiers (slide 5; Rosen §1.4)
> $$\neg\,\forall x\,P(x) \equiv \exists x\,\neg P(x) \qquad \neg\,\exists x\,P(x) \equiv \forall x\,\neg P(x)$$

"Not every ball is red" means "some ball is not red", not "no ball is red". To negate a whole formula, move the $\neg$ left to right: flip each quantifier it passes, then apply the propositional rules from [[L01 Propositional Logic]] to the body. The procedure is drilled in [[Negating Quantified Statements]].

> [!example] Negation exercises (slides 6 and 7), each simplified so $\neg$ touches only atoms
> 1. $\neg\forall x\,(H(x) \to A(x)) \equiv \exists x\,(H(x) \wedge \neg A(x))$
> 2. $\neg\forall x\,\forall y\,(\neg C(x,y) \vee \neg A(x)) \equiv \exists x\,\exists y\,(C(x,y) \wedge A(x))$
> 3. $\neg\exists x\,(H(x) \wedge \neg A(x)) \equiv \forall x\,(\neg H(x) \vee A(x))$, which is $\forall x\,(H(x) \to A(x))$
> 4. $\neg\forall x\,\exists y\,(A(x) \leftrightarrow \neg C(x,y)) \equiv \exists x\,\forall y\,(A(x) \leftrightarrow C(x,y))$, using $\neg(P \leftrightarrow Q) \equiv P \leftrightarrow \neg Q$ and double negation

> [!example] The accountant exercise (slides 8 and 9)
> With $A(x)$ = accountant, $B(x)$ = businessman, $M(x,y)$ = "$x$ manages $y$":
> - "Every accountant is managed by a businessman": $\forall x\,\big(A(x) \to \exists y\,(B(y) \wedge M(y,x))\big)$. The slide writes the equivalent prenex form $\forall x\,\exists y\,(A(x) \to B(y) \wedge M(y,x))$.
> - Negation: $\exists x\,\big(A(x) \wedge \forall y\,(\neg B(y) \vee \neg M(y,x))\big)$.
> - English: "Some accountant is not managed by any businessman", or "there is an accountant, and no one who manages them is a businessman."

### Nested quantifiers and order

With $T(x,y)$ = "$x$ is twice as large as $y$" over the reals (HW1 #3 to #8):

- $\forall x\,\exists y\,T(x,y)$: "everything is twice as large as something". True: given $x$, take $y = x/2$.
- $\exists x\,\forall y\,T(x,y)$: "something is twice as large as everything". False: each $x$ is twice exactly one number, $x/2$.
- $\exists x\,T(x,x)$: "something is twice as large as itself". True over the reals, witnessed by $0$.

> [!tip] Same-type quantifiers commute; mixed ones do not
> $\forall x\,\forall y$ equals $\forall y\,\forall x$, and $\exists x\,\exists y$ equals $\exists y\,\exists x$. Swapping $\forall$ past $\exists$ changes the meaning: $\exists x\,\forall y$ implies $\forall y\,\exists x$, never the other way around.

### Rules of inference

> [!definition] Propositional rules (slide 10; Rosen §1.6)
> | Rule | Premises | Conclusion |
> |---|---|---|
> | Modus ponens | $P$, $P \to Q$ | $Q$ |
> | Modus tollens | $\neg Q$, $P \to Q$ | $\neg P$ |
> | Disjunctive syllogism | $P \vee Q$, $\neg P$ | $Q$ |
> | Hypothetical syllogism | $P \to Q$, $Q \to R$ | $P \to R$ |
> | Transposition | $P \to Q$ | $\neg Q \to \neg P$ |
> | Simplification | $P \wedge Q$ | $P$ |
> | Conjunction | $P$, $Q$ | $P \wedge Q$ |
> | Resolution | $P \vee Q$, $\neg Q \vee R$ (that is, $Q \to R$) | $P \vee R$ |

> [!example] A first derivation (slides 11 and 12)
> From $P$, $\neg P \vee Q$ and $Q \to \neg R$, derive $\neg R$.
>
> | # | Statement | Justification |
> |---|---|---|
> | 1 | $P$ | Premise |
> | 2 | $\neg P \vee Q$ | Premise |
> | 3 | $Q \to \neg R$ | Premise |
> | 4 | $\neg P \vee \neg R$ | Resolution (2, 3) |
> | 5 | $\neg R$ | Disjunctive syllogism (1, 4) |
>
> The slide marks this particular propositional example "not needed for exam"; the graded form of the skill is the predicate version below and in HW2.

> [!definition] Rules for quantifiers (L02 slide 13; L04 slide 4; Rosen §1.6)
> - **Universal instantiation (UI)**: from $\forall x\,P(x)$ conclude $P(c)$ for any specific $c$.
> - **Universal generalization (UG)**: from $P(c)$ for an **arbitrary** $c$ of the domain conclude $\forall x\,P(x)$. Checking a few values is not enough.
> - **Existential instantiation (EI)**: from $\exists x\,P(x)$ conclude $P(c)$ for a **new** name $c$ that appears nowhere earlier. You may assume nothing else about $c$.
> - **Existential generalization (EG)**: from $P(c)$ for some specific $c$ conclude $\exists x\,P(x)$.

> [!example] Emma is popular (slides 14 and 15)
> "Everyone who has a follower on X is popular. Alex follows Emma." With $F(y,x)$ = "$y$ follows $x$" and $P(x)$ = "$x$ is popular":
>
> | # | Statement | Justification |
> |---|---|---|
> | 1 | $\forall x\,\forall y\,(F(y,x) \to P(x))$ | Premise |
> | 2 | $F(\text{Alex}, \text{Emma})$ | Premise |
> | 3 | $\forall y\,(F(y,\text{Emma}) \to P(\text{Emma}))$ | UI (1), $x := \text{Emma}$ |
> | 4 | $F(\text{Alex},\text{Emma}) \to P(\text{Emma})$ | UI (3), $y := \text{Alex}$ |
> | 5 | $P(\text{Emma})$ | Modus ponens (2, 4) |
>
> The slides write the premise as $\forall x\,\exists y,\ F(y,x) \to P(x)$, meaning "if $x$ has some follower, $x$ is popular", and then use existential generalization on line 2 to get $\exists y\,F(y,\text{Emma})$ before modus ponens. Both routes reach $P(\text{Emma})$; the version above avoids any doubt about how far the $\exists y$ reaches.

> [!example] Proving $O(3)$ (slides 16 and 17)
> Premises: $O(1)$; $\forall n\,(O(n) \to \neg E(n))$; $\forall n\,(\neg O(n) \to E(n))$; $\forall n\,(E(n+2) \to E(n))$.
>
> | # | Statement | Justification |
> |---|---|---|
> | 1 | $O(1)$ | Premise |
> | 2 | $\forall n\,(O(n) \to \neg E(n))$ | Premise |
> | 3 | $\forall n\,(\neg O(n) \to E(n))$ | Premise |
> | 4 | $\forall n\,(E(n+2) \to E(n))$ | Premise |
> | 5 | $O(1) \to \neg E(1)$ | UI (2) |
> | 6 | $\neg E(1)$ | Modus ponens (1, 5) |
> | 7 | $E(3) \to E(1)$ | UI (4), $n := 1$ |
> | 8 | $\neg E(3)$ | Modus tollens (6, 7) |
> | 9 | $\neg O(3) \to E(3)$ | UI (3) |
> | 10 | $O(3)$ | Modus tollens (8, 9), with double negation |

> [!warning] The fresh-constant rule, by counterexample (slide 17)
> "Some $n$ is even ($E(m)$ by EI), some $n$ is odd ($O(m)$ by EI), so $E(m) \wedge O(m)$, so some number is both." The second EI reused $m$. EI must introduce a name not used before ($O(k)$), and then the conjunction $E(m) \wedge O(k)$ proves nothing interesting.

### Fallacies (L02 short deck, L03 slide 6)

| Fallacy | Pattern | Why it fails |
|---|---|---|
| Converse error | $P \to Q$, so $Q \to P$ | All squares are rectangles; not all rectangles are squares |
| Denying the antecedent | $P \to Q$, $\neg P$, so $\neg Q$ | The conclusion could hold for another reason |
| Affirming the consequent | $P \to Q$, $Q$, so $P$ | The baby may be crying for another reason |
| Exclusive-or reading | $P \vee Q$, $P$, so $\neg Q$ | "Or" is inclusive in logic |

## How it is tested

- **HW2** (choose 2 of 3): three inference problems in exactly the table format above, using UI, modus ponens, conjunction and commutativity of $\vee$. See [[HW2 Walkthrough]].
- **HW1 #3 to #8**: translating nested quantifiers with $T(x,y)$ and explaining why the order matters. See [[HW1 Walkthrough]].
- **Midterm question 1** (formal logic): translate a definition into quantified logic and negate it. On the practice midterm the statement is the pumping-lemma condition, scored in two 15-point parts (convert to formal logic; describe "not regular"). See [[Practice Midterm Walkthrough]] and [[Exam Question Bank]].

## Common mistakes

> [!warning] Common mistake: forgetting to flip the quantifier
> $\neg\forall x\,P(x)$ becomes $\exists x\,\neg P(x)$, not $\forall x\,\neg P(x)$.

> [!warning] Common mistake: unnumbered or uncited steps
> A derivation line without "Rule (line numbers)" is not justified. Cite every source line.

> [!warning] Common mistake: instantiating an existential with a name already in use
> Each EI introduces a fresh constant. Universal instantiation, by contrast, may use any constant, including one introduced earlier.

> [!warning] Common mistake: swapping mixed quantifiers
> $\forall x\,\exists y$ and $\exists x\,\forall y$ are not interchangeable; HW1 #8 asks you to explain why.

> [!warning] Common mistake: treating a fallacy as a rule
> Modus ponens goes forward from the hypothesis; modus tollens goes backward from the negated conclusion. Nothing goes backward from the conclusion itself.

## Self-check

> [!question]- Q1. Negate $\forall x\,\exists y\,(x + y = 0)$.
> **Answer.** $\exists x\,\forall y\,(x + y \neq 0)$.

> [!question]- Q2. Name the rule: from $\neg Q$ and $P \to Q$ conclude $\neg P$.
> **Answer.** Modus tollens.

> [!question]- Q3. Translate $\forall x\,\forall y\,\exists z\,(T(z,x) \wedge T(z,y))$ with $T$ = "twice as large as".
> **Answer.** "For any two numbers there is a number twice as large as both." (False over the reals unless $x = y$.)

> [!question]- Q4. From $\forall x\,(P(x) \to Q(x))$ and $P(a)$, derive $\exists x\,Q(x)$ with numbered lines.
> **Answer.** 1 $\forall x\,(P(x) \to Q(x))$ Premise; 2 $P(a)$ Premise; 3 $P(a) \to Q(a)$ UI (1); 4 $Q(a)$ MP (2, 3); 5 $\exists x\,Q(x)$ EG (4).

> [!question]- Q5. What is wrong with: "$2^2 = 4$ is even and $4^2 = 16$ is even, so the square of every even number is even, by UG"?
> **Answer.** UG requires an arbitrary element. Two examples prove only the existential; see [[L03 Introduction to Proofs]].

## Sources

- CS 810-B L02 Logical Inference and Proofs slides ("writing logical arguments"), Fall 2026, plain, in-class marked and short versions; slides 4 to 17 and the short deck's fallacies slide.
- CS 810-B L03 and L04 slides for the inference review (L03 slides 4 to 6; L04 slide 4).
- CS 810-B Homework 1 and 2 and sample solutions, Fall 2026.
- Rosen §1.4, §1.5, §1.6.
- [SEP: Frege](https://plato.stanford.edu/entries/frege/); [MacTutor: Frege](https://mathshistory.st-andrews.ac.uk/Biographies/Frege/); [SEP: Classical Logic](https://plato.stanford.edu/entries/logic-classical/).

## Related

- [[Predicate Logic and Quantifiers]] · [[Negating Quantified Statements]] · [[Logical Inference]] · [[De Morgan's Laws]]
- Previous: [[L01 Propositional Logic]] · Next: [[L03 Introduction to Proofs]]
- Practice: [[HW1 Walkthrough]] · [[HW2 Walkthrough]] · [[Exam Question Bank]] · [[Misconception Catalog]] · [[Proof Techniques Toolkit]]
