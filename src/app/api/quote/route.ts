import { getDb } from "@/lib/db/client";
import { createQuote, QuoteRejected, quoteRequestSchema } from "@/lib/booking/quote";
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
  const parsed = quoteRequestSchema.safeParse(body);
  if (!parsed.success) return error("invalid_request", 422, { issues: parsed.error.issues.map((i) => i.path.join(".")) });
  const db = await getDb();
  if (!(await rateLimit(db, "quote", clientIp(req.headers), 60, 600))) return error("rate_limited", 429);
  try {
    return json(await createQuote(db, parsed.data));
  } catch (e) {
    if (e instanceof QuoteRejected) return error(e.code, 422);
    console.error("quote_failed", e);
    return error("server_error", 500);
  }
}
