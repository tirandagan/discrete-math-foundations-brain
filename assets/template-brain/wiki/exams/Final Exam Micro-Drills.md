---
type: "exam"
title: "Final Exam Micro-Drills"
domain: "Logic, proofs and foundational discrete mathematics (Stevens CS 810-B, Rosen 8th ed.)"
status: "evergreen"
created: "2026-12-17"
updated: "2026-12-17"
rosen: "6.1, 6.3, 6.5, 8.2, 8.5, 10.2, 10.3, 10.4, 11.4, 11.5, 13.3, 13.4"
tags:
  - "domain/logic-proofs-and-foundational-discrete-mathematics-at-the-gradua"
  - "type/exam"
  - "confidence/practitioner"
  - "topic/final-exam"
  - "topic/micro-drills"
confidence: "practitioner"
related:
  - "[[Practice Final Walkthrough]]"
  - "[[L27 Final Exam Review]]"
  - "[[Exam Question Bank]]"
  - "[[Practice Final Exam]]"
  - "[[Proof Techniques Toolkit]]"
  - "[[Misconception Catalog]]"
  - "[[Notes Sheet Guide]]"
  - "[[Final Exam Review Pack]]"
source_urls:
  - "https://www.mheducation.com/highered/product/discrete-mathematics-applications-rosen/M9781259676512.html"
  - "https://doi.org/10.1090/S0002-9939-1956-0078686-7"
---

# Final Exam Micro-Drills

**Fifteen focused 10-point drills targeting the exact slips from the December 14 review session across all seven L27 final-exam skills.** Each drill isolates one mechanical step or proof skeleton move — overlapping substring counts, border-string choice, forced pumping direction, Kruskal cycle checks, Prim frontier scanning, tie-breaking, complement versus overcounting, $\operatorname{lcm}$ in inclusion-exclusion, characteristic-equation signs, full nonhomogeneous polynomials, $n^m$ multiplicity shifts, implication negation, inequality chains, and direct BFS case proofs.

> [!info] Unofficial practice · inferred from course patterns
> These micro-drills are **brain-authored and unofficial** (confidence: practitioner), built from the December 14 review-session walk-through and the seven skills listed on [[L27 Final Exam Review]] slide 2 (no computability or countability). Every numeric, substring, graph, counting and recurrence answer was verified by Python script. Point splits on `pumping-lemma` and `algo-counting` drills are brain-authored checklists; splits on `contradiction-graph`, `non-induction-proof` and `recurrence` mirror published course rubrics.

> [!abstract] At a glance
> - **15 drills (`D1`–`D15`), 10 points each**, designed for 5-to-10-minute targeted reps before a full 150-minute sitting of [[Practice Final Walkthrough]] or [[Practice Final Exam]].
> - **Coverage:** Skill 7 pumping lemma (`D1`–`D4`) · Skill 4 MST (`D5`–`D7`) · Skill 5 counting (`D8`–`D9`) · Skill 6 recurrences (`D10`–`D12`) · Skill 2 isomorphism (`D13`) · Skill 1 graph proofs (`D14`) · Skill 3 BFS (`D15`).
> - **How to run a drill:** write the skeleton first (quantifiers, negated implication, named objects, or algorithm order), commit your full answer on paper or in the Proof Studio, and only then unfold `Skeleton` or `Solution and rubric`.
> - **Routing:** for missed drills, check the matching trap in [[Misconception Catalog]], rebuild the template from [[Proof Techniques Toolkit]], and add a one-line fix to [[Notes Sheet Guide]].

---

## Skill 7: pumping-lemma precision (`D1`–`D4`)

Links: [[Pumping Lemma]] · [[L24 Regular Languages and the Pumping Lemma]] · [[Practice Final Walkthrough]]

### D1. Counting overlapping substrings cleanly
**Skill:** 7 · **Rubric:** pumping-lemma · **Points:** 10 · **Review focus:** overlapping-substrings

Substrings are counted with overlap (for example, $111$ contains two copies of $11$, starting at positions 1 and 2). Compute each count and justify it in one sentence:
- (a) How many copies of $11$ appear in $1^m$ for an integer $m \ge 1$?
- (b) How many copies of $010$ appear in $0101010$?
- (c) How many copies of $00$ and of $11$ appear in $0^4 1^5 0^3$?
- (d) For $p \ge 1$ and $w = 1^{p+2}(01)^p$, suppose $k$ ones ($1 \le k \le p$) are deleted from the leading block of ones to form $w' = 1^{p+2-k}(01)^p$. Give the exact counts of $11$ and $01$ in $w$ and in $w'$, and verify that no extra $11$ or $01$ is created across the boundary.

> [!hint]- Skeleton (write this first)
> - Rule for runs: a maximal run of $m$ identical symbols holds $m - 1$ overlapping length-2 copies.
> - Boundary check: inspect the two symbols where consecutive blocks meet ($1$ followed by $0$, or $0$ followed by $1$).
> - Compare $\#_{11}(w')$ against $\#_{01}(w')$ using $1 \le k \le p$.

> [!success]- Solution and rubric
> - **(a)** **$m - 1$ copies** of $11$. Each copy starts at position $1, 2, \dots, m - 1$ (for $m = 1$, there are $0$ copies). Never divide $m$ by $2$: that counts only non-overlapping pairs.
> - **(b)** **$3$ copies** of $010$, starting at indices $1, 3, 5$ in $\underline{010}1010$, $01\underline{010}10$, $0101\underline{010}$.
> - **(c)** In $0^4 1^5 0^3$: $00$ appears $(4 - 1) + (3 - 1) = 3 + 2 = \mathbf{5}$ times (no $00$ crosses a $1$), and $11$ appears $5 - 1 = \mathbf{4}$ times.
> - **(d)** In $w = 1^{p+2}(01)^p$, the leading block $1^{p+2}$ gives $p + 1$ copies of $11$; the boundary between $1^{p+2}$ and $(01)^p$ is $10$ (neither $11$ nor $01$); the suffix $(01)^p$ alternates $0$ and $1$, contributing $p$ copies of $01$ and $0$ copies of $11$. Thus $\#_{11}(w) = p + 1$ and $\#_{01}(w) = p$.
>   After deleting $k$ ones ($1 \le k \le p$), the leading block has length $p + 2 - k \ge 2$, so it holds $(p + 2 - k) - 1 = p + 1 - k$ copies of $11$; the boundary is still $10$ and the suffix $(01)^p$ is untouched, so $\#_{01}(w') = p$. Since $k \ge 1$, $\#_{11}(w') = p + 1 - k \le p = \#_{01}(w')$.
>
> **Rubric (10 pts, brain-authored checklist):** (a) 2 · (b) 2 · (c) 2 · (d) exact counts with boundary justification 4.

### D2. Choosing a border string $w$ that controls the split
**Skill:** 7 · **Rubric:** pumping-lemma · **Points:** 10 · **Review focus:** border-string-choice

Consider the language $L = \{w \in \{0,1\}^* \mid 00 \text{ appears more often in } w \text{ than } 10\}$ (overlapping occurrences). For an arbitrary pumping length $p \ge 1$, evaluate each candidate string $w$ below: say whether it works in a pumping-lemma proof and explain specifically why each flawed candidate fails or stalls.
1. $w = 00010$
2. $w = (10)^p 0^{p+2}$
3. $w = 0^{3p}(10)^p$
4. $w = 0^{p+2}(10)^p$

> [!hint]- Skeleton (write this first)
> Check three requirements on $w$ for an arbitrary $p \ge 1$:
> 1. Depends on $p$ with $w \in L$ and $|w| \ge p$ for every $p \ge 1$.
> 2. First $p$ characters are identical so $|xy| \le p$ forces $y$ into a single uniform block (no case explosion).
> 3. Sits **just** inside $L$ (on the border) so pumping $y$ by as little as $|y| = 1$ pushes $xy^iz$ out of $L$.

> [!success]- Solution and rubric
> 1. **$w = 00010$ — Fails (trap `M8.2`).** Fixed length $5$: for any $p > 5$, $|w| < p$, so it violates the pumping-lemma precondition $|w| \ge p$. The string must be built from $p$.
> 2. **$w = (10)^p 0^{p+2}$ — Stalls (poor prefix).** Although $w \in L$ and $|w| \ge p$, the first $p$ symbols alternate $1$ and $0$. Under $|xy| \le p$, $y$ could be $1$, $0$, $10$, $01$, or a longer alternating slice, creating many cases — and if the adversary chooses $y = 0$, pumping $y$ down or up can behave completely differently from $y = 10$.
> 3. **$w = 0^{3p}(10)^p$ — Fails on pump-down (too far from the border).** Here $\#_{00}(w) = 3p - 1$ and $\#_{10}(w) = p$. For $p \ge 2$, even deleting the maximum possible $k = p$ zeros from the front leaves $3p - 1 - k \ge 2p - 1 > p$ copies of $00$, so $xz$ is **still** in $L$ (and pumping up only adds more $00$s).
> 4. **$w = 0^{p+2}(10)^p$ — Works cleanly.** It has $p + 1$ copies of $00$ and $p$ copies of $10$ (boundary $01$ creates neither $00$ nor $10$), so $w \in L$ and $|w| = 3p + 2 \ge p$. Because the first $p$ symbols are all $0$s, any split with $|xy| \le p$ and $|y| \ge 1$ forces $y = 0^k$ ($1 \le k \le p$). Pumping down ($i = 0$) yields $xz = 0^{p+2-k}(10)^p$ with $p + 1 - k \le p$ copies of $00$ against $p$ copies of $10$, so $xz \notin L$.
>
> *Boundary caution:* if the second pattern had been $01$ instead of $10$, concatenating $0^{p+2}$ with $(01)^p$ would merge the leading $0$ of the first $01$ into the run of zeros, adding an extra $00$; the exact border string for $\#_{00} > \#_{01}$ is $0^{p+1}(01)^p$.
>
> **Rubric (10 pts, brain-authored checklist):** diagnosing candidates 1–3 with concrete reasons (2 each = 6); proving candidate 4 meets $w \in L$, $|w| \ge p$, uniform $y = 0^k$, and $xz \notin L$ (4).

### D3. Forced pump-down versus forced pump-up
**Skill:** 7 · **Rubric:** pumping-lemma · **Points:** 10 · **Review focus:** forced-pump-direction

For each language and chosen string $w$ (where $p \ge 1$ is arbitrary and $|xy| \le p$, $|y| \ge 1$ forces $y = 0^k$ with $1 \le k \le p$), determine whether you are **forced to pump down ($i = 0$)** or **forced to pump up ($i = 2$)**. Show why the working choice leaves the language and why the opposite direction fails.
- (a) $L_1 = \{0^n 1^m \mid n > m\}$ with $w = 0^{p+1} 1^p$.
- (b) $L_2 = \{0^n 1^m \mid n < m\}$ with $w = 0^p 1^{p+1}$.
- (c) $L_3 = \{w \in \{0,1\}^* \mid \#_{00}(w) > \#_{10}(w)\}$ with $w = 0^{p+2}(10)^p$.

> [!hint]- Skeleton (write this first)
> For each part:
> 1. State $y = 0^k$ ($1 \le k \le p$) from $|xy| \le p$ and $|y| \ge 1$.
> 2. Test $i = 0$ ($xz$) and $i = 2$ ($xy^2z$) against the inequality defining the language.
> 3. Write a one-sentence counting justification showing the chosen $i$ breaks the strict inequality.

> [!success]- Solution and rubric
> - **(a) Forced to pump down ($i = 0$).** Here $y = 0^k$ ($1 \le k \le p$). Pumping up gives $xy^2z = 0^{p+1+k}1^p$, where $p + 1 + k > p$, so $xy^2z \in L_1$ (fails). Pumping down gives $xz = 0^{p+1-k}1^p$; since $k \ge 1$, $p + 1 - k \le p$, violating $n > m$, so $xz \notin L_1$.
> - **(b) Forced to pump up ($i = 2$).** Here $y = 0^k$ ($1 \le k \le p$). Pumping down gives $xz = 0^{p-k}1^{p+1}$, where $p - k < p + 1$, so $xz \in L_2$ (fails). Pumping up gives $xy^2z = 0^{p+k}1^{p+1}$; since $k \ge 1$, $p + k \ge p + 1$, violating $n < m$, so $xy^2z \notin L_2$.
> - **(c) Forced to pump down ($i = 0$).** Here $y = 0^k$ ($1 \le k \le p$). Pumping up gives $xy^2z = 0^{p+2+k}(10)^p$, which has $p + 1 + k > p$ copies of $00$ and $p$ copies of $10$, so $xy^2z \in L_3$ (fails). Pumping down gives $xz = 0^{p+2-k}(10)^p$; since $1 \le k \le p$, the leading run has $p + 2 - k \ge 2$ zeros, giving $p + 1 - k \le p$ copies of $00$ against $p$ copies of $10$, so $xz \notin L_3$.
>
> **Rubric (10 pts, brain-authored checklist):** (a) 3 · (b) 3 · (c) 4 (each requires both the working $i$ with count inequality and why the reverse direction stays in the language).

### D4. Fixing a broken pumping-lemma skeleton
**Skill:** 7 · **Rubric:** pumping-lemma · **Points:** 10 · **Review focus:** quantifier-skeleton

A student wrote the following flawed proof that $L = \{a^n b^n \mid n \ge 0\}$ is not regular:

> "Let $p = 3$, and pick $w = a^3 b^3 \in L$. Split $w$ as $x = a$, $y = a$, $z = ab^3$, which satisfies $|y| \ge 1$ and $|xy| \le 3$. For all $i \ge 0$, $xy^iz$ stays in $L$; wait, for $i = 2$ we get $a^4 b^3 \in L$. By the pumping lemma, $L$ is not regular."

(a) Identify all **four** logical or structural flaws in this attempt.
(b) Rewrite a complete, exam-grade proof using the exact four-quantifier order ($\forall p$, $\exists w$, $\forall xyz$, $\exists i$) with the word **"arbitrary"** on both universal quantifiers.

> [!hint]- Skeleton (write this first)
> Write the four lines in strict quantifier order before filling details:
> 1. ($\forall p$) Let $p \ge 1$ be an **arbitrary** integer.
> 2. ($\exists w$) Consider $w = \dots$, and verify $w \in L$ and $|w| \ge p$.
> 3. ($\forall xyz$) Let $w = xyz$ be an **arbitrary** split with $|y| \ge 1$ and $|xy| \le p$.
> 4. ($\exists i$) Consider $i = \dots$ and show $xy^iz \notin L$. Conclude $L$ is not regular.

> [!success]- Solution and rubric
> **(a) Four flaws:**
> 1. **Fixed $p = 3$ instead of arbitrary $p$:** the negated pumping lemma begins $\forall p$, so the proof must work for an arbitrary positive integer $p$ (trap `M2.1` / `M8.2`).
> 2. **Student chose the split ($x = a, y = a, z = ab^3$):** the split is universally quantified ($\forall x, y, z$); the adversary picks it, and you may use only $|y| \ge 1$ and $|xy| \le p$ (trap `M8.1`).
> 3. **Wrong quantifier on $i$:** you need $\exists i \ge 0$ that breaks membership, not $\forall i \ge 0$.
> 4. **Missing negation at the end:** the conclusion of the game is $xy^iz \notin L$, not "$a^4 b^3 \in L$" (the exact slip flagged in the Dec 14 review session).
>
> **(b) Clean proof.**
> *Proof.* Let $p \ge 1$ be an **arbitrary** integer. Consider $w = a^p b^p$. Then $w \in L$ (equal counts $p$ of $a$s and $b$s) and $|w| = 2p \ge p$. Let $w = xyz$ be an **arbitrary** division satisfying $|y| \ge 1$ and $|xy| \le p$. Because the first $p$ symbols of $w$ are all $a$s and $|xy| \le p$, we have $y = a^k$ for some integer $k$ with $1 \le k \le p$. Choose $i = 2$ (or $i = 0$): then $xy^2z = a^{p+k} b^p$. Since $k \ge 1$, $p + k \ne p$, so $xy^2z \notin L$. Therefore, by the pumping lemma, $L$ is not regular. $\blacksquare$
>
> **Rubric (10 pts, brain-authored checklist):** naming all 4 flaws (4); rewritten proof with exact quantifier order, "arbitrary" for $p$ and $xyz$, $w \in L$ with $|w| \ge p$, $y = a^k$, and $xy^iz \notin L$ justified (6).

---

## Skill 4: Kruskal and Prim mechanics (`D5`–`D7`)

Links: [[Kruskal's Algorithm]] · [[Prim's Algorithm]] · [[Minimum Spanning Trees]] · [[L17 MST Algorithms and Correctness]]

### D5. Kruskal's algorithm: catching early cycle rejections
**Skill:** 4 · **Rubric:** algo-counting · **Points:** 10 · **Review focus:** kruskal-cycle-check

Consider the 6-vertex weighted graph on $\{A, B, C, D, E, F\}$ with 9 edges:
$$AB{:}2,\quad BC{:}3,\quad AC{:}4,\quad CD{:}5,\quad BD{:}6,\quad DE{:}7,\quad EF{:}8,\quad CE{:}9,\quad DF{:}10.$$

Run Kruskal's algorithm. For every edge examined up to termination, state **accept** or **reject**, name the exact cycle closed by each rejected edge, state why the algorithm stops when it does, and give the total MST weight.

> [!hint]- Skeleton (write this first)
> 1. Sort edges by increasing weight.
> 2. Maintain components; **check every candidate edge for a cycle** before accepting (even early edges!).
> 3. Stop as soon as you have $n - 1 = 5$ accepted edges, then sum their weights.

> [!success]- Solution and rubric
> Sorted edges: $AB{:}2$, $BC{:}3$, $AC{:}4$, $CD{:}5$, $BD{:}6$, $DE{:}7$, $EF{:}8$, $CE{:}9$, $DF{:}10$.
> 1. $AB{:}2$ — **accept** (edges: 1; connects $\{A, B\}$).
> 2. $BC{:}3$ — **accept** (edges: 2; connects $\{A, B, C\}$).
> 3. $AC{:}4$ — **reject** (closes the 3-cycle $A - B - C - A$).
> 4. $CD{:}5$ — **accept** (edges: 3; connects $\{A, B, C, D\}$).
> 5. $BD{:}6$ — **reject** (closes the 3-cycle $B - C - D - B$).
> 6. $DE{:}7$ — **accept** (edges: 4; connects $\{A, B, C, D, E\}$).
> 7. $EF{:}8$ — **accept** (edges: 5 $= n - 1$; connects all 6 vertices — **stop**, do not need $CE{:}9$ or $DF{:}10$).
>
> **Total MST weight:** $2 + 3 + 5 + 7 + 8 = \mathbf{25}$. (Brute-force check over all spanning trees confirms this MST is unique.)
>
> **Rubric (10 pts, brain-authored checklist):** sorted acceptance order 4 · catching both early rejections ($AC{:}4$ and $BD{:}6$) with their cycles named 4 · stopping at $n - 1 = 5$ edges and total weight 25 (2).

### D6. Prim's algorithm: scanning the whole tree frontier
**Skill:** 4 · **Rubric:** algo-counting · **Points:** 10 · **Review focus:** prim-any-tree-vertex

Consider the 6-vertex weighted graph on $\{A, B, C, D, E, F\}$ with 9 edges:
$$AB{:}2,\quad BC{:}3,\quad AD{:}4,\quad DE{:}5,\quad EF{:}6,\quad BE{:}8,\quad CD{:}9,\quad CE{:}10,\quad CF{:}11.$$

Run Prim's algorithm starting at vertex $A$. At each step, list the current tree vertex set $T$, all candidate edges crossing from $T$ to $V \setminus T$, and the edge chosen. Explain specifically which step catches the "lightest edge from the last-added vertex only" trap (`M6.7` / review session).

> [!hint]- Skeleton (write this first)
> At each of the $n - 1 = 5$ steps:
> - Current vertex set $T$ (starting with $T = \{A\}$).
> - Frontier: every edge with **one endpoint in $T$** (any vertex of $T$, not just the newest one) and **one endpoint outside $T$**.
> - Pick the lightest frontier edge, add its outside endpoint to $T$, repeat until $|T| = 6$.

> [!success]- Solution and rubric
> 1. $T = \{A\}$. Frontier: $AB{:}2, AD{:}4$. Choose **$AB{:}2$**.
> 2. $T = \{A, B\}$. Frontier: $BC{:}3, AD{:}4, BE{:}8$. Choose **$BC{:}3$**.
> 3. $T = \{A, B, C\}$. Frontier: $AD{:}4, BE{:}8, CD{:}9, CE{:}10, CF{:}11$. Choose **$AD{:}4$**.
>    *Trap check:* the most recently added vertex is $C$, whose cheapest outgoing edge is $CD{:}9$. Looking only at $C$ would wrongly take $CD{:}9$ instead of $AD{:}4$, which touches the earlier tree vertex $A$.
> 4. $T = \{A, B, C, D\}$. Frontier: $DE{:}5, BE{:}8, CE{:}10, CF{:}11$ ($CD{:}9$ now has both endpoints in $T$). Choose **$DE{:}5$**.
> 5. $T = \{A, B, C, D, E\}$. Frontier: $EF{:}6, CF{:}11$. Choose **$EF{:}6$**.
>
> **Accepted order:** $AB{:}2,\ BC{:}3,\ AD{:}4,\ DE{:}5,\ EF{:}6$. **Total MST weight:** $2 + 3 + 4 + 5 + 6 = \mathbf{20}$ (unique MST, verified by brute force).
>
> **Rubric (10 pts, brain-authored checklist):** step-by-step frontier and edge sequence 5 · identifying Step 3 ($AD{:}4$ vs. $CD{:}9$) as the any-tree-vertex check 3 · stopping at 5 edges with total weight 20 (2).

### D7. Tied weights and multiple valid MSTs
**Skill:** 4 · **Rubric:** algo-counting · **Points:** 10 · **Review focus:** mst-tied-weights

Consider the 6-vertex weighted graph on $\{A, B, C, D, E, F\}$ with 8 edges:
$$AB{:}2,\quad AD{:}3,\quad BC{:}4,\quad CD{:}4,\quad DE{:}5,\quad CF{:}6,\quad EF{:}6,\quad BE{:}7.$$

- (a) Run Kruskal's algorithm twice using two different tie-breaking orders so that you obtain **two distinct** minimum spanning trees $T_1$ and $T_2$. List each acceptance/rejection order and verify both have the same total weight.
- (b) How many distinct MSTs does this graph have in total?
- (c) In one sentence, answer the review-session question: do Prim's and Kruskal's algorithms always produce the same tree?

> [!hint]- Skeleton (write this first)
> 1. Group tied weights together: $\{BC{:}4, CD{:}4\}$ and $\{CF{:}6, EF{:}6\}$.
> 2. Pick one tie-break order for $T_1$ and the opposite tie-break order for $T_2$, noting which tied edge becomes a cycle rejection.
> 3. Compare edge sets and total weights; state the general rule for ties (`M6.8`).

> [!success]- Solution and rubric
> - **(a)** Base edges before ties: accept $AB{:}2$, accept $AD{:}3$.
>   - **Order 1 ($BC$ before $CD$, $CF$ before $EF$):** accept $BC{:}4$; **reject $CD{:}4$** (closes $A - B - C - D - A$); accept $DE{:}5$; accept $CF{:}6$ (5 edges, stop). Tree $T_1 = \{AB, AD, BC, DE, CF\}$, total weight $2 + 3 + 4 + 5 + 6 = \mathbf{20}$.
>   - **Order 2 ($CD$ before $BC$, $EF$ before $CF$):** accept $CD{:}4$; **reject $BC{:}4$** (closes $A - B - C - D - A$); accept $DE{:}5$; accept $EF{:}6$ (5 edges, stop). Tree $T_2 = \{AB, AD, CD, DE, EF\}$, total weight $2 + 3 + 4 + 5 + 6 = \mathbf{20}$.
>   Both are valid spanning trees of weight $20$, and $T_1 \ne T_2$.
> - **(b)** **4 distinct MSTs** in total (2 independent choices on $\{BC, CD\}$ times 2 independent choices on $\{CF, EF\}$, confirmed by brute force over all $\binom{8}{5} = 56$ 5-edge subsets).
> - **(c)** **No** — Prim and Kruskal always return trees of the **same minimum total weight**, but when edge weights tie, they can return different valid MSTs depending on how ties are broken (and either one earns full credit).
>
> **Rubric (10 pts, brain-authored checklist):** two distinct valid MSTs with cycle rejections named 5 · weight 20 verified 2 · total count 4 and correct tie-breaking explanation 3.

---

## Skill 5: counting without double-counting (`D8`–`D9`)

Links: [[Counting]] · [[Combinations]] · [[Inclusion-Exclusion]] · [[L19 Combinatorics]]

### D8. Complement versus the `M7.3` overcounting trap
**Skill:** 5 · **Rubric:** algo-counting · **Points:** 10 · **Review focus:** complement-vs-overcounting

A 5-person project team is chosen from 8 developers and 5 designers, and the team must include **at least 2 designers**.
- (a) A student proposes: "First choose 2 designers in $\binom{5}{2}$ ways, then fill the remaining 3 seats from the remaining 11 people in $\binom{11}{3}$ ways, giving $\binom{5}{2}\binom{11}{3} = 1{,}650$." Explain why this overcounts by naming one concrete team with 3 designers and stating **exactly how many times** that team is counted.
- (b) Compute the exact number of valid teams in **two** ways: by complement and by disjoint cases on the exact number of designers.

> [!hint]- Skeleton (write this first)
> 1. Overcount check (`M7.3`): pick a specific team with $k = 3$ designers; how many 2-designer subsets of those 3 could have been chosen first?
> 2. Complement: $\text{all 5-person teams} - (\text{0 designers}) - (\text{1 designer})$.
> 3. Disjoint cases: sum over $k = 2, 3, 4, 5$ designers and verify both methods agree.

> [!success]- Solution and rubric
> - **(a) Why $\binom{5}{2}\binom{11}{3} = 1{,}650$ overcounts.** Suppose the designers are $\{d_1, d_2, d_3, d_4, d_5\}$ and the developers are $\{v_1, \dots, v_8\}$. Take the specific team $\{d_1, d_2, d_3, v_1, v_2\}$ (which has 3 designers). It is counted **$\binom{3}{2} = 3$ times** — once when $\{d_1, d_2\}$ is picked first and $d_3$ is picked among the remaining 3, once when $\{d_1, d_3\}$ is picked first, and once when $\{d_2, d_3\}$ is picked first. (Teams with 4 designers are counted $\binom{4}{2} = 6$ times, and the 5-designer team $\binom{5}{2} = 10$ times.)
> - **(b) True count (two ways):**
>   - *Complement:*
>     $$\binom{13}{5} - \binom{8}{5} - \binom{5}{1}\binom{8}{4} = 1287 - 56 - 5(70) = 1287 - 56 - 350 = \mathbf{881}.$$
>   - *Disjoint cases (sum rule over $k = 2, 3, 4, 5$ designers):*
>     $$\binom{5}{2}\binom{8}{3} + \binom{5}{3}\binom{8}{2} + \binom{5}{4}\binom{8}{1} + \binom{5}{5}\binom{8}{0} = 560 + 280 + 40 + 1 = \mathbf{881}.$$
>   Both match (verified by Python enumeration over all 1,287 teams).
>
> **Rubric (10 pts, brain-authored checklist):** concrete team and exact multiplicity $\binom{3}{2} = 3$ (4) · complement calculation 3 · disjoint-case check 3.

### D9. Inclusion-exclusion with $\operatorname{lcm}$ and alternating signs
**Skill:** 5 · **Rubric:** algo-counting · **Points:** 10 · **Review focus:** inclusion-exclusion-lcm

Show the formula, every intersection divisor, and the arithmetic:
- (a) How many integers in $\{1, 2, \dots, 600\}$ are divisible by $4$ or $6$? State what wrong answer comes from using $4 \times 6 = 24$ instead of $\operatorname{lcm}(4, 6)$.
- (b) How many integers in $\{1, 2, \dots, 1200\}$ are divisible by **none** of $4$, $6$, and $10$?

> [!hint]- Skeleton (write this first)
> 1. Divisible by $a$ **and** $b$ means divisible by $\operatorname{lcm}(a, b)$, NOT $a \cdot b$.
> 2. Write the 3-set alternating-sign complement formula (`M7.5`):
>    $$N - (|A| + |B| + |C|) + (|A \cap B| + |A \cap C| + |B \cap C|) - |A \cap B \cap C|.$$
> 3. Compute each $\operatorname{lcm}$ explicitly before dividing.

> [!success]- Solution and rubric
> - **(a)** Let $A_d$ be the multiples of $d$ in $\{1, \dots, 600\}$. Since $\operatorname{lcm}(4, 6) = 12$:
>   $$|A_4 \cup A_6| = \left\lfloor\frac{600}{4}\right\rfloor + \left\lfloor\frac{600}{6}\right\rfloor - \left\lfloor\frac{600}{12}\right\rfloor = 150 + 100 - 50 = \mathbf{200}.$$
>   Using $4 \times 6 = 24$ subtracts only $600 / 24 = 25$, producing the wrong answer $225$ (it double-counts $12, 36, 60, \dots$).
> - **(b)** Over $\{1, \dots, 1200\}$, compute the least common multiples: $\operatorname{lcm}(4, 6) = 12$, $\operatorname{lcm}(4, 10) = 20$, $\operatorname{lcm}(6, 10) = 30$, and $\operatorname{lcm}(4, 6, 10) = 60$. By inclusion-exclusion and complement:
>   $$1200 - \left(\frac{1200}{4} + \frac{1200}{6} + \frac{1200}{10}\right) + \left(\frac{1200}{12} + \frac{1200}{20} + \frac{1200}{30}\right) - \frac{1200}{60}$$
>   $$= 1200 - (300 + 200 + 120) + (100 + 60 + 40) - 20 = 1200 - 620 + 200 - 20 = \mathbf{760}.$$
>   (Both answers verified by brute-force Python loop.)
>
> **Rubric (10 pts, brain-authored checklist):** (a) correct $\operatorname{lcm}(4,6)=12$ and 200 vs. 225 diagnosis (4) · (b) all four $\operatorname{lcm}$ values, alternating signs, and final 760 (6).

---

## Skill 6: recurrence general-form traps (`D10`–`D12`)

Links: [[Characteristic Equation]] · [[Nonhomogeneous Recurrences]] · [[L21 Linear Recurrences with Constant Coefficients]] · [[L22 Nonhomogeneous Recurrences]]

### D10. Characteristic equation sign-flip drill (`M7.6`)
**Skill:** 6 · **Rubric:** recurrence · **Points:** 10 · **Review focus:** char-eq-sign-flip

For each recurrence below, (i) write the characteristic equation (moving every homogeneous term to one side and dropping any nonhomogeneous forcing term), (ii) factor it and list its roots with exact signs, and (iii) write the **homogeneous** general form $h_n$:
- (a) $a_n = 2a_{n-1} + 8a_{n-2}$
- (b) $b_n = -3b_{n-1} + 10b_{n-2}$
- (c) $c_n = 5c_{n-1} - 6c_{n-2} + 4n \cdot 3^n$

> [!hint]- Skeleton (write this first)
> For $a_n = c_1 a_{n-1} + c_2 a_{n-2} + f(n)$:
> 1. Drop $f(n)$ completely before writing the characteristic equation.
> 2. Move terms left: $x^2 - c_1 x - c_2 = 0$ (every sign flips when crossing the $=$ sign — trap `M7.6`).
> 3. Keep negative signs on roots inside parentheses: $(-2)^n$, not $-2^n$ or $2^n$.

> [!success]- Solution and rubric
> - **(a)** $x^2 - 2x - 8 = (x - 4)(x + 2) = 0 \implies$ roots $4, -2 \implies h_n = d_1\, 4^n + d_2(-2)^n$.
>   *(Trap: copying $+2$ and $+8$ gives $x^2 + 2x + 8$, which has no real roots; writing $2^n$ drops the negative sign.)*
> - **(b)** $x^2 + 3x - 10 = (x + 5)(x - 2) = 0 \implies$ roots $-5, 2 \implies h_n = d_1(-5)^n + d_2\, 2^n$.
> - **(c)** Drop $4n \cdot 3^n$ first: $x^2 - 5x + 6 = (x - 2)(x - 3) = 0 \implies$ roots $2, 3 \implies h_n = d_1\, 2^n + d_2\, 3^n$.
>
> **Rubric (10 pts, mirrors course char-eq/homog split):** (a) 3 · (b) 3 · (c) 4 (each requires flipped signs in the characteristic equation, accurate root signs, and parenthesized negative bases in $h_n$).

### D11. Full arbitrary polynomial and exact $s^n$ copy
**Skill:** 6 · **Rubric:** recurrence · **Points:** 10 · **Review focus:** nonhomog-full-polynomial

Write the **general form** of the solution (do not solve for the unknown constants) to
$$a_n = 4a_{n-1} - 3a_{n-2} + (5n^2 - 7)(-2)^n.$$

Explain in one sentence why an $e_1 n$ term must appear even though $5n^2 - 7$ has no $n$ term, and why the base must be $(-2)^n$.

> [!hint]- Skeleton (write this first)
> 1. **Characteristic equation:** drop $(5n^2 - 7)(-2)^n$, solve $x^2 - 4x + 3 = 0$.
> 2. **Homogeneous form $h_n$:** from the characteristic roots.
> 3. **Nonhomogeneous form $p_n$:** read $F(n) = 5n^2 - 7$ (degree $k = 2$) and $s = -2$. Check multiplicity $m$ of $s = -2$ as a root; replace $F(n)$ with a **full** degree-2 arbitrary polynomial $e_0 + e_1 n + e_2 n^2$ and copy $s^n = (-2)^n$ verbatim.

> [!success]- Solution and rubric
> 1. **Characteristic equation:** $x^2 - 4x + 3 = (x - 1)(x - 3) = 0$, roots $1$ and $3$.
> 2. **Homogeneous solution:** $h_n = d_1(1)^n + d_2\, 3^n = d_1 + d_2\, 3^n$.
> 3. **Nonhomogeneous part:** $F(n) = 5n^2 - 7$ has degree $2$ and $s = -2$. Since $-2$ is not a root of $(x - 1)(x - 3) = 0$, multiplicity is $m = 0$. Replace $F(n)$ with a complete arbitrary polynomial of degree $2$ and copy $(-2)^n$ verbatim:
>    $$p_n = (e_0 + e_1 n + e_2 n^2)(-2)^n.$$
> **General form:**
> $$a_n = d_1 + d_2\, 3^n + (e_0 + e_1 n + e_2 n^2)(-2)^n.$$
>
> **Why both details matter:** substituting $e_2(n - 1)^2$ and $e_2(n - 2)^2$ into the recurrence expands linear $n$ terms, so $e_1 n$ cannot be omitted (in fact, solving gives $e_1 = \tfrac{112}{45} \ne 0$, verified by script). The exponential base $s = -2$ is copied verbatim from the forcing term; changing $(-2)^n$ to $2^n$ solves a different recurrence.
>
> **Rubric (10 pts, mirrors course 5/10/5 split scaled to 10):** characteristic equation & roots 2.5 · homogeneous form 5 · full degree-2 polynomial with $e_1 n$ kept and $(-2)^n$ copied 2.5.

### D12. The $n^m$ multiplicity shift for $s = 1$ and double roots
**Skill:** 6 · **Rubric:** recurrence · **Points:** 10 · **Review focus:** nonhomog-multiplicity-shift

Give the **general form** of the solution (do not solve for the constants) for each recurrence:
- (a) $a_n = 3a_{n-1} - 2a_{n-2} + (4n + 1)$
- (b) $b_n = 6b_{n-1} - 9b_{n-2} + (2 - 5n)3^n$

> [!hint]- Skeleton (write this first)
> For each part:
> 1. Characteristic equation and roots (note any repeated root for $h_n$ — trap `M7.7`).
> 2. Identify $s$ (remember: no explicit exponential means $s = 1$!) and its multiplicity $m$ among the characteristic roots.
> 3. Multiply the arbitrary same-degree polynomial by $n^m$ (trap `M7.8`), then check that **no term in $p_n$ duplicates a term in $h_n$**.

> [!success]- Solution and rubric
> - **(a)** Characteristic equation: $x^2 - 3x + 2 = (x - 1)(x - 2) = 0$, roots $1$ and $2$.
>   Homogeneous: $h_n = d_1 + d_2\, 2^n$.
>   Nonhomogeneous: $(4n + 1) = (4n + 1) \cdot 1^n$, so $F(n)$ has degree $1$ and $s = 1$. Because $1$ is a simple root ($m = 1$), multiply by $n^1$: $p_n = n(e_0 + e_1 n) = e_0 n + e_1 n^2$.
>   $$a_n = d_1 + d_2\, 2^n + e_0 n + e_1 n^2.$$
>   *(Check: $h_n$ has $1$ and $2^n$; $p_n$ has $n$ and $n^2$ — zero overlap.)*
> - **(b)** Characteristic equation: $x^2 - 6x + 9 = (x - 3)^2 = 0$, double root $r = 3$ (multiplicity $2$).
>   Homogeneous: $h_n = (d_1 + d_2 n)3^n$.
>   Nonhomogeneous: $F(n) = 2 - 5n$ has degree $1$ and $s = 3$, which has multiplicity $m = 2$. Multiply by $n^2$: $p_n = n^2(e_0 + e_1 n)3^n = (e_0 n^2 + e_1 n^3)3^n$.
>   $$b_n = (d_1 + d_2 n)3^n + (e_0 n^2 + e_1 n^3)3^n.$$
>   *(Check: $h_n$ uses $3^n, n 3^n$; $p_n$ uses $n^2 3^n, n^3 3^n$ — zero overlap. Both forms verified by computing exact particular solutions in Python.)*
>
> **Rubric (10 pts, mirrors course split):** (a) 5 (char eq 1, $h_n$ 2, recognizing $s = 1$ with $n^1$ shift 2) · (b) 5 (double root $(x-3)^2$ 1, repeated-root $h_n$ 2, $n^2$ shift 2).

---

## Skills 1, 2, and 3: graph proof skeletons (`D13`–`D15`)

Links: [[Graph Isomorphism]] · [[Proof by Contradiction]] · [[Breadth-First Search]] · [[L13 Graph Theory]] · [[L15 Isomorphisms and Trees]] · [[L18 Graph Traversals]]

### D13. Negating $A \to B$, naming every object, and using map properties
**Skill:** 2 · **Rubric:** contradiction-graph · **Points:** 10 · **Review focus:** negate-implication-name-objects

A graph is **triangle-free** if it contains no 3-cycle. Use **proof by contradiction** to prove: if $G$ is triangle-free and $G \cong H$, then $H$ is triangle-free.

Write out (1) the exact negated implication $A \land \neg B$ (avoiding the $\neg A \lor \dots$ slip), (2) explicit names for the isomorphism $f$, the triangle vertices $c_1, c_2, c_3$ in $H$, and their preimages $b_1, b_2, b_3$ in $G$, and (3) where onto, one-to-one, and edge preservation are each used.

> [!hint]- Skeleton (write this first)
> 1. **Negate $A \to B$ as $A \land \neg B$ (`M1.1`):** "Suppose, for contradiction, that $G$ is triangle-free and $G \cong H$, but $H$ is not triangle-free."
> 2. **Name everything:** let $f : V(G) \to V(H)$ be an isomorphism; let $c_1, c_2, c_3, c_1$ be a 3-cycle in $H$ (with $c_1, c_2, c_3$ distinct); let $b_i = f^{-1}(c_i)$ for $i = 1, 2, 3$.
> 3. **Use all three map properties:** *onto* (preimages $b_1, b_2, b_3$ exist), *one-to-one* ($b_1, b_2, b_3$ are distinct), *edge-preserving* ($b_1 b_2, b_2 b_3, b_3 b_1 \in E(G)$).
> 4. **Close:** name the contradiction with "$G$ is triangle-free" ($\Rightarrow\Leftarrow$).

> [!success]- Solution and rubric
> *Proof.* Suppose, for contradiction, that $G$ is triangle-free and $G \cong H$, but $H$ is **not** triangle-free. Then $H$ contains a 3-cycle $c_1, c_2, c_3, c_1$, where $c_1, c_2, c_3 \in V(H)$ are distinct vertices and $c_1 c_2, c_2 c_3, c_3 c_1 \in E(H)$. Since $G \cong H$, let $f : V(G) \to V(H)$ be an isomorphism.
> - Because $f$ is **onto**, there exist vertices $b_1, b_2, b_3 \in V(G)$ such that $f(b_1) = c_1$, $f(b_2) = c_2$, and $f(b_3) = c_3$.
> - Because $f$ is **one-to-one** and $c_1, c_2, c_3$ are distinct, the preimages $b_1, b_2, b_3$ are pairwise distinct (if $b_i = b_j$, then $c_i = f(b_i) = f(b_j) = c_j$, so $i = j$).
> - Because $f$ is **edge-preserving** in both directions, $c_1 c_2, c_2 c_3, c_3 c_1 \in E(H)$ implies $b_1 b_2, b_2 b_3, b_3 b_1 \in E(G)$.
>
> Therefore $b_1, b_2, b_3, b_1$ is a 3-cycle in $G$, which contradicts the assumption that $G$ is triangle-free. $\Rightarrow\Leftarrow$ Hence $H$ is triangle-free. $\blacksquare$
>
> **Rubric (10 pts, mirrors course 5/10/5 split scaled to 10):** structure 2.5 (correct $A \land \neg B$ opening, not "$G$ has a triangle or $\dots$", plus named contradiction) · idea 5 (pull the named triangle back via $f^{-1}$) · fully correct 2.5 (explicitly citing onto, one-to-one for distinctness, and edge preservation).

### D14. Inequality chains without assuming a substructure is the whole graph
**Skill:** 1 · **Rubric:** non-induction-proof · **Points:** 10 · **Review focus:** inequality-chains-substructure

Let $G = (V, E)$ be a simple graph on $n \ge 1$ vertices with minimum degree $\delta(G)$, and let $S \subseteq V$ be an **independent set** (no two vertices in $S$ are adjacent). Use **proof by contradiction** to show that
$$|S| \le n - \delta(G).$$

Write an explicit inequality chain showing why the final relation is strictly $<$ rather than $\le$, and do not assume $S$ is the whole graph or connected to anything outside $S$.

> [!hint]- Skeleton (write this first)
> 1. **Contradiction opening:** suppose $|S| > n - \delta(G)$.
> 2. **Pick one vertex inside the substructure $S$:** verify $S$ is nonempty (since $\delta(G) \le n - 1$, $n - \delta(G) \ge 1$, so $|S| \ge 2$), and pick any $v \in S$.
> 3. **Degree chain:** every neighbor of $v$ lies in $V \setminus S$, so build the chain from $\deg(v)$ to $\delta(G)$ and identify the single strict step that makes the whole chain strict.
> 4. **Close:** contradict the definition of minimum degree $\delta(G)$.

> [!success]- Solution and rubric
> *Proof.* Suppose, for contradiction, that $|S| > n - \delta(G)$. In a simple graph on $n \ge 1$ vertices, $\delta(G) \le n - 1$, so $n - \delta(G) \ge 1$ and therefore $|S| \ge 2$; in particular, $S$ is nonempty. Pick any vertex $v \in S$.
>
> Because $G$ is simple ($v$ is not adjacent to itself) and $S$ is an independent set ($v$ is adjacent to no other vertex of $S$), every neighbor of $v$ belongs to $V \setminus S$. Therefore
> $$\deg(v) \;\le\; |V \setminus S| \;=\; n - |S| \;<\; n - \big(n - \delta(G)\big) \;=\; \delta(G).$$
> Because the chain contains one strict inequality ($n - |S| < n - (n - \delta(G))$ from $|S| > n - \delta(G)$), the overall relation is strict: $\deg(v) < \delta(G)$. This contradicts the definition of $\delta(G)$ as the minimum degree of $G$. $\Rightarrow\Leftarrow$ Hence $|S| \le n - \delta(G)$. $\blacksquare$
>
> *Review-session check:* notice that we never assume $V \setminus S$ is a clique or that $v$ is adjacent to every vertex outside $S$ — that is why the first step is $\deg(v) \le |V \setminus S|$ (not $=$), and one strict step later in the chain is enough to force $\deg(v) < \delta(G)$.
>
> **Rubric (10 pts, mirrors course 10/10 non-induction split scaled to 10):** proof idea 5 (contradiction opening + counting neighbors of any $v \in S$ inside $V \setminus S$) · fully correct 5 ($S$ nonempty, no self-loop / independent-set definition unpacked, explicit strict inequality chain, named contradiction).

### D15. Direct piecewise proof of BFS shortest-path counts (induction optional)
**Skill:** 3 · **Rubric:** non-induction-proof · **Points:** 10 · **Review focus:** bfs-direct-cases

Let $G$ be a connected unweighted graph and $T$ a BFS tree rooted at $u$. For any vertex $v$, let $k = d(u, v)$ be its BFS level, let $p$ be its parent in $T$ (when $v \ne u$), let $C$ be its cross-edge neighbors, and let $sp(u, v)$ be the number of shortest paths from $u$ to $v$.
- (a) Give a **direct proof (without induction)** that
  $$sp(u, v) = \begin{cases} 1 & \text{if } v = u, \\ sp(u, p) + \sum_{x \in C \cap L_{k-1}} sp(u, x) & \text{if } v \ne u, \end{cases}$$
  where $L_{k-1}$ is the set of vertices on BFS level $k - 1$. Address **both** piecewise cases explicitly, explain why cross edges to levels $k$ and $k + 1$ are excluded, and state why the sum counts every shortest path exactly once.
- (b) Check the formula on the 6-vertex graph on $\{u, a, b, c, d, v\}$ with edges $ua, ub, ab, ac, bc, bd, cv, dv$ by giving the BFS levels from $u$ and $sp(u, x)$ for every vertex.

> [!hint]- Skeleton (write this first)
> Remember the review-session note on L27 slide 15: **induction is optional** when a direct counting argument justifies every case of the piecewise definition.
> - **Case 1 ($v = u$):** explain why there is exactly $1$ shortest path of length $0$.
> - **Case 2 ($v \ne u$, level $k \ge 1$):** characterize the second-to-last vertex $w$ of any shortest $(u, v)$-path; show why $w \in L_{k-1}$; partition those neighbors of $v$ into $\{p\}$ and $C \cap L_{k-1}$; apply the sum rule.
> - **(b):** list $L_0, L_1, L_2, L_3$ and note that same-level cross edge $ab$ does not contribute.

> [!success]- Solution and rubric
> **(a) Direct proof (no induction required).** Recall from [[L18 Graph Traversals]] that a vertex's level in a BFS tree rooted at $u$ equals its distance from $u$, and every edge of $G$ connects vertices whose levels differ by at most $1$. We justify both cases of the piecewise definition:
> - **Case 1 ($v = u$, level $k = 0$):** The shortest distance is $d(u, u) = 0$, and the only path of length $0$ from $u$ to $u$ is the trivial single-vertex path $(u)$. Hence $sp(u, u) = 1$.
> - **Case 2 ($v \ne u$, level $k = d(u, v) \ge 1$):** Every shortest path $P$ from $u$ to $v$ has length $k$, so its penultimate vertex $w$ must be a neighbor of $v$ with $d(u, w) = k - 1$ (if $d(u, w) \le k - 2$, then $P$ could be shortened to length $\le k - 1$, contradicting $d(u, v) = k$; if $d(u, w) \ge k$, then extending a path to $w$ by edge $wv$ gives length $\ge k + 1$, not shortest). Therefore $w$ lies on level $L_{k-1}$, and cross-edge neighbors of $v$ on level $k$ or level $k + 1$ cannot be the penultimate vertex of any shortest path.
>   Because the BFS tree gives $v$ a unique parent $p \in L_{k-1}$ and every other neighbor of $v$ on $L_{k-1}$ is connected to $v$ by a cross edge, the set of neighbors of $v$ on $L_{k-1}$ is the disjoint union $\{p\} \cup (C \cap L_{k-1})$. Every shortest $(u, v)$-path is obtained uniquely by taking a shortest $(u, w)$-path for a unique $w \in \{p\} \cup (C \cap L_{k-1})$ and appending the edge $wv$. By the sum rule,
>   $$sp(u, v) = sp(u, p) + \sum_{x \in C \cap L_{k-1}} sp(u, x). \quad \blacksquare$$
>
> **(b) Concrete check (alphabetical BFS from $u$):**
> - Levels: $L_0 = \{u\}$, $L_1 = \{a, b\}$, $L_2 = \{c, d\}$, $L_3 = \{v\}$.
> - Tree edges: $ua, ub, ac, bd, cv$. Cross edges: $ab$ ($L_1$–$L_1$, ignored), $bc$ ($L_1$–$L_2$, counts for $c$), $dv$ ($L_2$–$L_3$, counts for $v$).
> - Counts: $sp(u, u) = 1$; $sp(u, a) = 1$, $sp(u, b) = 1$ (same-level $ab$ adds $0$); $sp(u, c) = sp(u, a) + sp(u, b) = 2$; $sp(u, d) = sp(u, b) = 1$; $sp(u, v) = sp(u, c) + sp(u, d) = 2 + 1 = \mathbf{3}$ (paths $uacv, ubcv, ubdv$, verified by brute-force script).
>
> **Rubric (10 pts, mirrors course non-induction split):** (a) 7 (explicit base case $v = u$ 1; proving penultimate vertex lies on $L_{k-1}$ and excluding levels $k, k+1$ 3; disjoint partition $\{p\} \cup (C \cap L_{k-1})$ and sum rule 3) · (b) 3 (levels and exact $sp$ counts including ignoring $ab$).

---

## Sources

- CS 810-B Optional Final Exam review session, December 14, 2026 (paraphrased error patterns across all five practice-final questions and the L27 BFS shortest-path proof).
- CS 810-B L27 Final Exam Review slides (slide 2 seven-skill scope, slides 13–26) and the official practice final walkthrough ([[Practice Final Walkthrough]]).
- Rosen, *Discrete Mathematics and Its Applications*, 8th ed., §6.1, §6.3, §6.5 (counting and inclusion-exclusion), §8.2, §8.5 (recurrences), §10.2–10.4 (graphs and isomorphism), §11.4–11.5 (BFS, DFS, MSTs), §13.3–13.4 (DFAs and regular languages).
- Kruskal (1956), on shortest spanning subtrees: https://doi.org/10.1090/S0002-9939-1956-0078686-7
- All numeric, overlapping-substring, MST, BFS, counting and recurrence answers were verified by Python scripts.

## Related

- [[Practice Final Walkthrough]] · [[Practice Final Exam]] · [[L27 Final Exam Review]] · [[Exam Question Bank]]
- [[Proof Techniques Toolkit]] · [[Misconception Catalog]] · [[Notes Sheet Guide]] · [[Final Exam Review Pack]]
- [[Pumping Lemma]] · [[Kruskal's Algorithm]] · [[Prim's Algorithm]] · [[Nonhomogeneous Recurrences]] · [[Graph Isomorphism]] · [[Breadth-First Search]]
