import type { Locale } from "@/lib/i18n/locales";
import type { BlogPost, Cluster } from "./types";
import { palmaAirportGuide } from "./posts/palma-airport-guide";
import { taxiFromPalmaAirport } from "./posts/taxi-from-palma-airport";
import { airportToPalmaCentre } from "./posts/airport-to-palma-centre";
import { uberMallorca } from "./posts/uber-mallorca";
import { whereToStay } from "./posts/where-to-stay";
import { closestResorts } from "./posts/closest-resorts";
import { eesPassportQueues } from "./posts/ees-passport-queues";
import { sollerTrain } from "./posts/soller-train";
import { palmaCruisePort } from "./posts/palma-cruise-port";
import { palmaAirportBus } from "./posts/palma-airport-bus";
import { legacyPosts } from "./posts/legacy";

export const blogPosts: BlogPost[] = [
  palmaAirportGuide,
  taxiFromPalmaAirport,
  airportToPalmaCentre,
  palmaAirportBus,
  eesPassportQueues,
  closestResorts,
  whereToStay,
  uberMallorca,
  sollerTrain,
  palmaCruisePort,
  ...legacyPosts,
];

export const blogPostById = new Map(blogPosts.map((p) => [p.id, p]));

export const clusterLabels: Record<Cluster, Record<Locale, string>> = {
  airport: { en: "Palma Airport", es: "Aeropuerto de Palma" },
  "getting-around": { en: "Getting around Mallorca", es: "Moverse por Mallorca" },
  ports: { en: "Ports & cruises", es: "Puertos y cruceros" },
  destinations: { en: "Where to stay", es: "Dónde alojarse" },
};

export function postsFor(locale: Locale): BlogPost[] {
  return blogPosts.filter((p) => p.status === "published" && p.locales[locale]);
}

/** Posts that support a given service or destination (for reciprocal links from those pages). */
export function postsLinkingTo(locale: Locale, target: { service?: string; destination?: string }, limit = 3): BlogPost[] {
  return postsFor(locale)
    .filter((p) => (target.service && p.services.includes(target.service as never)) || (target.destination && p.routes.includes(target.destination)))
    .sort((a, b) => Number(Boolean(b.pillar)) - Number(Boolean(a.pillar)))
    .slice(0, limit);
}

export function readingMinutes(post: BlogPost, locale: Locale): number {
  const c = post.locales[locale];
  if (!c) return 0;
  const text = [c.answer, ...c.sections.flatMap((s) => s.blocks.map((b) => ("text" in b ? b.text : "items" in b ? b.items.join(" ") : "rows" in b ? b.rows.flat().join(" ") : ""))), ...c.faqs.map((f) => `${f.q} ${f.a}`)].join(" ");
  return Math.max(2, Math.round(text.split(/\s+/).length / 220));
}
