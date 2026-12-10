# Product Boundaries

Discrete Math Foundations Brain is an advisory, read-only Obsidian brain for Logic, proofs and foundational discrete mathematics at the graduate bridge-course level, following Stevens CS 810-B Logic, Proofs, and Foundational Math (Fall 2026, instructor William Hendrix) with Kenneth Rosen's Discrete Mathematics and Its Applications (8th edition) as the reference text: propositional logic, truth tables, equivalences and De Morgan's laws; predicate calculus, nested quantifiers and logical inference; direct proofs, proof by example, divisibility and the Division Algorithm; indirect proofs (contrapositive, contradiction, cases, if-and-only-if); sets, set-builder notation, subsets, closure, power sets; functions, one-to-one, onto, bijections and cardinality; mathematical induction and strong induction; relations and equivalence relations; graph theory, subgraphs, complement graphs, isomorphism, trees, spanning trees, minimum spanning trees (Kruskal, Prim) and traversals (BFS, DFS); combinatorics (counting trees, product and sum rules, permutations, combinations, inclusion-exclusion); recurrences and linear recurrences with constant coefficients (homogeneous and nonhomogeneous); deterministic finite automata, regular languages, the pumping lemma; countability, diagonalization, computability and problem reductions; taught through story-driven notes, SVG infographics, worked homework solutions, exam-pattern analysis and study guides.

## It Does

- Preserve raw sources under `.raw/`.
- Synthesize source-cited notes and deliverables.
- Maintain action queues, reports, and next actions.
- Keep decisions auditable through source links and rollback notes.
- Gate maturity through `references/source-ledger.json`,
  `references/adapter-manifest.json`, and `scripts/audit_brain.py`.

## It Does Not

- No personally identifying information about the student whose graded work informs the homework notes; that work is anonymized
- No help that completes homework still open for grading (Stevens Graduate Student Code of Academic Integrity); for homework without released solutions (HW6, HW7) give the hint ladder first and mark any solution brain-authored and unofficial
- No theorem or definition without a citation to the lecture and Rosen section
- No re-hosting of lecture slides, homework PDFs or textbook text in public output; paraphrase and short quotes only
- No credentials, tokens, cookies, or private data in repo artifacts

## Safety Risks

- Academic-integrity drift on unreleased homework
- Quantifier order or negation taught incorrectly
- Leaking the student's identity from graded work
- Notation drift from the lecture conventions the exam is graded against
- Generated reports leaking local filesystem paths

## Maturity Boundary

This repo starts as `scaffolded`. Market-ready quality requires current
research, domain adapters, deterministic demo verification, source citations,
Obsidian graph hygiene, and release scans. The audit score is capped below 90
until those stages are complete.
