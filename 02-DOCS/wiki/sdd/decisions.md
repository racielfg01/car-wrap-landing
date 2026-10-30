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

## 2026-10-30 — Quote flow test harness

- **Decision:** add Vitest for unit tests in `src/lib` and Playwright for E2E of the quote flow.
- **Options considered:**
  - Runner: Vitest + Playwright / Jest + Playwright / Playwright only. Chosen: Vitest, because it
    runs TypeScript with no extra transform and resolves the `@/` alias through Vite.
  - Browser: bundled Chromium / installed system Chrome. Chosen: system Chrome via
    `channel: "chrome"`; the Playwright CDN returns 403 from this location.
  - Success assertion: real `wa.me` navigation / recorded `window.open` URL. Chosen: recorded URL,
    so the test does not depend on the external service.
- **Why:** the quote form is the conversion path; validation and URL construction are the parts we
  own. Unit tests cover the schema boundaries; E2E covers the rendered form, both failure and
  success, without external network.
- **Environment finding:** Playwright uses `http://localhost:3000`. Next 16 blocks dev chunks from
  `127.0.0.1` as an unrecognised origin, which prevented hydration and the lazy quote form.

## 2026-10-30 — Lightpanda for E2E

- **Decision:** run the quote E2E against Lightpanda by default and keep the system Chrome as a
  fallback.
- **Options considered:**
  - Browser: Lightpanda / system Chrome / bundled Chromium. Chosen: Lightpanda via CDP, because it
    is lightweight, the Playwright browser CDN is blocked here, and the suite passes against it.
  - Server: Next dev / Next production build. Chosen: production build, because Lightpanda lacks
    `ReadableStream.tee`, which the dev RSC runtime uses.
- **Why:** the E2E no longer depends on a full Chrome install and exercises the production output.
  The same assertions still pass in Chrome through `pnpm test:e2e:chrome`.
- **Implementation:** `e2e/fixtures.ts` connects to the CDP endpoint and creates a fresh browser
  context per test. Playwright starts Lightpanda and the production server; the binary is
  `~/.local/bin/lightpanda` by default and `LIGHTPANDA_BIN` overrides it.
- **Constraint:** CI must install the Lightpanda nightly binary or set `LIGHTPANDA_BIN`.

## 2026-10-30 — E2E default back to Chrome

- **Decision:** `pnpm test:e2e` runs Chrome again. Lightpanda is opt-in through
  `pnpm test:e2e:lightpanda`.
- **Why:** Lightpanda passed the quote flow but has no rendering engine; the form controls reported
  `5x5` boxes, so it cannot catch layout, responsive or visual regressions. It also cannot run
  `next dev` because it lacks `ReadableStream.tee`, which forces a production build for every run.
  Chrome remains the browser for the quality gate, WCAG checks and Lighthouse.
- **Role kept for Lightpanda:** fast functional smoke tests of routes, forms and links. It is not a
  replacement for the Chrome E2E.

## 2026-10-30 — Hero poster fallback

- **Decision:** add `/buggatti-desktop-poster.jpg` (59 KB, 1280×720, frame at 5 s) and assign
  `activePoster` to the video as soon as the active viewport changes, before the full clip fetch.
- **Options considered:**
  - Poster path: recreate `/images/buggatti-ezgif/ezgif-frame-001.jpg` / add a root-level asset
    next to the mobile poster. Chosen: root-level, consistent naming.
  - Poster timing: wait for the blob fetch result / apply the active poster immediately. Chosen:
    immediately, because the mobile fetch can take tens of seconds on 4G.
- **Why:** with every `.mp4` request held, the hero showed no image; the desktop poster was a 404
  and the mobile poster was downloaded but unused until the fetch failed. After the fix both
  posters render while `readyState` is 0.
- **Out of scope:** video compression, lazy loading and TBT; separate performance change.
