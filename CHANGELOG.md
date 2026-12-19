# Changelog

## Unreleased

- Plugin 1.2.0: Math-Brain chat, a side panel that asks the brain questions without leaving Obsidian. It runs your own Claude Code install (`claude -p`) read-only on the vault with SKILL.md's tutor rules preloaded, keeps one conversation going across turns (`--resume`), streams the answer, and renders it as a note so LaTeX, tables and callouts display properly; vault notes come back as clickable wikilinks. Opens from the ribbon, two commands, Q.E.D. Home and Proof Studio (hints only until an answer is committed; never during a blind sitting). "Save" writes the transcript under `my-work/chats/`. Settings: command, model, brain folder, open-note context. Needs Obsidian on the desktop and Claude Code logged in; the transcript lives in the gitignored `data.json`.
- Plugin 1.1.0: Proof Studio, a write-first practice tab. Answers are typed or done on paper (photo or three-line receipt), committed with a confidence level before the solution unlocks, then self-graded line by line against the course rubric with the first diverging line marked; non-course checklists are labelled brain-authored. Worked examples fade from full solution to skeleton to blank page per skill. Attempts, scans, exam reports and notes-sheet fixes are saved under a gitignored `my-work/` folder.
- Plugin: blind 150-minute sittings for the official practice final and the mock (per-question tabs and lap timers, no answers until Pens Down, graded out of 100); a pausable timer; a 20m/4h/18h/30h spaced review queue; skill readiness from graded attempts only; a final-focus home screen with the skills first; Spot the Flaw; fixes for accidental grading with Cmd+1, credit for merely opening notes, unsaved data on quit, keyboard focus, contrast and narrow panes.
- Vault: Final Exam Micro-Drills (15 drills with skeleton hints, built from the review-session slips); Exam Question Bank Q84-Q87 (BFS, MST ties and exchange, isomorphism; 87 questions now); Practice Final Walkthrough solutions folded so the official paper can be attempted unseen; `_templates/proof-attempt.md` and `_templates/exam-sitting.md` for working without the plugin. Every new answer checked by script.
- Guidance from the December 14 final review session in the Practice Final Walkthrough, L27, Notes Sheet Guide and Exam Intelligence.
- Tests: `tests/qed_home_plugin.test.mjs`, a 27-case Node suite that runs the plugin against the real vault with a stubbed Obsidian API and never writes to disk.
- `scaffold_vault.py` no longer copies `my-work/` into new vaults.
- Vault: L27 Final Exam Review (27 lecture notes now), with the seven skills the final tests, one worked exercise per skill, and brain-authored solutions where the slides leave exercises blank. Practice Final Walkthrough: the official practice final solved question by question, with rubrics, pitfalls and an exam twin each. Practice Final Exam rewritten as a brain-authored mock in the official format (5 × 20 points, 150 minutes, no computability), covering the two skills the official paper skipped. Exam Intelligence, Final Exam Review Pack, Course Map, Study Plan, Notes Sheet Guide and the final-exam gap note updated: the format and scope are now evidence, and only the actual questions remain inferred. L25, L26, Module Quizzes and the Exam Question Bank flag computability as off the final.
- Visuals: three new SVGs (L27 skills map, the practice final's MST with Kruskal's order, the mock final's graph); 89 in all.
- Plugin: a "Final exam skills" panel (per-skill progress, lectures, quiz button); L25-L26 dimmed as not on the final; 150-minute timers for the official and mock finals; empty progress rings no longer show a dot; Continue only remembers study notes; the practice-final default moves from 120 to 150 minutes (old saved settings migrate).
- Theme: Chalkboard, a dark-mode CSS snippet (`.obsidian/snippets/chalkboard.css`) with a colour for each kind of callout, chalk headings, and paper cards behind the SVG infographics. The vault now opens in dark mode.
- Plugin: Q.E.D. Home (`.obsidian/plugins/qed-home`), optional and local only. It adds a home screen with an exam countdown, the 26-lecture proof chain with progress rings per module, Quiz me, a practice-final timer, today's trap, a picture of the day and a study streak. Lecture notes get *got it* / *again* marks on their self-checks. Per-student state lives in a gitignored `data.json`.
- `.obsidian` JSON files now match the format Obsidian writes, so opening the vault no longer leaves the working tree dirty.
- README: added "Who it's for" and "Outputs" lines.

## 1.0.0 - 2026-12-10

- Vault: 26 lecture notes (L01-L26, 8 modules), 70 concept cards, 7 homework walkthroughs plus Homework Hub and Grader Insights, Exam Intelligence, Practice Midterm Walkthrough, an 83-question Exam Question Bank, a 7-question Practice Final Exam, 8 Module Quizzes (62 questions), and 8 study hubs (Course Map with canvas, Proof Techniques Toolkit, Misconception Catalog with 56 traps, Midterm and Final Exam Review Packs, Notes Sheet Guide, Notation and Formula Sheet, Study Plan for the Dec 15 final).
- Visuals: 86 SVG infographics in one design system, 25 animated with SMIL.
- Sources: 76 dated sources in `references/source-ledger.json` and `wiki/sources/research-pack-2026-12-10.md`, all URLs checked on 2026-12-10 (DOIs via Crossref).
- Quality: every counting, recurrence and truth-table answer checked by script; slide and sample-solution errata flagged in the notes; student work anonymized; HW6-HW7 solutions marked unofficial behind hint ladders; 38 domain eval cases.

## 0.1.0 - 2026-12-10

- Initial Discrete Math Foundations Brain scaffold generated by Brainstein 3.0.1.
