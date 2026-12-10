---
type: "lecture"
title: "L19 Combinatorics"
domain: "Logic, proofs and foundational discrete mathematics (Stevens CS 810-B, Rosen 8th ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
module: 7
lecture: 19
rosen: "6.1, 6.3, 6.5, 8.5"
tags:
  - "domain/logic-proofs-and-foundational-discrete-mathematics-at-the-gradua"
  - "type/lecture"
  - "confidence/evidence-based"
  - "module/7"
  - "topic/counting"
confidence: "evidence-based"
related:
  - "[[Counting]]"
  - "[[Counting Trees]]"
  - "[[Sum and Product Rules]]"
  - "[[Permutations]]"
  - "[[Combinations]]"
  - "[[Stars and Bars]]"
  - "[[Inclusion-Exclusion]]"
  - "[[L18 Graph Traversals]]"
  - "[[L20 Recurrences]]"
source_urls:
  - "https://www.mheducation.com/highered/product/discrete-mathematics-applications-rosen/M9781259676512.html"
  - "https://mathshistory.st-andrews.ac.uk/Biographies/Pascal/"
---

# L19 Combinatorics

**Counting is the art of building a list you never have to write out.** This lecture turns "how many?" questions into a small toolkit: draw a counting tree, then shortcut it with the sum, product, subtraction and division rules, and package the most common shapes as permutations, combinations, stars and bars, and inclusion-exclusion. Module 7 starts here, and every later lecture in the module (recurrences included) leans on these rules.

> [!abstract] At a glance
> - Before counting, ask three questions: are repeats allowed, does order matter, are the objects distinguishable? (slide 4)
> - A **counting tree** lists every outcome as a root-to-leaf path; the rules below are shortcuts for counting its leaves (slides 6 and 7).
> - **Sum rule** (disjoint options add), **product rule** (independent stages multiply), **subtraction rule** (count the complement or remove double counts), **division rule** (divide out a uniform overcount) (slides 8, 9, 14, 15).
> - $n!$, $(n)_k = n!/(n-k)!$, $n^k$, $\binom{n}{k}$, and $\binom{n+k-1}{k-1}$ for selections with repetition (slides 10, 11, 16, 17).
> - Inclusion-exclusion: $|P \cup Q| = |P| + |Q| - |P \cap Q|$ and its alternating generalization (slide 20).
> - Rosen §6.1, §6.3, §6.5, §8.5. Builds on: [[Sets]], [[Functions]], [[Trees]]. Unlocks: [[L20 Recurrences]], [[Recurrences]].

## The story

Combinatorics grew up next to gambling tables. In 1654 Blaise Pascal and Pierre de Fermat traded letters about the "problem of points": if a game of chance is interrupted, how should the stakes be split? Their answer was to count the ways the unfinished game could have ended, and to make that counting systematic Pascal leaned on the arithmetic triangle that now carries his name ([MacTutor: Pascal](https://mathshistory.st-andrews.ac.uk/Biographies/Pascal/)). Each entry of that triangle is a binomial coefficient $\binom{n}{k}$, the number of $k$-element subsets of an $n$-element set, which is the centerpiece of today's lecture. The computer-science version of the same question is everywhere: how many passwords, how many test inputs, how many states, how many paths.

## Picture it

![[L19-coin-counting-tree.svg]]
*Notice: each node shows a running total, a branch is cut the moment it overshoots, and every internal node's badge is the sum of its children's leaf counts. That is the sum rule in miniature, and it is how you build a tree for an ordered-payment question.*

![[L19-order-repetition-grid.svg]]
*Notice: with the same $n = 8$ and $k = 3$ in every cell, the two yes/no questions give four different answers; dividing by $k!$ converts sequences to sets only when there is no repetition.*

## Core ideas

### Ask the three questions first

The slide-4 warm-up asks how many ways three six-sided dice can total 10. The answer depends on the model. If the dice are rolled in order (red, then blue, then green), there are **27** outcomes. If you only record the multiset of faces, there are only **6**: $\{1,3,6\}, \{1,4,5\}, \{2,2,6\}, \{2,3,5\}, \{2,4,4\}, \{3,3,4\}$. Same dice, different question. Settle repetition, order and distinguishability before you touch a formula.

### Counting trees

> [!definition] Counting tree (L19 slide 6)
> A rooted tree whose root is the empty outcome $\varnothing$; the children of a vertex are the possible results of the next event given everything on the path so far. The leaves are exactly the complete outcomes, so **number of outcomes = number of leaves**.

Trees shine when the choices at one stage depend on earlier stages. For the dice total of 10 (slide 7): the first roll $r_1$ can be anything from 1 to 6; the second must lie between $4 - r_1$ and $9 - r_1$ (clipped to 1..6), giving $4, 5, 6, 5, 4, 3$ options; the third is then forced. Total $4+5+6+5+4+3 = 27$. Small example from slide 6: a red and a blue 4-sided die give an even total in 8 ways (2 choices of blue for each of 4 red values). See [[Counting Trees]].

### The four rules

> [!theorem] Sum, product, subtraction, division (Rosen §6.1)
> - **Sum rule.** If an outcome comes from exactly one of two disjoint option sets of sizes $n_1, n_2$, there are $n_1 + n_2$ outcomes.
> - **Product rule.** If an outcome is a sequence of two independent choices with $n_1$ and $n_2$ options, there are $n_1 n_2$ outcomes.
> - **Subtraction (complement) rule.** If $x$ of $n$ outcomes have a property, $n - x$ do not. Equivalently, if a count of $n$ includes $x$ outcomes twice, there are $n - x$ distinct outcomes.
> - **Division rule.** If a count of $n$ includes every distinct outcome exactly $x$ times, there are $n/x$ distinct outcomes.

Worked examples from the slides:
- *Product.* Binary strings of length $k$: $2^k$ (slide 9). Case-sensitive passwords of length 8 from letters and digits: $62^8 = 218{,}340{,}105{,}584{,}896$.
- *Subtraction.* Draw a ball from a jar of 9 (3 colors times 3 numbers) four times with replacement. "At least one yellow" is the complement of "no yellow": $9^4 - 6^4 = 6561 - 1296 = 5265$ (slide 14).
- *Division.* Seat 4 people at a round table where only relative position matters: $4! = 24$ seatings, each rotation counted 4 times, so $24/4 = 6$ (slide 15).

The rules are leaf-counting shortcuts, compared side by side in [[Sum and Product Rules]].

### Permutations

> [!definition] Permutations (slides 10 and 11)
> A **permutation** of $n$ objects is an ordering with no repeats: $n!$ of them. A **$k$-permutation** of $[n]$ is a sequence of $k$ distinct elements: $(n)_k = n(n-1)\cdots(n-k+1) = \dfrac{n!}{(n-k)!}$ ("$n$ falling $k$"). Sequences of length $k$ **with** repetition: $n^k$.

Example (slide 12): permutations of the 9 distinct letters of ILOVEMATH that contain VOTE as a block. Glue VOTE into one super-letter; together with I, L, M, A, H that makes 6 units, so $6! = 720$. More in [[Permutations]].

### Combinations

> [!definition] Combinations (slide 16)
> A **combination** of $n$ objects taken $k$ at a time is a $k$-element subset: order ignored, no repeats. Each subset appears $k!$ times among the $(n)_k$ sequences, so by the division rule
> $$\binom{n}{k} = \frac{(n)_k}{k!} = \frac{n!}{k!\,(n-k)!}.$$

Slide 16 lists the 10 three-element subsets of $\{1,\dots,5\}$; there are $(5)_3 = 60$ ordered versions, and $60/3! = 10$. Class exercises (worked in the L20 marked deck, slides 5 and 6):
- A 6-person Senate committee with 3 of 44 Republicans and 3 of 54 Democrats: $\binom{44}{3}\binom{54}{3} = 328{,}504{,}176$.
- Distinct arrangements of BOOKKEEPER (10 letters: O, K, E repeated 2, 2, 3 times): $\dfrac{10!}{2!\,2!\,3!} = 151{,}200$. This is a [[Permutations with Repetition|multinomial coefficient]].

See [[Combinations]].

### Selections with repetition: stars and bars

> [!theorem] Combinations with repetition (slide 17, Rosen §6.5 Theorem 2)
> The number of ways to choose $n$ objects from $k$ categories, order ignored, repeats allowed, is
> $$\binom{n+k-1}{k-1} = \binom{n+k-1}{n}.$$

Proof idea: write each selection as $n$ stars (objects) and $k-1$ bars (dividers between categories); every arrangement of the $n + k - 1$ symbols is a different selection and vice versa, so count the positions of the bars. Slide 17: 5 balls from red, yellow, green gives $\binom{7}{2} = 21$. Class exercise: dollar amounts from 4 bills drawn from 3 hundreds, 3 twenties, 3 fives, 3 ones. Multisets of size 4 from 4 kinds: $\binom{7}{3} = 35$, minus the 4 impossible "four of one kind" choices (only 3 of each exist), so **31**. The full bijection, including the link to nondecreasing functions, is in [[Stars and Bars]].

![[L19-stars-and-bars-anim.svg]]
*Notice: the arrows of a nondecreasing function never cross, so the function is determined by how many domain points land on each value: exactly the star counts between the bars.*

### Inclusion-exclusion

> [!theorem] Inclusion-exclusion (slide 20, Rosen §8.5)
> $|P \cup Q| = |P| + |Q| - |P \cap Q|$. In general,
> $$\Big|\bigcup_{i=1}^{n} P_i\Big| = \sum_{\varnothing \ne X \subseteq \{P_1,\dots,P_n\}} (-1)^{|X|+1}\,\Big|\bigcap_{P_i \in X} P_i\Big|.$$

![[L19-inclusion-exclusion-venn.svg]]
*Notice: after the three alternating steps every region of the Venn diagram has been counted exactly once, which is the whole proof.*

Two class exercises (L20 marked, slides 6 to 9):
- Color a graph on 6 vertices with up to 4 colors so that $u$ and $v$ differ: all colorings minus those with $u, v$ equal, $4^6 - 4^5 = 3072$ (or color the other 5 freely and give $v$ one of 3 colors: $4^5 \cdot 3$).
- Proper colorings of a 4-cycle with 7 colors: let $P_e$ be the colorings that violate edge $e$. Then the bad colorings are $|\bigcup P_e|$ and
$$7^4 - \binom{4}{1}7^3 + \binom{4}{2}7^2 - \binom{4}{3}7 + \binom{4}{4}7 = 2401 - 1372 + 294 - 28 + 7 = 1302.$$

More in [[Inclusion-Exclusion]].

## How it is tested

HW7 problems 8 to 12 are pure L19 material: draw a counting tree for ordered coin payments (Q8), count arrangements of identical coins (Q9), and count nondecreasing, onto and one-to-one nondecreasing functions $[i] \to [j]$ (Q10 to Q12). The techniques are taught here and in the concept notes with *different* numbers; the problems themselves are discussed in [[HW7 Walkthrough]]. HW7 has no released solutions, so check your reasoning against small cases you can list by hand.

> [!exam] Inferred from course patterns (confidence: practitioner)
> The final exam's format, scope and date are not in the course materials. Expect one short counting question where the main points go to choosing the right model (order? repetition?) and showing the work, not to arithmetic. Leave answers as $\binom{44}{3}\binom{54}{3}$ unless asked to simplify, and state which rule you used at each stage. Practice items live in [[Exam Question Bank]] and [[Final Exam Review Pack]].

## Common mistakes

- **Multiplying when choices depend on each other.** The dice-total question has 4, 5, 6, 5, 4, 3 options for the second die, not a constant. Fix: draw the tree and add.
- **Adding overlapping cases.** "Starts with 1 or ends with 00" cases overlap. Fix: inclusion-exclusion, or split into disjoint cases.
- **Dividing by $k!$ when repeats are allowed.** $8^3/3!$ is not even an integer. Fix: use stars and bars for unordered selections with repetition.
- **Forgetting supply limits.** Stars and bars assumes unlimited copies; the bills exercise subtracts the 4 impossible selections.
- **Treating identical objects as distinct.** BOOKKEEPER has $10!/(2!2!3!)$ arrangements, not $10!$. See [[Misconception Catalog]].

## Self-check

> [!question]- Q1. How many 4-digit PINs (digits 0 to 9) have no repeated digit?
> **Answer.** $(10)_4 = 10 \cdot 9 \cdot 8 \cdot 7 = 5040$.

> [!question]- Q2. How many 5-card hands come from a 52-card deck?
> **Answer.** Order does not matter, no repeats: $\binom{52}{5} = 2{,}598{,}960$.

> [!question]- Q3. A committee needs 3 of 8 engineers and 2 of 5 designers. How many committees?
> **Answer.** Independent stages: $\binom{8}{3}\binom{5}{2} = 56 \cdot 10 = 560$.

> [!question]- Q4. How many distinct arrangements does BANANA have?
> **Answer.** $\dfrac{6!}{1!\,3!\,2!} = 60$.

> [!question]- Q5. How many ways can you choose 4 scoops from 3 flavors if repeats are allowed and order does not matter?
> **Answer.** Stars and bars with 4 stars and 2 bars: $\binom{6}{2} = 15$.

> [!question]- Q6. How many integers in $1..100$ are divisible by 2, 3 or 5?
> **Answer.** $50 + 33 + 20 - 16 - 10 - 6 + 3 = 74$.

> [!question]- Q7. Explain in one sentence why $\binom{n}{k} = \binom{n}{n-k}$.
> **Answer.** Choosing the $k$ elements to keep is the same as choosing the $n-k$ elements to leave out, a bijection between the two families of subsets.

## Sources

- CS 810-B L19 Combinatorics slides, Fall 2026 (short version; it is the only variant supplied). Worked answers to the L19 exercise sets appear in the CS 810-B L20 Recurrences in-class marked slides, slides 5 to 9.
- Rosen §6.1 (basics of counting), §6.3 (permutations and combinations), §6.5 (generalized permutations and combinations), §8.5 (inclusion-exclusion).
- MacTutor biography of Blaise Pascal (linked above).

## Related

- [[Counting]] (module hub) · [[Counting Trees]] · [[Sum and Product Rules]] · [[Permutations]] · [[Combinations]] · [[Permutations with Repetition]] · [[Stars and Bars]] · [[Inclusion-Exclusion]]
- [[L18 Graph Traversals]] (previous) · [[L20 Recurrences]] (next)
- [[Notation and Formula Sheet]] · [[Module Quizzes]] · [[Course Map]]
