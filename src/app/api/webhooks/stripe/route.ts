import type Stripe from "stripe";
import { after } from "next/server";
import { getDb } from "@/lib/db/client";
import { markPaid, releaseBooking } from "@/lib/booking/service";
import { deliverPending } from "@/lib/email/outbox";
import { error, json } from "@/lib/http";
import { stripe } from "@/lib/payments/stripe";

/** Stripe webhook — the ONLY way a Stripe payment confirms a booking. Signature verified on the raw body. */
export async function POST(req: Request) {
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  const sig = req.headers.get("stripe-signature");
  if (!secret || !sig) return error("not_configured", 400);
  const raw = await req.text();
  let event: Stripe.Event;
  try {
    event = stripe().webhooks.constructEvent(raw, sig, secret);
  } catch {
    return error("invalid_signature", 400);
  }
  const db = await getDb();
  try {
    if (event.type === "checkout.session.completed" || event.type === "checkout.session.async_payment_succeeded") {
      const s = event.data.object as Stripe.Checkout.Session;
      const bookingId = s.metadata?.booking_id;
      if (bookingId && s.payment_status === "paid") {
        await markPaid(db, { provider: "stripe", eventId: event.id, eventType: event.type, bookingId, amountMinor: s.amount_total ?? 0, currency: s.currency ?? "", payload: { session: s.id, payment_intent: s.payment_intent } });
        after(() => deliverPending(db));
      }
    } else if (event.type === "checkout.session.expired" || event.type === "checkout.session.async_payment_failed") {
      const s = event.data.object as Stripe.Checkout.Session;
      if (s.metadata?.booking_id) await releaseBooking(db, s.metadata.booking_id, event.type);
    }
    return json({ received: true });
  } catch (e) {
    console.error("stripe_webhook_failed", event.type, e);
    return error("server_error", 500); // Stripe retries
  }
}
