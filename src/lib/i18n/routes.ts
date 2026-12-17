import { locales, type Locale, type Localized } from "./locales";
import { serviceFlags, business } from "@/lib/config/business";
import { staticPages, type StaticPageId } from "@/lib/content/pages";
import { services, type ServiceId } from "@/lib/content/services";
import { destinations } from "@/lib/content/destinations";
import { legalPages, type LegalId } from "@/lib/content/legal";
import { blogPosts } from "@/lib/content/blog";
import { bookingEngineEnabled, fleetPageEnabled } from "@/lib/config/features";

/**
 * Route registry — single source of truth for every public URL.
 * Used by the catch-all page, links, language switcher, hreflang, sitemap and keyword map.
 */
export type RouteDef =
  | { kind: "static"; id: StaticPageId }
  | { kind: "service"; id: ServiceId }
  | { kind: "destination"; id: string }
  | { kind: "legal"; id: LegalId }
  | { kind: "blog"; id: string }
  | { kind: "bookConfirmation" }
  | { kind: "bookPayMock" };

export interface RouteEntry {
  key: string;
  def: RouteDef;
  slug: Localized<string>;
  /** Published = rendered (otherwise 404). */
  published: boolean;
  /** Indexable = in sitemap, index,follow. */
  indexable: boolean;
  /** Locales where this URL exists (a blog post may exist in only one locale). */
  locales: readonly Locale[];
}

function build(): RouteEntry[] {
  const out: RouteEntry[] = [];
  for (const p of staticPages) {
    out.push({ key: `static:${p.id}`, def: { kind: "static", id: p.id }, slug: p.slug, published: p.id === "fleet" ? fleetPageEnabled : bookingEngineEnabled || (p.id !== "book" && p.id !== "manage"), indexable: p.indexable, locales });
  }
  for (const s of services) {
    const live = serviceFlags[s.flag];
    out.push({ key: `service:${s.id}`, def: { kind: "service", id: s.id }, slug: s.slug, published: live, indexable: live, locales });
  }
  for (const d of destinations) {
    out.push({ key: `destination:${d.id}`, def: { kind: "destination", id: d.id }, slug: d.slug, published: true, indexable: true, locales });
  }
  const legalReviewed = business.termsReviewed.status === "confirmed";
  for (const l of legalPages) {
    out.push({
      key: `legal:${l.id}`,
      def: { kind: "legal", id: l.id },
      slug: { en: `legal/${l.slug.en}`, es: `legal/${l.slug.es}` },
      published: true,
      indexable: legalReviewed,
      locales,
    });
  }
  for (const p of blogPosts) {
    const ls = locales.filter((l) => p.locales[l]);
    const slug = Object.fromEntries(locales.map((l) => [l, p.locales[l] ? `blog/${p.locales[l]!.slug}` : `__no-${l}__/${p.id}`])) as Localized<string>;
    const live = p.status === "published";
    out.push({ key: `blog:${p.id}`, def: { kind: "blog", id: p.id }, slug, published: live, indexable: live, locales: ls });
  }
  out.push({ key: "bookConfirmation", def: { kind: "bookConfirmation" }, slug: { en: "book/confirmation", es: "reservar/confirmacion" }, published: bookingEngineEnabled, indexable: false, locales });
  out.push({ key: "bookPayMock", def: { kind: "bookPayMock" }, slug: { en: "book/test-payment", es: "reservar/pago-prueba" }, published: bookingEngineEnabled, indexable: false, locales });
  return out;
}

export const routes: RouteEntry[] = build();
const byKey = new Map(routes.map((r) => [r.key, r]));
const bySlug: Record<Locale, Map<string, RouteEntry>> = {
  en: new Map(routes.map((r) => [r.slug.en, r])),
  es: new Map(routes.map((r) => [r.slug.es, r])),
};

export function getRoute(key: string): RouteEntry | undefined {
  return byKey.get(key);
}

export function resolveRoute(locale: Locale, segments: string[] | undefined): RouteEntry | undefined {
  const slug = (segments ?? []).map(decodeURIComponent).join("/");
  const r = bySlug[locale].get(slug);
  return r && r.published && r.locales.includes(locale) ? r : undefined;
}

/** Localised path with trailing slash, e.g. /en/fleet/ */
export function pathFor(key: string, locale: Locale): string {
  const r = byKey.get(key);
  if (!r) throw new Error(`Unknown route ${key}`);
  const slug = r.slug[locale];
  return slug ? `/${locale}/${slug}/` : `/${locale}/`;
}

/** Equivalent URLs in every active locale (for hreflang and the language switcher). */
export function alternatesFor(key: string): Partial<Record<Locale, string>> {
  const r = byKey.get(key);
  if (!r) return {};
  return Object.fromEntries(r.locales.map((l) => [l, pathFor(key, l)]));
}

export function isPublished(key: string): boolean {
  return byKey.get(key)?.published ?? false;
}
