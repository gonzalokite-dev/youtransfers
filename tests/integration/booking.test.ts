import { beforeEach, describe, expect, it } from "vitest";
import { createTestDb, type Db } from "@/lib/db/client";
import { createQuote, type QuoteRequest } from "@/lib/booking/quote";
import { createBooking, getBookingByToken, markPaid, type BookingInput } from "@/lib/booking/service";
import { placeById } from "@/lib/geo/places";
import { madridDateString } from "@/lib/utils/time";

const loc = (id: string) => { const p = placeById.get(id)!; return { id: p.id, label: p.name, lat: p.lat, lng: p.lng, type: p.type }; };
const future = madridDateString(new Date(Date.now() + 10 * 86400000));
const req = (over: Partial<QuoteRequest> = {}): QuoteRequest => ({ trip: "oneway", from: loc("pmi"), to: loc("alcudia"), date: future, time: "12:00", adults: 2, children: 0, infants: 0, luggage: 2, handLuggage: 0, special: 0, ...over });
let n = 0;
const input = (quoteId: string, over: Partial<BookingInput> = {}): BookingInput => ({
  quoteId, categoryCode: "minibus-standard", locale: "en", idempotencyKey: `test-key-${Date.now()}-${n++}`, extras: [],
  customer: { name: "Test Person", email: "test@example.invalid", phone: "+34 600 000 000" }, termsAccepted: true, marketingConsent: false, ...over,
});
const tokenFrom = (url: string) => new URL(url, "http://x").searchParams.get("t")!;

describe("booking flow with anti-overbooking", () => {
  let db: Db;
  beforeEach(async () => { db = await createTestDb(); });

  it("quotes an available minibus with a DEMO price", async () => {
    const q = await createQuote(db, req());
    expect(q.isDemo).toBe(true);
    expect(q.options[0].available).toBe(true);
    expect(q.options[0].price.totalMinor).toBeGreaterThan(0);
  });

  it("creates a pending booking with a hold, then confirms on payment", async () => {
    const q = await createQuote(db, req());
    const b = await createBooking(db, input(q.id));
    expect(b.status).toBe("pending_payment");
    const [{ id }] = await db.query<{ id: string }>(`SELECT id FROM bookings WHERE reference = $1`, [b.reference]);
    const status = await markPaid(db, { provider: "mock", eventId: "evt1", eventType: "t", bookingId: id, amountMinor: q.options[0].price.totalMinor, currency: "EUR", payload: {} });
    expect(status).toBe("confirmed");
    // duplicate webhook is a no-op
    expect(await markPaid(db, { provider: "mock", eventId: "evt1", eventType: "t", bookingId: id, amountMinor: q.options[0].price.totalMinor, currency: "EUR", payload: {} })).toBe("confirmed");
    const view = await getBookingByToken(db, b.reference, tokenFrom(b.redirectUrl));
    expect(view?.reference).toBe(b.reference);
    expect(await getBookingByToken(db, b.reference, "wrong-token-wrong-token")).toBeNull();
    const kinds = await db.query<{ kind: string }>(`SELECT kind FROM vehicle_allocations WHERE booking_id = $1 AND released_at IS NULL`, [id]);
    expect(kinds.map((k) => k.kind)).toEqual(["assignment"]);
  });

  it("never sells more than 3 minibuses for the same time", async () => {
    for (let i = 0; i < 3; i++) {
      const q = await createQuote(db, req());
      await createBooking(db, input(q.id));
    }
    const q4 = await createQuote(db, req());
    expect(q4.options[0].available).toBe(false);
    expect(q4.options[0].reason).toBe("no_availability");
  });

  it("rejects the loser of a race for the last vehicle", async () => {
    const q1 = await createQuote(db, req({ adults: 16, luggage: 4 })); // 2 vehicles
    const q2 = await createQuote(db, req({ adults: 8 })); // 1 vehicle
    const q3 = await createQuote(db, req({ adults: 3 })); // 1 vehicle — quoted while still free
    await createBooking(db, input(q1.id));
    await createBooking(db, input(q2.id));
    await expect(createBooking(db, input(q3.id))).rejects.toMatchObject({ code: "no_availability" });
    const [{ c }] = await db.query<{ c: number }>(`SELECT count(*)::int c FROM vehicle_allocations WHERE released_at IS NULL`);
    expect(c).toBe(3);
  });

  it("blocks overlapping allocations at the database level", async () => {
    const [v] = await db.query<{ id: string }>(`SELECT id FROM vehicles LIMIT 1`);
    await db.query(`INSERT INTO vehicle_allocations (vehicle_id, kind, during) VALUES ($1,'block','[2027-01-01T10:00Z,2027-01-01T12:00Z)')`, [v.id]);
    await expect(db.query(`INSERT INTO vehicle_allocations (vehicle_id, kind, during) VALUES ($1,'block','[2027-01-01T11:00Z,2027-01-01T13:00Z)')`, [v.id])).rejects.toThrow();
    await db.query(`INSERT INTO vehicle_allocations (vehicle_id, kind, during) VALUES ($1,'block','[2027-01-01T12:00Z,2027-01-01T13:00Z)')`, [v.id]);
  });

  it("frees vehicles when a hold expires, and confirms late payments only if still free", async () => {
    const q = await createQuote(db, req());
    const b = await createBooking(db, input(q.id));
    const [{ id }] = await db.query<{ id: string }>(`SELECT id FROM bookings WHERE reference = $1`, [b.reference]);
    await db.query(`UPDATE vehicle_allocations SET expires_at = now() - interval '1 minute' WHERE booking_id = $1`, [id]);
    const status = await markPaid(db, { provider: "mock", eventId: "late", eventType: "t", bookingId: id, amountMinor: q.options[0].price.totalMinor, currency: "EUR", payload: {} });
    expect(status).toBe("confirmed");
  });

  it("flags a payment with the wrong amount instead of confirming", async () => {
    const q = await createQuote(db, req());
    const b = await createBooking(db, input(q.id));
    const [{ id }] = await db.query<{ id: string }>(`SELECT id FROM bookings WHERE reference = $1`, [b.reference]);
    expect(await markPaid(db, { provider: "mock", eventId: "bad", eventType: "t", bookingId: id, amountMinor: 1, currency: "EUR", payload: {} })).toBe("payment_received_unconfirmed");
  });

  it("rejects pickups that are too soon or outside Mallorca", async () => {
    const today = madridDateString(new Date());
    await expect(createQuote(db, req({ date: today, time: "00:00" }))).rejects.toMatchObject({ code: "too_soon" });
    await expect(createQuote(db, req({ to: { label: "Ibiza", lat: 38.9, lng: 1.43 } }))).rejects.toMatchObject({ code: "outside_area" });
  });
});
