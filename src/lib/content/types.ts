import type { Locale } from "@/lib/i18n/locales";

export type Priority = "Alta" | "Media" | "Baja";
export type Intent =
  | "Transaccional"
  | "Comercial"
  | "Informacional"
  | "Informacional (precio)"
  | "Informacional (tiempo)"
  | "Navegacional";

/**
 * SEO mapping for one URL. `source` distinguishes opportunities validated in the keyword research
 * Excel from new proposals (brief: "Distingue las oportunidades validadas en el Excel de las nuevas").
 * `clusterVolume` is copied verbatim from the Excel "Resumen" tab and is never estimated.
 */
export interface SeoMapping {
  cluster: string | null;
  clusterVolume: number | null;
  market: "UK" | "ES" | "UK+ES" | "INT";
  primaryKeyword: string;
  secondaryKeywords: string[];
  intent: Intent;
  priority: Priority;
  source: "excel" | "proposed";
  justification: string;
}

export interface PageCopy {
  title: string;
  description: string;
  h1: string;
  /** Short, self-contained answer shown at the top (answer-first / GEO). */
  answer?: string;
  intro?: string;
}

export interface ContentSection {
  id?: string;
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  subsections?: Array<{ heading: string; paragraphs?: string[]; bullets?: string[] }>;
}

export interface Faq {
  q: string;
  a: string;
}

export interface LocalizedPage {
  copy: PageCopy;
  sections: ContentSection[];
  faqs?: Faq[];
}

export type LocalizedContent = Record<Locale, LocalizedPage>;
