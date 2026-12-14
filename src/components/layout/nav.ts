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
 * Main navigation: four entries. Links are rendered server-side (crawlable) and point at the
 * money pages (services, routes). Trust/support pages live in the footer.
 */
export function mainNav(locale: Locale, t: Dictionary): NavEntry[] {
  const svc = services
    .filter((s) => isPublished(`service:${s.id}`))
    .map((s) => ({ href: pathFor(`service:${s.id}`, locale), label: s.card[locale].title }));
  const routes = MENU_ROUTES.map((id) => destinationById.get(id))
    .filter((d): d is NonNullable<typeof d> => Boolean(d) && isPublished(`destination:${d!.id}`))
    .map((d) => ({ href: pathFor(`destination:${d.id}`, locale), label: routeLabel(locale, d.copy[locale].name), hint: `${d.approxMinutes} min` }));
  return [
    { kind: "group", id: "services", label: t.nav.services, items: svc },
    { kind: "group", id: "destinations", label: t.nav.destinations, items: routes, columns: 2, footer: { href: pathFor("static:destinations", locale), label: locale === "es" ? "Ver todos los destinos" : "See all destinations" } },
    { kind: "link", href: pathFor("static:fleet", locale), label: t.nav.fleet },
    { kind: "link", href: pathFor("static:guides", locale), label: t.nav.guides },
  ];
}

/** Secondary links shown only inside the mobile menu (they are also in the footer). */
export function secondaryNav(locale: Locale, t: Dictionary): NavLink[] {
  return [
    { href: pathFor("static:about", locale), label: t.nav.about },
    { href: pathFor("static:faqs", locale), label: t.nav.faqs },
    { href: pathFor("static:contact", locale), label: t.nav.contact },
    { href: pathFor("static:manage", locale), label: t.nav.manage },
  ];
}
