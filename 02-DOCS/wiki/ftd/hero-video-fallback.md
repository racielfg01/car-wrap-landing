---
author: Raciel Ferrin
branch: main
status: in-progress
---
# Hero video fallback poster

## Intent

On a slow network the hero video can take tens of seconds, or fail. The hero must show a still
image immediately instead of a black stage. The audit found two defects: the desktop poster is a
404, and the mobile poster is only attached after the whole video blob resolves or fails.

## Scope

In:

- Add a valid desktop poster generated from `public/buggatti-desktop.mp4`.
- Point `VIDEO_POSTER` and the desktop preload at that poster.
- Apply `activePoster` to the `<video>` as soon as the active source changes, before the full
  video fetch finishes.
- Cover both viewports with an E2E that keeps `.mp4` requests pending.

Out:

- Compressing or lazy-loading the video.
- Reducing the Lighthouse TBT.
- Changing the hero scroll choreography.

## Checklist

- [x] E2E reproduces the bug for desktop and mobile before the fix. Proof: 2 failed, received
      `/images/buggatti-ezgif/ezgif-frame-001.jpg` instead of the expected posters.
- [x] `public/buggatti-desktop-poster.jpg` exists and returns 200. Proof: 59 KB, 1280×720.
- [x] Desktop `VIDEO_POSTER` and preload use the new poster.
- [x] Mobile applies `buggatti_movil-poster.jpg` while the video request is still pending.
- [x] Gate green: `pnpm lint` exit 0, `pnpm typecheck` exit 0, `pnpm test` 15 passed,
      `pnpm test:e2e` 4 passed, `pnpm test:e2e:lightpanda` 4 passed, `pnpm build` exit 0.
- [x] Documentation and commit on `main`. Proof: `git log` shows
      `fix(hero): show poster while video loads`.

## Evidence

RED, before the fix:

```text
desktop: expected /buggatti-desktop-poster.jpg, received /images/buggatti-ezgif/ezgif-frame-001.jpg
mobile:  expected /buggatti_movil-poster.jpg,   received /images/buggatti-ezgif/ezgif-frame-001.jpg
2 failed
```

GREEN, with every `.mp4` request held:

```text
desktop: poster /buggatti-desktop-poster.jpg, readyState 0, meanLum 78.8, 96.5% pixels lit
mobile:  poster /buggatti_movil-poster.jpg,   readyState 0, meanLum 83.8, 91.3% pixels lit
```

The `readyState 0` proves the image is the poster, not a decoded video frame. The desktop poster
is a representative frame at 5 s of the desktop clip (1280×720, 59 KB); the mobile poster remains
its own 768×1344 asset.

## Next

The fallback is fixed. Video compression, lazy loading and TBT remain a separate performance
change (see the speed audit).

## Follow-up: the splash itself was black (2026-12-03)

The poster fix covered the `<video>`, but the full-screen `LoadingScreen` still
painted `bg-black` from the server HTML and only faded after client hydration.
Throttled to 300 KB/s in Chrome, the viewport stayed black for ~7.3 s (mean
luminance 0.0 in every frame) even though the poster arrived at 0.49 s. The
splash exited on JS that was still downloading.

Fix: the splash now renders the hero's own poster in the SSR HTML, with a
`<picture>` media query that mirrors VideoCanvas
(`(max-width: 768px), (pointer: coarse)` → mobile poster). It is the same 59 KB
asset as the `<video poster>`, so no extra request; the logo sits on top.

Evidence, same throttled run after the fix:

| time | mean luminance | lit pixels | what is on screen |
| ---- | -------------- | ---------- | ----------------- |
| 0.64 s | 0.0 | 0% | poster still downloading |
| 1.51 s | 89.4 | 98.7% | splash poster |
| 8.15 s | 79.7 | 91.3% | hero poster after the splash |

E2E (`e2e/hero-fallback.spec.ts`, client JS blocked so only the server HTML is
on screen):

- RED: 2 failed — no `[data-testid="loading-screen"]` element.
- GREEN: desktop `currentSrc=/buggatti-desktop-poster.jpg`, mobile
  `currentSrc=/buggatti_movil-poster.jpg`; Chrome also proves the poster pixels
  are lit (mean 89.4, `naturalWidth > 0`). Lightpanda skips the pixel step
  because it does not rasterize images; the DOM assertions still run.

Gate: `pnpm lint`, `pnpm typecheck`, `pnpm test` (15 passed), `pnpm build`,
`pnpm test:e2e` hero file (4 passed), `pnpm test:e2e:lightpanda` (6 passed).
The dev-mode Chrome run keeps two pre-existing `quote.spec.ts` failures: they
also fail on the untouched tree and pass in the production Lightpanda run.
