import type { Locale } from "@/lib/i18n/locales";
import { getRoute, pathFor } from "@/lib/i18n/routes";

export const LINK_RE = /\[([^\]]+)\]\(([^)\s]+)\)/g;

/** Resolves a link target from blog markup to a URL for the locale, or null if it is not linkable. */
export function resolveHref(target: string, locale: Locale): string | null {
  if (/^https?:\/\//.test(target)) return target;
  if (!target.startsWith("@")) return null;
  const [key, query] = target.slice(1).split("?");
  if (key === "book") return `${pathFor("static:book", locale)}${query ? `?${query}` : ""}`;
  const r = getRoute(key);
  if (!r || !r.published || !r.locales.includes(locale)) return null;
  return pathFor(key, locale) + (query ? `?${query}` : "");
}

export function extractLinks(text: string): Array<{ anchor: string; target: string }> {
  return [...text.matchAll(LINK_RE)].map((m) => ({ anchor: m[1], target: m[2] }));
}
