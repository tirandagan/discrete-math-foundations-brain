---
type: "meta"
title: "CONVENTIONS"
domain: "Logic, proofs and foundational discrete mathematics at the graduate bridge-course level, following Stevens CS 810-B Logic, Proofs, and Foundational Math (Fall 2026, instructor William Hendrix) with Kenneth Rosen's Discrete Mathematics and Its Applications (8th edition) as the reference text: propositional logic, truth tables, equivalences and De Morgan's laws; predicate calculus, nested quantifiers and logical inference; direct proofs, proof by example, divisibility and the Division Algorithm; indirect proofs (contrapositive, contradiction, cases, if-and-only-if); sets, set-builder notation, subsets, closure, power sets; functions, one-to-one, onto, bijections and cardinality; mathematical induction and strong induction; relations and equivalence relations; graph theory, subgraphs, complement graphs, isomorphism, trees, spanning trees, minimum spanning trees (Kruskal, Prim) and traversals (BFS, DFS); combinatorics (counting trees, product and sum rules, permutations, combinations, inclusion-exclusion); recurrences and linear recurrences with constant coefficients (homogeneous and nonhomogeneous); deterministic finite automata, regular languages, the pumping lemma; countability, diagonalization, computability and problem reductions; taught through story-driven notes, SVG infographics, worked homework solutions, exam-pattern analysis and study guides"
status: "evergreen"
created: "2026-05-16"
updated: "2026-05-16"
tags:
  - "domain/logic-proofs-and-foundational-discrete-mathematics-at-the-gradua"
  - "type/meta"
  - "confidence/practitioner"
confidence: "practitioner"
related:
  - "[[Start Here]]"
  - "[[Index]]"
  - "[[Dashboard]]"
  - "[[Tag Taxonomy]]"
  - "[[Source Intake Workflow]]"
  - "[[Claim Verification Flow]]"
  - "[[Corpus Scope Policy]]"
  - "[[Memory Governance Policy]]"
source_urls: []
---

# Conventions

This is the master vault operating contract. Agent harness files summarize it, but this note owns note shape, frontmatter, tags, confidence, and release hygiene.

## Layers

- `.raw/` stores immutable source material with sha256 provenance in `.raw/.manifest.json`.
- `wiki/` stores curated notes, hubs, flows, concepts, questions, gaps, experiments, deliverables, and reports.
- `references/` stores source ledgers, adapter manifests, claim ledgers, canon, and release evidence.
- `agents/` stores grounded operating roles.

## Frontmatter Contract

Use flat YAML. Required fields for wiki notes: type, title, domain, status, created, updated, tags, confidence, related, and source_urls. Use ISO dates after client vault creation. Keep titles unique across the vault.

Tags are quoted YAML list items written without the leading `#` (`"type/concept"`, not `"#type/concept"`). Each note has exactly one domain tag, one type tag, and one confidence tag. In search and graph queries they read as:

- `#domain/logic-proofs-and-foundational-discrete-mathematics-at-the-gradua`
- `#type/<type>`
- `#confidence/evidence-based`, `#confidence/practitioner`, `#confidence/contested`, or `#confidence/folklore`

See [[Tag Taxonomy]] before adding a new tag family or graph color.

## Body Contract

Start with an answer-first summary. Then include sources, related links, confidence, caveats, and next action where relevant. Deliverables and reports must cite a wiki source note, `.raw/` path, or sha256.

## Confidence Contract

Confidence policy: evidence-based | practitioner | contested | folklore. Every claim uses exactly one lowercase confidence value and matching `#confidence/<level>` tag. Ledger confidence maps high -> evidence-based, med -> practitioner, and low -> contested. SINGLE-SOURCE rows stay visibly marked in `references/claim-ledger.md`.

## Quote And Paraphrase Contract

Prefer paraphrase with a source URL or source note. When exact words matter, use a short attributed quote, keep it visibly sourced, and do not copy long passages into wiki notes.

## Link Contract

Prefer resolving wikilinks to wiki notes. Use plain markdown links or code paths for reference files when a vault linter cannot resolve them.

## Publish Contract

Public publishing follows `PUBLISHING_NOTICE.md`, the `site/` sanitizer, and public exclusions. `.raw/` is never public.

## Related

- [[Start Here]]
- [[Index]]
- [[Dashboard]]
- [[Tag Taxonomy]]
- [[Source Intake Workflow]]
- [[Claim Verification Flow]]
- [[Corpus Scope Policy]]
- [[Memory Governance Policy]]
