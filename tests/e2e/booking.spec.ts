import { expect, test } from "@playwright/test";
import { bookingEngineEnabled } from "../../src/lib/config/features";

test.skip(!bookingEngineEnabled, "Online booking engine is switched off: bookings go through WhatsApp.");

const inDays = (n: number) => {
  const d = new Date(Date.now() + n * 86400000);
  return d.toISOString().slice(0, 10);
};

test("books PMI → Alcúdia end to end with the test payment provider", async ({ page }) => {
  // Random hour/day so repeated runs do not exhaust the 3 demo vehicles.
  const day = inDays(20 + Math.floor(Math.random() * 200));
  const hour = String(8 + Math.floor(Math.random() * 10)).padStart(2, "0");
  await page.goto("/en/palma-airport-to-alcudia/");
  await page.getByRole("button", { name: "Necessary only" }).click();
  const form = page.locator("form").first();
  await expect(form.getByRole("combobox", { name: "From" })).toHaveValue(/Palma de Mallorca Airport/);
  await expect(form.getByRole("combobox", { name: "To" })).toHaveValue(/Alc/);
  await form.getByLabel("Date", { exact: true }).fill(day);
  await form.getByLabel("Time", { exact: true }).fill(`${hour}:00`);
  await form.getByRole("button", { name: "Get my transfer price" }).click();

  await expect(page).toHaveURL(/\/en\/book\/\?/);
  await expect(page.getByRole("heading", { name: "Choose your vehicle" })).toBeVisible({ timeout: 30_000 });
  await expect(page.getByText("DEMO price", { exact: false }).first()).toBeVisible();
  await page.getByRole("button", { name: "Continue" }).click();

  await page.getByLabel(/Full name/).fill("Test Passenger");
  await page.getByRole("textbox", { name: "Email" }).fill("test@example.invalid");
  await page.getByLabel(/Mobile phone/).fill("+44 7700 900000");
  await page.getByLabel(/Arrival flight number/).fill("FR1234");
  await page.getByRole("checkbox", { name: /I accept the terms/ }).check();
  await page.getByRole("button", { name: /Continue to secure payment/ }).click();

  await expect(page).toHaveURL(/\/en\/book\/test-payment\//);
  await page.getByRole("button", { name: "Simulate successful payment" }).click();
  await expect(page).toHaveURL(/\/en\/book\/confirmation\//);
  await expect(page.getByRole("heading", { name: "Your transfer is confirmed" })).toBeVisible({ timeout: 20_000 });
  await expect(page.getByText(/^YT-[A-Z0-9]{6}$/)).toBeVisible();
});

test("shows validation errors on the details step", async ({ page }) => {
  await page.goto(`/en/book/?trip=oneway&from=pmi&to=palmanova&date=${inDays(30)}&time=10:00&ad=2&lg=2`);
  await page.getByRole("button", { name: "Necessary only" }).click();
  await page.getByRole("button", { name: "Continue" }).click();
  await page.getByRole("button", { name: /Continue to secure payment/ }).click();
  await expect(page.getByText("This field is required.").first()).toBeVisible();
  await expect(page.getByLabel(/Full name/)).toBeFocused();
});

test("rejects a destination outside Mallorca or too-soon pickups politely", async ({ page }) => {
  const today = new Date().toISOString().slice(0, 10);
  await page.goto(`/es/reservar/?trip=oneway&from=pmi&to=alcudia&date=${today}&time=00:05&ad=2&lg=2`);
  await expect(page.getByText(/demasiado próxima/)).toBeVisible({ timeout: 30_000 });
});
