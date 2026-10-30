# SDD decisions

Append-only log for decisions that affect specs, plans and the shared codebase.
Format: date, decision, options considered, why.

## 2026-10-30 — Constitution v1.0.0 ratified

- **Decision:** ratify principles 1-26 in `02-DOCS/wiki/sdd/constitution.md`.
- **Options considered:**
  - Tests: E2E + unit / unit only / none. Chosen: Vitest units for pure logic plus Playwright E2E
    for the quote flow.
  - Accessibility: WCAG 2.1 AA / basic / no floor. Chosen: WCAG 2.1 AA.
  - Performance: numeric budget / no-regression only / none. Chosen: Lighthouse mobile ≥90 and
    LCP ≤2.5 s on 4G.
  - Pre-push gate: always lint + typecheck + build / significant changes only / none. Chosen:
    always.
  - Deployment: Vercel / other hosting / undecided. Chosen: Vercel from `main`.
- **Why:** the site is a commercial landing whose quote form is the conversion path. Failures
  there cost leads, so the quality, accessibility and performance floors are explicit before
  feature work starts.
- **Known gaps at ratification:** no test tooling, no CI, and no `engines` field yet. Principle 5
  makes the test tooling the next implementation task; principle 1 requires `engines` before the
  first production deploy.
