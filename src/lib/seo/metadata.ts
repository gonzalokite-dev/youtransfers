import type { Metadata } from "next";
import { allowIndexing, siteUrl } from "@/lib/config/env";
import { localeMeta, type Locale } from "@/lib/i18n/locales";
import { alternatesFor, getRoute, pathFor } from "@/lib/i18n/routes";

export const OG_IMAGE = "/images/brand/og-default.jpg";

export function absoluteUrl(path: string): string {
  return `${siteUrl}${path}`;
}

interface BuildArgs {
  locale: Locale;
  routeKey: string;
  title: string;
  description: string;
  ogImage?: string;
  article?: { publishedTime: string; modifiedTime: string; section?: string };
}

/** Canonical, reciprocal hreflang (+x-default), robots and social metadata for one URL. */
export function buildMetadata({ locale, routeKey, title, description, ogImage, article }: BuildArgs): Metadata {
  const route = getRoute(routeKey);
  const path = pathFor(routeKey, locale);
  const alternates = alternatesFor(routeKey);
  const languages: Record<string, string> = {};
  for (const [l, p] of Object.entries(alternates)) languages[localeMeta[l as Locale].hreflang] = absoluteUrl(p);
  if (route && route.locales.length > 1) {
    // x-default: the root URL for the home page (language negotiation), English otherwise.
    languages["x-default"] = routeKey === "static:home" ? absoluteUrl("/") : absoluteUrl(alternates.en ?? path);
  }
  const indexable = allowIndexing && (route?.indexable ?? false);
  const image = ogImage ?? OG_IMAGE;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: absoluteUrl(path), languages },
    robots: indexable ? { index: true, follow: true } : { index: false, follow: route?.indexable ?? false },
    openGraph: {
      ...(article ? { type: "article" as const, publishedTime: article.publishedTime, modifiedTime: article.modifiedTime, section: article.section, authors: ["youtransfers"] } : { type: "website" as const }),
      title,
      description,
      url: absoluteUrl(path),
      siteName: "youtransfers",
      locale: localeMeta[locale].ogLocale,
      alternateLocale: route?.locales.filter((l) => l !== locale).map((l) => localeMeta[l].ogLocale),
      images: [{ url: image, width: 1200, height: 630, alt: "youtransfers" }],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}
