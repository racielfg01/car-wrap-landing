---
author: Raciel Ferrin
branch: main
status: in-progress
---
# Lightpanda as the E2E browser

## Intent

The quote E2E used the system Google Chrome because the Playwright browser CDN is blocked here.
Lightpanda is a lightweight headless browser with a CDP server. Using it removes the dependency on
a full Chrome install and reduces the resources the E2E needs.

## Scope

In:

- Install the Lightpanda nightly binary for Linux x86_64 and verify its version.
- Start its CDP server locally.
- Connect Playwright to it through a fixture and run the existing quote E2E suite.
- Make Lightpanda the default E2E browser and keep Chrome as a fallback.
- Run the E2E against the production build, because Lightpanda cannot run the Next dev server.
- Record the evidence and the decision.

Out:

- Replacing Chrome for manual browsing or visual checks.
- CI pipeline changes. CI will need to install Lightpanda or set `LIGHTPANDA_BIN`.
- Rewriting the E2E assertions.

## Checklist

- [x] `lightpanda version` runs. Proof: `1.1.0-nightly.11326+948d77378`.
- [x] Lightpanda CDP server starts and accepts a Playwright connection. Proof: connected over CDP
      and loaded `/en#quote` from the production build.
- [x] Existing quote E2E passes against Lightpanda. Proof: 2 passed, exit 0.
- [x] Chrome remains available as a fallback. Proof: `pnpm test:e2e:chrome` 2 passed, exit 0.
- [x] Gate green: `pnpm lint` exit 0, `pnpm typecheck` exit 0, `pnpm test` 15 passed,
      `pnpm test:e2e` 2 passed, `pnpm build` exit 0.
- [x] Documentation and commit on `main`. Proof: `git log` shows
      `test(e2e): run quote flow against Lightpanda`.

## Evidence

```text
lightpanda version -> 1.1.0-nightly.11326+948d77378
CDP endpoint       -> ws://127.0.0.1:9222/
pnpm test:e2e      -> 2 passed (47.5s), exit 0
pnpm test:e2e:chrome -> 2 passed (32.6s), exit 0
pnpm lint          -> exit 0
pnpm typecheck     -> exit 0
pnpm test          -> 15 passed, exit 0
pnpm build         -> exit 0
```

Constraints found:

- Lightpanda cannot run `next dev`: Next's dev RSC runtime calls `ReadableStream.tee`, which
  Lightpanda does not implement (`pair.readable.tee is not a function`). The E2E therefore runs
  `next build && next start` on port 3100.
- The default browser is Lightpanda via CDP. `pnpm test:e2e:chrome` runs the same suite with the
  system Chrome against the dev server.
- The binary is installed at `~/.local/bin/lightpanda`; `LIGHTPANDA_BIN` overrides the executable
  path. Telemetry is disabled in the Playwright webServer command.

## Next

Lightpanda is the default E2E browser; Chrome remains available as a fallback. The next feature can
start; keep the gate green.
