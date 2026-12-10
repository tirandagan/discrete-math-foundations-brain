---
type: "concept"
title: "Subset and Set Equality Proofs"
domain: "Logic, proofs and foundational discrete mathematics (Stevens CS 810-B, Rosen 8th ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
module: 3
rosen: "2.1, 2.2"
tags:
  - "domain/logic-proofs-and-foundational-discrete-mathematics-at-the-gradua"
  - "type/concept"
  - "confidence/evidence-based"
  - "module/3"
  - "topic/sets"
confidence: "evidence-based"
related:
  - "[[Sets]]"
  - "[[Set Operations]]"
  - "[[Direct Proof]]"
  - "[[L06 Sets]]"
  - "[[L12 Midterm Review]]"
source_urls:
  - "https://www.mheducation.com/highered/product/discrete-mathematics-applications-rosen/M9781259676512.html"
---

# Subset and Set Equality Proofs

To prove $A \subseteq B$, let $x$ be an arbitrary element of $A$ and show $x \in B$; to prove $A = B$, do that in both directions. This "element chasing" pattern is the most reused proof skeleton in the course.

> [!definition] Subset, proper subset, equality (CS 810-B L06, slide 15; Rosen §2.1)
> - $A \subseteq B \iff \forall x \in A,\ x \in B$.
> - $A \subset B \iff A \subseteq B \wedge \exists x \in B,\ x \notin A$.
> - $A = B \iff A \subseteq B \wedge B \subseteq A$.
> - $A \ne B \iff A - B \ne \emptyset \vee B - A \ne \emptyset$.
> - $A = \emptyset \iff \forall x \in U,\ x \notin A$.

## Intuition

$A \subseteq B$ is a universally quantified implication ("if $x \in A$ then $x \in B$"), so it is proved exactly like any $\forall$ claim in [[Direct Proof]]: fix an arbitrary element, use what membership in $A$ *means*, and show it satisfies what membership in $B$ *means*. A non-subset or inequality is an existential claim, so one well-chosen element suffices ([[Proof by Example and Counterexample]]).

## Picture

![[L06-element-chasing-anim.svg]]
*Notice: each direction has the same four beats: arbitrary element, unpack the definition (get a witness), algebra, repack into the other definition.*

## Worked example

$T = \{x \in \mathbb{Z} \mid \exists k \in \mathbb{Z},\ x = 4k\}$, $V = \{x \in S \mid \exists k \in S,\ x = 2k\}$, $S$ = even integers (L06 slides 16 to 18).

**Proof that $T = V$.**
($T \subseteq V$) Let $x \in T$. Then $x = 4k$ for some integer $k$, so $x = 2(2k)$. Since $2k$ is even, $2k \in S$; and $x$ is even, so $x \in S$. Hence $x \in V$.
($V \subseteq T$) Let $y \in V$. Then $y = 2k$ for some $k \in S$, and $k = 2j$ for some integer $j$. So $y = 4j$ and $y \in T$.
Since $T \subseteq V$ and $V \subseteq T$, $T = V$.

**Another, from HW4 Q2:** if $b \mid a$ then $a\mathbb{Z} \subseteq b\mathbb{Z}$. Let $x \in a\mathbb{Z}$, so $x = ja$; $a = mb$ since $b \mid a$; so $x = (jm)b \in b\mathbb{Z}$.

## Non-example (how to prove $\ne$)

$\{x \in \mathbb{Z} \mid 4 \mid x\} \ne \{x \in \mathbb{Z} \mid 2 \mid x\}$: the element $2$ is in the second set but $4 \nmid 2$. One element finishes the job. The L12 review proves "$\mathcal{P}(A) = \mathcal{P}(B) \Rightarrow A = B$" by contrapositive with exactly this move: an element $c \in A - B$ gives $\{c\} \in \mathcal{P}(A) - \mathcal{P}(B)$.

## Proof template

```text
Claim: A = B.
(A ⊆ B) Let x be an arbitrary element of A.
        By the definition of A, ____ (introduce witness, e.g. x = 4k for some integer k).
        Then ____ (algebra).
        So x satisfies the definition of B: ____. Hence x ∈ B.
(B ⊆ A) Let y be an arbitrary element of B.
        By the definition of B, ____ (fresh witness letter).
        ... Hence y ∈ A.
Since A ⊆ B and B ⊆ A, A = B.
```

For a proper subset add: "Consider $z = \_\_\_\_$. Then $z \in B$ but $z \notin A$ because $\_\_\_\_$."

## Common mistakes

- Proving one direction and claiming equality.
- Testing examples ("8 is in both") instead of an arbitrary element.
- Reusing the same witness letter for different elements, which accidentally assumes they are related.
- Forgetting to show the element lies in the *ambient* set of a set-builder definition (e.g. $x \in S$ for $V = \{x \in S \mid \dots\}$).
- Writing $A \subset B$ when only $A \subseteq B$ has been shown.

## Where it appears

- [[L06 Sets]] (slides 15 to 18), [[L07 Functions and Cardinality]] (De Morgan for sets), [[L11 Equivalence Relations]] (showing $[a] = [b]$ inside the partition theorem).
- [[HW4 Walkthrough]] Q2 and Q3; HW4 Q4 uses it inside a closure proof.

## On the exam

Midterm question 4's first listed topics are "subsets, set equality, set inequality" ([[L12 Midterm Review]]). Proof-idea points go to the two-direction skeleton; fully-correct points go to properly justified unpack and repack steps. More items in [[Exam Question Bank]].

## Sources

- CS 810-B L06 slides 15 to 18, L07 slides 4 to 6, L12 slides 21 to 23, Fall 2026; HW4 sample solution.
- Rosen, 8th ed., §2.1 and §2.2.

## Related

- [[Sets]] · [[Set Operations]] · [[Power Set]] · [[Direct Proof]] · [[Proof by Contrapositive]]
- [[L06 Sets]] · [[L12 Midterm Review]] · [[HW4 Walkthrough]] · [[Proof Techniques Toolkit]]
