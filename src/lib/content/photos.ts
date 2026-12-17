import data from "./photos.json";
import type { Localized } from "@/lib/i18n/locales";

/**
 * Photos of Mallorca (Wikimedia Commons, free licences). Files live in public/images/mallorca/,
 * metadata (alt text, author, licence) in photos.json. Credits are shown on /photo-credits.
 */
export interface Photo {
  src: string;
  alt: Localized<string>;
  author: string;
  license: string;
  licenseUrl: string;
  page: string;
}

export const photos: Record<string, Photo> = data;

/** Route key → photo name. Destinations use their own id. */
const byRoute: Record<string, string> = {
  "static:home": "hero",
  "static:destinations": "tramuntana",
  "static:fleet": "tramuntana",
  "static:about": "port-de-soller",
  "static:faqs": "trenc",
  "static:contact": "hero",
  "static:partners": "palma",
  "static:guides": "trenc",
  "service:airport": "airport",
  "service:private": "tramuntana",
  "service:minibus": "tramuntana",
  "service:family": "trenc",
  "service:group": "palma",
  "service:wedding": "pollensa",
  "service:hotelVilla": "cala-dor",
  "service:corporate": "palma",
  "blog:airport-transfer-with-children": "playa-de-muro",
  "blog:closest-resorts-to-palma-airport": "palmanova",
  "blog:palma-airport-bus": "airport",
  "blog:palma-airport-ees-passport-queues": "airport",
  "blog:palma-airport-guide": "airport",
  "blog:palma-airport-to-palma-city-centre": "palma",
  "blog:palma-cruise-port": "cruise",
  "blog:private-vs-shared-transfers": "tramuntana",
  "blog:soller-train": "train",
  "blog:taxi-from-palma-airport": "palma",
  "blog:uber-mallorca": "cala-millor",
  "blog:where-to-stay-in-mallorca": "hero",
};

export function photoForRoute(routeKey: string): Photo | undefined {
  const [kind, id] = routeKey.split(":");
  return photos[kind === "destination" ? id : byRoute[routeKey]];
}
