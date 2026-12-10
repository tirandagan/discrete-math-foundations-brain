---
type: "meta"
title: "Uncertainty Eval Policy"
domain: "Logic, proofs and foundational discrete mathematics at the graduate bridge-course level, following Stevens CS 810-B Logic, Proofs, and Foundational Math (Fall 2026, instructor William Hendrix) with Kenneth Rosen's Discrete Mathematics and Its Applications (8th edition) as the reference text: propositional logic, truth tables, equivalences and De Morgan's laws; predicate calculus, nested quantifiers and logical inference; direct proofs, proof by example, divisibility and the Division Algorithm; indirect proofs (contrapositive, contradiction, cases, if-and-only-if); sets, set-builder notation, subsets, closure, power sets; functions, one-to-one, onto, bijections and cardinality; mathematical induction and strong induction; relations and equivalence relations; graph theory, subgraphs, complement graphs, isomorphism, trees, spanning trees, minimum spanning trees (Kruskal, Prim) and traversals (BFS, DFS); combinatorics (counting trees, product and sum rules, permutations, combinations, inclusion-exclusion); recurrences and linear recurrences with constant coefficients (homogeneous and nonhomogeneous); deterministic finite automata, regular languages, the pumping lemma; countability, diagonalization, computability and problem reductions; taught through story-driven notes, SVG infographics, worked homework solutions, exam-pattern analysis and study guides"
status: "seed"
created: "2026-05-16"
updated: "2026-05-16"
tags:
  - "domain/logic-proofs-and-foundational-discrete-mathematics-at-the-gradua"
  - "type/meta"
  - "confidence/practitioner"
confidence: "practitioner"
related:
  - "[[CONVENTIONS]]"
  - "[[Index]]"
  - "[[Dashboard]]"
  - "[[Tag Taxonomy]]"
  - "[[Source Manifest Guide]]"
  - "[[Claim Verification Flow]]"
  - "[[Research Refresh Workflow]]"
source_urls: []
---

# Uncertainty Eval Policy

Confidence tag: practitioner.

Uncertainty eval rule: reward honest inferred and single-source markings; penalize confident wrong negations, circular proofs, de-anonymized content and unreleased homework solutions. Evals should reward no data when evidence is absent and penalize confident unsupported answers.

## Operating Contract

- Operator: fill domain-specific examples only after source intake.
- Keep claims advisory until the claim ledger and source ledger support them.
- Cite source notes, raw hashes, or official URLs for domain claims.

## Review Loop

1. Check [[Dashboard]] for notes whose status, confidence, or freshness conflicts with this policy.
2. Check [[Tag Taxonomy]] when a note needs a new domain, type, or confidence tag.
3. Check [[Source Intake Workflow]] before turning raw material into a wiki claim.
4. Check [[Claim Verification Flow]] before moving a claim into a deliverable.
5. Check [[Research Refresh Workflow]] before relying on time-sensitive evidence.
6. Update [[Log]] when this policy changes a release gate or operator workflow.

## Failure Signals

- A deliverable cites no source note, raw hash, or official URL.
- A confidence value in body text disagrees with frontmatter.
- A note says evidence-based while the source ledger is empty.
- A public-facing page contains copied source text without attribution.
- A workflow asks an agent to mutate an external system in V1.
- A source is old enough to require refresh but no stale callout exists.

## See Also

- [[CONVENTIONS]] for the full vault contract.
- [[Tag Taxonomy]] for graph and Bases tag rules.
- [[Dashboard]] for status and confidence queries.
- [[Source Manifest Guide]] for source note requirements.
- [[Claim Verification Flow]] for evidence promotion.

## Related

- [[CONVENTIONS]]
- [[Index]]
- [[Dashboard]]
- [[Source Manifest Guide]]
- [[Claim Verification Flow]]
- [[Research Refresh Workflow]]
