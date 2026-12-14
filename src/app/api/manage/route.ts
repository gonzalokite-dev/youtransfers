import { getDb } from "@/lib/db/client";
import { error, json, readJson } from "@/lib/http";
import { manageUrl } from "@/lib/booking/service";
import { enqueueEmail, deliverPending } from "@/lib/email/outbox";
import { hashToken, newToken } from "@/lib/security/tokens";
import { clientIp, rateLimit, sameOrigin } from "@/lib/security/rate-limit";
import { appEnv } from "@/lib/config/env";
import { after } from "next/server";

/**
 * "Manage booking" access: reference + email → a fresh secure link is emailed to the booking address.
 * The response is identical whether or not the booking exists (no enumeration).
 */
export async function POST(req: Request) {
  if (!sameOrigin(req)) return error("forbidden", 403);
  const body = (await readJson(req).catch(() => ({}))) as { ref?: string; email?: string; locale?: string };
  const ref = (body.ref ?? "").trim().toUpperCase();
  const email = (body.email ?? "").trim().toLowerCase();
  const locale = body.locale === "es" ? "es" : "en";
  const db = await getDb();
  if (!(await rateLimit(db, "manage", clientIp(req.headers), 8, 900))) return error("rate_limited", 429);
  let devLink: string | undefined;
  if (/^YT-[A-Z0-9]{6}$/.test(ref) && email.includes("@")) {
    const [b] = await db.query<{ id: string; locale: "en" | "es" }>(`SELECT id, locale FROM bookings WHERE reference = $1 AND customer_email = $2`, [ref, email]);
    if (b) {
      const t = newToken();
      await db.query(`INSERT INTO booking_access_tokens (token_hash, booking_id, purpose, expires_at) VALUES ($1,$2,'manage', now() + interval '30 days')`, [hashToken(t), b.id]);
      const link = manageUrl(locale, ref, t);
      const subject = locale === "es" ? `Acceso a tu reserva ${ref}` : `Access to your booking ${ref}`;
      const text = `${locale === "es" ? "Abre este enlace para ver y gestionar tu reserva" : "Open this link to view and manage your booking"}:\n${link}`;
      await enqueueEmail(db, { to: email, template: "manage_link", locale, subject, html: `<p>${text.replace(/\n/g, "<br>")}</p>`, text, bookingId: b.id });
      after(() => deliverPending(db));
      if (appEnv === "development") devLink = link; // dev only: emails are not sent locally
    }
  }
  return json({ ok: true, devLink });
}
