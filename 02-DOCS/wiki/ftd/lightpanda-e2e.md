---
author: Raciel Ferrin
branch: main
status: in-progress
---
# Lightpanda as an optional E2E browser

## Intent

The quote E2E uses the system Google Chrome because the Playwright browser CDN is blocked here.
Lightpanda is a lightweight headless browser with a CDP server. This feature evaluates it and keeps
it as an optional functional smoke test, without replacing Chrome as the canonical E2E browser.

## Scope

In:

- Install the Lightpanda nightly binary for Linux x86_64 and verify its version.
- Start its CDP server locally.
- Connect Playwright to it through a fixture and run the existing quote E2E suite.
- Keep Chrome as the default for `pnpm test:e2e`; add `pnpm test:e2e:lightpanda` as the opt-in.
- Run the Lightpanda E2E against the production build, because it cannot run the Next dev server.
- Record the evidence and the decision.

Out:

- Replacing Chrome for visual, accessibility or performance checks.
- CI pipeline changes. CI will need to install Lightpanda or set `LIGHTPANDA_BIN` to use the opt-in.
- Rewriting the E2E assertions.

## Checklist

- [x] `lightpanda version` runs. Proof: `1.1.0-nightly.11326+948d77378`.
- [x] Lightpanda CDP server starts and accepts a Playwright connection. Proof: connected over CDP
      and loaded `/en#quote` from the production build.
- [x] Existing quote E2E passes against Lightpanda. Proof: 2 passed, exit 0.
- [x] Chrome remains the default E2E browser. Proof: `pnpm test:e2e` 2 passed, exit 0.
- [x] Gate green: `pnpm lint` exit 0, `pnpm typecheck` exit 0, `pnpm test` 15 passed,
      `pnpm test:e2e` 2 passed, `pnpm build` exit 0.
- [x] Documentation and commit on `main`. Proof: `git log` shows
      `test(e2e): keep Chrome as the default browser`.

## Evidence

```text
lightpanda version     -> 1.1.0-nightly.11326+948d77378
CDP endpoint           -> ws://127.0.0.1:9222/
pnpm test:e2e          -> chrome: 2 passed (29.1s), exit 0
pnpm test:e2e:lightpanda -> lightpanda: 2 passed (33.8s), exit 0
pnpm lint              -> exit 0
pnpm typecheck         -> exit 0
pnpm test              -> 15 passed, exit 0
pnpm build             -> exit 0
```

Why Lightpanda is not the default:

- **No rendering engine.** The quote form controls reported `5x5` boxes under Lightpanda.
  `toBeVisible()` passes, but it cannot catch layout, overlap, responsive, font or video
  regressions.
- **No Next dev support.** Next's dev RSC runtime calls `ReadableStream.tee`, which Lightpanda does
  not implement (`pair.readable.tee is not a function`). The opt-in E2E runs
  `next build && next start` on port 3100.
- **Nightly and extra maintenance.** It needs its own fixture, binary install and CI setup.

Useful for a fast functional smoke test (routes, forms, links), not for the quality gate. Chrome
stays canonical for WCAG and Lighthouse.

The Lightpanda binary is installed at `~/.local/bin/lightpanda`; `LIGHTPANDA_BIN` overrides the
executable path. Telemetry is disabled in the Playwright webServer command.

## Next

Chrome is the default E2E browser. Lightpanda remains available through
`pnpm test:e2e:lightpanda` for functional smoke tests.
