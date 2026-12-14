import "server-only";
import { z } from "zod";
import { bookingMode, paymentProvider, siteUrl } from "@/lib/config/env";
import { tariff } from "@/lib/config/tariffs";
import type { Db, Queryable } from "@/lib/db/client";
import { bookingEmail, type BookingEmailData } from "@/lib/email/templates";
import { enqueueEmail } from "@/lib/email/outbox";
import { pathFor } from "@/lib/i18n/routes";
import { createCheckoutSession } from "@/lib/payments/stripe";
import { priceExtras, type QuotePrice } from "@/lib/pricing/engine";
import { hashToken, newReference, newToken } from "@/lib/security/tokens";
import { allocate, isExclusionViolation, NoAvailabilityError, occupationWindow } from "./availability";
import type { QuoteLeg, QuoteOption, QuoteRequest } from "./quote";

export const bookingInputSchema = z.object({
  quoteId: z.string().uuid(),
  categoryCode: z.string().min(1).max(60),
  locale: z.enum(["en", "es"]),
  idempotencyKey: z.string().min(16).max(80),
  extras: z.array(z.object({ code: z.string().max(40), units: z.number().int().min(0).max(5) })).max(10).default([]),
  customer: z.object({
    name: z.string().trim().min(2).max(120),
    email: z.string().trim().email().max(200),
    phone: z.string().trim().regex(/^\+?[0-9 ()-]{7,20}$/),
    country: z.string().trim().max(60).optional(),
  }),
  flightNumber: z.string().trim().toUpperCase().regex(/^[A-Z0-9]{2,3}\s?\d{1,5}[A-Z]?$/).optional().or(z.literal("")),
  returnFlightNumber: z.string().trim().toUpperCase().regex(/^[A-Z0-9]{2,3}\s?\d{1,5}[A-Z]?$/).optional().or(z.literal("")),
  pickupDetails: z.string().trim().max(300).optional(),
  notes: z.string().trim().max(1000).optional(),
  termsAccepted: z.literal(true),
  marketingConsent: z.boolean().default(false),
});
export type BookingInput = z.infer<typeof bookingInputSchema>;

export type BookingError = "duplicate_request" | "quote_not_found" | "quote_expired" | "option_unavailable" | "no_availability" | "payments_disabled";
export class BookingRejected extends Error {
  constructor(public code: BookingError) {
    super(code);
  }
}

export interface CreatedBooking {
  reference: string;
  status: string;
  redirectUrl: string;
}

function confirmationUrl(locale: "en" | "es", reference: string, token: string) {
  return `${pathFor("bookConfirmation", locale)}?ref=${encodeURIComponent(reference)}&t=${encodeURIComponent(token)}`;
}
export function manageUrl(locale: "en" | "es", reference: string, token: string) {
  return `${siteUrl}${pathFor("static:manage", locale)}?ref=${encodeURIComponent(reference)}&t=${encodeURIComponent(token)}`;
}

export async function createBooking(db: Db, input: BookingInput): Promise<CreatedBooking> {
  // Idempotent retries: same key → same booking (a fresh token cannot be re-issued, so the client keeps it).
  const existing = await db.query<{ reference: string; status: string }>(`SELECT reference, status FROM bookings WHERE idempotency_key = $1`, [input.idempotencyKey]);
  if (existing[0]) throw new BookingRejected("duplicate_request");

  const [quote] = await db.query<{ id: string; request: QuoteRequest; options: { legs: QuoteLeg[]; options: QuoteOption[] }; expires_at: Date | string; is_demo: boolean }>(
    `SELECT id, request, options, expires_at, is_demo FROM quotes WHERE id = $1`,
    [input.quoteId],
  );
  if (!quote) throw new BookingRejected("quote_not_found");
  if (new Date(quote.expires_at).getTime() < Date.now()) throw new BookingRejected("quote_expired");
  const option = quote.options.options.find((o) => o.categoryCode === input.categoryCode);
  if (!option || !option.available) throw new BookingRejected("option_unavailable");

  const mode = bookingMode();
  const provider = paymentProvider();
  if (mode !== "request" && provider === "none") throw new BookingRejected("payments_disabled");

  const legs = quote.options.legs.map((l) => ({ ...l, pickupAt: new Date(l.pickupAt) }));
  const extras = priceExtras(tariff, input.extras, legs.length);
  const price: QuotePrice = {
    ...option.price,
    extras,
    totalMinor: option.price.legs.reduce((s, l) => s + l.totalMinor, 0) + extras.reduce((s, e) => s + e.amountMinor, 0),
  };
  price.vatMinor = tariff.pricesIncludeVat ? price.totalMinor - Math.round(price.totalMinor / (1 + tariff.vatRatePercent / 100)) : 0;

  const r = quote.request;
  const token = newToken();
  const reference = newReference();
  const status = mode === "request" ? "request_received" : "pending_payment";
  const holdExpires = new Date(Date.now() + tariff.holdMinutes * 60000);

  const booking = await db.tx(async (q) => {
    const [b] = await q.query<{ id: string }>(
      `INSERT INTO bookings (reference,status,locale,quote_id,category_code,vehicles_needed,trip_type,adults,children,infants,luggage,hand_luggage,special_luggage,
         extras,price_breakdown,total_minor,currency,customer_name,customer_email,customer_phone,customer_country,notes,marketing_consent,terms_accepted_at,
         manage_token_hash,idempotency_key,payment_provider,is_demo)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17,$18,$19,$20,$21,$22,$23,now(),$24,$25,$26,$27) RETURNING id`,
      [reference, status, input.locale, quote.id, option.categoryCode, option.vehicles, r.trip, r.adults, r.children, r.infants, r.luggage, r.handLuggage, r.special,
        JSON.stringify(input.extras), JSON.stringify(price), price.totalMinor, price.currency, input.customer.name, input.customer.email.toLowerCase(), input.customer.phone,
        input.customer.country ?? null, input.notes ?? null, input.marketingConsent, hashToken(token), input.idempotencyKey, mode === "request" ? "none" : provider, quote.is_demo],
    );
    const legRows: Array<{ legId: string; window: ReturnType<typeof occupationWindow> }> = [];
    for (const l of legs) {
      const flight = l.direction === "outbound" ? input.flightNumber : input.returnFlightNumber;
      const [leg] = await q.query<{ id: string }>(
        `INSERT INTO booking_legs (booking_id,direction,pickup_label,pickup_lat,pickup_lng,dropoff_label,dropoff_lat,dropoff_lng,pickup_at,est_minutes,est_km,flight_number,pickup_details)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13) RETURNING id`,
        [b.id, l.direction, l.fromLabel, l.from.lat, l.from.lng, l.toLabel, l.to.lat, l.to.lng, l.pickupAt.toISOString(), l.minutes, l.km, flight || null, l.direction === "outbound" ? input.pickupDetails ?? null : null],
      );
      legRows.push({ legId: leg.id, window: occupationWindow(tariff, l.pickupAt, l.minutes, l.toPickupMinutes, l.backToBaseMinutes) });
    }
    if (mode !== "request") {
      await allocate(q, { categoryCode: option.categoryCode, count: option.vehicles, legs: legRows, bookingId: b.id, kind: "hold", expiresAt: holdExpires });
    }
    await q.query(`INSERT INTO booking_access_tokens (token_hash, booking_id, purpose) VALUES ($1,$2,'checkout')`, [hashToken(token), b.id]);
    await q.query(`INSERT INTO booking_events (booking_id, type, data) VALUES ($1, 'created', $2)`, [b.id, JSON.stringify({ status, mode, provider })]);
    if (mode === "request") await queueBookingEmails(q, b.id, "request", token);
    return b;
  }).catch((e) => {
    if (e instanceof NoAvailabilityError || isExclusionViolation(e)) throw new BookingRejected("no_availability");
    throw e;
  });

  const confirm = confirmationUrl(input.locale, reference, token);
  if (mode === "request") return { reference, status, redirectUrl: confirm };

  if (provider === "mock") {
    const session = `mock_${booking.id}`;
    await db.query(`UPDATE bookings SET payment_session_id = $2 WHERE id = $1`, [booking.id, session]);
    return { reference, status, redirectUrl: `${pathFor("bookPayMock", input.locale)}?ref=${encodeURIComponent(reference)}&t=${encodeURIComponent(token)}` };
  }
  const s = await createCheckoutSession({
    bookingId: booking.id, reference, amountMinor: price.totalMinor, currency: price.currency,
    description: `youtransfers ${reference} — ${legs.map((l) => `${l.fromLabel} → ${l.toLabel}`).join(" / ")}`,
    email: input.customer.email, locale: input.locale,
    successUrl: `${siteUrl}${confirm}`, cancelUrl: `${siteUrl}${pathFor("static:book", input.locale)}?cancelled=${encodeURIComponent(reference)}`,
    idempotencyKey: input.idempotencyKey, expiresAt: new Date(Math.max(holdExpires.getTime(), Date.now() + 31 * 60000)),
  });
  await db.query(`UPDATE bookings SET payment_session_id = $2 WHERE id = $1`, [booking.id, s.id]);
  return { reference, status, redirectUrl: s.url };
}

/**
 * Called only from verified payment signals (Stripe signed webhook, or the mock provider outside
 * production). Idempotent by provider event id. Holds become assignments; if holds expired and the
 * vehicles were taken meanwhile, the booking becomes payment_received_unconfirmed for manual handling.
 */
export async function markPaid(db: Db, args: { provider: "stripe" | "mock"; eventId: string; eventType: string; bookingId: string; amountMinor: number; currency: string; payload: unknown }): Promise<string> {
  return db.tx(async (q) => {
    const inserted = await q.query(
      `INSERT INTO payment_events (id, provider, type, booking_id, payload) VALUES ($1,$2,$3,$4,$5) ON CONFLICT (id) DO NOTHING RETURNING id`,
      [args.eventId, args.provider, args.eventType, args.bookingId, JSON.stringify(args.payload)],
    );
    const [b] = await q.query<{ id: string; status: string; total_minor: number; currency: string; category_code: string; vehicles_needed: number }>(
      `SELECT id, status, total_minor, currency, category_code, vehicles_needed FROM bookings WHERE id = $1 FOR UPDATE`,
      [args.bookingId],
    );
    if (!b) throw new Error("booking_not_found");
    if (inserted.length === 0) return b.status; // duplicate event
    if (!["pending_payment", "expired"].includes(b.status)) return b.status;
    if (b.total_minor !== args.amountMinor || b.currency.toUpperCase() !== args.currency.toUpperCase()) {
      await q.query(`UPDATE bookings SET status = 'payment_received_unconfirmed', paid_at = now(), updated_at = now() WHERE id = $1`, [b.id]);
      await q.query(`INSERT INTO booking_events (booking_id, type, data) VALUES ($1, 'amount_mismatch', $2)`, [b.id, JSON.stringify({ expected: b.total_minor, got: args.amountMinor })]);
      return "payment_received_unconfirmed";
    }
    const converted = await q.query(
      `UPDATE vehicle_allocations SET kind = 'assignment', expires_at = NULL
       WHERE booking_id = $1 AND kind = 'hold' AND released_at IS NULL AND expires_at >= now() RETURNING id`,
      [b.id],
    );
    const [{ legs }] = await q.query<{ legs: number }>(`SELECT count(*)::int AS legs FROM booking_legs WHERE booking_id = $1`, [b.id]);
    let status = "confirmed";
    if (converted.length < legs * b.vehicles_needed) {
      // Hold lost: try to allocate again for the remaining legs.
      await q.query(`UPDATE vehicle_allocations SET released_at = now(), reason = 'reallocate' WHERE booking_id = $1 AND released_at IS NULL`, [b.id]);
      const legRows = await q.query<{ id: string; pickup_at: Date | string; est_minutes: number }>(`SELECT id, pickup_at, est_minutes FROM booking_legs WHERE booking_id = $1`, [b.id]);
      try {
        await q.query("SAVEPOINT realloc");
        await allocate(q, {
          categoryCode: b.category_code, count: b.vehicles_needed, bookingId: b.id, kind: "assignment",
          legs: legRows.map((l) => ({ legId: l.id, window: occupationWindow(tariff, new Date(l.pickup_at), l.est_minutes, 60, 60) })),
        });
        await q.query("RELEASE SAVEPOINT realloc");
      } catch (e) {
        if (!(e instanceof NoAvailabilityError) && !isExclusionViolation(e)) throw e;
        await q.query("ROLLBACK TO SAVEPOINT realloc");
        status = "payment_received_unconfirmed";
      }
    }
    await q.query(`UPDATE bookings SET status = $2, paid_at = now(), updated_at = now() WHERE id = $1`, [b.id, status]);
    await q.query(`INSERT INTO booking_events (booking_id, type, data) VALUES ($1, 'paid', $2)`, [b.id, JSON.stringify({ provider: args.provider, eventId: args.eventId, status })]);
    await queueBookingEmails(q, b.id, status === "confirmed" ? "confirmed" : "unconfirmed", null);
    return status;
  });
}

/** Releases holds when a checkout session expires or is abandoned. */
export async function releaseBooking(db: Db, bookingId: string, reason: string) {
  await db.tx(async (q) => {
    await q.query(`UPDATE vehicle_allocations SET released_at = now(), reason = $2 WHERE booking_id = $1 AND kind = 'hold' AND released_at IS NULL`, [bookingId, reason]);
    await q.query(`UPDATE bookings SET status = 'expired', updated_at = now() WHERE id = $1 AND status = 'pending_payment'`, [bookingId]);
  });
}

async function queueBookingEmails(q: Queryable, bookingId: string, kind: "confirmed" | "request" | "unconfirmed", token: string | null) {
  const [b] = await q.query<{ reference: string; locale: "en" | "es"; customer_name: string; customer_email: string; status: string; total_minor: number; currency: string; is_demo: boolean; vehicles_needed: number; category_code: string; adults: number; children: number; infants: number }>(
    `SELECT reference, locale, customer_name, customer_email, status, total_minor, currency, is_demo, vehicles_needed, category_code, adults, children, infants FROM bookings WHERE id = $1`,
    [bookingId],
  );
  const legs = await q.query<{ direction: string; pickup_at: Date | string; pickup_label: string; dropoff_label: string; flight_number: string | null }>(
    `SELECT direction, pickup_at, pickup_label, dropoff_label, flight_number FROM booking_legs WHERE booking_id = $1 ORDER BY pickup_at`,
    [bookingId],
  );
  const [cat] = await q.query<{ name_en: string; name_es: string }>(`SELECT name_en, name_es FROM vehicle_categories WHERE code = $1`, [b.category_code]);
  // Each email carries its own access token; earlier links (e.g. the confirmation page) stay valid.
  let t = token;
  if (!t) {
    t = newToken();
    await q.query(`INSERT INTO booking_access_tokens (token_hash, booking_id, purpose) VALUES ($1,$2,'email')`, [hashToken(t), bookingId]);
  }
  const data: BookingEmailData = {
    reference: b.reference, locale: b.locale, customerName: b.customer_name, status: b.status, totalMinor: b.total_minor, currency: b.currency, isDemo: b.is_demo,
    manageUrl: manageUrl(b.locale, b.reference, t), vehicles: b.vehicles_needed, categoryName: b.locale === "es" ? cat.name_es : cat.name_en, passengers: b.adults + b.children + b.infants,
    legs: legs.map((l) => ({ direction: l.direction, pickupAt: new Date(l.pickup_at), fromLabel: l.pickup_label, toLabel: l.dropoff_label, flightNumber: l.flight_number })),
  };
  const m = bookingEmail(kind, data);
  await enqueueEmail(q, { to: b.customer_email, template: `booking_${kind}`, locale: b.locale, subject: m.subject, html: m.html, text: m.text, bookingId });
  const ops = process.env.OPS_NOTIFICATION_EMAIL;
  if (ops) await enqueueEmail(q, { to: ops, template: `ops_${kind}`, locale: "es", subject: `[ops] ${b.reference} · ${kind}`, html: m.html, text: m.text, bookingId });
}

export interface BookingView {
  reference: string;
  status: string;
  locale: "en" | "es";
  isDemo: boolean;
  totalMinor: number;
  currency: string;
  vehicles: number;
  categoryCode: string;
  categoryName: { en: string; es: string };
  passengers: { adults: number; children: number; infants: number };
  luggage: number;
  customerName: string;
  priceBreakdown: QuotePrice;
  legs: Array<{ direction: string; pickupAt: string; from: string; to: string; km: number; minutes: number; flightNumber: string | null }>;
}

/** Looks a booking up by reference + manage token (constant-time hash comparison). */
export async function getBookingByToken(q: Queryable, reference: string, token: string): Promise<BookingView | null> {
  // Lookup by hash (primary key) and reference: no timing side-channel on the token itself.
  const [b] = await q.query<Record<string, unknown>>(
    `SELECT b.*, c.name_en, c.name_es FROM booking_access_tokens t
     JOIN bookings b ON b.id = t.booking_id JOIN vehicle_categories c ON c.code = b.category_code
     WHERE t.token_hash = $1 AND b.reference = $2 AND (t.expires_at IS NULL OR t.expires_at > now())`,
    [hashToken(token), reference],
  );
  if (!b) return null;
  const legs = await q.query<Record<string, unknown>>(`SELECT * FROM booking_legs WHERE booking_id = $1 ORDER BY pickup_at`, [b.id]);
  return {
    reference: b.reference as string, status: b.status as string, locale: b.locale as "en" | "es", isDemo: b.is_demo as boolean,
    totalMinor: b.total_minor as number, currency: b.currency as string, vehicles: b.vehicles_needed as number, categoryCode: b.category_code as string,
    categoryName: { en: b.name_en as string, es: b.name_es as string },
    passengers: { adults: b.adults as number, children: b.children as number, infants: b.infants as number }, luggage: b.luggage as number,
    customerName: b.customer_name as string, priceBreakdown: (typeof b.price_breakdown === "string" ? JSON.parse(b.price_breakdown) : b.price_breakdown) as QuotePrice,
    legs: legs.map((l) => ({ direction: l.direction as string, pickupAt: new Date(l.pickup_at as string).toISOString(), from: l.pickup_label as string, to: l.dropoff_label as string, km: Number(l.est_km), minutes: l.est_minutes as number, flightNumber: (l.flight_number as string) ?? null })),
  };
}
