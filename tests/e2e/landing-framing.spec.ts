import { expect, test } from "@playwright/test";

const landingHeading = /no se trata solo de entrenar/i;
const portfolioOrigins = ["https://valmagraphic.com", "https://vntagencia.com"];

test.beforeEach(async ({ page, baseURL }) => {
  // Keep both browser origins HTTPS while preserving the local server's response headers.
  await page.route("https://mat-preview.example/**", async (route) => {
    const url = new URL(route.request().url());
    const response = await route.fetch({ url: `${baseURL}${url.pathname}${url.search}` });
    await route.fulfill({ response });
  });
});

for (const origin of portfolioOrigins) {
  test(`the landing can be embedded by ${origin}`, async ({ page }) => {
    await page.route(`${origin}/__framing-test`, (route) =>
      route.fulfill({
        contentType: "text/html",
        body: '<iframe title="MAT preview" src="https://mat-preview.example/"></iframe>',
      }),
    );
    await page.route(/https:\/\/www\.google\.com\/maps\/embed.*/, (route) => route.abort());

    await page.goto(`${origin}/__framing-test`);

    await expect(
      page.frameLocator("iframe").getByRole("heading", { level: 1, name: landingHeading }),
    ).toBeVisible();
  });
}

test("enforces the exact framing policy on landing and other responses", async ({ request }) => {
  for (const path of ["/", "/?source=portfolio"]) {
    const landing = await request.get(path);
    expect(landing.headers()["content-security-policy"]).toBe(`frame-ancestors ${portfolioOrigins.join(" ")}`);
    expect(landing.headers()["x-frame-options"]).toBeUndefined();
  }

  const missingPage = await request.get("/__framing-denied");
  expect(missingPage.status()).toBe(404);
  expect(missingPage.headers()["content-security-policy"]).toBe("frame-ancestors 'none'");
  expect(missingPage.headers()["x-frame-options"]).toBe("DENY");
});
