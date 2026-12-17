import type { MetadataRoute } from "next";
import { localeMeta, type Locale } from "@/lib/i18n/locales";
import { alternatesFor, routes } from "@/lib/i18n/routes";
import { photoForRoute } from "@/lib/content/photos";
import { absoluteUrl } from "@/lib/seo/metadata";

/** Every indexable URL, with its hreflang alternates and main photo. */
export default function sitemap(): MetadataRoute.Sitemap {
  return routes
    .filter((r) => r.published && r.indexable)
    .flatMap((r) => {
      const alternates = alternatesFor(r.key);
      const languages = Object.fromEntries(Object.entries(alternates).map(([l, p]) => [localeMeta[l as Locale].hreflang, absoluteUrl(p)]));
      const photo = photoForRoute(r.key);
      return Object.values(alternates).map((p) => ({
        url: absoluteUrl(p),
        alternates: { languages },
        ...(photo ? { images: [absoluteUrl(photo.src)] } : {}),
      }));
    });
}
