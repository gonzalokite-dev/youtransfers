import type { MetadataRoute } from "next";
import { allowIndexing, siteUrl } from "@/lib/config/env";

export default function robots(): MetadataRoute.Robots {
  // Outside production every page already sends noindex; crawling stays open so it is seen.
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/api/"] },
    ...(allowIndexing ? { sitemap: `${siteUrl}/sitemap.xml` } : {}),
  };
}
