import { expect, test } from "@playwright/test";

const pages = ["/en/", "/es/", "/en/palma-airport-to-alcudia/", "/es/traslado-aeropuerto-palma-alcudia/", "/en/fleet/", "/en/palma-airport-transfers/", "/en/blog/", "/es/blog/", "/en/blog/palma-airport-guide/", "/es/blog/aeropuerto-palma-de-mallorca/", "/en/blog/taxi-from-palma-airport/", "/es/blog/tren-de-soller/"];

for (const path of pages) {
  test(`SEO basics ${path}`, async ({ page }) => {
    const res = await page.goto(path);
    expect(res?.status()).toBe(200);
    await expect(page.locator("h1")).toHaveCount(1);
    const title = await page.title();
    expect(title.length).toBeGreaterThan(10);
    expect(title.length).toBeLessThanOrEqual(70);
    const canonical = await page.locator('link[rel="canonical"]').getAttribute("href");
    expect(canonical).toMatch(new RegExp(`${path.replace(/\//g, "\\/")}$`));
    // Non-production builds must never be indexable.
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
    for (const s of await page.locator('script[type="application/ld+json"]').allTextContents()) expect(() => JSON.parse(s)).not.toThrow();
    const lang = await page.locator("html").getAttribute("lang");
    expect(lang).toBe(path.startsWith("/es/") ? "es-ES" : "en-GB");
  });
}

test("hreflang pairs are reciprocal on the home page", async ({ page }) => {
  await page.goto("/en/");
  const hrefs = await page.locator('link[rel="alternate"][hreflang]').evaluateAll((els) => els.map((e) => [e.getAttribute("hreflang"), e.getAttribute("href")]));
  const map = Object.fromEntries(hrefs);
  expect(map["en"]).toMatch(/\/en\/$/);
  expect(map["es"]).toMatch(/\/es\/$/);
  expect(map["x-default"]).toBeTruthy();
});

test("no analytics tags are loaded before consent", async ({ page }) => {
  const requests: string[] = [];
  page.on("request", (r) => requests.push(r.url()));
  await page.goto("/en/");
  await page.waitForLoadState("networkidle");
  expect(requests.some((u) => /googletagmanager|google-analytics/.test(u))).toBe(false);
});

test("no horizontal overflow on key pages", async ({ page }) => {
  for (const path of ["/en/", "/en/palma-airport-to-alcudia/", "/es/traslados-aeropuerto-palma/", "/en/book/", "/es/flota/", "/en/blog/", "/en/blog/taxi-from-palma-airport/", "/es/blog/donde-alojarse-en-mallorca/", "/en/blog/where-to-stay-in-mallorca/"]) {
    await page.goto(path);
    const [sw, vw] = await page.evaluate(() => [document.documentElement.scrollWidth, window.innerWidth]);
    expect(sw, path).toBeLessThanOrEqual(vw);
  }
});

test("blog post: hreflang pair, BlogPosting JSON-LD and working internal links", async ({ page, request }) => {
  await page.goto("/en/blog/palma-airport-guide/");
  const alt = Object.fromEntries(await page.locator('link[rel="alternate"][hreflang]').evaluateAll((els) => els.map((e) => [e.getAttribute("hreflang"), e.getAttribute("href")])));
  expect(alt["es"]).toMatch(/\/es\/blog\/aeropuerto-palma-de-mallorca\/$/);
  const ld = (await page.locator('script[type="application/ld+json"]').allTextContents()).join(" ");
  expect(ld).toContain('"BlogPosting"');
  expect(ld).toContain('"FAQPage"');
  const hrefs = await page.locator('main a[href^="/en/"]').evaluateAll((els) => [...new Set(els.map((e) => e.getAttribute("href")!.split("?")[0]))]);
  expect(hrefs.length).toBeGreaterThan(15);
  for (const h of hrefs) expect((await request.get(h)).status(), h).toBe(200);
});

test("service and destination pages link back to the blog", async ({ page }) => {
  await page.goto("/en/palma-airport-transfers/");
  await expect(page.locator('main a[href^="/en/blog/"]').first()).toBeVisible();
  await page.goto("/es/traslado-aeropuerto-palma-alcudia/");
  await expect(page.locator('main a[href^="/es/blog/"]').first()).toBeVisible();
});
