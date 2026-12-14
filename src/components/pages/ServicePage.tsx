import { FromTheBlog } from "@/components/blog/FromTheBlog";
import Link from "next/link";
import { BookingWidget } from "@/components/booking/BookingWidget";
import { widgetText } from "@/components/booking/widgetText";
import { ContentSections } from "@/components/sections/ContentSections";
import { DestinationCard } from "@/components/sections/DestinationCard";
import { FinalCta } from "@/components/sections/FinalCta";
import { Hero } from "@/components/sections/Hero";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { FaqList } from "@/components/ui/FaqList";
import { QuoteRequestForm } from "@/components/forms/QuoteRequestForm";
import { destinations } from "@/lib/content/destinations";
import { serviceById, type ServiceId } from "@/lib/content/services";
import { placeToLocation } from "@/lib/geo/client-places";
import { mapsProviderConfigured } from "@/lib/geo/provider";
import { getDictionary } from "@/lib/i18n/dictionary";
import type { Locale } from "@/lib/i18n/locales";
import { pathFor } from "@/lib/i18n/routes";
import { breadcrumbLd, faqLd, graph, organizationLd, serviceLd, webPageLd } from "@/lib/seo/jsonld";
import { absoluteUrl } from "@/lib/seo/metadata";

export function ServicePage({ locale, id }: { locale: Locale; id: ServiceId }) {
  const t = getDictionary(locale);
  const s = serviceById.get(id)!;
  const c = s.content[locale];
  const path = pathFor(`service:${id}`, locale);
  const url = absoluteUrl(path);
  const crumbs = [
    { name: t.common.home, href: pathFor("static:home", locale) },
    { name: s.card[locale].title, href: path },
  ];
  const ld = [
    organizationLd(),
    webPageLd({ url, name: c.copy.title, description: c.copy.description, locale, breadcrumbId: `${url}#breadcrumb` }),
    breadcrumbLd(url, crumbs.map((x) => ({ name: x.name, url: absoluteUrl(x.href) }))),
    serviceLd({ url, name: c.copy.h1, description: c.copy.answer ?? c.copy.description, serviceType: s.card.en.title }),
    ...(c.faqs?.length ? [faqLd(url, c.faqs)] : []),
  ];
  const showRoutes = id === "airport" || id === "private" || id === "hotelVilla";

  return (
    <>
      <JsonLd data={graph(...ld)} />
      <Hero compact title={c.copy.h1} sub={c.copy.answer} breadcrumbs={<Breadcrumbs items={crumbs} dark />}>
        {s.primaryAction === "booking" ? (
          <BookingWidget locale={locale} bookPath={pathFor("static:book", locale)} text={widgetText(t, locale)} initialFrom={id === "airport" ? placeToLocation("pmi") : undefined} remotePlaces={mapsProviderConfigured()} pageType={`service_${id}`} />
        ) : (
          <div className="flex flex-wrap gap-3">
            <a href="#quote" className="btn btn-accent btn-lg">{t.cta.groupQuote}</a>
            <Link href={pathFor("static:book", locale)} className="btn btn-ghost-light btn-lg">{t.cta.getPrice}</Link>
          </div>
        )}
      </Hero>

      <div className="container-page grid gap-12 py-12 lg:grid-cols-[1fr_20rem]">
        <article className="min-w-0 max-w-3xl">
          <ContentSections sections={c.sections} />
          {c.faqs && c.faqs.length > 0 && (
            <section className="mt-10" aria-labelledby="svc-faq">
              <h2 id="svc-faq" className="mb-4 text-title-2 font-bold">{t.home.faqTitle}</h2>
              <FaqList faqs={c.faqs} />
            </section>
          )}
        </article>
        <aside className="space-y-4">
          <div className="card p-5">
            <h2 className="font-display text-lg font-semibold">{t.nav.fleet}</h2>
            <p className="mt-1 text-sm text-ink-soft">{t.home.fleetSub}</p>
            <Link href={pathFor("static:fleet", locale)} className="mt-3 inline-block text-sm font-bold text-cobalt hover:underline">{t.cta.viewFleet}</Link>
          </div>
          <div className="card p-5">
            <h2 className="font-display text-lg font-semibold">{t.nav.contact}</h2>
            <Link href={pathFor("static:contact", locale)} className="mt-2 inline-block text-sm font-bold text-cobalt hover:underline">{t.cta.contact}</Link>
          </div>
        </aside>
      </div>

      {s.primaryAction === "quote" && (
        <section id="quote" className="scroll-mt-20 bg-white py-14">
          <div className="container-page max-w-3xl">
            <h2 className="text-title-2 font-bold">{t.cta.groupQuote}</h2>
            <QuoteRequestForm locale={locale} leadType={id} />
          </div>
        </section>
      )}

      {showRoutes && (
        <section className="bg-surface-alt py-14" aria-labelledby="svc-routes">
          <div className="container-page">
            <h2 id="svc-routes" className="mb-6 text-title-2 font-bold">{t.home.destinationsTitle}</h2>
            <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {destinations.filter((d) => d.priority === 1).map((d, i) => (
                <DestinationCard key={d.id} index={i} href={pathFor(`destination:${d.id}`, locale)} name={d.copy[locale].name} text={d.copy[locale].cardText} km={d.approxKm} minutes={d.approxMinutes} approx={t.common.approx} cta={t.cta.seeRoute} />
              ))}
            </ul>
          </div>
        </section>
      )}

      <FromTheBlog locale={locale} service={id} />
      <FinalCta title={t.home.finalTitle} text={t.home.finalText} href={pathFor("static:book", locale)} cta={t.cta.bookTransfer} />
    </>
  );
}
