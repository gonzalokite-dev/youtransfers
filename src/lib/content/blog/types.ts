import type { Locale } from "@/lib/i18n/locales";
import type { ServiceId } from "@/lib/content/services";
import type { Faq } from "@/lib/content/types";

/**
 * Blog content model.
 *
 * Inline text supports two marks:
 *   **bold**
 *   [anchor](@service:airport)  [anchor](@destination:alcudia)  [anchor](@blog:taxi-from-palma-airport)
 *   [anchor](@static:fleet)     [anchor](@book?from=pmi&to=alcudia)   [anchor](https://external.example)
 * Internal targets are route keys resolved per locale (see links.ts); unknown or unpublished
 * targets fail the content tests, so a typo can never ship a broken link.
 */
export type Cluster = "airport" | "getting-around" | "ports" | "destinations";

export type Block =
  | { type: "p"; text: string }
  | { type: "ul" | "ol"; items: string[] }
  | { type: "h3"; text: string }
  | { type: "table"; caption: string; head: string[]; rows: string[][]; note?: string }
  | { type: "callout"; tone: "info" | "tip" | "warning"; title?: string; text: string }
  | { type: "cta"; title: string; text: string; button: string; href: string };

export interface BlogSection {
  id: string;
  heading: string;
  blocks: Block[];
}

export interface BlogSeo {
  primaryKeyword: string;
  secondaryKeywords: string[];
  /** Monthly volume / KD of the primary keyword as given in the keyword research Excel. */
  volume: number | null;
  kd: number | null;
  clusterVolume: number | null;
  excelId: number | null;
  source: "excel" | "proposed";
  note?: string;
}

export interface BlogLocaleContent {
  slug: string; // without the "blog/" prefix
  title: string; // <title>, ≤ 70 chars
  description: string; // meta description, 70–165 chars
  h1: string;
  excerpt: string; // card text
  answer: string; // direct answer shown first (GEO / featured snippet)
  sections: BlogSection[];
  faqs: Faq[];
  seo: BlogSeo;
}

export interface BlogSource {
  label: string;
  url: string;
  accessed: string; // YYYY-MM-DD
}

export interface BlogPost {
  id: string;
  cluster: Cluster;
  status: "published" | "draft";
  pillar?: boolean;
  datePublished: string;
  dateModified: string;
  locales: Partial<Record<Locale, BlogLocaleContent>>;
  /** Service pages this post supports (linked from the post and linking back to it). */
  services: ServiceId[];
  /** Destination ids shown as route cards (and linking back to the post). */
  routes: string[];
  /** Related blog post ids (cluster links). */
  related: string[];
  /** Pre-fills the booking CTA. Gazetteer place ids. */
  booking?: { from?: string; to?: string };
  sources: BlogSource[];
}
