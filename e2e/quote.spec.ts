import { expect, test } from "@playwright/test";

const quoteSection = 'section[aria-labelledby="quote-title"]';

test.beforeEach(async ({ page }) => {
  // The form is lazy-mounted when the #quote anchor is present.
  await page.goto("/en#quote");
  await expect(page.locator(quoteSection)).toBeVisible({ timeout: 20_000 });
});

test("invalid submit shows field errors and opens no WhatsApp tab", async ({
  page,
}) => {
  const quote = page.locator(quoteSection);
  let popups = 0;
  page.on("popup", () => {
    popups += 1;
  });

  await quote.getByRole("button", { name: "Request My Quote" }).click();

  await expect(quote.locator("#name-error")).toBeVisible();
  await expect(quote.locator("#email-error")).toBeVisible();
  await expect(quote.locator("#phone-error")).toBeVisible();
  await expect(quote.locator("#vehicle-error")).toBeVisible();
  await expect(quote.locator("#service-error")).toBeVisible();
  await expect(quote.locator("#consent-error")).toBeVisible();
  expect(popups).toBe(0);
});

test("valid submit sends the encoded quote to WhatsApp and shows success", async ({
  page,
}) => {
  const quote = page.locator(quoteSection);

  // Record the URL passed to window.open instead of navigating to wa.me,
  // which keeps the test independent of the external service.
  await page.evaluate(() => {
    const opened: string[] = [];
    (window as unknown as { __openedUrls: string[] }).__openedUrls = opened;
    window.open = ((url?: string | URL) => {
      opened.push(String(url ?? ""));
      return null;
    }) as typeof window.open;
  });

  await quote.locator("#name").fill("Ana Pérez");
  await quote.locator("#email").fill("ana@example.com");
  await quote.locator("#phone").fill("+1 (512) 555-0198");
  await quote.locator("#vehicle").fill("Audi S4 2022");
  await quote.locator("#service").selectOption({ label: "Full Wrap" });
  await quote.locator("#message").fill("Quiero un presupuesto");
  await quote.locator('input[type="checkbox"]').check();

  await quote.getByRole("button", { name: "Request My Quote" }).click();

  const openedUrl = await page.evaluate(
    () => (window as unknown as { __openedUrls: string[] }).__openedUrls[0],
  );

  expect(openedUrl).toBeDefined();
  expect(openedUrl).toContain("https://wa.me/5355552443?text=");

  const text = decodeURIComponent(openedUrl.split("?text=")[1] ?? "");
  expect(text).toContain("*Nombre:* Ana Pérez");
  expect(text).toContain("*Email:* ana@example.com");
  expect(text).toContain("*Teléfono:* +1 (512) 555-0198");
  expect(text).toContain("*Vehículo:* Audi S4 2022");
  expect(text).toContain("*Servicio:* Full Wrap");
  expect(text).toContain("*Mensaje:* Quiero un presupuesto");

  await expect(quote.getByRole("status")).toContainText("Request received");
  await expect(quote.locator("#name")).toHaveValue("");
});
