import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page, baseURL }) => {
  // Keep both browser origins HTTPS while preserving the local server's response headers.
  await page.route("https://mat-preview.example/**", async (route) => {
    const url = new URL(route.request().url());
    const response = await route.fetch({ url: `${baseURL}${url.pathname}${url.search}` });
    await route.fulfill({ response });
  });
});

test("the landing can be embedded by VALMA", async ({ page }) => {
  await page.route("https://valmagraphic.com/__framing-test", (route) =>
    route.fulfill({
      contentType: "text/html",
      body: '<iframe title="MAT preview" src="https://mat-preview.example/"></iframe>',
    }),
  );
  await page.route(/https:\/\/www\.google\.com\/maps\/embed.*/, (route) => route.abort());

  await page.goto("https://valmagraphic.com/__framing-test");

  await expect(
    page.frameLocator("iframe").getByRole("heading", { level: 1 }),
  ).toBeVisible();
});

for (const origin of [
  "https://untrusted.example",
  "https://preview.valmagraphic.com",
  "http://valmagraphic.com",
]) {
  test(`the landing rejects an embedding from ${origin}`, async ({ page }) => {
    await page.route(`${origin}/__framing-test`, (route) =>
      route.fulfill({
        contentType: "text/html",
        body: '<iframe title="MAT preview" src="https://mat-preview.example/"></iframe>',
      }),
    );
    const violation = page.waitForEvent("console", {
      predicate: (message) => message.text().includes("frame-ancestors"),
    });

    await page.goto(`${origin}/__framing-test`);
    await violation;

    await expect(
      page.frameLocator("iframe").getByRole("heading", { level: 1 }),
    ).toHaveCount(0);
  });
}

test("other documents reject framing and the landing query preserves its permission", async ({ request }) => {
  const landing = await request.get("/?source=portfolio");
  expect(landing.headers()["content-security-policy"]).toBe(
    "frame-ancestors https://valmagraphic.com",
  );
  expect(landing.headers()["x-frame-options"]).toBeUndefined();

  const missingPage = await request.get("/__framing-denied");
  expect(missingPage.status()).toBe(404);
  expect(missingPage.headers()["content-security-policy"]).toBe("frame-ancestors 'none'");
  expect(missingPage.headers()["x-frame-options"]).toBe("DENY");
});
