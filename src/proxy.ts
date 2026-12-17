import { NextResponse, type NextRequest } from "next/server";
import { bookingEngineEnabled } from "@/lib/config/features";

const LOCALES = ["en", "es"] as const;

/**
 * Root language negotiation. "/" (the x-default URL) redirects with 307 to /en/ or /es/ based on
 * the saved language cookie or Accept-Language — never on IP. Crawlers without Accept-Language
 * get /en/. Every other URL is untouched.
 */
export function proxy(request: NextRequest) {
  if (request.nextUrl.pathname.startsWith("/api/")) {
    // Booking endpoints are closed while the engine is off (/api/leads is not matched).
    return bookingEngineEnabled ? NextResponse.next() : NextResponse.json({ error: "not_found" }, { status: 404 });
  }
  const cookie = request.cookies.get("NEXT_LOCALE")?.value;
  let locale: (typeof LOCALES)[number] = "en";
  if (cookie && (LOCALES as readonly string[]).includes(cookie)) {
    locale = cookie as (typeof LOCALES)[number];
  } else {
    const header = request.headers.get("accept-language") ?? "";
    const prefs = header
      .split(",")
      .map((part) => {
        const [tag, q] = part.trim().split(";q=");
        return { lang: tag.toLowerCase().slice(0, 2), q: q ? Number(q) : 1 };
      })
      .sort((a, b) => b.q - a.q);
    const match = prefs.find((p) => (LOCALES as readonly string[]).includes(p.lang));
    if (match) locale = match.lang as (typeof LOCALES)[number];
  }
  const url = request.nextUrl.clone();
  url.pathname = `/${locale}/`;
  const res = NextResponse.redirect(url, 307);
  res.headers.set("Vary", "Accept-Language, Cookie");
  return res;
}

export const config = { matcher: ["/", "/api/(bookings|quote|places|manage|payments|webhooks)/:path*"] };
