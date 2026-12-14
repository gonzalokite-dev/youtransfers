import { after } from "next/server";
import { paymentProvider } from "@/lib/config/env";
import { getDb } from "@/lib/db/client";
import { getBookingByToken, markPaid, releaseBooking } from "@/lib/booking/service";
import { deliverPending } from "@/lib/email/outbox";
import { error, json, readJson } from "@/lib/http";
import { sameOrigin } from "@/lib/security/rate-limit";

/** Test payment provider — only active outside production with no Stripe key configured. */
export async function POST(req: Request) {
  if (paymentProvider() !== "mock") return error("not_found", 404);
  if (!sameOrigin(req)) return error("forbidden", 403);
  const body = (await readJson(req).catch(() => ({}))) as { ref?: string; t?: string; outcome?: "success" | "failure" };
  const db = await getDb();
  const view = body.ref && body.t ? await getBookingByToken(db, body.ref, body.t) : null;
  if (!view) return error("not_found", 404);
  const [b] = await db.query<{ id: string; payment_session_id: string }>(`SELECT id, payment_session_id FROM bookings WHERE reference = $1`, [view.reference]);
  if (body.outcome === "failure") {
    await releaseBooking(db, b.id, "mock_payment_failed");
    return json({ status: "expired" });
  }
  const status = await markPaid(db, { provider: "mock", eventId: `mockevt_${b.payment_session_id}`, eventType: "mock.payment_succeeded", bookingId: b.id, amountMinor: view.totalMinor, currency: view.currency, payload: { simulated: true } });
  after(() => deliverPending(db));
  return json({ status });
}
