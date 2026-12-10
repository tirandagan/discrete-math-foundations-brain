---
type: "flow"
title: "Claim Verification Flow"
domain: "Logic, proofs and foundational discrete mathematics at the graduate bridge-course level, following Stevens CS 810-B Logic, Proofs, and Foundational Math (Fall 2026, instructor William Hendrix) with Kenneth Rosen's Discrete Mathematics and Its Applications (8th edition) as the reference text: propositional logic, truth tables, equivalences and De Morgan's laws; predicate calculus, nested quantifiers and logical inference; direct proofs, proof by example, divisibility and the Division Algorithm; indirect proofs (contrapositive, contradiction, cases, if-and-only-if); sets, set-builder notation, subsets, closure, power sets; functions, one-to-one, onto, bijections and cardinality; mathematical induction and strong induction; relations and equivalence relations; graph theory, subgraphs, complement graphs, isomorphism, trees, spanning trees, minimum spanning trees (Kruskal, Prim) and traversals (BFS, DFS); combinatorics (counting trees, product and sum rules, permutations, combinations, inclusion-exclusion); recurrences and linear recurrences with constant coefficients (homogeneous and nonhomogeneous); deterministic finite automata, regular languages, the pumping lemma; countability, diagonalization, computability and problem reductions; taught through story-driven notes, SVG infographics, worked homework solutions, exam-pattern analysis and study guides"
status: "seed"
created: "2026-05-16"
updated: "2026-05-16"
tags:
  - "domain/logic-proofs-and-foundational-discrete-mathematics-at-the-gradua"
  - "type/flow"
  - "confidence/practitioner"
confidence: "practitioner"
related:
  - "[[Index]]"
  - "[[Dashboard]]"
  - "[[Source Intake Workflow]]"
  - "[[Best Practices Kernel]]"
source_urls: []
---

# Claim Verification Flow

Confidence tag: practitioner.

## Trigger

A note, deliverable, report, or answer contains a claim that could affect a decision.

## Prerequisites

- Read [[CONVENTIONS]].
- Read [[Hot]], [[Index]], and the relevant folder hub.
- Confirm `.raw/` remains immutable.
- Confirm the task is advisory and read-only under advisory-read-only-v1.

## Steps

1. Gather context from wiki notes and source ledgers.
2. Name the claim, change, or decision being handled.
3. Check source coverage and confidence tags.
4. Record gaps in [[wiki/gaps/_index|Gaps Hub]] or questions in [[wiki/questions/_index|Questions Hub]].
5. Produce the smallest useful output.
6. Verify the output against source notes, raw hashes, or official URLs.
7. Update [[Log]] and [[Hot]] when the run changes vault state.

## Outputs

- A sourced note, claim-ledger row, deliverable update, or next-action record.
- Confidence tags attached to every claim.
- Clear no data wording when evidence is missing.

## Gates

- No unsupported domain claim.
- No public release without `PUBLISHING_NOTICE.md` review.
- No external mutation without explicit approval and rollback.
- No deliverable or report without a source citation.

## Failure Modes

- Source is stale or absent: say no data and open a question note.
- Claim has only one source: keep SINGLE-SOURCE visible.
- Evidence conflicts: tag contested and keep both sides visible.
- Context is polluted: update [[Hot]] and [[Log]] and restart in a clean session.

## Sources

- [[CONVENTIONS]]
- [[Source Intake Workflow]]
- [[Research Refresh Workflow]]
- [[Best Practices Kernel]]

## Rollback

Revert confidence changes and claim-ledger edits in local git if verification was wrong.

## Related

- [[Index]]
- [[Dashboard]]
- [[Source Intake Workflow]]
- [[Best Practices Kernel]]
