import { defineConfig, devices } from "@playwright/test";

const useLightpanda = process.env.E2E_BROWSER === "lightpanda";
const baseURL = useLightpanda ? "http://localhost:3100" : "http://localhost:3000";
const lightpanda = process.env.LIGHTPANDA_BIN ?? "lightpanda";

export default defineConfig({
  testDir: "./e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: "list",
  use: {
    baseURL,
    trace: useLightpanda ? "off" : "on-first-retry",
    video: "off",
  },
  projects: [
    useLightpanda
      ? { name: "lightpanda" }
      : {
          name: "chrome",
          use: { ...devices["Desktop Chrome"], channel: "chrome" },
        },
  ],
  webServer: useLightpanda
    ? [
        {
          // Lightpanda cannot run the Next dev server: it lacks
          // ReadableStream.tee, which the dev RSC runtime uses.
          command: "pnpm build && PORT=3100 pnpm start",
          url: baseURL,
          reuseExistingServer: !process.env.CI,
          timeout: 180_000,
        },
        {
          command: `LIGHTPANDA_DISABLE_TELEMETRY=true ${lightpanda} serve --host 127.0.0.1 --port 9222`,
          url: "http://127.0.0.1:9222/json/version",
          reuseExistingServer: !process.env.CI,
          timeout: 30_000,
        },
      ]
    : {
        command: "pnpm dev",
        url: baseURL,
        reuseExistingServer: !process.env.CI,
        timeout: 120_000,
      },
});
