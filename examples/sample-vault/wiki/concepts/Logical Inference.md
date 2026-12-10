---
type: "concept"
title: "Logical Inference"
domain: "Logic, proofs and foundational discrete mathematics (Stevens CS 810-B, Rosen 8th ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
module: 1
rosen: "1.6"
tags:
  - "domain/logic-proofs-and-foundational-discrete-mathematics-at-the-gradua"
  - "type/concept"
  - "confidence/evidence-based"
  - "module/1"
  - "topic/inference"
confidence: "evidence-based"
related:
  - "[[L02 Predicate Logic and Inference]]"
  - "[[Predicate Logic and Quantifiers]]"
  - "[[Propositional Logic]]"
  - "[[Direct Proof]]"
  - "[[HW2 Walkthrough]]"
  - "[[L03 Introduction to Proofs]]"
source_urls:
  - "https://www.mheducation.com/highered/product/discrete-mathematics-applications-rosen/M9781259676512.html"
  - "https://mathshistory.st-andrews.ac.uk/Biographies/De_Morgan/"
  - "https://plato.stanford.edu/entries/reasoning-automated/"
---

# Logical Inference

**Logical inference is deriving new true statements from premises using a fixed list of valid rules, written as a numbered table where every line cites its rule and the lines it uses.** It is how the course turns logic into proof: a prose proof is an inference chain with the line numbers hidden.

> [!definition] Valid inference (Rosen §1.6; CS 810-B L02 slides 10 and 13)
> An argument form is **valid** if the conclusion is true whenever all premises are true; equivalently, (premises) $\to$ (conclusion) is a tautology. A **derivation** is a numbered sequence of statements, each a premise or the result of a rule applied to earlier lines.
>
> Core propositional rules: **modus ponens** ($P$, $P \to Q$ $\vdash Q$), **modus tollens** ($\neg Q$, $P \to Q$ $\vdash \neg P$), **disjunctive syllogism** ($P \vee Q$, $\neg P$ $\vdash Q$), **hypothetical syllogism** ($P \to Q$, $Q \to R$ $\vdash P \to R$), **simplification** ($P \wedge Q \vdash P$), **conjunction** ($P$, $Q$ $\vdash P \wedge Q$), **resolution** ($P \vee Q$, $\neg Q \vee R$ $\vdash P \vee R$), **transposition** ($P \to Q \vdash \neg Q \to \neg P$).
>
> Quantifier rules: **UI** ($\forall x\,P(x) \vdash P(c)$, any $c$), **UG** ($P(c)$ for arbitrary $c$ $\vdash \forall x\,P(x)$), **EI** ($\exists x\,P(x) \vdash P(c)$, $c$ a **fresh** name), **EG** ($P(c) \vdash \exists x\,P(x)$).

## Intuition

Each rule is a puzzle piece with fixed slots: it only fires when the premises have exactly the right shape. The quantifier rules are the bridge between the general and the specific. Instantiation drops a quantifier to work with a concrete name; generalization puts one back. The two cautions (UG only for an arbitrary element, EI only with a new name) exist because those are the two places where a careless step proves something false.

## Picture

![[L02-inference-rule-pieces.svg]]
*Notice: the fallacies along the bottom look like rules but have a slot in the wrong place. Affirming the consequent feeds $Q$ where modus ponens expects $P$.*

## Worked example

> [!example] Prove $O(3)$ (CS 810-B L02 slides 16 and 17)
> Premises: $O(1)$; $\forall n\,(O(n) \to \neg E(n))$; $\forall n\,(\neg O(n) \to E(n))$; $\forall n\,(E(n+2) \to E(n))$.
>
> | # | Statement | Justification |
> |---|---|---|
> | 1 | $O(1)$ | Premise |
> | 2 | $\forall n\,(O(n) \to \neg E(n))$ | Premise |
> | 3 | $\forall n\,(\neg O(n) \to E(n))$ | Premise |
> | 4 | $\forall n\,(E(n+2) \to E(n))$ | Premise |
> | 5 | $O(1) \to \neg E(1)$ | Universal instantiation (2) |
> | 6 | $\neg E(1)$ | Modus ponens (1, 5) |
> | 7 | $E(3) \to E(1)$ | Universal instantiation (4) |
> | 8 | $\neg E(3)$ | Modus tollens (6, 7) |
> | 9 | $\neg O(3) \to E(3)$ | Universal instantiation (3) |
> | 10 | $O(3)$ | Modus tollens (8, 9) |

Strategy: work backward from the goal. $O(3)$ appears only inside premise 3, as $\neg O(3) \to E(3)$, so modus tollens needs $\neg E(3)$; that comes from premise 4 and $\neg E(1)$; and $\neg E(1)$ comes from premises 1 and 2.

## Non-example (an invalid derivation)

> [!warning] Reusing an existential name (L02 slide 17)
> 1 $\exists n\,E(n)$ Premise; 2 $\exists n\,O(n)$ Premise; 3 $E(m)$ EI (1); 4 $O(m)$ EI (2); 5 $E(m) \wedge O(m)$ Conjunction; 6 $\exists n\,(E(n) \wedge O(n))$ EG. Line 4 is illegal: EI must use a name that does not already appear, so it should read $O(k)$, and line 5 then proves nothing.

## Proof template

```text
Goal: derive ___ from premises ___.
1. ___                     Premise
2. ___                     Premise
...
k. ___ (specific case)     Universal instantiation (line), x := ___
k+1. ___                   Existential instantiation (line), fresh name ___
...
n. ___ (goal)              Modus ponens / tollens / ... (lines ___, ___)
Check: every line cites a rule and earlier line numbers; each EI name is new.
```

## Common mistakes

> [!warning] Common mistake: missing citations
> Every line needs a rule name and the line numbers it uses. "Algebra" or "obvious" is not a rule.

> [!warning] Common mistake: fallacies
> Converse error ($P \to Q \vdash Q \to P$), denying the antecedent ($P \to Q$, $\neg P \vdash \neg Q$), affirming the consequent ($P \to Q$, $Q \vdash P$), and treating "or" as exclusive are all invalid.

> [!warning] Common mistake: instantiating a quantifier that is not outermost
> UI applies to a formula that *begins* with $\forall$. In $\neg\forall x\,P(x)$, first rewrite it as $\exists x\,\neg P(x)$.

## Where it appears

- [[L02 Predicate Logic and Inference]] (taught), reviewed in [[L03 Introduction to Proofs]] and L04 slide 4.
- [[HW2 Walkthrough]]: three derivations from quantified premises (transitivity, existential chains, a disjunction case).
- Under the hood of every prose proof: "let $x$ be arbitrary" is UG, "there is an integer $k$ such that" is EI, "namely $k + 1$" is EG. See [[Direct Proof]].

> [!exam] On the exam
> Midterm question 1 (formal logic) can be an inference chain in this table format. Number every line, cite every rule, and name fresh constants for each EI. Practice in [[Exam Question Bank]].

## Sources

- CS 810-B L02 slides 10 to 17 and short-deck fallacies slide; L03 slides 4 to 6; L04 slide 4, Fall 2026; Homework 2 and sample solution.
- Rosen §1.6.
- [MacTutor: Augustus De Morgan](https://mathshistory.st-andrews.ac.uk/Biographies/De_Morgan/), whose *Formal Logic* (1847) helped begin the algebraic treatment of logical argument; [SEP: Automated Reasoning](https://plato.stanford.edu/entries/reasoning-automated/) for how rules like resolution are mechanized today.
- Canon seed file: `references/canon/003-augustus-de-morgan-formal-logic-1847.md`.

## Related

- [[L02 Predicate Logic and Inference]] · [[Predicate Logic and Quantifiers]] · [[Propositional Logic]] · [[Conditional Statements]]
- [[Direct Proof]] · [[Indirect Proof]] · [[HW2 Walkthrough]] · [[Proof Techniques Toolkit]] · [[Misconception Catalog]]
