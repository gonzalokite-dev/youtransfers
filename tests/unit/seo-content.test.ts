import { describe, expect, it } from "vitest";
import { destinations } from "@/lib/content/destinations";
import { blogPosts } from "@/lib/content/blog";
import { staticPages } from "@/lib/content/pages";
import { services } from "@/lib/content/services";
import { locales } from "@/lib/i18n/locales";
import { routes } from "@/lib/i18n/routes";
import { serviceFlags } from "@/lib/config/business";

const metas: Array<{ where: string; title: string; description: string; indexable: boolean }> = [];
for (const l of locales) {
  for (const d of destinations) metas.push({ where: `destination:${d.id}:${l}`, ...d.copy[l], indexable: true });
  for (const s of services) if (serviceFlags[s.flag]) metas.push({ where: `service:${s.id}:${l}`, ...s.content[l].copy, indexable: true });
  for (const p of staticPages) metas.push({ where: `static:${p.id}:${l}`, ...p.copy[l], indexable: p.indexable });
}
for (const p of blogPosts) for (const l of locales) { const c = p.locales[l]; if (c && p.status === "published") metas.push({ where: `blog:${p.id}:${l}`, title: c.title, description: c.description, indexable: true }); }

describe("SEO content registry", () => {
  it("titles fit in search results (≤ 70 chars) and are unique", () => {
    const long = metas.filter((m) => m.title.length > 70).map((m) => `${m.where} (${m.title.length})`);
    expect(long).toEqual([]);
    const seen = new Map<string, string>();
    for (const m of metas.filter((x) => x.indexable)) {
      expect(seen.get(m.title), `duplicate title ${m.title}`).toBeUndefined();
      seen.set(m.title, m.where);
    }
  });
  it("indexable pages have a meta description of 70–165 chars, unique", () => {
    const bad = metas.filter((m) => m.indexable && (m.description.length < 70 || m.description.length > 165)).map((m) => `${m.where} (${m.description.length})`);
    expect(bad).toEqual([]);
    const ds = metas.filter((m) => m.indexable).map((m) => m.description);
    expect(new Set(ds).size).toBe(ds.length);
  });
  it("every route has a unique slug per locale", () => {
    for (const l of locales) {
      const slugs = routes.filter((r) => r.locales.includes(l)).map((r) => r.slug[l]);
      expect(new Set(slugs).size).toBe(slugs.length);
    }
  });
  it("unconfirmed services are not published", () => {
    for (const s of services) {
      const r = routes.find((x) => x.key === `service:${s.id}`)!;
      expect(r.published).toBe(serviceFlags[s.flag]);
    }
  });
});
