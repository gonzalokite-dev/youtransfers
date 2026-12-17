import { FromTheBlog } from "@/components/blog/FromTheBlog";
import { DestinationCard } from "@/components/sections/DestinationCard";
import { FinalCta } from "@/components/sections/FinalCta";
import { FleetSection } from "@/components/sections/FleetSection";
import { Hero } from "@/components/sections/Hero";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { Promises } from "@/components/sections/Promises";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { ServiceCard } from "@/components/sections/ServiceCard";
import { JsonLd } from "@/components/seo/JsonLd";
import { FaqList } from "@/components/ui/FaqList";
import { Ring } from "@/components/ui/Logo";
import { destinations } from "@/lib/content/destinations";
import { mainFaqs, staticPageById } from "@/lib/content/pages";
import { services } from "@/lib/content/services";
import { WhatsAppButton } from "@/components/whatsapp/WhatsApp";
import { photoForRoute } from "@/lib/content/photos";
import { getDictionary } from "@/lib/i18n/dictionary";
import type { Locale } from "@/lib/i18n/locales";
import { isPublished, pathFor } from "@/lib/i18n/routes";
import { faqLd, graph, organizationLd, webPageLd, websiteLd } from "@/lib/seo/jsonld";
import { absoluteUrl } from "@/lib/seo/metadata";

export function HomePage({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const page = staticPageById.get("home")!;
  const url = absoluteUrl(pathFor("static:home", locale));
  const homeDest = destinations.filter((d) => d.homeCard);
  const liveServices = services.filter((s) => isPublished(`service:${s.id}`));
  const faqs = mainFaqs[locale];

  return (
    <>
      <JsonLd data={graph(organizationLd(), websiteLd(), webPageLd({ url, name: page.copy[locale].title, description: page.copy[locale].description, locale }), faqLd(url, faqs))} />

      {/* 2 — Hero with WhatsApp booking (visible in the first screen on mobile) */}
      <Hero eyebrow={t.home.eyebrow} title={t.home.h1} sub={t.home.sub} photo={photoForRoute("static:home")} locale={locale}>
        <div className="flex flex-wrap gap-3">
          <WhatsAppButton locale={locale} place="home_hero" />
          <a href={pathFor("static:destinations", locale)} className="btn btn-ghost-light btn-lg">{t.cta.exploreDestinations}</a>
        </div>
      </Hero>
      <Promises items={t.home.promises} />

      {/* 3 — Value proposition */}
      <section className="py-14 md:py-20" aria-labelledby="value-title">
        <div className="container-page">
          <SectionHeading id="value-title" title={t.home.valueTitle} />
          <ul className="grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
            {t.home.value.map((v) => (
              <li key={v.title} className="flex gap-3">
                <Ring size={20} className="mt-1 shrink-0" />
                <div>
                  <h3 className="font-display text-lg font-semibold">{v.title}</h3>
                  <p className="text-sm text-ink-soft">{v.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 4 — Popular destinations */}
      <section className="bg-surface-alt py-14 md:py-20" aria-labelledby="dest-title">
        <div className="container-page">
          <SectionHeading id="dest-title" title={t.home.destinationsTitle} sub={t.home.destinationsSub} />
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {homeDest.map((d, i) => (
              <DestinationCard key={d.id} photo={photoForRoute(`destination:${d.id}`)} locale={locale} index={i} href={pathFor(`destination:${d.id}`, locale)} name={d.copy[locale].name} text={d.copy[locale].cardText} km={d.approxKm} minutes={d.approxMinutes} approx={t.common.approx} cta={t.cta.seeRoute} />
            ))}
          </ul>
          <p className="mt-8">
            <a href={pathFor("static:destinations", locale)} className="btn btn-secondary">{t.cta.exploreDestinations}</a>
          </p>
        </div>
      </section>

      {/* 5 — Services */}
      <section className="py-14 md:py-20" aria-labelledby="services-title">
        <div className="container-page">
          <SectionHeading id="services-title" title={t.home.servicesTitle} />
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {liveServices.map((s) => (
              <ServiceCard key={s.id} href={pathFor(`service:${s.id}`, locale)} title={s.card[locale].title} text={s.card[locale].text} icon={s.icon} />
            ))}
          </ul>
        </div>
      </section>

      {/* 6 — Fleet */}
      <section className="bg-white py-14 md:py-20" aria-labelledby="fleet-title">
        <div className="container-page">
          <SectionHeading id="fleet-title" title={t.home.fleetTitle} sub={t.home.fleetSub} />
          <FleetSection locale={locale} t={t} />
          {isPublished("static:fleet") && <p className="mt-8"><a href={pathFor("static:fleet", locale)} className="btn btn-secondary">{t.cta.viewFleet}</a></p>}
        </div>
      </section>

      {/* 7 — How it works */}
      <HowItWorks title={t.home.howTitle} steps={t.home.how} />

      {/* 8 — Why youtransfers */}
      <section className="py-14 md:py-20" aria-labelledby="why-title">
        <div className="container-page grid gap-8 lg:grid-cols-[1fr_1.2fr] lg:items-center">
          <div>
            <p className="eyebrow">{t.brand.campaign}</p>
            <h2 id="why-title" className="mt-1 text-title-2 font-bold md:text-title-1">{t.home.whyTitle}</h2>
          </div>
          <div className="space-y-4 text-ink-soft">
            {t.home.why.map((p) => <p key={p}>{p}</p>)}
            <a href={pathFor("static:about", locale)} className="inline-block font-bold text-cobalt underline-offset-2 hover:underline">{t.nav.about}</a>
          </div>
        </div>
      </section>

      {/* 9 — Reviews: hidden until verified reviews exist (brief §9). See components/sections/Reviews.tsx */}

      {/* 10 — FAQ */}
      <section className="bg-surface-alt py-14 md:py-20" aria-labelledby="faq-title">
        <div className="container-page max-w-3xl">
          <h2 id="faq-title" className="mb-6 text-title-2 font-bold md:text-title-1">{t.home.faqTitle}</h2>
          <FaqList faqs={faqs} />
        </div>
      </section>

      {/* 11 — Final CTA */}
      <FromTheBlog locale={locale} title={locale === "es" ? "Guías para preparar tu viaje" : "Guides to plan your trip"} bg="bg-surface-alt" />
      <FinalCta title={t.home.finalTitle} text={t.home.finalText} locale={locale} secondary={{ href: pathFor("service:group", locale), label: t.cta.groupQuote }} />
    </>
  );
}
