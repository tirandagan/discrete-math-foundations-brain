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
- **Exam anticipation.** [Exam Intelligence](assets/template-brain/wiki/exams/Exam%20Intelligence.md) documents the four-question midterm format (formal logic, a non-induction proof, an induction proof, a set/function/relation question). It counts which question archetypes recur across the homework and the practice midterm. That analysis drives an [87-question bank](assets/template-brain/wiki/exams/Exam%20Question%20Bank.md), [15 micro-drills](assets/template-brain/wiki/exams/Final%20Exam%20Micro-Drills.md) built from the slips students made in the final review session, and a [practice final](assets/template-brain/wiki/exams/Practice%20Final%20Exam.md).
- **Errata.** Slide and solution typos found while building it are flagged and corrected in the notes, never copied.
- **Honest limits.** The final's format and scope come from the official practice final and the L27 review slides (5 questions × 20 points, 150 minutes, seven listed skills, no computability). The actual questions are not public, so every prediction about them is labeled "Inferred from course patterns".

## What's inside

| Folder | What it holds |
|---|---|
| `wiki/lectures/` | L01 to L27 (L27 is the final-exam review): hook, at-a-glance box with Rosen sections, the story behind the idea, infographics, definitions and theorems with worked examples, how it is tested, common mistakes, a foldable self-check (175 questions in total) |
| `wiki/concepts/` | 70 concept cards: definition, intuition, picture, worked example, non-example, proof template, traps |
| `wiki/homework/` | HW1 to HW7 walkthroughs, Homework Hub, Grader Insights. HW1 to HW5 follow the released sample solutions in our own words. HW6 and HW7 (no released solutions) give a hint ladder first, then a folded solution marked unofficial. Answers to counting problems were checked by brute force. |
| `wiki/exams/` | Exam Intelligence, Practice Midterm Walkthrough, Practice Final Walkthrough (the official paper, with every solution folded so you can attempt it first), Exam Question Bank (87 questions; Q84-Q87 cover BFS, MST ties and isomorphism), Final Exam Micro-Drills (15 short drills with skeleton hints), Practice Final Exam (a brain-authored mock in the official format), Module Quizzes |
| `wiki/study/` | Course Map, Proof Techniques Toolkit, Misconception Catalog (56 traps), Midterm and Final Exam Review Packs, Notes Sheet Guide (your one double-sided page), Notation and Formula Sheet, Study Plan |
| `_attachments/infographics/` | 89 SVGs: quantifier game boards, Venn atlases, induction dominoes, Kruskal and Prim step-throughs, BFS vs DFS, stars and bars, recurrence ladders, DFA traces, Cantor's diagonal, and more |
| `assets/notes-sheet/` (repository, not the vault) | A printable one-page, double-sided notes sheet for the final: templates in the instructor's phrasing on the left, abbreviated examples on the right, color and icon cross-references. `./build.sh` renders `Final Notes Sheet.pdf`; edit `index.html` and rebuild |

Student work referenced in the HW1 and HW2 walkthroughs is anonymized.

## Quick start

### Obsidian

1. Open Obsidian, choose **Open folder as vault**, and pick the `assets/template-brain` folder (not the repository root).
2. Open [Start Here](assets/template-brain/wiki/meta/Start%20Here.md), then the [Course Map](assets/template-brain/wiki/study/Course%20Map.md).

The vault opens in the **Chalkboard** dark theme, a CSS snippet with nothing to install. It also ships an optional plugin, **Q.E.D. Home**. Obsidian asks before it runs community plugins; choose **Trust author and enable plugins** to turn it on, or skip it and the vault works the same without it. When it is on, Obsidian opens on a home screen built for the last days before the final:

- **The seven final-exam skills from L27 come first.** Each shows a readiness level (untested, shaky, patchy, exam-ready) computed only from graded attempts, never from reading, plus its lectures and buttons to prove or quiz.
- **Proof Studio.** Pick a question and write your answer first: typed, with a strip of math symbols, or on real paper and then attached as a photo or summarised in three lines. You choose a confidence level and commit, and only then does the solution unlock. You grade yourself line by line against the course rubric (proof structure, proof idea, fully correct; or characteristic equation, homogeneous, nonhomogeneous) and mark the first line where you went wrong. Checklists that are not from the course are labelled "brain-authored". Each skill fades from a worked example to a skeleton (written in the order the instructor grades) to a blank page.
- **Blind practice sittings.** The official practice final and the mock run as 150-minute sittings with a tab and lap timer per question; no answer is visible until you press Pens Down, then you grade the paper out of 100.
- **A spaced review queue** brings back anything you missed (20 minutes, 4 hours, 18 hours, 30 hours), with a count in the status bar.
- **Math-Brain review.** After you commit an answer in Proof Studio (skeleton or blank page, typed or on paper), type an answer in a quiz before revealing it, or type under any of the 15 micro-drills in the Final Exam Micro-Drills note, **Get Math-Brain feedback** has Claude Code grade your lines against the same rubric. It reads Grader Insights, the Proof Techniques Toolkit and the question's source note first, marks each rubric item earned or not with a comment that cites your line numbers, names the first diverging line and the fixes, and suggests a score that is recomputed from the course split (never invented), so two identical answers get the same mark. Your own checklist stays the grade of record; **Apply to checklist** copies the suggestion in, and the review is saved with the attempt. Grading is fast by default: one step on a fast model from the rubric, the reference solution and the course's grading conventions, about six seconds; a Thorough setting reads the course notes first.
- **Math-Brain chat.** A side panel where you ask the brain questions and keep the conversation going. It runs your own [Claude Code](https://claude.com/claude-code) install on the vault, read-only, with this brain's tutor rules preloaded, so answers cite the notes (as clickable links) and come out as rendered math instead of raw `$\LaTeX$`, and pictures (a graph, a BFS tree, a DFA) arrive as real drawings, either a vault infographic or an SVG the model draws, never ASCII art; click one to open it full-screen and zoom. You can show it a picture too: paste a screenshot or a photo of your work into the box (or drop it there) and it goes along with your words; pictures you send are kept under `my-work/chats/pictures/`. Note links in an answer, and the lecture chips on Q.E.D. Home, open as a reading card: the content in one clean column, with the note's metadata and table of contents in an Info drawer, and Back/Forward as you follow links. Ask from the ribbon, from Q.E.D. Home, from a note ("Ask Math-Brain about this note"), or from Proof Studio, where it gives hints only until you commit an answer. Needs Obsidian on the desktop and [Claude Code](https://docs.claude.com/en/docs/claude-code/setup) installed and signed in; each answer uses your own Claude plan. If either is missing, the panel shows a setup card with the exact commands to run and a Check again button (also: the command **Check Math-Brain setup**). "Save" keeps a transcript under `my-work/chats/`.
- The exam countdown (set your own sitting with the ✎ button), a "Spot the Flaw" card from the Misconception Catalog, **Quiz me**, and the 27-lecture proof chain in a drawer; lectures that are not on the final are dimmed.

Each lecture's self-check gets **Solid** and **Again** buttons once you have opened it. Progress lives in the plugin's own `data.json`; your attempts, scanned pages, exam reports and notes-sheet fixes are saved as ordinary notes in a `my-work/` folder. Git ignores both, and the course notes are never changed. Without the plugin, `_templates/proof-attempt.md` and `_templates/exam-sitting.md` give the same workflow on paper.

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
