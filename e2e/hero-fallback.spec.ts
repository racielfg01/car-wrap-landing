import type { Page } from "@playwright/test";

import { expect, test } from "./fixtures";

async function holdVideo(page: Page) {
  let release!: () => void;
  const gate = new Promise<void>((resolve) => {
    release = resolve;
  });

  await page.route("**/*.mp4", async (route) => {
    await gate;
    await route.abort("failed").catch(() => {});
  });

  return release;
}

test("desktop shows an existing poster while the hero video is delayed", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  const release = await holdVideo(page);

  try {
    await page.goto("/en", { waitUntil: "domcontentloaded" });

    const video = page.locator("#home video");
    await expect(video).toHaveAttribute("poster", "/buggatti-desktop-poster.jpg");

    const poster = await page.request.get("/buggatti-desktop-poster.jpg");
    expect(poster.status()).toBe(200);
  } finally {
    release();
  }
});

test("mobile applies its poster before the hero video finishes downloading", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  const release = await holdVideo(page);

  try {
    await page.goto("/en", { waitUntil: "domcontentloaded" });

    const video = page.locator("#home video");
    await expect(video).toHaveAttribute("poster", "/buggatti_movil-poster.jpg", {
      timeout: 5_000,
    });

    const poster = await page.request.get("/buggatti_movil-poster.jpg");
    expect(poster.status()).toBe(200);
  } finally {
    release();
  }
});
