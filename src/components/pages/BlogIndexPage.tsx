import { PostCard } from "@/components/blog/PostCard";
import { photoForRoute } from "@/lib/content/photos";
import { Hero } from "@/components/sections/Hero";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { clusterLabels, postsFor } from "@/lib/content/blog";
import type { Cluster } from "@/lib/content/blog/types";
import { staticPageById } from "@/lib/content/pages";
import { getDictionary } from "@/lib/i18n/dictionary";
import type { Locale } from "@/lib/i18n/locales";
import { pathFor } from "@/lib/i18n/routes";
import { breadcrumbLd, graph, organizationLd, webPageLd } from "@/lib/seo/jsonld";
import { absoluteUrl } from "@/lib/seo/metadata";

const order: Cluster[] = ["airport", "getting-around", "destinations", "ports"];

export function BlogIndexPage({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const c = staticPageById.get("guides")!.copy[locale];
  const path = pathFor("static:guides", locale);
  const url = absoluteUrl(path);
  const crumbs = [{ name: t.common.home, href: pathFor("static:home", locale) }, { name: "Blog", href: path }];
  const posts = postsFor(locale);
  const pillar = posts.find((p) => p.pillar);
  const itemList = { "@type": "ItemList", "@id": `${url}#list`, itemListElement: posts.map((p, i) => ({ "@type": "ListItem", position: i + 1, url: absoluteUrl(pathFor(`blog:${p.id}`, locale)), name: p.locales[locale]!.h1 })) };
  return (
    <>
      <JsonLd data={graph(organizationLd(), webPageLd({ url, name: c.title, description: c.description, locale, breadcrumbId: `${url}#breadcrumb`, type: "CollectionPage" }), breadcrumbLd(url, crumbs.map((x) => ({ name: x.name, url: absoluteUrl(x.href) }))), itemList)} />
      <Hero compact title={c.h1} sub={c.description} photo={photoForRoute("static:guides")} locale={locale} breadcrumbs={<Breadcrumbs items={crumbs} dark />} />
      <div className="container-page space-y-14 py-12">
        {pillar && (
          <section aria-label={pillar.locales[locale]!.h1}>
            <ul className="grid gap-5 md:grid-cols-2"><PostCard post={pillar} locale={locale} headingLevel={2} /></ul>
          </section>
        )}
        {order.map((cl) => {
          const list = posts.filter((p) => p.cluster === cl && p !== pillar);
          if (!list.length) return null;
          return (
            <section key={cl} aria-labelledby={`cl-${cl}`}>
              <h2 id={`cl-${cl}`} className="mb-5 text-title-2 font-bold">{clusterLabels[cl][locale]}</h2>
              <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{list.map((p, i) => <PostCard key={p.id} post={p} locale={locale} index={i} />)}</ul>
            </section>
          );
        })}
      </div>
    </>
  );
}
