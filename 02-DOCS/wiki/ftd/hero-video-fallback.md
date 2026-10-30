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
