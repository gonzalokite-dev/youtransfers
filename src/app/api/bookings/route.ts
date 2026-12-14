import { after } from "next/server";
import { getDb } from "@/lib/db/client";
import { BookingRejected, bookingInputSchema, createBooking } from "@/lib/booking/service";
import { deliverPending } from "@/lib/email/outbox";
import { error, json, readJson } from "@/lib/http";
import { clientIp, rateLimit, sameOrigin } from "@/lib/security/rate-limit";

export async function POST(req: Request) {
  if (!sameOrigin(req)) return error("forbidden", 403);
  let body: unknown;
  try {
    body = await readJson(req);
  } catch {
    return error("invalid_json");
  }
  const parsed = bookingInputSchema.safeParse(body);
  if (!parsed.success) return error("invalid_request", 422, { fields: [...new Set(parsed.error.issues.map((i) => i.path.join(".")))] });
  const db = await getDb();
  if (!(await rateLimit(db, "booking", clientIp(req.headers), 10, 600))) return error("rate_limited", 429);
  try {
    const created = await createBooking(db, parsed.data);
    after(() => deliverPending(db));
    return json(created, 201);
  } catch (e) {
    if (e instanceof BookingRejected) return error(e.code, 409);
    console.error("booking_failed", e);
    return error("server_error", 500);
  }
}
