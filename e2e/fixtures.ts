import {
  expect,
  test as base,
  chromium,
  type Browser,
  type Page,
} from "@playwright/test";

const useLightpanda = process.env.E2E_BROWSER === "lightpanda";
const cdpEndpoint = process.env.LIGHTPANDA_CDP_URL ?? "http://127.0.0.1:9222";

export const test = base.extend<{ page: Page }, { e2eBrowser: Browser }>({
  e2eBrowser: [
    async ({}, use) => {
      const browser = useLightpanda
        ? await chromium.connectOverCDP(cdpEndpoint)
        : await chromium.launch({ channel: "chrome" });

      await use(browser);

      // Lightpanda is owned by the Playwright webServer; closing the CDP
      // connection would stop it for every other worker.
      if (!useLightpanda) {
        await browser.close();
      }
    },
    { scope: "worker" },
  ],

  page: async ({ e2eBrowser }, use) => {
    const context = await e2eBrowser.newContext();
    const page = await context.newPage();

    // Playwright fixture callback, not a React hook.
    // eslint-disable-next-line react-hooks/rules-of-hooks
    await use(page);

    await context.close();
  },
});

export { expect };
