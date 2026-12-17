---
type: "proof-attempt"
title: "{{title}}"
question_id: ""
source: "[[Exam Question Bank]]"
skill: 1
fade_level: "F2"
mode: "typed"
rubric: "contradiction-graph"
confidence: "shaky"
score: 0
max_score: 20
first_divergence_line: 0
misconception: ""
attempted_at: "2026-05-16"
---

# {{title}}

> [!info] Commit-before-reveal rule (works with or without plugins)
> Complete the warm-up, the skeleton box, and your full proof (or paste a photo of your handwritten sheet / fill the 3-line paper receipt) **and** pick your pre-reveal confidence before unfolding the reference solution.

- **Question link:** `[[Exam Question Bank]]` (or `[[Final Exam Micro-Drills]]` / `[[Practice Final Walkthrough]]`)
- **L27 Skill (1–7):**
- **Fade level:** `F1` Study / `F2` Skeleton-first / `F3` Blank page
- **Pre-reveal confidence:** `guessing` / `shaky` / `solid`
- **Elapsed time (min):**

---

## 1. Five-line warm-up

```text
Claim in formal logic:
Premise I may assume:
Goal I must reach:
Definitions to unpack:
Technique:               direct / contrapositive / contradiction / cases / induction / pumping / algorithm
```

## 2. Skeleton first (pick the box for your question type)

> [!hint]- Quantifier skeleton (Pumping Lemma — Skill 7)
> 1. ($\forall p$) Let $p \ge 1$ be an **arbitrary** integer.
> 2. ($\exists w$) Consider $w = $ ___ . Check $w \in L$ and $|w| \ge p$: ___
> 3. ($\forall xyz$) Let $w = xyz$ be an **arbitrary** split with $|y| \ge 1$ and $|xy| \le p$. Then $y = $ ___ .
> 4. ($\exists i$) Choose $i = $ ___ (forced pump down / up?). Show $xy^iz \notin L$ by counting: ___
> 5. Conclude $L$ is not regular by the pumping lemma.

> [!hint]- Contradiction & named-objects skeleton (Graphs & Isomorphism — Skills 1–2)
> 1. **Negate $A \to B$ as $A \land \neg B$:** Suppose, for contradiction, that [hypotheses $A$] hold, yet [$\neg B$].
> 2. **Name every object:** isomorphism $f : V(G) \to V(H)$, cycle/path vertices $c_1, \dots, c_k$, preimages $b_i = f^{-1}(c_i)$ (or clique/subgraph $S$ and vertex $v \in S$).
> 3. **Use every property explicitly:** onto / one-to-one / edge-preserving (or strict vs. non-strict inequality chain).
> 4. **Close:** Name the exact contradiction ($\Rightarrow\Leftarrow$) and restate the claim.

> [!hint]- Piecewise cases / direct proof skeleton (BFS, DFS & Graph Proofs — Skills 1, 3)
> 1. **Base / trivial case ($u = v$ or smallest $n$):** ___
> 2. **General case ($u \ne v$ or arbitrary $G$):** address every case exhaustively (note: induction is optional when a direct argument covers every case).
> 3. **Conclusion:** restate the claim and justify why no cases were missed.

> [!hint]- Recurrence general-form skeleton (Skill 6)
> 1. **Characteristic equation** (drop forcing term $F(n)s^n$; flip signs moving left): ___ $= 0 \implies$ roots ___ (with multiplicities).
> 2. **Homogeneous solution $h_n$:** ___ (add $n, n^2, \dots$ for repeated roots; keep negative signs in parentheses).
> 3. **Nonhomogeneous form $p_n$:** degree of $F(n) = $ ___ ; base $s = $ ___ ($s = 1$ if no exponential); multiplicity $m$ of $s$ as a root $= $ ___ ; full arbitrary polynomial $\times\, n^m s^n = $ ___ .

---

## 3. My attempt (commit before revealing)

<!-- Typed mode: write your numbered proof lines L1, L2, ... below -->
1.
2.
3.
4.
5.

<!-- Paper mode fallback: paste a scan photo OR fill the 3-line receipt -->
- **Handwritten scan (optional):** *(paste photo here; Obsidian embeds it automatically)*
- **3-Line Paper Commit Receipt (if working on paper without a scan):**
  - *Method / skeleton chosen:*
  - *Opening move / witness / formula:*
  - *Final answer / contradiction / total weight:*

---

## 4. Self-grade against the rubric

> [!success]- Graph contradiction / isomorphism rubric (20 pts — course 5 / 10 / 5 split)
> - **Proof structure (5):**
>   - [ ] (+3) Negated implication as $A \land \neg B$ (did not negate the premise)
>   - [ ] (+2) Explicitly named the contradiction ($\Rightarrow\Leftarrow$) and restated conclusion
> - **Proof idea (10):**
>   - [ ] (+5) Named every object ($f$, cycle/path vertices, preimages or substructure)
>   - [ ] (+5) Core transfer / construction move works cleanly
> - **Fully correct (5):**
>   - [ ] (+1) Cited *onto* for preimages (when using $f^{-1}$)
>   - [ ] (+2) Cited *one-to-one* for distinctness of vertices
>   - [ ] (+2) Cited *edge-preserving* (both directions) / complete inequality chain

> [!success]- Non-induction proof rubric (20 pts — course 10 / 10 split)
> - **Proof idea (10):**
>   - [ ] (+5) Right proof method / direct case setup
>   - [ ] (+5) Key mathematical move
> - **Fully correct (10):**
>   - [ ] (+2) Every definition unpacked by name
>   - [ ] (+3) Every case addressed exhaustively (including base/trivial case)
>   - [ ] (+3) Strict vs. non-strict relations read accurately without extra assumptions
>   - [ ] (+2) Clean conclusion restating the claim

> [!success]- Induction rubric (20 or 25 pts — course 5 / 10 / 5 or 5 / 10 / 10 split)
> - **Proof structure (5):**
>   - [ ] (+2) Labelled base case(s) checked at exact starting bound(s)
>   - [ ] (+2) Inductive hypothesis stated "for some $k \ge b$" (or all $b_{\min} \le n \le k$)
>   - [ ] (+1) Closing sentence "by induction"
> - **Proof idea (10):**
>   - [ ] (+5) Rewrote $P(k+1)$ to expose the IH
>   - [ ] (+5) Applied the IH explicitly
> - **Fully correct (5 or 10):**
>   - [ ] (+2) Used $k \ge b$ bound where required
>   - [ ] (+3 / +8) Complete algebra and details with zero hidden steps

> [!success]- Recurrence general-form rubric (20 pts — course 5 / 10 / 5 split)
> - **Characteristic equation (5):**
>   - [ ] (+2) Dropped forcing term and flipped all signs moving to LHS
>   - [ ] (+3) Factored accurately with correct root signs
> - **Homogeneous solution (10):**
>   - [ ] (+5) Correct $d_i r_i^n$ terms (negative roots parenthesized)
>   - [ ] (+5) Repeated-root powers $n, n^2, \dots$ handled cleanly
> - **Nonhomogeneous form (5):**
>   - [ ] (+2) Full arbitrary polynomial of same degree (no dropped middle terms) + exact $s^n$ copy
>   - [ ] (+3) Correct $n^m$ multiplicity shift (including $s = 1$); zero overlap with $h_n$

> [!success]- Pumping lemma / DFA / Algorithm & Counting rubric (20 pts — brain-authored checklist)
> *Note: Brain-authored checklist. The official practice final gives Q1 and Q2 20 points without a published split.*
> - **Pumping lemma (6 / 7 / 7):**
>   - [ ] (+4) Exact 4-quantifier order ($\forall p, \exists w, \forall xyz, \exists i$) with "arbitrary"
>   - [ ] (+2) Negated membership $xy^iz \notin L$ stated at end
>   - [ ] (+4) $w$ depends on $p$, sits on border of $L$, $w \in L$ and $|w| \ge p$ checked
>   - [ ] (+3) Arbitrary split with $|y| \ge 1, |xy| \le p$ forces $y$ into uniform prefix
>   - [ ] (+3) Correct forced pump direction ($i = 0$ vs. $i = 2$)
>   - [ ] (+4) Overlapping counts justified in a sentence
> - **Algorithm / Counting (10 / 5 / 5):**
>   - [ ] (+10) Correct rule/algorithm & step order (Kruskal sorted edges / Prim whole-tree frontier / complement or IE setup)
>   - [ ] (+5) Every edge case checked (all Kruskal cycles named, $\operatorname{lcm}$ used instead of product, no `M7.3` overcount)
>   - [ ] (+5) Correct stopping count ($n - 1$ edges), final total, and one-line justification

---

## 5. Error diagnosis & notes-sheet patch

- **Score:** `___ / 20`
- **Overconfident?** (`yes` if pre-reveal confidence was `solid` and score `< 16/20`, else `no`):
- **First diverging line (`L#`, or `0` if all lines are logically equivalent):**
- **1-line self-explanation of why it diverged:**
- **Matching trap in [[Misconception Catalog]] (e.g., `M1.1`, `M6.7`, `M7.6`, `M8.1`):**
- **1-line patch to copy onto my double-sided notes sheet ([[Notes Sheet Guide]]):**

## Related

- [[Proof Techniques Toolkit]] · [[Misconception Catalog]] · [[Grader Insights]] · [[Notes Sheet Guide]] · [[Final Exam Micro-Drills]] · [[Exam Question Bank]]
