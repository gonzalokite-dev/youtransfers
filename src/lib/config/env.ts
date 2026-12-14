import { missingLaunchRequirements } from "./business";

export type AppEnv = "development" | "test" | "staging" | "production";
export type BookingMode = "instant" | "manual" | "request";
export type PaymentProviderName = "stripe" | "mock" | "none";

function readAppEnv(): AppEnv {
  const v = process.env.APP_ENV;
  if (v === "development" || v === "test" || v === "staging" || v === "production") return v;
  return process.env.NODE_ENV === "production" ? "production" : "development";
}

export const appEnv: AppEnv = readAppEnv();
export const isProduction = appEnv === "production";

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://youtransfersmallorca.com").replace(/\/$/, "");

/** Only the production deployment may be indexed. Staging/preview/dev send noindex everywhere. */
export const allowIndexing = isProduction && process.env.ALLOW_INDEXING !== "false";

/** Demo tariffs/fleet may only be used outside production. */
export const demoDataAllowed = !isProduction;

/**
 * Effective booking mode.
 * Production is forced into "request" (quote request, no payment) while any critical launch
 * requirement is missing — brief §12/§32: never take real bookings or money without them.
 */
export function bookingMode(): BookingMode {
  const requested = (process.env.BOOKING_MODE as BookingMode | undefined) ?? "instant";
  if (isProduction && missingLaunchRequirements().length > 0) return "request";
  return requested === "manual" || requested === "request" ? requested : "instant";
}

export function paymentProvider(): PaymentProviderName {
  if (bookingMode() === "request") return "none";
  const key = process.env.STRIPE_SECRET_KEY;
  if (key) {
    // Live keys are refused unless every launch requirement is confirmed.
    if (key.startsWith("sk_live_") && missingLaunchRequirements().length > 0) return "none";
    return "stripe";
  }
  if (!isProduction && process.env.DISABLE_MOCK_PAYMENTS !== "true") return "mock";
  return "none";
}

export function requireSecret(name: string): string {
  const v = process.env[name];
  if (!v) {
    if (isProduction) throw new Error(`Missing required secret ${name}`);
    return `dev-insecure-${name.toLowerCase()}`;
  }
  return v;
}
