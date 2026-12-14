import "server-only";
import { isProduction } from "@/lib/config/env";
import type { Queryable } from "@/lib/db/client";

/**
 * Emails are queued in email_outbox inside the business transaction and delivered afterwards.
 * Outside production nothing is ever sent to real recipients: messages are marked "suppressed"
 * and can be read in the admin panel / console.
 */
export async function enqueueEmail(q: Queryable, m: { to: string; template: string; locale: string; subject: string; html: string; text: string; bookingId?: string }) {
  await q.query(
    `INSERT INTO email_outbox (to_address, template, locale, subject, html, text_body, booking_id) VALUES ($1,$2,$3,$4,$5,$6,$7)`,
    [m.to, m.template, m.locale, m.subject, m.html, m.text, m.bookingId ?? null],
  );
}

export async function deliverPending(q: Queryable): Promise<void> {
  const rows = await q.query<{ id: string; to_address: string; subject: string; html: string; text_body: string }>(
    `SELECT id, to_address, subject, html, text_body FROM email_outbox WHERE status = 'pending' AND attempts < 5 ORDER BY created_at LIMIT 20`,
  );
  for (const m of rows) {
    const key = process.env.RESEND_API_KEY;
    const from = process.env.EMAIL_FROM;
    if (!isProduction || !key || !from) {
      console.info(`[email suppressed] to=<redacted> subject="${m.subject}"`);
      await q.query(`UPDATE email_outbox SET status = 'suppressed' WHERE id = $1`, [m.id]);
      continue;
    }
    try {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json", "Idempotency-Key": m.id },
        body: JSON.stringify({ from, to: [m.to_address], subject: m.subject, html: m.html, text: m.text_body, reply_to: process.env.EMAIL_REPLY_TO || undefined }),
        signal: AbortSignal.timeout(8000),
      });
      if (!res.ok) throw new Error(`resend ${res.status}`);
      await q.query(`UPDATE email_outbox SET status = 'sent', sent_at = now(), attempts = attempts + 1 WHERE id = $1`, [m.id]);
    } catch (e) {
      await q.query(`UPDATE email_outbox SET attempts = attempts + 1, last_error = $2, status = CASE WHEN attempts + 1 >= 5 THEN 'failed' ELSE 'pending' END WHERE id = $1`, [m.id, String(e).slice(0, 500)]);
    }
  }
}
