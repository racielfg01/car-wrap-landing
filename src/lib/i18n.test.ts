import { describe, expect, it } from "vitest";
import { getLocale } from "./i18n";

describe("getLocale", () => {
  it("returns es for the es locale", async () => {
    await expect(getLocale(Promise.resolve({ locale: "es" }))).resolves.toBe("es");
  });

  it("returns en for the en locale", async () => {
    await expect(getLocale(Promise.resolve({ locale: "en" }))).resolves.toBe("en");
  });

  it("falls back to en for an unknown locale", async () => {
    await expect(getLocale(Promise.resolve({ locale: "fr" }))).resolves.toBe("en");
  });
});
