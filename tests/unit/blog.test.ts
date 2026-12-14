import { describe, expect, it } from "vitest";
import { blogPosts, blogPostById } from "@/lib/content/blog";
import { extractLinks, resolveHref } from "@/lib/content/blog/links";
import type { BlogLocaleContent, BlogPost } from "@/lib/content/blog/types";
import { destinationById, destinations } from "@/lib/content/destinations";
import { staticPages } from "@/lib/content/pages";
import { services } from "@/lib/content/services";
import { serviceFlags } from "@/lib/config/business";
import { locales, type Locale } from "@/lib/i18n/locales";
import { getRoute } from "@/lib/i18n/routes";

const published = blogPosts.filter((p) => p.status === "published");

function allText(c: BlogLocaleContent): string[] {
  return [
    c.answer,
    ...c.sections.flatMap((s) =>
      s.blocks.flatMap((b) => {
        switch (b.type) {
          case "p": case "h3": return [b.text];
          case "ul": case "ol": return b.items;
          case "table": return [...b.rows.flat(), b.note ?? ""];
          case "callout": return [b.text];
          case "cta": return [`[x](${b.href})`];
        }
      }),
    ),
  ];
}

function linksOf(post: BlogPost, l: Locale) {
  return allText(post.locales[l]!).flatMap(extractLinks);
}

describe("blog", () => {
  it("publishes at least 10 posts in both English and Spanish", () => {
    const both = published.filter((p) => p.locales.en && p.locales.es);
    expect(both.length).toBeGreaterThanOrEqual(10);
  });

  it("every internal link resolves to a published page in the same locale", () => {
    const broken: string[] = [];
    for (const p of published) for (const l of locales) {
      if (!p.locales[l]) continue;
      for (const { target } of linksOf(p, l)) if (!resolveHref(target, l)) broken.push(`${p.id}:${l} → ${target}`);
    }
    expect(broken).toEqual([]);
  });

  it("every post links in-body to at least one service page, one destination page and one other post", () => {
    const weak: string[] = [];
    for (const p of published) for (const l of locales) {
      if (!p.locales[l]) continue;
      const t = linksOf(p, l).map((x) => x.target);
      const has = (prefix: string) => t.some((x) => x.startsWith(prefix));
      if (!has("@service:") || !has("@destination:") || !has("@blog:")) weak.push(`${p.id}:${l}`);
    }
    expect(weak).toEqual([]);
  });

  it("related posts, routes and services exist and are published", () => {
    for (const p of published) {
      for (const r of p.related) expect(blogPostById.get(r)?.status, `${p.id} related ${r}`).toBe("published");
      for (const d of p.routes) expect(destinationById.has(d), `${p.id} route ${d}`).toBe(true);
      for (const s of p.services) expect(getRoute(`service:${s}`)?.published, `${p.id} service ${s}`).toBe(true);
    }
  });

  it("every published post is linked from at least one other post (no orphans)", () => {
    const linked = new Set<string>();
    for (const p of published) {
      p.related.forEach((r) => linked.add(r));
      for (const l of locales) if (p.locales[l]) linksOf(p, l).forEach(({ target }) => target.startsWith("@blog:") && linked.add(target.slice(6)));
    }
    expect(published.filter((p) => !linked.has(p.id)).map((p) => p.id)).toEqual([]);
  });

  it("section ids are unique within a post and tables have consistent columns", () => {
    for (const p of published) for (const l of locales) {
      const c = p.locales[l];
      if (!c) continue;
      const ids = c.sections.map((s) => s.id);
      expect(new Set(ids).size, `${p.id}:${l}`).toBe(ids.length);
      for (const s of c.sections) for (const b of s.blocks) if (b.type === "table") for (const r of b.rows) expect(r.length, `${p.id}:${l} ${b.caption}`).toBe(b.head.length);
    }
  });
});

/**
 * Anti-cannibalisation: within each locale, a keyword (primary or secondary) is owned by ONE URL.
 * Covers service, destination, static and blog pages.
 */
describe("keyword ownership (no cannibalisation)", () => {
  const norm = (k: string) => k.toLowerCase().normalize("NFD").replace(/\p{Diacritic}/gu, "").replace(/['’]/g, "").replace(/\s+/g, " ").trim();
  for (const l of locales) {
    it(`each ${l} keyword targets a single URL`, () => {
      const owners = new Map<string, string[]>();
      const add = (url: string, kws: string[]) => {
        for (const k of new Set(kws.map(norm))) owners.set(k, [...(owners.get(k) ?? []), url]);
      };
      for (const s of services) if (serviceFlags[s.flag]) add(`service:${s.id}`, [s.seo[l].primaryKeyword, ...s.seo[l].secondaryKeywords]);
      for (const d of destinations) add(`destination:${d.id}`, [d.seo[l].primaryKeyword, ...d.seo[l].secondaryKeywords]);
      for (const p of staticPages) if (p.indexable && p.seo) add(`static:${p.id}`, [p.seo[l].primaryKeyword, ...p.seo[l].secondaryKeywords]);
      for (const p of published) { const c = p.locales[l]; if (c) add(`blog:${p.id}`, [c.seo.primaryKeyword, ...c.seo.secondaryKeywords]); }
      const clashes = [...owners].filter(([k, urls]) => k && k !== "—" && urls.length > 1).map(([k, urls]) => `${k} → ${urls.join(", ")}`);
      expect(clashes).toEqual([]);
    });

    it(`no ${l} blog post targets a destination route query ("<airport> to <destination>")`, () => {
      const names = destinations.map((d) => norm(d.copy[l].name));
      const bad: string[] = [];
      for (const p of published) {
        const c = p.locales[l];
        if (!c) continue;
        for (const k of [c.seo.primaryKeyword, ...c.seo.secondaryKeywords].map(norm)) {
          const routeLike = /(airport|aeropuerto).*\b(to|a|al)\b/.test(k);
          if (routeLike && names.some((n) => n !== "palma" && k.endsWith(n))) bad.push(`${p.id}:${l} "${k}"`);
        }
      }
      expect(bad).toEqual([]);
    });
  }
});
