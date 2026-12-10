# Discrete Math Foundations Brain Adapter Plan

Status: required before domain-adapted maturity.

## Raw Input Types

- CS 810-B Fall 2026 lecture slides L1 to L26 (plain, .marked in-class worked versions, and .short) supplied by the operator, indexed by filename and never re-hosted publicly
- CS 810-B homework assignments HW1 to HW7 and instructor sample solutions HW1 to HW5
- CS 810-B practice midterm and practice midterm solution, and the midterm review lecture
- The operator's own graded homework submissions (anonymized before use)
- The operator's own cheat sheets

## Required Implementation

- Define one schema per raw input type.
- Build at least one real domain importer or ingestion path.
- Build one domain-specific synthesis module.
- Build one report renderer with source citations.
- Add sanitized fixtures and tests for every supported input type.

## Safety Refusals

- No personally identifying information about the student whose graded work informs the homework notes; that work is anonymized
- No help that completes homework still open for grading (Stevens Graduate Student Code of Academic Integrity); for homework without released solutions (HW6, HW7) give the hint ladder first and mark any solution brain-authored and unofficial
- No theorem or definition without a citation to the lecture and Rosen section
- No re-hosting of lecture slides, homework PDFs or textbook text in public output; paraphrase and short quotes only
- No credentials, tokens, cookies, or private data in repo artifacts

## Completion Gate

This plan is complete only when domain-specific importer, synthesis, report,
fixtures, and tests replace the generic scaffold.
