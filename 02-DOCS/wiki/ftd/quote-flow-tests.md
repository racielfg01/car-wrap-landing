---
author: Raciel Ferrin
branch: main
status: in-progress
---
# Quote flow test harness (constitution principle 5)

## Intent

Principle 5 of `02-DOCS/wiki/sdd/constitution.md` requires Vitest unit tests for pure logic in
`src/lib` and Playwright E2E for the quote flow before the next feature. The repo had no test
tooling and no test script, so the conversion path (the quote form) was unguarded and every change
to it relied on manual checking. This feature adds the tooling and the first tests that make the
principle enforceable.

## Scope

In:

- Vitest config, `test` and `test:watch` scripts.
- Unit tests for `createQuoteSchema` (valid data, each rejected field, message boundary, trimming)
  and for `getLocale` (supported locales and fallback).
- Playwright config, `test:e2e` script, Chromium driven through the system Chrome channel.
- E2E for the quote flow: invalid submit shows field errors and opens no WhatsApp tab; valid submit
  passes the encoded `wa.me` URL to `window.open` and shows the success status.
- `typecheck` script and `.gitignore` entries for Playwright artifacts.
- This feature document and a decisions log entry.

Out:

- Refactoring `QuoteForm` or changing its WhatsApp behaviour.
- EmailJS changes. The form currently opens WhatsApp; EmailJS is left untouched.
- CI pipeline, coverage thresholds, visual regression, or tests for other flows.
- Fixing the public `/[locale]/prueba` route.

## Checklist

- [x] `pnpm test` runs Vitest and reports the suite. Proof: 2 files, 15 tests passed, exit 0.
- [x] Unit tests cover valid data, each rejected field and the message boundary. Proof: mutating
      `.min(2)` to `.min(1)` failed 1 test; mutating `.max(600)` to `.max(601)` failed 1 test;
      restoring both returned 15 passed.
- [x] `pnpm test:e2e` runs Playwright against the app. Proof: 2 passed, exit 0.
- [x] E2E invalid submit keeps the page, shows `#name-error` / `#email-error` / phone / vehicle /
      service / consent errors, and opens no popup. Proof: Playwright pass output.
- [x] E2E valid submit passes one `https://wa.me/5355552443?text=...` URL with the encoded name,
      email, phone, vehicle, service and message, then shows the success status and resets the
      form. Proof: Playwright pass output.
- [x] Gate green: `pnpm lint` exit 0, `pnpm typecheck` exit 0, `pnpm test` 15 passed,
      `pnpm test:e2e` 2 passed, `pnpm build` exit 0.
- [x] Commit on `main` with Conventional Commits. Proof: `git log` shows
      `test(quote): add Vitest unit tests and Playwright quote-flow E2E`.

## Evidence

```text
pnpm test        -> Test Files 2 passed (2), Tests 15 passed (15), exit 0
pnpm test:e2e    -> 2 passed (15.3s), exit 0
pnpm lint        -> exit 0
pnpm typecheck   -> exit 0
pnpm build       -> exit 0
git log -1       -> test(quote): add Vitest unit tests and Playwright quote-flow E2E
```

Mutation checks (temporary edits to `src/lib/quote-schema.ts`, restored afterwards):

```text
.min(2) -> .min(1)        -> 1 failed | 14 passed
.max(600) -> .max(601)    -> 1 failed | 14 passed
restored                  -> 15 passed
```

Two environment findings, fixed without changing app behaviour:

- Playwright must use `http://localhost:3000`, not `127.0.0.1`: Next 16 blocks dev chunks from
  unrecognised origins, which broke hydration, the lazy quote form and the loading overlay.
- The Playwright browser CDN returns 403 in this location, so the config uses the installed system
  Chrome via `channel: "chrome"`. CI must install Chromium and drop that channel.

The success E2E records the URL passed to `window.open` instead of navigating to `wa.me`; this keeps
the test independent of the external service while still exercising the real form, schema and
submit handler.

> 2026-10-30: the default E2E browser is now Lightpanda; Chrome remains available through
> `pnpm test:e2e:chrome`. See `lightpanda-e2e.md`.

## Next

Principle 5 is satisfied. The next feature can start; keep the gate green.
