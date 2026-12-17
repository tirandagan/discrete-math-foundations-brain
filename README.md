# Discrete Math Foundations Brain

<p align="center">
  <img src="assets/cover.png" alt="Discrete Math Foundations Brain: logic, proofs, graphs and counting. Every lecture, every homework, exam-ready." width="100%"/>
</p>

**A study partner for Stevens CS 810-B *Logic, Proofs, and Foundational Math*, for you and your AI agent.** Open it in Obsidian to read each lecture as a short story with illustrations, then test yourself. Or ask Claude about it and get answers grounded in the same notes: explanations, quizzes, proof checks graded with the instructor's rubric, and exam practice written in the style of the course's own questions.

It follows the Fall 2026 course (instructor William Hendrix) lecture by lecture, from propositional logic to the halting problem. The reference text is Kenneth Rosen's *Discrete Mathematics and Its Applications* (8th edition).

**Who it's for.** The intended buyer is a Stevens graduate student taking CS 810-B, or a similar discrete-math bridge course, who wants to review each lecture, see how homework problems are solved and graded, anticipate quiz and exam questions, and prepare for the midterm and final exam.

**Outputs.** Lecture explanations, one-question-at-a-time quizzes graded with the instructor's rubric, proof checks, homework walkthroughs (hint ladders first for unreleased sets), exam practice in the course's question style, and a plan for your one-page notes sheet.

> **Status:** maturity `market-ready`; the Brainstein audit scores it 100 (SSS+) with all 38 domain evals passing. 27 lecture notes, 70 concept cards, 7 homework walkthroughs, the official practice final worked in full, 89 SVG infographics (25 animated), 76 dated sources. It is an unofficial study aid, not affiliated with Stevens or the instructor.

## Why this is different from asking a chatbot

A general chatbot answers from whatever it absorbed about "discrete math". This brain reads notes built from *this* course before it answers:

- **Same notation, same conventions.** Definitions, precedence rules and proof phrasing follow the lecture slides, including the worked exercises from the in-class "marked" decks. The pumping lemma, for example, is stated exactly as L24 states it.
- **Grading literacy.** Every homework problem shows what earns the "proof idea" points and what earns the "fully correct" points. [Grader Insights](assets/template-brain/wiki/homework/Grader%20Insights.md) collects the structure the sample solutions use.
- **Exam anticipation.** [Exam Intelligence](assets/template-brain/wiki/exams/Exam%20Intelligence.md) documents the four-question midterm format (formal logic, a non-induction proof, an induction proof, a set/function/relation question). It counts which question archetypes recur across the homework and the practice midterm. That analysis drives an [83-question bank](assets/template-brain/wiki/exams/Exam%20Question%20Bank.md) and a [practice final](assets/template-brain/wiki/exams/Practice%20Final%20Exam.md).
- **Errata.** Slide and solution typos found while building it are flagged and corrected in the notes, never copied.
- **Honest limits.** The final's format and scope come from the official practice final and the L27 review slides (5 questions × 20 points, 150 minutes, seven listed skills, no computability). The actual questions are not public, so every prediction about them is labeled "Inferred from course patterns".

## What's inside

| Folder | What it holds |
|---|---|
| `wiki/lectures/` | L01 to L27 (L27 is the final-exam review): hook, at-a-glance box with Rosen sections, the story behind the idea, infographics, definitions and theorems with worked examples, how it is tested, common mistakes, a foldable self-check (175 questions in total) |
| `wiki/concepts/` | 70 concept cards: definition, intuition, picture, worked example, non-example, proof template, traps |
| `wiki/homework/` | HW1 to HW7 walkthroughs, Homework Hub, Grader Insights. HW1 to HW5 follow the released sample solutions in our own words. HW6 and HW7 (no released solutions) give a hint ladder first, then a folded solution marked unofficial. Answers to counting problems were checked by brute force. |
| `wiki/exams/` | Exam Intelligence, Practice Midterm Walkthrough, Practice Final Walkthrough (the official paper, solved), Exam Question Bank, Practice Final Exam (a brain-authored mock in the official format), Module Quizzes |
| `wiki/study/` | Course Map, Proof Techniques Toolkit, Misconception Catalog (56 traps), Midterm and Final Exam Review Packs, Notes Sheet Guide (your one double-sided page), Notation and Formula Sheet, Study Plan |
| `_attachments/infographics/` | 89 SVGs: quantifier game boards, Venn atlases, induction dominoes, Kruskal and Prim step-throughs, BFS vs DFS, stars and bars, recurrence ladders, DFA traces, Cantor's diagonal, and more |

Student work referenced in the HW1 and HW2 walkthroughs is anonymized.

## Quick start

### Obsidian

1. Open Obsidian, choose **Open folder as vault**, and pick the `assets/template-brain` folder (not the repository root).
2. Open [Start Here](assets/template-brain/wiki/meta/Start%20Here.md), then the [Course Map](assets/template-brain/wiki/study/Course%20Map.md).

The vault opens in the **Chalkboard** dark theme, a CSS snippet with nothing to install. It also ships an optional plugin, **Q.E.D. Home**. Obsidian asks before it runs community plugins; choose **Trust author and enable plugins** to turn it on, or skip it and the vault works the same without it. When it is on, Obsidian opens on a home screen with:

- a countdown to the final exam (change the date in **Settings → Q.E.D. Home** if yours differs)
- the proof chain: all 27 lectures as stations grouped by module, with a progress ring per module; lectures that are not on the final are dimmed
- the final-exam skills from L27, each with its lectures, a progress bar and its own quiz button
- **Quiz me**: a random self-check, weighted toward the ones you have not got yet, with the answer hidden until you reveal it
- 150-minute timers for the official practice final and the mock, today's trap from the Misconception Catalog, a picture of the day and a four-week study streak

Each lecture's self-check questions get a small **mark** button: click it to cycle through *got it*, *again* and unmarked. Progress is stored in the plugin's own `data.json`, which git ignores; your notes are never changed.

### Claude Code (recommended)

Run these inside Claude Code:

```text
/plugin marketplace add tirandagan/discrete-math-foundations-brain
/plugin install discrete-math-foundations-brain@tirandagan-discrete-math-foundations-brain
```

Then run `/reload-plugins` or restart Claude Code. You can also just open Claude Code inside a clone of this repository; it picks up the brain's instructions on its own.

### Other agents

```bash
./install.sh --target codex      # or: gemini, claude, all
```

## Example prompts

- "Give me a question like practice-midterm Q1 (if a | b+1 then a | b²−1) with new numbers, then grade my proof out of 20: 10 for proof idea, 10 for fully correct."
- "Negate ∀x ∃y ∀z (P(x,y) → Q(y,z)) and simplify so every ¬ applies to a single predicate."
- "Show ∃x R(x,x) follows from these premises with numbered inference lines; check my existential instantiation."
- "Write an induction proof that 7ⁿ − 1 is divisible by 6 and tell me where I'd lose structure points."
- "Is f(x) = 3x + 1 on ℤ one-to-one? Onto? Prove both the way HW4 does."
- "Prove that if G is not connected, its complement is connected."
- "Solve aₙ = 5aₙ₋₁ − 6aₙ₋₂ + 2ⁿ, then verify the answer by induction."
- "Use the pumping lemma to show {0ⁿ1ⁿ} is not regular, and write 'not regular' in formal logic like practice-midterm Q3."
- "Quiz me on Module 6, one question at a time."
- "Make me a study plan for the final and a layout for my one page of notes."

## How it was built

Scaffolded with [Brainstein](https://github.com/AI-Marketing-Hub/Brainstein) 3.0.1 as a `knowledge` brain. Course materials were read locally and never committed. Seven writing agents built the vault module by module; each one checked its SVGs, links and math. A source ledger in `references/source-ledger.json` and a research pack in `assets/template-brain/wiki/sources/` record every public source with its retrieval date.

```bash
python3 scripts/lint_vault.py --vault assets/template-brain
brainstein eval . --json
brainstein audit-brain . --json
```

## Boundaries

- Advisory and read-only. It never submits anything anywhere.
- It does not re-host lecture slides, homework PDFs or textbook text. Explanations and solutions are written in our own words.
- Under the Stevens Graduate Student Code of Academic Integrity, it will not help complete homework that is still open for grading. It gives hints and reviews your own attempt instead.

## License

Apache-2.0 for the original content and code. See [LICENSE](LICENSE) and [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
