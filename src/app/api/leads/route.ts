import { z } from "zod";
import { getDb } from "@/lib/db/client";
import { enqueueEmail, deliverPending } from "@/lib/email/outbox";
import { error, json, readJson } from "@/lib/http";
import { clientIp, rateLimit, sameOrigin } from "@/lib/security/rate-limit";
import { after } from "next/server";

const schema = z.object({
  leadType: z.enum(["contact", "partner", "group", "wedding", "corporate", "minibus", "hotelVilla", "airport", "private"]),
  locale: z.enum(["en", "es"]),
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(200),
  phone: z.string().trim().max(30).optional(),
  company: z.string().trim().max(120).optional(),
  dates: z.string().trim().max(120).optional(),
  people: z.coerce.number().int().min(0).max(1000).optional().or(z.literal("")),
  details: z.string().trim().min(5).max(3000),
  consent: z.literal(true),
  website: z.string().max(0).optional(), // honeypot must stay empty
});

export async function POST(req: Request) {
  if (!sameOrigin(req)) return error("forbidden", 403);
  const parsed = schema.safeParse(await readJson(req).catch(() => null));
  if (!parsed.success) return error("invalid_request", 422);
  const d = parsed.data;
  const db = await getDb();
  if (!(await rateLimit(db, "lead", clientIp(req.headers), 5, 3600))) return error("rate_limited", 429);
  await db.query(
    `INSERT INTO leads (lead_type, locale, name, email, phone, company, dates, people, details) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9)`,
    [d.leadType, d.locale, d.name, d.email.toLowerCase(), d.phone || null, d.company || null, d.dates || null, d.people === "" ? null : d.people ?? null, d.details],
  );
  const ops = process.env.OPS_NOTIFICATION_EMAIL;
  if (ops) {
    const text = `Nuevo contacto (${d.leadType})\n\n${d.details}`;
    await enqueueEmail(db, { to: ops, template: "ops_lead", locale: "es", subject: `[lead] ${d.leadType}`, html: `<pre>${text.replace(/</g, "&lt;")}</pre>`, text });
    after(() => deliverPending(db));
  }
  return json({ ok: true }, 201);
}
