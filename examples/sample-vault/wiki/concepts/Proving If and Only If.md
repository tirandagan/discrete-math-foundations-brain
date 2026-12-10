---
type: "concept"
title: "Proving If and Only If"
domain: "Logic, proofs and foundational discrete mathematics (Stevens CS 810-B, Rosen 8th ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
module: 2
rosen: "1.7, 1.8"
tags:
  - "domain/logic-proofs-and-foundational-discrete-mathematics-at-the-gradua"
  - "type/concept"
  - "confidence/evidence-based"
  - "module/2"
  - "topic/proof-techniques"
confidence: "evidence-based"
related:
  - "[[Conditional Statements]]"
  - "[[Primes and Prime Factorization]]"
  - "[[Division Algorithm]]"
  - "[[Proof by Contrapositive]]"
  - "[[L05 Indirect Proofs]]"
  - "[[Subset and Set Equality Proofs]]"
source_urls:
  - "https://www.mheducation.com/highered/product/discrete-mathematics-applications-rosen/M9781259676512.html"
---

# Proving If and Only If

**To prove $P \leftrightarrow Q$, prove two conditionals: $P \to Q$ (the "$\to$" or "only if" direction) and $Q \to P$ (the "$\leftarrow$" or "if" direction).** Each direction is its own mini-proof and may use a different technique.

> [!definition] Biconditional proof (L05 slide 10)
> Because $P \leftrightarrow Q \equiv (P \to Q) \land (Q \to P)$, a proof of $P \leftrightarrow Q$ consists of a proof of $P \to Q$ and a proof of $Q \to P$. Label them $(\to)$ and $(\leftarrow)$.

## Intuition

"Iff" means the two conditions are interchangeable: each one guarantees the other. One direction is usually "unpack the left definition, repack as the right"; the other runs the opposite way and is often the harder half, because you must **construct** the objects the left side promises. Either direction may be done by contrapositive, so $P \leftrightarrow Q$ can also be proved as $P \to Q$ plus $\neg P \to \neg Q$.

## Picture

```mermaid
flowchart LR
    P["P: a and b leave the same remainder on division by c"]
    Q["Q: c | b − a"]
    P -->|"(→) subtract: b − a = (q₂ − q₁)c"| Q
    Q -->|"(←) b = a + kc = (q + k)c + r"| P
```
*Notice: the two arrows are separate arguments; the backward one builds a quotient for $b$ and needs the bound $0 \le r < c$ to call $r$ the remainder.*

## Worked examples

> [!example] Same remainder iff $c \mid b - a$ (L05 slide 10)
> Let $a, b, c$ be integers with $c > 0$.
> $(\to)$ Suppose $a$ and $b$ have the same remainder $r$ on division by $c$: $a = q_1 c + r$ and $b = q_2 c + r$ with $0 \le r < c$. Then $b - a = (q_2 - q_1)c$. Since $q_2 - q_1$ is an integer, $c \mid b - a$.
> $(\leftarrow)$ Suppose $c \mid b - a$, so $b - a = kc$ for some integer $k$. By the [[Division Algorithm]], $a = qc + r$ with $0 \le r < c$. Then $b = a + (b - a) = qc + r + kc = (q + k)c + r$. Since $q + k$ is an integer and $0 \le r < c$, uniqueness of the remainder says $b$ has remainder $r$, the same as $a$. $\square$

> [!example] An integer $n > 1$ is composite iff it is not prime (L05 slides 11 and 12)
> $(\to)$ $n = ab$ with $a, b > 1$; then $a \ne 1$ and $a = n/b < n$, so $a$ is a factor other than $1$ and $n$: not prime.
> $(\leftarrow)$ Not prime gives a positive factor $a \notin \{1, n\}$; write $n = ab$; then $b > 0$, $a > 1$, and $b = n/a \ne 1$, so $b > 1$: composite. Full write-up in [[Primes and Prime Factorization]].

> [!example] Small one from the L03/L04 short decks: $n$ is even iff $2 \mid n$
> Both sides unpack to "$n = 2k$ for some integer $k$", so each direction is one line: the definitions coincide.

## Non-example

Proving only $P \to Q$ and writing "and the converse is similar" is incomplete unless the converse truly is the same argument with letters swapped. Also, proving $P \to Q$ and $\neg Q \to \neg P$ proves the **same** direction twice, not both directions.

## Proof template

```text
Claim: P if and only if Q.
Proof. We prove both directions.
  (→) Suppose P.
      By the definition of ____, ...
      ... Therefore Q.
  (←) Suppose Q.      [or: We prove the contrapositive, ¬P → ¬Q. Suppose ¬P. ...]
      By the definition of ____, ...
      ... Therefore P.
  Since P → Q and Q → P, P ↔ Q.  □
```

## Common mistakes

> [!warning] Common mistake
> - Doing one direction and stopping.
> - Accidentally proving the same direction twice (once directly, once by contrapositive).
> - In the $(\leftarrow)$ direction of remainder problems, forgetting to check $0 \le r < c$ before calling $r$ the remainder.
> - Not labelling the directions, which makes the grader hunt for them.

## Where it appears

- [[L05 Indirect Proofs]] slides 10 to 12.
- Iff structure returns in set equality ($A = B$ iff $A \subseteq B$ and $B \subseteq A$, see [[Subset and Set Equality Proofs]]) and in bijection proofs in [[L07 Functions and Cardinality]].
- HW3 problem 4 reasons about remainders in the same way as the first example ([[HW3 Walkthrough]]).

> [!exam] On the exam
> Graders look for both directions, each clearly labelled; a single complete direction typically earns partial credit at best. Plan both halves before writing ([[Exam Question Bank]], [[Proof Techniques Toolkit]]).

## Sources

- CS 810-B L05 Indirect Proofs slides, Fall 2026, plain and in-class marked versions (slides 10 to 12).
- Rosen §1.7 (proving biconditionals), §1.8.

## Related

- [[Conditional Statements]] · [[Primes and Prime Factorization]] · [[Division Algorithm]] · [[Proof by Contrapositive]] · [[Subset and Set Equality Proofs]]
- [[L05 Indirect Proofs]] · [[Proof Techniques Toolkit]] · [[HW3 Walkthrough]]
