# Safety Gates

V1 is read-only and advisory unless a future release explicitly adds approved,
reversible mutation.

## Refusal Rules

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

## Release-Blocking Gates

- Current trustworthy sources are missing.
- Raw source provenance is missing.
- Deliverables contain unsupported claims.
- Credentials or private client data are present.
- A mutation path exists without approval and rollback.
