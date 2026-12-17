import { expect, test } from "@playwright/test";

const pages = ["/en/", "/es/", "/en/palma-airport-to-alcudia/", "/es/traslado-aeropuerto-palma-alcudia/", "/en/minibus-mallorca/", "/en/palma-airport-transfers/", "/en/blog/", "/es/blog/", "/en/blog/palma-airport-guide/", "/es/blog/aeropuerto-palma-de-mallorca/", "/en/blog/taxi-from-palma-airport/", "/es/blog/tren-de-soller/"];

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
  for (const path of ["/en/", "/en/palma-airport-to-alcudia/", "/es/traslados-aeropuerto-palma/", "/en/contact/", "/es/minibus-autobus-grupos-mallorca/", "/en/blog/", "/en/blog/taxi-from-palma-airport/", "/es/blog/donde-alojarse-en-mallorca/", "/en/blog/where-to-stay-in-mallorca/"]) {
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

test("main navigation: crawlable dropdown links, keyboard and fits at 1280px", async ({ page, request, isMobile }) => {
  test.skip(isMobile, "desktop navigation");
  // Links must be present in the server HTML even when the menus are closed.
  const html = await (await request.get("/en/")).text();
  for (const href of ["/en/palma-airport-transfers/", "/en/palma-airport-to-alcudia/", "/en/minibus-mallorca/", "/en/blog/"]) expect(html).toContain(`href="${href}"`);
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/en/");
  const nav = page.getByRole("navigation", { name: "Main" });
  await expect(nav).toBeVisible();
  const trigger = nav.getByRole("button", { name: "Destinations" });
  await trigger.click();
  await expect(trigger).toHaveAttribute("aria-expanded", "true");
  await expect(nav.getByRole("link", { name: /Palma Airport to Alc[uú]dia/ })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(trigger).toHaveAttribute("aria-expanded", "false");
  const [sw, vw] = await page.evaluate(() => [document.documentElement.scrollWidth, window.innerWidth]);
  expect(sw).toBeLessThanOrEqual(vw);
});

test("mobile menu shows services and destinations groups", async ({ page, isMobile }) => {
  test.skip(!isMobile, "mobile navigation");
  await page.goto("/es/");
  await page.getByRole("button", { name: /Menú/ }).click();
  const menu = page.getByRole("navigation", { name: "Mobile" });
  await menu.getByText("Destinos", { exact: true }).click();
  await expect(menu.getByRole("link", { name: /Aeropuerto a Alc[uú]dia/ })).toBeVisible();
});

test("booking engine is off: no date pickers, booking URLs redirect, sitemap and robots respond", async ({ page, request }) => {
  for (const path of ["/en/", "/es/", "/en/palma-airport-to-alcudia/", "/es/traslados-aeropuerto-palma/", "/en/contact/"]) {
    await page.goto(path);
    await expect(page.locator('input[type="date"], input[type="time"]'), path).toHaveCount(0);
  }
  await page.goto("/es/reservar/");
  await expect(page).toHaveURL(/\/es\/$/);
  expect((await request.post("/api/quote/", { data: {} })).status()).toBe(404);
  expect((await request.get("/sitemap.xml")).status()).toBe(200);
  expect((await request.get("/robots.txt")).status()).toBe(200);
});

test("fleet page is unpublished: 404, not in sitemap, not linked", async ({ request }) => {
  expect((await request.get("/en/fleet/")).status()).toBe(404);
  expect((await request.get("/es/flota/")).status()).toBe(404);
  const sitemap = await (await request.get("/sitemap.xml")).text();
  expect(sitemap).not.toContain("/fleet/");
  expect(sitemap).not.toContain("/flota/");
  for (const p of ["/en/", "/es/", "/en/palma-airport-transfers/", "/es/traslado-aeropuerto-palma-alcudia/", "/en/blog/palma-airport-guide/"]) {
    const html = await (await request.get(p)).text();
    expect(html, p).not.toMatch(/href="\/(en\/fleet|es\/flota)\/"/);
  }
});

test("main menu links top keywords to their service pages", async ({ request }) => {
  const en = await (await request.get("/en/")).text();
  expect(en).toMatch(/href="\/en\/palma-airport-transfers\/"[^>]*>Palma Airport Transfers</);
  expect(en).toMatch(/href="\/en\/private-transfers\/"[^>]*>Private Transfers</);
  const es = await (await request.get("/es/")).text();
  expect(es).toMatch(/href="\/es\/traslados-aeropuerto-palma\/"[^>]*>Traslados aeropuerto Palma</);
  expect(es).toMatch(/href="\/es\/minibus-autobus-grupos-mallorca\/"[^>]*>Minibús Mallorca</);
});
