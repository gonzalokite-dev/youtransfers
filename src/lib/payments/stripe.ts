import "server-only";
import Stripe from "stripe";

let client: Stripe | null = null;
export function stripe(): Stripe {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) throw new Error("STRIPE_SECRET_KEY not configured");
  client ??= new Stripe(key);
  return client;
}

export async function createCheckoutSession(args: {
  bookingId: string;
  reference: string;
  amountMinor: number;
  currency: string;
  description: string;
  email: string;
  locale: "en" | "es";
  successUrl: string;
  cancelUrl: string;
  idempotencyKey: string;
  expiresAt: Date;
}): Promise<{ id: string; url: string }> {
  const s = await stripe().checkout.sessions.create(
    {
      mode: "payment",
      locale: args.locale,
      customer_email: args.email,
      client_reference_id: args.reference,
      metadata: { booking_id: args.bookingId, reference: args.reference },
      payment_intent_data: { metadata: { booking_id: args.bookingId, reference: args.reference } },
      line_items: [{ quantity: 1, price_data: { currency: args.currency.toLowerCase(), unit_amount: args.amountMinor, product_data: { name: args.description } } }],
      success_url: args.successUrl,
      cancel_url: args.cancelUrl,
      expires_at: Math.floor(args.expiresAt.getTime() / 1000),
    },
    { idempotencyKey: `checkout_${args.idempotencyKey}` },
  );
  if (!s.url) throw new Error("Stripe returned no checkout URL");
  return { id: s.id, url: s.url };
}
