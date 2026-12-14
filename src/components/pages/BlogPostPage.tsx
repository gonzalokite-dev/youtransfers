import Link from "next/link";
import { CalendarDays, Clock, ArrowRight } from "lucide-react";
import { BlogBlocks } from "@/components/blog/BlogBlocks";
import { PostCard } from "@/components/blog/PostCard";
import { RichText } from "@/components/blog/RichText";
import { DestinationCard } from "@/components/sections/DestinationCard";
import { FinalCta } from "@/components/sections/FinalCta";
import { Hero } from "@/components/sections/Hero";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { FaqList } from "@/components/ui/FaqList";
import { Ring } from "@/components/ui/Logo";
import { blogPostById, clusterLabels, readingMinutes } from "@/lib/content/blog";
import { destinationById } from "@/lib/content/destinations";
import { serviceById } from "@/lib/content/services";
import { getDictionary } from "@/lib/i18n/dictionary";
import type { Locale } from "@/lib/i18n/locales";
import { isPublished, pathFor } from "@/lib/i18n/routes";
import { articleLd, breadcrumbLd, faqLd, graph, organizationLd, webPageLd } from "@/lib/seo/jsonld";
import { absoluteUrl } from "@/lib/seo/metadata";

const copy = {
  en: { updated: "Updated", toc: "In this guide", faq: "Frequently asked questions", sources: "Sources", accessed: "accessed", routes: "Transfers mentioned in this guide", related: "Keep reading", sideTitle: "Get a fixed price", sideText: "Price per vehicle, shown before you enter any personal details.", sideButton: "See prices and availability", services: "Our services", by: "youtransfers editorial team", reviewed: "Facts checked against the sources listed below." },
  es: { updated: "Actualizado", toc: "En esta guía", faq: "Preguntas frecuentes", sources: "Fuentes", accessed: "consultado", routes: "Traslados mencionados en esta guía", related: "Sigue leyendo", sideTitle: "Consulta tu precio cerrado", sideText: "Precio por vehículo, visible antes de dar datos personales.", sideButton: "Ver precio y disponibilidad", services: "Nuestros servicios", by: "Equipo editorial de youtransfers", reviewed: "Datos comprobados con las fuentes indicadas al final." },
};

export function bookHref(locale: Locale, booking?: { from?: string; to?: string }) {
  const q = new URLSearchParams({ trip: "oneway", ...(booking?.from ? { from: booking.from } : {}), ...(booking?.to ? { to: booking.to } : {}) });
  return `${pathFor("static:book", locale)}?${q.toString()}`;
}

export function BlogPostPage({ locale, id }: { locale: Locale; id: string }) {
  const t = getDictionary(locale);
  const k = copy[locale];
  const post = blogPostById.get(id)!;
  const c = post.locales[locale]!;
  const path = pathFor(`blog:${id}`, locale);
  const url = absoluteUrl(path);
  const intl = locale === "es" ? "es-ES" : "en-GB";
  const fmt = (d: string) => new Intl.DateTimeFormat(intl, { dateStyle: "long" }).format(new Date(d));
  const crumbs = [
    { name: t.common.home, href: pathFor("static:home", locale) },
    { name: "Blog", href: pathFor("static:guides", locale) },
    { name: c.h1, href: path },
  ];
  const minutes = readingMinutes(post, locale);
  const routes = post.routes.map((r) => destinationById.get(r)).filter((d): d is NonNullable<typeof d> => Boolean(d));
  const related = post.related.map((r) => blogPostById.get(r)).filter((p): p is NonNullable<typeof p> => Boolean(p && p.status === "published" && p.locales[locale]));
  const services = post.services.filter((s) => isPublished(`service:${s}`)).map((s) => serviceById.get(s)!);
  const ld = graph(
    organizationLd(),
    webPageLd({ url, name: c.title, description: c.description, locale, breadcrumbId: `${url}#breadcrumb` }),
    breadcrumbLd(url, crumbs.map((x) => ({ name: x.name, url: absoluteUrl(x.href) }))),
    articleLd({ url, headline: c.h1, description: c.description, datePublished: post.datePublished, dateModified: post.dateModified, locale, type: "BlogPosting", section: clusterLabels[post.cluster][locale], keywords: [c.seo.primaryKeyword, ...c.seo.secondaryKeywords.slice(0, 6)], wordCount: minutes * 220 }),
    ...(c.faqs.length ? [faqLd(url, c.faqs)] : []),
  );
  const book = bookHref(locale, post.booking);

  return (
    <>
      <JsonLd data={ld} />
      <Hero compact eyebrow={clusterLabels[post.cluster][locale]} title={c.h1} breadcrumbs={<Breadcrumbs items={crumbs} dark />}>
        <p className="flex flex-wrap gap-x-5 gap-y-1 text-sm text-white/85">
          <span className="inline-flex items-center gap-1.5"><CalendarDays size={15} aria-hidden="true" />{k.updated} <time dateTime={post.dateModified}>{fmt(post.dateModified)}</time></span>
          <span className="inline-flex items-center gap-1.5"><Clock size={15} aria-hidden="true" />{minutes} min</span>
          <span>{k.by}</span>
        </p>
      </Hero>

      <div className="container-page grid gap-12 py-10 lg:grid-cols-[minmax(0,1fr)_19rem]">
        <article className="min-w-0 max-w-3xl">
          <p className="rounded-[var(--radius-lg)] border-l-4 border-turquoise bg-white p-5 text-lg leading-relaxed text-ink"><RichText text={c.answer} locale={locale} /></p>

          {c.sections.length > 3 && (
            <nav aria-labelledby="toc" className="mt-8 rounded-[var(--radius-lg)] border border-line bg-white p-5">
              <h2 id="toc" className="font-display text-base font-semibold text-deep">{k.toc}</h2>
              <ol className="mt-2 grid gap-1 text-sm sm:grid-cols-2">
                {c.sections.map((s, i) => <li key={s.id}><a href={`#${s.id}`} className="text-cobalt hover:underline">{i + 1}. {s.heading}</a></li>)}
              </ol>
            </nav>
          )}

          <div className="prose-yt mt-8">
            {c.sections.map((s) => (
              <section key={s.id} id={s.id} aria-labelledby={`${s.id}-h`} className="scroll-mt-24">
                <h2 id={`${s.id}-h`}>{s.heading}</h2>
                <BlogBlocks blocks={s.blocks} locale={locale} />
              </section>
            ))}
          </div>

          {c.faqs.length > 0 && (
            <section className="mt-10" aria-labelledby="post-faq">
              <h2 id="post-faq" className="mb-4 text-title-2 font-bold">{k.faq}</h2>
              <FaqList faqs={c.faqs} />
            </section>
          )}

          {post.sources.length > 0 && (
            <section className="mt-10 text-sm text-ink-muted" aria-labelledby="post-sources">
              <h2 id="post-sources" className="font-display text-base font-semibold text-deep">{k.sources}</h2>
              <p className="mt-1">{k.reviewed}</p>
              <ul className="mt-2 list-disc space-y-1 pl-5">
                {post.sources.map((s) => <li key={s.url}><a href={s.url} rel="noopener nofollow" target="_blank" className="underline">{s.label}</a> ({k.accessed} {fmt(s.accessed)})</li>)}
              </ul>
            </section>
          )}
        </article>

        <aside className="space-y-5 lg:sticky lg:top-24 lg:self-start">
          <div className="on-dark rounded-[var(--radius-lg)] bg-deep p-5 text-white">
            <div className="flex items-center gap-2"><Ring color="sol" size={18} /><p className="font-display text-lg font-semibold text-white">{k.sideTitle}</p></div>
            <p className="mt-1 text-sm text-white/85">{k.sideText}</p>
            <Link href={book} className="btn btn-accent mt-4 w-full" data-track="blog_sidebar_cta">{k.sideButton}</Link>
          </div>
          {services.length > 0 && (
            <nav aria-labelledby="side-services" className="card p-5">
              <p id="side-services" className="font-display text-base font-semibold text-deep">{k.services}</p>
              <ul className="mt-2 space-y-1.5 text-sm">
                {services.map((s) => <li key={s.id}><Link href={pathFor(`service:${s.id}`, locale)} className="inline-flex items-center gap-1 text-cobalt hover:underline"><ArrowRight size={14} aria-hidden="true" />{s.card[locale].title}</Link></li>)}
              </ul>
            </nav>
          )}
        </aside>
      </div>

      {routes.length > 0 && (
        <section className="bg-surface-alt py-14" aria-labelledby="post-routes">
          <div className="container-page">
            <h2 id="post-routes" className="mb-6 text-title-2 font-bold">{k.routes}</h2>
            <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {routes.slice(0, 8).map((d, i) => (
                <DestinationCard key={d.id} index={i} href={pathFor(`destination:${d.id}`, locale)} name={d.copy[locale].name} text={d.copy[locale].cardText} km={d.approxKm} minutes={d.approxMinutes} approx={t.common.approx} cta={t.cta.seeRoute} />
              ))}
            </ul>
          </div>
        </section>
      )}

      {related.length > 0 && (
        <section className="py-14" aria-labelledby="post-related">
          <div className="container-page">
            <h2 id="post-related" className="mb-6 text-title-2 font-bold">{k.related}</h2>
            <ul className="grid gap-5 md:grid-cols-3">{related.slice(0, 3).map((p, i) => <PostCard key={p.id} post={p} locale={locale} index={i + 1} />)}</ul>
          </div>
        </section>
      )}

      <FinalCta title={t.home.finalTitle} text={t.home.finalText} href={book} cta={t.cta.getPrice} secondary={{ href: pathFor("service:airport", locale), label: t.nav.airport }} />
    </>
  );
}
