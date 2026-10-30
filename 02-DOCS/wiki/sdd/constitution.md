---
type: constitution
title: car-wrap-landing — Constitution
description: The non-negotiable principles every rsc-sdd phase obeys.
tags: [sdd, constitution]
timestamp: 2026-10-30T17:10:00Z
topic: sdd
version: v1.0.0
---

# car-wrap-landing — Constitution

> Version: v1.0.0 · Ratified: 2026-10-30 · Last amended: 2026-10-30
> Goal: landing de car wrap con reservas/contacto. Every later SDD phase reads this first.
> Stack mechanics live in the config files; this file ratifies the bar and links the enforcer.

## 1. Stack canon

1. TypeScript 5 on the Node.js LTS supported by Next.js 16.3, with pnpm 11.5.0 as the only package
   manager and one committed `pnpm-lock.yaml`. The Node major is declared in `package.json`
   `engines` before the first production deploy under this constitution.
2. Frameworks are fixed: Next.js 16.3 App Router, React 19.2, Tailwind CSS 4. Forms use zod +
   react-hook-form; quote delivery uses EmailJS. Replacing one, or adding a second library that
   solves the same problem, is a MAJOR amendment.

## 2. Quality bar

3. Every change pushed to `main` passes `pnpm lint` (zero errors), `pnpm exec tsc --noEmit`
   (zero errors) and `pnpm build`. Enforced by `eslint.config.mjs` and `tsconfig.json`.
4. TypeScript stays `strict`; new code does not introduce `any` without a one-line justification.
   Prefer `unknown` plus narrowing at boundaries.
5. Tests gate a feature: Vitest unit tests for pure logic (`src/lib`) and Playwright E2E for the
   quote flow (open, validate, submit success and failure). The tooling and scripts are added
   before the next feature. New pure logic ships with its unit test; any change to the quote flow
   ships with its E2E test.
6. "Done" means observed, not believed: the command output or test result is recorded in the
   feature document. A task without evidence stays open.

## 3. Conventions

7. Structure: routes in `src/app/[locale]/…`, UI in `src/components/…`, pure logic and data in
   `src/lib/…`, import alias `@/*`.
8. Server Components by default. `"use client"` only on interactive leaf components, never on a
   whole page just to use a hook.
9. All user-facing copy lives in `src/lib/dictionaries.ts` for both `en` and `es`. No hardcoded UI
   strings, and both locales change in the same commit.
10. Forms validate with a zod schema in `src/lib` (`quote-schema.ts` is the reference), shared
    between client and any future server handler. No ad-hoc validation in components.
11. Styling uses Tailwind 4 utilities and the tokens in `src/app/globals.css`. No new CSS-in-JS.
12. Commits follow Conventional Commits: `type(scope): subject` (the repo already uses
    `fix(hero): …`). One logical change per commit.

## 4. Branching & shipping

13. Work lands directly on `main` (install choice). No PR is required, so every commit on `main`
    must be deployable.
14. **Git authorship is the human's.** No `Co-Authored-By` an AI, no "generated with" footer.
    Enforced at the `ship` phase.
15. Deployment is Vercel from `main`; non-main branches get preview deployments when used.

## 5. Security & privacy floor

16. No secret is ever committed. `.env*` is gitignored and `.env.local.example` documents the
    required variables. Enforced by `.gitignore`.
17. Only `NEXT_PUBLIC_*` values reach the browser. The EmailJS public key is public by design;
    private keys and tokens never appear in client code.
18. A new runtime dependency needs a one-line justification in the commit or decision log and no
    known high/critical advisory when added.
19. Remote images are allowed only through the `next.config.ts` `remotePatterns` allowlist.

## 6. UX / accessibility floor

20. Minimum bar: WCAG 2.1 AA. Text contrast ≥4.5:1 (large text ≥3:1), full keyboard operation,
    visible focus, semantic landmarks, labelled form fields, meaningful `alt`, and the skip link.
21. Non-essential motion respects `prefers-reduced-motion`.

## 7. Performance budgets

22. Lighthouse mobile on the home page: Performance, Accessibility and SEO ≥90.
23. LCP ≤2.5 s on 4G. The hero video is deferred and must never be the LCP element; below-fold
    media is lazy-loaded.
24. Heavy client dependencies (zod, react-hook-form, emailjs) stay behind lazy loading until the
    interaction that needs them, as `HomeSections.tsx` already does.

## 8. Knowledge & decisions

25. Every significant decision is appended to `02-DOCS/wiki/sdd/decisions.md` with date, options
    considered and why. The constitution is the highest-order decision record.
26. Phases read `02-DOCS/wiki/harness/user-profile.md` before working and never re-run onboarding.

## Definition of Done (the bar `verify` runs against)

A change ships only when ALL hold:

- [ ] `pnpm lint`, `pnpm exec tsc --noEmit`, `pnpm build` green (principles 3-4).
- [ ] Unit tests and quote-flow E2E pass (principle 5).
- [ ] Evidence recorded in the feature document (principle 6).
- [ ] Conventions followed, both locales updated (principles 7-12).
- [ ] Commit authored by the human, Conventional Commits (principles 12, 14).
- [ ] No secret committed; dependency and image rules met (principles 16-19).
- [ ] WCAG 2.1 AA and the performance budgets met where they apply (principles 20-24).
- [ ] Significant decisions logged (principle 25).

## Amendment log (append-only)

| Date | Version | Change | Why |
|------|---------|--------|-----|
| 2026-10-30 | v1.0.0 | Ratified initial constitution. | Project kickoff; engine, tests and a11y/perf budgets fixed before feature work. |
