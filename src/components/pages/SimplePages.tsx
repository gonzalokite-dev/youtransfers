import Link from "next/link";
import { BookingWidget } from "@/components/booking/BookingWidget";
import { widgetText } from "@/components/booking/widgetText";
import { QuoteRequestForm } from "@/components/forms/QuoteRequestForm";
import { DestinationCard } from "@/components/sections/DestinationCard";
import { FinalCta } from "@/components/sections/FinalCta";
import { FleetSection } from "@/components/sections/FleetSection";
import { Hero } from "@/components/sections/Hero";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { FaqList } from "@/components/ui/FaqList";
import { Notice } from "@/components/ui/Notice";
import { business, publicValue } from "@/lib/config/business";
import { destinations } from "@/lib/content/destinations";
import { guides } from "@/lib/content/guides";
import { legalPages, legalPendingNotice, type LegalId } from "@/lib/content/legal";
import { mainFaqs, staticPageById, type StaticPageId } from "@/lib/content/pages";
import { services } from "@/lib/content/services";
import { placeToLocation } from "@/lib/geo/client-places";
import { mapsProviderConfigured } from "@/lib/geo/provider";
import { getDictionary } from "@/lib/i18n/dictionary";
import type { Locale } from "@/lib/i18n/locales";
import { isPublished, pathFor } from "@/lib/i18n/routes";
import { breadcrumbLd, faqLd, graph, organizationLd, webPageLd } from "@/lib/seo/jsonld";
import { absoluteUrl } from "@/lib/seo/metadata";

function useBase(locale: Locale, id: StaticPageId) {
  const t = getDictionary(locale);
  const page = staticPageById.get(id)!;
  const c = page.copy[locale];
  const path = pathFor(`static:${id}`, locale);
  const url = absoluteUrl(path);
  const crumbs = [
    { name: t.common.home, href: pathFor("static:home", locale) },
    { name: c.h1, href: path },
  ];
  const baseLd = [
    organizationLd(),
    webPageLd({ url, name: c.title, description: c.description, locale, breadcrumbId: `${url}#breadcrumb`, type: id === "about" ? "AboutPage" : id === "contact" ? "ContactPage" : id === "faqs" ? "FAQPage" : "WebPage" }),
    breadcrumbLd(url, crumbs.map((x) => ({ name: x.name, url: absoluteUrl(x.href) }))),
  ];
  return { t, c, url, crumbs, baseLd };
}

export function FleetPage({ locale }: { locale: Locale }) {
  const { t, c, crumbs, baseLd } = useBase(locale, "fleet");
  return (
    <>
      <JsonLd data={graph(...baseLd)} />
      <Hero compact title={c.h1} sub={c.answer} breadcrumbs={<Breadcrumbs items={crumbs} dark />} />
      <section className="container-page py-12"><FleetSection locale={locale} t={t} headingLevel={2} /></section>
      <FinalCta title={t.home.finalTitle} text={t.home.finalText} href={pathFor("static:book", locale)} cta={t.cta.getPrice} secondary={{ href: pathFor("service:group", locale), label: t.cta.groupQuote }} />
    </>
  );
}

export function DestinationsIndexPage({ locale }: { locale: Locale }) {
  const { t, c, crumbs, baseLd } = useBase(locale, "destinations");
  const p1 = destinations.filter((d) => d.priority === 1);
  const p2 = destinations.filter((d) => d.priority === 2);
  const card = (d: (typeof destinations)[number], i: number) => (
    <DestinationCard key={d.id} index={i} href={pathFor(`destination:${d.id}`, locale)} name={d.copy[locale].name} text={d.copy[locale].cardText} km={d.approxKm} minutes={d.approxMinutes} approx={t.common.approx} cta={t.cta.seeRoute} />
  );
  return (
    <>
      <JsonLd data={graph(...baseLd)} />
      <Hero compact title={c.h1} sub={c.answer} breadcrumbs={<Breadcrumbs items={crumbs} dark />}>
        <BookingWidget locale={locale} bookPath={pathFor("static:book", locale)} text={widgetText(t, locale)} initialFrom={placeToLocation("pmi")} remotePlaces={mapsProviderConfigured()} pageType="destinations" />
      </Hero>
      <section className="container-page py-12">
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{p1.map(card)}</ul>
        <ul className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{p2.map((d, i) => card(d, i + 3))}</ul>
        <p className="mt-6 text-sm text-ink-muted">{t.destination.estimateNote}</p>
      </section>
    </>
  );
}

export function AboutPage({ locale }: { locale: Locale }) {
  const { t, c, crumbs, baseLd } = useBase(locale, "about");
  const live = services.filter((s) => isPublished(`service:${s.id}`));
  const legalName = publicValue(business.legalName);
  const taxId = publicValue(business.taxId);
  const auth = publicValue(business.transportAuthorisation);
  const es = locale === "es";
  const facts: Array<[string, string]> = [
    [es ? "Qué es" : "What it is", c.answer ?? ""],
    [es ? "Dónde opera" : "Where it operates", es ? "En toda la isla de Mallorca (Islas Baleares, España), con recogidas en el aeropuerto de Palma (PMI), puertos, hoteles, villas y direcciones particulares." : "Across the island of Mallorca (Balearic Islands, Spain), with pickups at Palma de Mallorca Airport (PMI), ports, hotels, villas and private addresses."],
    [es ? "Servicios" : "Services", live.map((s) => s.card[locale].title).join(" · ")],
    [es ? "Para quién" : "Who it is for", es ? "Familias y parejas, grupos y eventos, viajeros de empresa y colaboradores (hoteles, agencias, gestores de villas)." : "Families and couples, groups and events, business travellers and partners (hotels, agencies, villa managers)."],
    [es ? "Cómo se reserva" : "How to book", es ? "Online, con precio cerrado por vehículo antes de dar datos personales, o mediante solicitud de presupuesto para grupos." : "Online, with a fixed price per vehicle shown before any personal details, or by quote request for groups."],
    [es ? "Vehículos" : "Vehicles", es ? "Flota propia de minibuses con conductor profesional." : "Own fleet of minibuses with professional drivers."],
  ];
  return (
    <>
      <JsonLd data={graph(...baseLd)} />
      <Hero compact title={c.h1} sub={c.answer} breadcrumbs={<Breadcrumbs items={crumbs} dark />} />
      <section className="container-page grid gap-10 py-12 lg:grid-cols-[1fr_22rem]">
        <div className="prose-yt max-w-3xl">
          <h2>{t.home.whyTitle}</h2>
          {t.home.why.map((p) => <p key={p}>{p}</p>)}
          <h2>{es ? "Lo esencial" : "Key facts"}</h2>
          <dl className="not-prose divide-y divide-line rounded-[var(--radius-lg)] border border-line bg-white">
            {facts.map(([k, v]) => (
              <div key={k} className="grid gap-1 px-5 py-4 md:grid-cols-[12rem_1fr]">
                <dt className="font-semibold text-deep">{k}</dt>
                <dd className="text-ink-soft">{v}</dd>
              </div>
            ))}
          </dl>
          <h2>{es ? "Valores" : "Values"}</h2>
          <ul>
            {(es
              ? ["Tú primero: cada decisión piensa en quien viaja.", "Puntualidad sin excusas: la hora es una promesa.", "Calma: mensajes cortos y claros, sin prisas.", "Transparencia: lo que ves es lo que pagas.", "Hospitalidad mediterránea: cercanía y buen gusto, sin exagerar."]
              : ["You first: every decision starts with the traveller.", "Punctuality, no excuses: the time is a promise.", "Calm: short, clear messages, no rushing.", "Transparency: what you see is what you pay.", "Mediterranean hospitality: warm and tasteful, never over the top."]
            ).map((v) => <li key={v}>{v}</li>)}
          </ul>
        </div>
        <aside className="card h-fit p-5 text-sm">
          <h2 className="font-display text-lg font-semibold">{es ? "Información legal" : "Legal information"}</h2>
          {legalName || taxId || auth ? (
            <dl className="mt-3 space-y-2">
              {legalName && <div><dt className="text-ink-muted">{es ? "Razón social" : "Legal name"}</dt><dd className="font-semibold">{legalName}</dd></div>}
              {taxId && <div><dt className="text-ink-muted">CIF</dt><dd className="font-semibold">{taxId}</dd></div>}
              {auth && <div><dt className="text-ink-muted">{es ? "Autorización de transporte" : "Transport authorisation"}</dt><dd className="font-semibold">{auth}</dd></div>}
            </dl>
          ) : (
            <p className="mt-2 text-ink-muted">{t.common.pendingData}</p>
          )}
          <Link href={pathFor("static:contact", locale)} className="btn btn-secondary mt-4 w-full">{t.cta.contact}</Link>
        </aside>
      </section>
    </>
  );
}

export function FaqsPage({ locale }: { locale: Locale }) {
  const { t, c, url, crumbs, baseLd } = useBase(locale, "faqs");
  const faqs = mainFaqs[locale];
  return (
    <>
      <JsonLd data={graph(...baseLd.slice(0, 1), baseLd[2], faqLd(url, faqs))} />
      <Hero compact title={c.h1} breadcrumbs={<Breadcrumbs items={crumbs} dark />} />
      <section className="container-page max-w-3xl py-12">
        <FaqList faqs={faqs} headingLevel={2} />
        <p className="mt-8 text-ink-soft">
          <Link href={pathFor("static:contact", locale)} className="font-bold text-cobalt underline">{t.cta.contact}</Link>
        </p>
      </section>
      <FinalCta title={t.home.finalTitle} text={t.home.finalText} href={pathFor("static:book", locale)} cta={t.cta.getPrice} />
    </>
  );
}

export function ContactPage({ locale }: { locale: Locale }) {
  const { t, c, crumbs, baseLd } = useBase(locale, "contact");
  const phone = publicValue(business.phone);
  const email = publicValue(business.email);
  const whatsapp = publicValue(business.whatsapp);
  const hours = publicValue(business.openingHours);
  const es = locale === "es";
  return (
    <>
      <JsonLd data={graph(...baseLd)} />
      <Hero compact title={c.h1} sub={c.description} breadcrumbs={<Breadcrumbs items={crumbs} dark />} />
      <section className="container-page grid gap-10 py-12 lg:grid-cols-[20rem_1fr]">
        <aside className="card h-fit p-5">
          <h2 className="font-display text-lg font-semibold">{t.footer.contact}</h2>
          <dl className="mt-3 space-y-3 text-sm">
            {phone && <div><dt className="text-ink-muted">{es ? "Teléfono" : "Phone"}</dt><dd><a href={`tel:${phone}`} data-track="phone_click" className="font-semibold text-cobalt">{phone}</a></dd></div>}
            {whatsapp && <div><dt className="text-ink-muted">WhatsApp</dt><dd><a href={`https://wa.me/${whatsapp.replace(/\D/g, "")}`} data-track="whatsapp_click" className="font-semibold text-cobalt" rel="noopener">{whatsapp}</a></dd></div>}
            {email && <div><dt className="text-ink-muted">Email</dt><dd><a href={`mailto:${email}`} data-track="email_click" className="font-semibold text-cobalt">{email}</a></dd></div>}
            {hours && <div><dt className="text-ink-muted">{es ? "Horario" : "Opening hours"}</dt><dd>{hours}</dd></div>}
            <div><dt className="text-ink-muted">{es ? "Área de servicio" : "Service area"}</dt><dd>{es ? "Toda Mallorca" : "All of Mallorca"}</dd></div>
          </dl>
          {!phone && !email && <div className="mt-4"><Notice tone="info">{t.footer.contactPending}</Notice></div>}
        </aside>
        <div>
          <h2 className="text-title-2 font-bold">{es ? "Escríbenos" : "Send us a message"}</h2>
          <QuoteRequestForm locale={locale} leadType="contact" showCompany={false} analyticsEvent="contact_form_submit" />
        </div>
      </section>
    </>
  );
}

export function PartnersPage({ locale }: { locale: Locale }) {
  const { c, crumbs, baseLd } = useBase(locale, "partners");
  const es = locale === "es";
  const who = es
    ? ["Hoteles y recepciones", "Agencias de viajes y turoperadores", "Gestores de villas y alquiler vacacional", "Wedding planners y organizadores de eventos", "Empresas de turismo y actividades"]
    : ["Hotels and front desks", "Travel agencies and tour operators", "Villa and holiday-rental managers", "Wedding planners and event organisers", "Tourism and activity companies"];
  const how = es
    ? ["Un único contacto para reservas y cambios", "Reservas para tus clientes con su nombre en la recogida", "Condiciones de colaboración por escrito antes de empezar"]
    : ["One contact for bookings and changes", "Bookings for your clients with their name at pickup", "Written partnership terms agreed before we start"];
  return (
    <>
      <JsonLd data={graph(...baseLd)} />
      <Hero compact title={c.h1} sub={c.answer} breadcrumbs={<Breadcrumbs items={crumbs} dark />}>
        <a href="#apply" className="btn btn-accent btn-lg">{es ? "Solicitar colaboración" : "Apply to partner"}</a>
      </Hero>
      <section className="container-page grid gap-10 py-12 md:grid-cols-2">
        <div className="prose-yt">
          <h2>{es ? "Con quién trabajamos" : "Who we work with"}</h2>
          <ul>{who.map((w) => <li key={w}>{w}</li>)}</ul>
        </div>
        <div className="prose-yt">
          <h2>{es ? "Cómo funciona" : "How it works"}</h2>
          <ul>{how.map((w) => <li key={w}>{w}</li>)}</ul>
          <p className="text-sm">{es ? "Las tarifas especiales y comisiones se activan solo cuando hay un acuerdo comercial firmado." : "Special rates and commissions are only activated once a commercial agreement is signed."}</p>
        </div>
      </section>
      <section id="apply" className="scroll-mt-20 bg-white py-14">
        <div className="container-page max-w-3xl">
          <h2 className="text-title-2 font-bold">{es ? "Solicitud de colaboración" : "Partnership application"}</h2>
          <QuoteRequestForm locale={locale} leadType="partner" />
        </div>
      </section>
    </>
  );
}

export function GuidesIndexPage({ locale }: { locale: Locale }) {
  const { t, c, crumbs, baseLd } = useBase(locale, "guides");
  const list = guides.filter((g) => g.locale === locale && g.status === "published");
  return (
    <>
      <JsonLd data={graph(...baseLd)} />
      <Hero compact title={c.h1} sub={c.description} breadcrumbs={<Breadcrumbs items={crumbs} dark />} />
      <section className="container-page py-12">
        <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {list.map((g) => (
            <li key={g.id} className="card relative p-5">
              <h2 className="font-display text-lg font-semibold"><Link href={pathFor(`guide:${g.id}`, locale)} className="after:absolute after:inset-0">{g.copy.h1}</Link></h2>
              <p className="mt-2 text-sm text-ink-soft">{g.copy.description}</p>
              <p className="mt-3 text-sm font-bold text-cobalt">{t.common.readMore} →</p>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}

export function LegalPageView({ locale, id }: { locale: Locale; id: LegalId }) {
  const t = getDictionary(locale);
  const l = legalPages.find((x) => x.id === id)!;
  const path = pathFor(`legal:${id}`, locale);
  return (
    <>
      <Hero compact title={l.title[locale]} breadcrumbs={<Breadcrumbs dark items={[{ name: t.common.home, href: pathFor("static:home", locale) }, { name: l.title[locale], href: path }]} />} />
      <section className="container-page max-w-3xl py-12">
        {business.termsReviewed.status !== "confirmed" && <Notice tone="warning">{legalPendingNotice[locale]}</Notice>}
        <div className="prose-yt mt-6"><ul>{l.body[locale].map((b) => <li key={b}>{b}</li>)}</ul></div>
      </section>
    </>
  );
}

export function BookingFallbackWidget({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  return <BookingWidget locale={locale} bookPath={pathFor("static:book", locale)} text={widgetText(t, locale)} initialFrom={placeToLocation("pmi")} remotePlaces={mapsProviderConfigured()} pageType="book" />;
}
