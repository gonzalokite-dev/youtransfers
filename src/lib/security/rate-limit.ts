import "server-only";
import { createHash } from "node:crypto";
import type { Queryable } from "@/lib/db/client";

/** Fixed-window rate limit stored in the database (works across serverless instances). */
export async function rateLimit(db: Queryable, bucket: string, identity: string, limit: number, windowSeconds: number): Promise<boolean> {
  const key = `${bucket}:${createHash("sha256").update(identity).digest("hex").slice(0, 32)}`;
  const rows = await db.query<{ count: number }>(
    `INSERT INTO rate_limits (key, count, window_start) VALUES ($1, 1, now())
     ON CONFLICT (key) DO UPDATE SET
       count = CASE WHEN rate_limits.window_start < now() - make_interval(secs => $2) THEN 1 ELSE rate_limits.count + 1 END,
       window_start = CASE WHEN rate_limits.window_start < now() - make_interval(secs => $2) THEN now() ELSE rate_limits.window_start END
     RETURNING count`,
    [key, windowSeconds],
  );
  return rows[0].count <= limit;
}

export function clientIp(headers: Headers): string {
  return headers.get("x-forwarded-for")?.split(",")[0]?.trim() || headers.get("x-real-ip") || "local";
}

/** Same-origin check for state-changing JSON endpoints (CSRF defence in depth). */
export function sameOrigin(req: Request): boolean {
  const origin = req.headers.get("origin");
  if (!origin) return true; // non-browser clients; cookies are not used for these endpoints
  try {
    return new URL(origin).host === new URL(req.url).host || new URL(origin).host === req.headers.get("host");
  } catch {
    return false;
  }
}
