/**
 * Central analytics layer. Components call `track()`; events are pushed to the GTM dataLayer only.
 * GTM itself is loaded only after analytics consent (see ConsentManager). PII is never sent:
 * parameters are filtered by an allow-list, and values that look like emails/phones are dropped.
 */
export type AnalyticsEvent =
  | "booking_widget_view"
  | "booking_search"
  | "destination_selected"
  | "quote_generated"
  | "vehicle_selected"
  | "extras_selected"
  | "begin_checkout"
  | "add_payment_info"
  | "purchase"
  | "booking_failed"
  | "booking_cancelled"
  | "contact_form_submit"
  | "whatsapp_click"
  | "phone_click"
  | "email_click"
  | "partner_lead"
  | "manage_booking_access";

const ALLOWED_PARAMS = new Set([
  "language",
  "page_type",
  "destination",
  "origin_type",
  "trip_type",
  "passengers",
  "vehicle_category",
  "vehicles",
  "extras",
  "value",
  "currency",
  "transaction_id",
  "booking_channel",
  "booking_mode",
  "error_code",
  "lead_type",
  "form_location",
]);

const PII = [/@/, /\+?\d[\d\s-]{7,}/];

export function sanitizeParams(params: Record<string, unknown>): Record<string, string | number | boolean> {
  const out: Record<string, string | number | boolean> = {};
  for (const [k, v] of Object.entries(params)) {
    if (!ALLOWED_PARAMS.has(k)) continue;
    if (typeof v === "number" || typeof v === "boolean") out[k] = v;
    else if (typeof v === "string" && !PII.some((re) => re.test(v)) && v.length <= 100) out[k] = v;
  }
  return out;
}

declare global {
  interface Window {
    dataLayer?: unknown[];
  }
}

export function track(event: AnalyticsEvent, params: Record<string, unknown> = {}): void {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer ?? [];
  window.dataLayer.push({ event, ...sanitizeParams(params) });
}

/** Emits `purchase` once per transaction id (guards against reloads of the confirmation page). */
export function trackPurchaseOnce(transactionId: string, params: Record<string, unknown>): void {
  if (typeof window === "undefined") return;
  const key = `yt_purchase_${transactionId}`;
  try {
    if (window.localStorage.getItem(key)) return;
    window.localStorage.setItem(key, "1");
  } catch {
    /* storage unavailable: still send once per page view */
  }
  track("purchase", { ...params, transaction_id: transactionId });
}
