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

const isLightpanda = process.env.E2E_BROWSER === "lightpanda";

async function assertSplashPoster(
  page: Page,
  viewport: { width: number; height: number },
  expectedSrc: string,
) {
  await page.setViewportSize(viewport);
  // Kill client JS so the page stays exactly as the server rendered it: the
  // window before hydration is where the splash used to be pure black.
  await page.route("**/*.js", (route) => route.abort());
  await page.goto("/", { waitUntil: "domcontentloaded" });

  const splash = page.getByTestId("loading-screen");
  await expect(splash).toBeVisible();

  const poster = splash.locator("img[data-loading-poster]");
  await expect(poster).toBeVisible();
  expect(await poster.evaluate((img: HTMLImageElement) => img.currentSrc)).toContain(
    expectedSrc,
  );

  // Lightpanda does not rasterize loaded images (naturalWidth stays 0), so the
  // pixel proof runs on Chrome only; the DOM assertions above still hold there.
  if (isLightpanda) return;

  const stats = await poster.evaluate(async (img: HTMLImageElement) => {
    await img.decode();
    const canvas = document.createElement("canvas");
    canvas.width = 64;
    canvas.height = 36;
    const ctx = canvas.getContext("2d")!;
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    const { data } = ctx.getImageData(0, 0, canvas.width, canvas.height);
    let sum = 0;
    for (let i = 0; i < data.length; i += 4) {
      sum += (data[i] + data[i + 1] + data[i + 2]) / 3;
    }
    return { mean: sum / (data.length / 4), naturalWidth: img.naturalWidth };
  });

  expect(stats.naturalWidth).toBeGreaterThan(0);
  // A black stage scores ~0; the real poster is a lit frame.
  expect(stats.mean).toBeGreaterThan(10);
}

test("the loading splash shows the hero poster instead of a black stage", async ({ page }) => {
  await assertSplashPoster(page, { width: 1440, height: 900 }, "/buggatti-desktop-poster.jpg");
});

test("the loading splash picks the mobile poster on phones", async ({ page }) => {
  await assertSplashPoster(page, { width: 390, height: 844 }, "/buggatti_movil-poster.jpg");
});
