import { destinationById } from "@/lib/content/destinations";
import { services } from "@/lib/content/services";
import type { Dictionary } from "@/lib/i18n/dictionary";
import type { Locale } from "@/lib/i18n/locales";
import { isPublished, pathFor } from "@/lib/i18n/routes";

export interface NavLink { href: string; label: string; hint?: string }
export type NavEntry = ({ kind: "link" } & NavLink) | { kind: "group"; id: string; label: string; items: NavLink[]; footer?: NavLink; columns?: 1 | 2 };

/** Most-searched routes (keyword research priority), shown in the Destinations menu. */
const MENU_ROUTES = ["alcudia", "magaluf", "palmanova", "santa-ponsa", "cala-dor", "puerto-pollensa", "cala-millor", "palma"];

const routeLabel = (locale: Locale, name: string) => (locale === "es" ? `Aeropuerto a ${name}` : `Palma Airport to ${name}`);

/**
 * Top-level service links, ordered by search volume of each page's main keyword (keyword
 * research): the anchor text is the keyword itself, so every page of the site links to the
 * money pages with their target query.
 *  EN: palma airport transfer (2,450/mo) · mallorca private transfers (890) · minibus
 *  ES: traslados aeropuerto palma (530) · minibús mallorca (240) · transfer privado mallorca (220)
 */
const TOP_SERVICES: Record<Locale, Array<{ id: string; label: string }>> = {
  en: [
    { id: "airport", label: "Palma Airport Transfers" },
    { id: "private", label: "Private Transfers" },
    { id: "minibus", label: "Minibus Transfers" },
  ],
  es: [
    { id: "airport", label: "Traslados aeropuerto Palma" },
    { id: "minibus", label: "Minibús Mallorca" },
    { id: "private", label: "Transfer privado" },
  ],
};

/**
 * Main navigation. Links are rendered server-side (crawlable) and point at the money pages
 * (services, routes). Trust/support pages live in the footer.
 */
export function mainNav(locale: Locale, t: Dictionary): NavEntry[] {
  const top = TOP_SERVICES[locale].filter((s) => isPublished(`service:${s.id}`));
  const topIds = new Set(top.map((s) => s.id));
  const more = services
    .filter((s) => !topIds.has(s.id) && isPublished(`service:${s.id}`))
    .map((s) => ({ href: pathFor(`service:${s.id}`, locale), label: s.card[locale].title }));
  const routes = MENU_ROUTES.map((id) => destinationById.get(id))
    .filter((d): d is NonNullable<typeof d> => Boolean(d) && isPublished(`destination:${d!.id}`))
    .map((d) => ({ href: pathFor(`destination:${d.id}`, locale), label: routeLabel(locale, d.copy[locale].name), hint: `${d.approxMinutes} min` }));
  return [
    ...top.map((s): NavEntry => ({ kind: "link", href: pathFor(`service:${s.id}`, locale), label: s.label })),
    { kind: "group", id: "destinations", label: t.nav.destinations, items: routes, columns: 2, footer: { href: pathFor("static:destinations", locale), label: locale === "es" ? "Ver todos los destinos" : "See all destinations" } },
    ...(more.length ? [{ kind: "group" as const, id: "services", label: locale === "es" ? "Más servicios" : "More services", items: more }] : []),
    { kind: "link", href: pathFor("static:guides", locale), label: t.nav.guides },
  ];
}

/** Secondary links shown only inside the mobile menu (they are also in the footer). */
export function secondaryNav(locale: Locale, t: Dictionary): NavLink[] {
  return [
    { href: pathFor("static:about", locale), label: t.nav.about },
    { href: pathFor("static:faqs", locale), label: t.nav.faqs },
    { href: pathFor("static:contact", locale), label: t.nav.contact },
  ];
}
