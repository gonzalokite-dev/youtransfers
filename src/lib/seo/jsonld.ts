import { business, publicValue } from "@/lib/config/business";
import { siteUrl } from "@/lib/config/env";
import type { Faq } from "@/lib/content/types";
import { localeMeta, type Locale } from "@/lib/i18n/locales";

/**
 * JSON-LD generated from centralised business data. Only CONFIRMED values are emitted:
 * no invented address, phone, ratings, reviews or prices (brief §20).
 * LocalBusiness is not used until a verifiable address/service-area profile exists; the company is
 * described as an Organization providing a Service with areaServed = Mallorca.
 */
export const ids = {
  organization: `${siteUrl}/#organization`,
  website: `${siteUrl}/#website`,
  logo: `${siteUrl}/#logo`,
};

type Json = Record<string, unknown>;

export function organizationLd(): Json {
  const phone = publicValue(business.phone);
  const email = publicValue(business.email);
  const sameAs = publicValue(business.socialProfiles) ?? undefined;
  const contactPoint =
    phone || email
      ? [{ "@type": "ContactPoint", contactType: "customer service", telephone: phone ?? undefined, email: email ?? undefined, availableLanguage: ["en", "es"] }]
      : undefined;
  return {
    "@type": "Organization",
    "@id": ids.organization,
    name: publicValue(business.brandName),
    alternateName: publicValue(business.displayName),
    legalName: publicValue(business.legalName) ?? undefined,
    taxID: publicValue(business.taxId) ?? undefined,
    url: `${siteUrl}/`,
    logo: { "@type": "ImageObject", "@id": ids.logo, url: `${siteUrl}/icon-512.png`, width: 512, height: 512 },
    areaServed: { "@type": "Place", name: "Mallorca, Balearic Islands, Spain" },
    contactPoint,
    sameAs,
  };
}

export function websiteLd(): Json {
  return {
    "@type": "WebSite",
    "@id": ids.website,
    url: `${siteUrl}/`,
    name: "youtransfers",
    publisher: { "@id": ids.organization },
    inLanguage: ["en-GB", "es-ES"],
  };
}

export function webPageLd(args: { url: string; name: string; description: string; locale: Locale; breadcrumbId?: string; type?: string }): Json {
  return {
    "@type": args.type ?? "WebPage",
    "@id": `${args.url}#webpage`,
    url: args.url,
    name: args.name,
    description: args.description,
    inLanguage: localeMeta[args.locale].htmlLang,
    isPartOf: { "@id": ids.website },
    about: { "@id": ids.organization },
    breadcrumb: args.breadcrumbId ? { "@id": args.breadcrumbId } : undefined,
  };
}

export function breadcrumbLd(url: string, items: Array<{ name: string; url: string }>): Json {
  return {
    "@type": "BreadcrumbList",
    "@id": `${url}#breadcrumb`,
    itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: it.url })),
  };
}

export function serviceLd(args: { url: string; name: string; description: string; serviceType: string; areaName?: string }): Json {
  return {
    "@type": "Service",
    "@id": `${args.url}#service`,
    name: args.name,
    description: args.description,
    serviceType: args.serviceType,
    provider: { "@id": ids.organization },
    areaServed: { "@type": "Place", name: args.areaName ?? "Mallorca" },
    url: args.url,
  };
}

/** FAQPage only where the Q&A is visible on the page (brief: semantically appropriate). */
export function faqLd(url: string, faqs: Faq[]): Json {
  return {
    "@type": "FAQPage",
    "@id": `${url}#faq`,
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
}

export function articleLd(args: { url: string; headline: string; description: string; dateModified: string; datePublished?: string; locale: Locale; type?: "Article" | "BlogPosting"; section?: string; keywords?: string[]; wordCount?: number }): Json {
  return {
    "@type": args.type ?? "Article",
    ...(args.section ? { articleSection: args.section } : {}),
    ...(args.keywords?.length ? { keywords: args.keywords.join(", ") } : {}),
    ...(args.wordCount ? { wordCount: args.wordCount } : {}),
    image: `${siteUrl}/images/brand/og-default.jpg`,
    "@id": `${args.url}#article`,
    headline: args.headline,
    description: args.description,
    dateModified: args.dateModified,
    datePublished: args.datePublished ?? args.dateModified,
    inLanguage: localeMeta[args.locale].htmlLang,
    author: { "@id": ids.organization },
    publisher: { "@id": ids.organization },
    mainEntityOfPage: { "@id": `${args.url}#webpage` },
  };
}

export function graph(...nodes: Json[]): string {
  // Escape "<" to prevent breaking out of the script tag (XSS-safe JSON-LD).
  return JSON.stringify({ "@context": "https://schema.org", "@graph": nodes }).replace(/</g, "\\u003c");
}
