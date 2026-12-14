import { getDb } from "@/lib/db/client";
import { getBookingByToken } from "@/lib/booking/service";
import { releaseExpiredHolds } from "@/lib/booking/availability";
import { error, json } from "@/lib/http";
import { clientIp, rateLimit } from "@/lib/security/rate-limit";

/** Booking details for the confirmation / manage pages. Requires reference + secret token. */
export async function GET(req: Request) {
  const url = new URL(req.url);
  const ref = url.searchParams.get("ref") ?? "";
  const token = url.searchParams.get("t") ?? "";
  if (!/^YT-[A-Z0-9]{6}$/.test(ref) || token.length < 20) return error("not_found", 404);
  const db = await getDb();
  if (!(await rateLimit(db, "status", clientIp(req.headers), 120, 600))) return error("rate_limited", 429);
  await releaseExpiredHolds(db);
  const b = await getBookingByToken(db, ref, token);
  return b ? json(b) : error("not_found", 404);
}
