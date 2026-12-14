import { FromTheBlog } from "@/components/blog/FromTheBlog";
import Link from "next/link";
import { Clock, Route } from "lucide-react";
import { BookingWidget } from "@/components/booking/BookingWidget";
import { widgetText } from "@/components/booking/widgetText";
import { DestinationCard } from "@/components/sections/DestinationCard";
import { FinalCta } from "@/components/sections/FinalCta";
import { Hero } from "@/components/sections/Hero";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { FaqList } from "@/components/ui/FaqList";
import { Ring } from "@/components/ui/Logo";
import { FromPrice } from "@/components/booking/FromPrice";
import { destinationById } from "@/lib/content/destinations";
import { placeToLocation } from "@/lib/geo/client-places";
import { mapsProviderConfigured } from "@/lib/geo/provider";
import { getDictionary } from "@/lib/i18n/dictionary";
import type { Locale } from "@/lib/i18n/locales";
import { pathFor } from "@/lib/i18n/routes";
import { breadcrumbLd, faqLd, graph, organizationLd, serviceLd, webPageLd } from "@/lib/seo/jsonld";
import { absoluteUrl } from "@/lib/seo/metadata";

const REVIEWED = "2026-12-13";

export function DestinationPage({ locale, id }: { locale: Locale; id: string }) {
  const t = getDictionary(locale);
  const d = destinationById.get(id)!;
  const c = d.copy[locale];
  const path = pathFor(`destination:${id}`, locale);
  const url = absoluteUrl(path);
  const crumbs = [
    { name: t.common.home, href: pathFor("static:home", locale) },
    { name: t.nav.destinations, href: pathFor("static:destinations", locale) },
    { name: c.name, href: path },
  ];
  const ld = graph(
    organizationLd(),
    webPageLd({ url, name: c.title, description: c.description, locale, breadcrumbId: `${url}#breadcrumb` }),
    breadcrumbLd(url, crumbs.map((x) => ({ name: x.name, url: absoluteUrl(x.href) }))),
    serviceLd({ url, name: c.h1, description: c.answer, serviceType: "Private airport transfer", areaName: c.name }),
    faqLd(url, c.faqs),
  );
  const nearby = d.nearby.map((n) => destinationById.get(n)).filter((x): x is NonNullable<typeof x> => Boolean(x));
  const dateFmt = new Intl.DateTimeFormat(locale === "es" ? "es-ES" : "en-GB", { dateStyle: "long" }).format(new Date(REVIEWED));

  return (
    <>
      <JsonLd data={ld} />
      <Hero compact title={c.h1} sub={c.answer} breadcrumbs={<Breadcrumbs items={crumbs} dark />}>
        <div className="mb-4 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold text-white">
          <span className="inline-flex items-center gap-1.5"><Route size={16} aria-hidden="true" className="text-sun" />{t.destination.distance}: {t.common.approx} {d.approxKm} km</span>
          <span className="inline-flex items-center gap-1.5"><Clock size={16} aria-hidden="true" className="text-sun" />{t.destination.duration}: {t.common.approx} {d.approxMinutes} min</span>
          <FromPrice destinationId={d.id} locale={locale} />
        </div>
        <BookingWidget locale={locale} bookPath={pathFor("static:book", locale)} text={widgetText(t, locale)} initialFrom={placeToLocation("pmi")} initialTo={placeToLocation(d.placeId)} remotePlaces={mapsProviderConfigured()} pageType="destination" />
      </Hero>

      <div className="container-page grid gap-12 py-12 lg:grid-cols-[1fr_20rem]">
        <article className="prose-yt min-w-0 max-w-3xl">
          <h2>{t.destination.about} {c.name}</h2>
          {c.about.map((p) => <p key={p}>{p}</p>)}
          <h2>{t.destination.journey}</h2>
          <p>{c.journey}</p>
          <p className="text-sm">{t.destination.estimateNote}</p>
          <h2>{t.destination.tips}</h2>
          <ul>{c.tips.map((x) => <li key={x}>{x}</li>)}</ul>
          <h2>{t.destination.vehicles}</h2>
          <p>{t.destination.vehiclesText} <Link href={pathFor("static:fleet", locale)} className="font-semibold text-cobalt underline">{t.cta.viewFleet}</Link></p>
          <h2>{t.destination.pickup}</h2>
          <p>{t.destination.pickupText}</p>
          <h2>{t.destination.luggage}</h2>
          <p>{t.destination.luggageText}</p>
          <h2>{t.destination.return}</h2>
          <p>{t.destination.returnText}</p>

          <h2>{t.destination.compareTitle}</h2>
          <div className="not-prose -mx-4 overflow-x-auto px-4">
            <table className="w-full min-w-[36rem] border-collapse text-left text-sm">
              <thead>
                <tr>{t.destination.compare.headers.map((h) => <th key={h} scope="col" className="border-b-2 border-deep px-3 py-2 font-display font-semibold text-deep">{h}</th>)}</tr>
              </thead>
              <tbody>
                {t.destination.compare.rows.map((r, i) => (
                  <tr key={r[0]} className={i === 0 ? "bg-info-bg" : ""}>
                    {r.map((cell, j) => (j === 0 ? <th key={j} scope="row" className="border-b border-line px-3 py-2 font-semibold text-deep">{cell}</th> : <td key={j} className="border-b border-line px-3 py-2 text-ink-soft">{cell}</td>))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h2>{t.destination.faqTitle}</h2>
          <div className="not-prose"><FaqList faqs={c.faqs} /></div>
          <p className="mt-6 text-xs text-ink-muted">{t.common.lastReviewed}: <time dateTime={REVIEWED}>{dateFmt}</time></p>
        </article>
        <aside className="space-y-4">
          <div className="card p-5">
            <div className="flex items-center gap-2"><Ring size={18} /><h2 className="font-display text-lg font-semibold">PMI → {c.name}</h2></div>
            <dl className="mt-3 space-y-1 text-sm">
              <div className="flex justify-between"><dt className="text-ink-muted">{t.destination.distance}</dt><dd className="font-semibold">{t.common.approx} {d.approxKm} km</dd></div>
              <div className="flex justify-between"><dt className="text-ink-muted">{t.destination.duration}</dt><dd className="font-semibold">{t.common.approx} {d.approxMinutes} min</dd></div>
            </dl>
            <Link href={`${pathFor("static:book", locale)}?trip=oneway&from=pmi&to=${d.placeId}`} className="btn btn-primary mt-4 w-full">{t.cta.checkAvailability}</Link>
          </div>
        </aside>
      </div>

      {nearby.length > 0 && (
        <section className="bg-surface-alt py-14" aria-labelledby="nearby">
          <div className="container-page">
            <h2 id="nearby" className="mb-6 text-title-2 font-bold">{t.destination.nearby}</h2>
            <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {nearby.map((n, i) => (
                <DestinationCard key={n.id} index={i + 2} href={pathFor(`destination:${n.id}`, locale)} name={n.copy[locale].name} text={n.copy[locale].cardText} km={n.approxKm} minutes={n.approxMinutes} approx={t.common.approx} cta={t.cta.seeRoute} />
              ))}
            </ul>
          </div>
        </section>
      )}
      <FromTheBlog locale={locale} destination={id} />
      <FinalCta title={t.home.finalTitle} text={t.home.finalText} href={`${pathFor("static:book", locale)}?trip=oneway&from=pmi&to=${d.placeId}`} cta={t.cta.bookTransfer} />
    </>
  );
}
