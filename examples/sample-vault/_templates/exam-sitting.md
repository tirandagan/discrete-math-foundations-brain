---
type: "exam-sitting"
title: "{{title}}"
paper: "Practice Final Walkthrough"
date: "2026-05-16"
time_limit_minutes: 150
total_score: 0
max_score: 100
status: "in-progress"
---

# {{title}}

**Blind 150-minute exam sitting (5 × 20 points = 100 points).**
*Cover rules:* closed book, no calculators or phones, one double-sided page of prepared notes ([[Notes Sheet Guide]]), **"you must justify all answers"**. Keep all solution folds closed until **Pens Down**.

- **Paper:** [[Practice Final Walkthrough]] (official) or [[Practice Final Exam]] (brain-authored mock)
- **Start time:** `HH:MM` · **Pens-down deadline (+150 min):** `HH:MM`

---

## Suggested 150-minute pacing plan

Bank the two mechanical questions first, then spend the saved time writing clean proof skeletons and full justifications:

| Order | Question | Target time | Key banking rule |
|---|---|---|---|
| 1 | **Q3** Recurrence general form (20) | 15–20 min | Drop $F(n)$, flip signs in char eq, copy $s^n$ verbatim, full same-degree poly, check $n^m$ shift; stop at general form if asked |
| 2 | **Q2** MST / Graph algorithm (20) | 20–25 min | Check **every** Kruskal edge for a cycle; Prim scans **every** vertex in $T$; stop at $n - 1$ edges and write acceptance order + total weight |
| 3 | **Q1** Regular / Pumping lemma (20) | 30–35 min | Write 4-quantifier skeleton first ($\forall p, \exists w, \forall xyz, \exists i$); border string $w$; check forced pump direction + overlapping count |
| 4 | **Q4** Isomorphism / Graph contradiction (20) | 30–35 min | Negate $A \to B$ as $A \land \neg B$; draw & name $f, c_1\dots c_k, b_1\dots b_k$; cite onto, one-to-one, edge-preserving |
| 5 | **Q5** Graph bound / Counting (20) | 30–35 min | Keep strict vs. non-strict chains exact; do not assume substructure = whole graph; check $\operatorname{lcm}$ & complement vs. `M7.3` |
| Buffer | Audit & structure check | 15 min | Verify every proof opens with the exact assumption and closes by naming the contradiction / conclusion |

---

## Per-question lap log & work area (keep solutions folded!)

### Q1 (20 pts)
- **Start / Stop / Minutes:** `___ – ___ (___ min)` · **Pre-reveal confidence:** `guessing / shaky / solid`
- **Paper scan or typed summary:**
  - *Method / skeleton:*
  - *Key witness / formula:*
  - *Final conclusion:*

### Q2 (20 pts)
- **Start / Stop / Minutes:** `___ – ___ (___ min)` · **Pre-reveal confidence:** `guessing / shaky / solid`
- **Paper scan or typed summary:**
  - *Algorithm / acceptance order:*
  - *Rejected edges (cycles named):*
  - *Final count & weight:*

### Q3 (20 pts)
- **Start / Stop / Minutes:** `___ – ___ (___ min)` · **Pre-reveal confidence:** `guessing / shaky / solid`
- **Paper scan or typed summary:**
  - *Characteristic equation & roots:*
  - *Homogeneous $h_n$:*
  - *Nonhomogeneous $p_n$ (degree, $s$, multiplicity $m$):*

### Q4 (20 pts)
- **Start / Stop / Minutes:** `___ – ___ (___ min)` · **Pre-reveal confidence:** `guessing / shaky / solid`
- **Paper scan or typed summary:**
  - *Negated implication ($A \land \neg B$):*
  - *Named objects ($f, c_i, b_i$):*
  - *Properties used & contradiction:*

### Q5 (20 pts)
- **Start / Stop / Minutes:** `___ – ___ (___ min)` · **Pre-reveal confidence:** `guessing / shaky / solid`
- **Paper scan or typed summary:**
  - *Method / rule:*
  - *Key bound / chain / formula:*
  - *Final answer / contradiction:*

---

## Pens Down — 100-point rubric scorecard

*Grade Q1 → Q5 honestly after stopping the clock. Course-published splits are marked `(course)`; invented checklists for 20-point unsplit questions are marked `(brain-authored)`.*

| Q | Skill | Rubric basis | Structure / Setup | Idea / Middle | Fully correct / Finish | Score | First diverging step & trap ID |
|---|---|---|---|---|---|---|---|
| Q1 | 7 | Pumping / DFA `(brain-authored 6/7/7)` | `/ 6` | `/ 7` | `/ 7` | `/ 20` | |
| Q2 | 4 (or 3) | Algorithm `(brain-authored 10/5/5)` | `/ 10` | `/ 5` | `/ 5` | `/ 20` | |
| Q3 | 6 | Recurrence `(course 5/10/5)` | `/ 5` | `/ 10` | `/ 5` | `/ 20` | |
| Q4 | 2 | Contradiction graph `(course 5/10/5)` | `/ 5` | `/ 10` | `/ 5` | `/ 20` | |
| Q5 | 1 (or 5) | Non-induction `(course 10/10)` or Counting `(brain-authored)` | `/ 10` | — | `/ 10` | `/ 20` | |
| **Total** | | | | | | **`/ 100`** | |

---

## Post-exam routing

| Score band | Diagnosis | Immediate next action |
|---|---|---|
| **85–100** | Exam-ready core; keep sharp | Do 1–2 timed 10-point drills from [[Final Exam Micro-Drills]] on any remaining slip, then update your double-sided sheet |
| **65–84** | Solid method, 1–2 leaky skills | Re-drill every question scoring `< 16/20` in [[Final Exam Micro-Drills]] and [[Exam Question Bank]] (`Q45`–`Q78`, `Q84`–`Q87`), and log the exact trap from [[Misconception Catalog]] |
| **Below 65** | Proof skeletons not automatic yet | Rebuild the 4 opening skeletons from [[Proof Techniques Toolkit]] on blank paper, then re-sit the missed questions from scratch after 4+ hours |

### Notes-sheet patches from this sitting (copy to [[Notes Sheet Guide]])
- Skill ___ :
- Skill ___ :
- Skill ___ :

## Related

- [[Practice Final Walkthrough]] · [[Practice Final Exam]] · [[Final Exam Micro-Drills]] · [[Exam Question Bank]]
- [[L27 Final Exam Review]] · [[Proof Techniques Toolkit]] · [[Misconception Catalog]] · [[Notes Sheet Guide]] · [[Grader Insights]]
