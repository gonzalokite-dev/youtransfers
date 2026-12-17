import { guides, type Guide } from "@/lib/content/guides";
import type { ServiceId } from "@/lib/content/services";
import type { Block, BlogPost, Cluster } from "../types";

/**
 * Single-locale guides written before the blog existed, carried over as blog posts.
 * Guides superseded by a bilingual post (taxi, bus) are not migrated.
 */
const MIGRATE: Record<string, { id: string; cluster: Cluster; slug: string; extraBlocks?: Block[]; related: string[] }> = {
  "private-vs-shared-en": {
    id: "private-vs-shared-transfers",
    cluster: "airport",
    slug: "private-vs-shared-airport-transfers-mallorca",
    related: ["taxi-from-palma-airport", "palma-airport-guide", "closest-resorts-to-palma-airport"],
    extraBlocks: [{ type: "p", text: "See how a [private airport transfer](@service:airport) works, or see our [minibus transfers](@service:minibus) for larger families and luggage. For larger parties, our [group transfers](@service:group) page explains how we plan several vehicles. On long routes such as [Calas de Mallorca](@destination:calas-de-mallorca) or [Alcúdia](@destination:alcudia), hotel stops on a shuttle add the most time. Comparing with a taxi? See our [Palma Airport taxi fares](@blog:taxi-from-palma-airport)." }],
  },
  "children-en": {
    id: "airport-transfer-with-children",
    cluster: "airport",
    slug: "mallorca-airport-transfer-with-children",
    related: ["palma-airport-guide", "where-to-stay-in-mallorca", "palma-airport-ees-passport-queues"],
    extraBlocks: [{ type: "p", text: "Book a [private airport transfer](@service:airport) with child seats requested in advance. Families heading north often choose the bay of Alcúdia: see the [Palma Airport to Alcúdia transfer](@destination:alcudia) or [Playa de Muro](@destination:playa-de-muro). If you are still choosing a base, read [where to stay in Mallorca](@blog:where-to-stay-in-mallorca)." }],
  },
};

const serviceOf = (key: string): ServiceId | null => (key.startsWith("service:") ? (key.slice(8) as ServiceId) : null);
const destOf = (key: string) => (key.startsWith("destination:") ? key.slice(12) : null);

function convert(g: Guide): BlogPost {
  const m = MIGRATE[g.id];
  const sections = g.sections.map((s, i) => ({
    id: `s${i + 1}`,
    heading: s.heading,
    blocks: [
      ...(s.paragraphs ?? []).map((text): Block => ({ type: "p", text })),
      ...(s.bullets ? [{ type: "ul", items: s.bullets } as Block] : []),
      ...(s.subsections ?? []).flatMap((ss): Block[] => [{ type: "h3", text: ss.heading }, ...(ss.paragraphs ?? []).map((text): Block => ({ type: "p", text })), ...(ss.bullets ? [{ type: "ul", items: ss.bullets } as Block] : [])]),
    ],
  }));
  if (m.extraBlocks) sections[sections.length - 1].blocks.push(...m.extraBlocks);
  return {
    id: m.id,
    cluster: m.cluster,
    status: g.status,
    datePublished: g.reviewedAt,
    dateModified: g.reviewedAt,
    locales: {
      [g.locale]: {
        slug: m.slug,
        title: g.copy.title.includes("youtransfers") ? g.copy.title : `${g.copy.title}`,
        description: g.copy.description,
        h1: g.copy.h1,
        excerpt: g.copy.description,
        answer: g.copy.answer,
        sections,
        faqs: g.faqs,
        seo: {
          primaryKeyword: g.seo.primaryKeyword,
          secondaryKeywords: g.seo.secondaryKeywords,
          volume: null,
          kd: null,
          clusterVolume: g.seo.clusterVolume,
          excelId: null,
          source: g.seo.source === "excel" ? "excel" : "proposed",
          note: g.seo.justification,
        },
      },
    },
    services: g.related.map(serviceOf).filter((x): x is ServiceId => Boolean(x)),
    routes: g.related.map(destOf).filter((x): x is string => Boolean(x)),
    related: m.related,
    booking: { from: "pmi" },
    sources: g.sources,
  };
}

export const legacyPosts: BlogPost[] = guides.filter((g) => MIGRATE[g.id]).map(convert);
