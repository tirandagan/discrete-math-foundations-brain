---
type: "concept"
title: "Counting Trees"
domain: "Logic, proofs and foundational discrete mathematics (Stevens CS 810-B, Rosen 8th ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
module: 7
rosen: "6.1"
tags:
  - "domain/logic-proofs-and-foundational-discrete-mathematics-at-the-gradua"
  - "type/concept"
  - "confidence/evidence-based"
  - "module/7"
  - "topic/counting"
confidence: "evidence-based"
related:
  - "[[Counting]]"
  - "[[Sum and Product Rules]]"
  - "[[Trees]]"
  - "[[L19 Combinatorics]]"
  - "[[HW7 Walkthrough]]"
  - "[[Recurrences]]"
source_urls:
  - "https://www.mheducation.com/highered/product/discrete-mathematics-applications-rosen/M9781259676512.html"
---

# Counting Trees

A **counting tree** lists every outcome of a multi-step process as a root-to-leaf path, so the number of outcomes is simply the number of leaves.

> [!definition] Counting tree (CS 810-B L19, slide 6)
> A rooted tree (see [[Trees]]) whose root represents the empty outcome $\varnothing$. The children of a vertex are all possible results of the *next* event, given the choices on the path from the root. The leaves are the complete outcomes. **#outcomes = #leaves.**

## Intuition

A tree is the honest, brute-force version of counting. Its value is that it works even when the choices at one step depend on the earlier steps, which is exactly where the product rule breaks. Once the tree is drawn, the shortcut rules are just faster ways to count its leaves: the [[Sum and Product Rules|sum rule]] adds leaf counts across a vertex's children, and the product rule applies when every vertex at a level has the same number of children.

## Picture

![[L19-coin-counting-tree.svg]]
*Notice: branches end in two ways, by reaching the target (a teal leaf, one valid outcome) or by overshooting (a rose stub, pruned and not counted). Badges show each internal node's leaf count as the sum of its children's.*

## How to build one

1. **Pick the branching question**: "what happens next?" (next coin, next die, next letter). Order of events must match the problem: if order matters, branch on *position* (first coin, second coin, ...).
2. **List the children** allowed by everything chosen so far. Write the running state (total paid, letters used) in each node.
3. **Stop or prune**: a node is a leaf when the outcome is complete; cut a branch the moment it can no longer succeed.
4. **Count leaves**, ideally by writing leaf counts on internal nodes bottom-up.
5. **Look for repeated subtrees.** Two nodes with the same state (say "10¢ still owed") have identical subtrees, so you can count one and reuse it. That observation is where counting recurrences come from (see [[Recurrences]]).

## Worked example: paying 20¢ in order

Coins: nickel (N, 5¢), dime (D, 10¢), quarter (Q, 25¢); payments differ if the order differs. From 0¢, a quarter overshoots, so the root has two live children: 5¢ (after N) and 10¢ (after D). Continuing and pruning gives exactly five leaves: NNNN, NND, NDN, DNN, DD. So there are **5** ordered payments. Note the repeated subtree: the node "10¢ paid" appears twice (after NN and after D) and has 2 leaves both times.

## Worked example: three dice totaling 10

Order matters (first, second, third die). The first die $r_1$ ranges over 1 to 6. For the total to be reachable, the second die must satisfy $4 - r_1 \le r_2 \le 9 - r_1$, clipped to 1..6, giving 4, 5, 6, 5, 4, 3 options as $r_1 = 1, \dots, 6$. The third die is then forced (one child). Leaves: $4 + 5 + 6 + 5 + 4 + 3 = 27$ (CS 810-B L19, slide 7).

## Non-example: when a tree is overkill

Binary strings of length 20 form a perfect binary tree with $2^{20} = 1{,}048{,}576$ leaves. Every vertex at every level has 2 children, so the product rule gives the answer instantly. Draw a tree when choices depend on history; use a formula when they do not.

## Common mistakes

- **Branching on the wrong question.** If order matters, a level must mean "the $i$-th item", not "how many of each kind".
- **Not pruning.** Leaving overshooting branches in the tree inflates the leaf count.
- **Counting internal nodes.** Only leaves are outcomes.
- **Missing the empty outcome** in problems where "do nothing" is legal (paying 0¢ has exactly one way).

## Where it appears

- [[L19 Combinatorics]], slides 6 and 7 (dice examples).
- HW7 Q8 asks you to *draw* a counting tree for ordered payments of a different amount with nickels, dimes and quarters; see [[HW7 Walkthrough]].
- The subtree-reuse idea feeds the "split on the last step" recurrences of [[L20 Recurrences]].

## On the exam

> [!exam] Inferred from course patterns (confidence: practitioner)
> The final exam's format, scope and date are not in the course materials. A tree question will be graded on structure (correct branching, correct pruning, leaves clearly marked) as much as on the final number. Draw neatly, label edges, and write the leaf total. See [[Exam Question Bank]].

## Sources

- CS 810-B L19 Combinatorics slides 6 and 7, Fall 2026 (short version).
- Rosen §6.1 (tree diagrams).

## Related

- [[Counting]] · [[Sum and Product Rules]] · [[Permutations]] · [[Trees]] · [[Recurrences]] · [[L19 Combinatorics]] · [[HW7 Walkthrough]]
