import Link from "next/link";
import { ContentSections } from "@/components/sections/ContentSections";
import { FinalCta } from "@/components/sections/FinalCta";
import { Hero } from "@/components/sections/Hero";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { FaqList } from "@/components/ui/FaqList";
import { guideById } from "@/lib/content/guides";
import { getDictionary } from "@/lib/i18n/dictionary";
import type { Locale } from "@/lib/i18n/locales";
import { getRoute, pathFor } from "@/lib/i18n/routes";
import { articleLd, breadcrumbLd, faqLd, graph, organizationLd, webPageLd } from "@/lib/seo/jsonld";
import { absoluteUrl } from "@/lib/seo/metadata";
import { destinationById } from "@/lib/content/destinations";
import { serviceById } from "@/lib/content/services";

function relatedLabel(key: string, locale: Locale): string {
  const [kind, id] = key.split(":");
  if (kind === "destination") return destinationById.get(id)?.copy[locale].h1 ?? key;
  if (kind === "service") return serviceById.get(id as never)?.card[locale].title ?? key;
  if (kind === "guide") return guideById.get(id)?.copy.h1 ?? key;
  if (key === "static:fleet") return getDictionary(locale).nav.fleet;
  return key;
}

export function GuidePage({ locale, id }: { locale: Locale; id: string }) {
  const t = getDictionary(locale);
  const g = guideById.get(id)!;
  const path = pathFor(`guide:${id}`, locale);
  const url = absoluteUrl(path);
  const crumbs = [
    { name: t.common.home, href: pathFor("static:home", locale) },
    { name: t.nav.guides, href: pathFor("static:guides", locale) },
    { name: g.copy.h1, href: path },
  ];
  const dateFmt = new Intl.DateTimeFormat(locale === "es" ? "es-ES" : "en-GB", { dateStyle: "long" }).format(new Date(g.reviewedAt));
  return (
    <>
      <JsonLd data={graph(organizationLd(), webPageLd({ url, name: g.copy.title, description: g.copy.description, locale, breadcrumbId: `${url}#breadcrumb` }), breadcrumbLd(url, crumbs.map((c) => ({ name: c.name, url: absoluteUrl(c.href) }))), articleLd({ url, headline: g.copy.h1, description: g.copy.description, dateModified: g.reviewedAt, locale }), ...(g.faqs.length ? [faqLd(url, g.faqs)] : []))} />
      <Hero compact title={g.copy.h1} breadcrumbs={<Breadcrumbs items={crumbs} dark />} />
      <article className="container-page max-w-3xl py-12">
        {g.copy.answer && <p className="rounded-[var(--radius-lg)] border-l-4 border-turquoise bg-white p-5 text-lg text-ink">{g.copy.answer}</p>}
        <div className="mt-8"><ContentSections sections={g.sections} /></div>
        {g.faqs.length > 0 && <div className="mt-8"><FaqList faqs={g.faqs} /></div>}
        {g.sources.length > 0 && (
          <section className="mt-8 text-sm text-ink-muted" aria-label={locale === "es" ? "Fuentes" : "Sources"}>
            <h2 className="font-display text-base font-semibold text-deep">{locale === "es" ? "Fuentes" : "Sources"}</h2>
            <ul className="mt-2 list-disc pl-5">
              {g.sources.map((s) => <li key={s.url}><a href={s.url} rel="noopener nofollow" className="underline">{s.label}</a> ({locale === "es" ? "consultado" : "accessed"} {s.accessed})</li>)}
            </ul>
          </section>
        )}
        <p className="mt-6 text-xs text-ink-muted">{t.common.lastReviewed}: <time dateTime={g.reviewedAt}>{dateFmt}</time></p>
        {g.related.length > 0 && (
          <nav className="mt-8" aria-label={locale === "es" ? "Relacionado" : "Related"}>
            <ul className="flex flex-wrap gap-2">
              {g.related.filter((k) => getRoute(k)?.published).map((k) => (
                <li key={k}><Link href={pathFor(k, locale)} className="btn btn-secondary min-h-10 text-sm">{relatedLabel(k, locale)}</Link></li>
              ))}
            </ul>
          </nav>
        )}
      </article>
      <FinalCta title={t.home.finalTitle} text={t.home.finalText} href={pathFor("static:book", locale)} cta={t.cta.getPrice} />
    </>
  );
}
