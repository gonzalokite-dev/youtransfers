import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { business, publicValue } from "@/lib/config/business";
import { destinations } from "@/lib/content/destinations";
import { legalPages } from "@/lib/content/legal";
import { services } from "@/lib/content/services";
import type { Dictionary } from "@/lib/i18n/dictionary";
import type { Locale } from "@/lib/i18n/locales";
import { isPublished, pathFor } from "@/lib/i18n/routes";
import { whatsappHref } from "@/lib/whatsapp";
import { CookieSettingsLink } from "@/components/consent/CookieSettingsLink";

export function Footer({ locale, t }: { locale: Locale; t: Dictionary }) {
  const phone = publicValue(business.phone);
  const email = publicValue(business.email);
  const whatsapp = publicValue(business.whatsapp);
  const hours = publicValue(business.openingHours);
  const legalName = publicValue(business.legalName);
  const taxId = publicValue(business.taxId);
  const payments = publicValue(business.paymentMethods);
  const year = new Date().getFullYear();

  const liveServices = services.filter((s) => isPublished(`service:${s.id}`));
  const topDest = destinations.filter((d) => d.priority === 1 || d.homeCard).slice(0, 8);

  const col = "space-y-2 text-sm";
  const link = "text-white/80 hover:text-white hover:underline underline-offset-2";
  return (
    <footer className="on-dark bg-deep text-white">
      <div className="container-page grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-5">
        <div className="lg:col-span-1">
          <Logo height={28} />
          <p className="mt-3 font-display text-lg text-white/90">{t.brand.tagline}</p>
          <div className="mt-6 space-y-1 text-sm text-white/80">
            <h2 className="sr-only">{t.footer.contact}</h2>
            {phone && <p><a className={link} href={`tel:${phone}`} data-track="phone_click">{phone}</a></p>}
            {whatsapp && <p><a className={link} href={whatsappHref(locale)} data-track="whatsapp_click" rel="noopener">WhatsApp</a></p>}
            {email && <p><a className={link} href={`mailto:${email}`} data-track="email_click">{email}</a></p>}
            {hours && <p>{hours}</p>}
            {!phone && !email && <p className="text-white/60">{t.footer.contactPending}</p>}
          </div>
        </div>
        <div>
          <h2 className="font-display text-base font-semibold text-sun">{t.footer.services}</h2>
          <ul className={`mt-3 ${col}`}>
            {liveServices.map((s) => (
              <li key={s.id}><Link className={link} href={pathFor(`service:${s.id}`, locale)}>{s.card[locale].title}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="font-display text-base font-semibold text-sun">{t.footer.destinations}</h2>
          <ul className={`mt-3 ${col}`}>
            {topDest.map((d) => (
              <li key={d.id}><Link className={link} href={pathFor(`destination:${d.id}`, locale)}>{d.copy[locale].name}</Link></li>
            ))}
            <li><Link className={link} href={pathFor("static:destinations", locale)}>{t.cta.exploreDestinations}</Link></li>
          </ul>
        </div>
        <div>
          <h2 className="font-display text-base font-semibold text-sun">{t.footer.company}</h2>
          <ul className={`mt-3 ${col}`}>
            <li><Link className={link} href={pathFor("static:about", locale)}>{t.nav.about}</Link></li>
            {isPublished("static:fleet") && <li><Link className={link} href={pathFor("static:fleet", locale)}>{t.nav.fleet}</Link></li>}
            <li><Link className={link} href={pathFor("static:partners", locale)}>{t.nav.partners}</Link></li>
            <li><Link className={link} href={pathFor("static:guides", locale)}>{t.nav.guides}</Link></li>
            <li><Link className={link} href={pathFor("static:faqs", locale)}>{t.nav.faqs}</Link></li>
            <li><Link className={link} href={pathFor("static:contact", locale)}>{t.nav.contact}</Link></li>
            <li><Link className={link} href={pathFor("static:credits", locale)}>{t.footer.credits}</Link></li>
          </ul>
        </div>
        <div>
          <h2 className="font-display text-base font-semibold text-sun">{t.footer.legal}</h2>
          <ul className={`mt-3 ${col}`}>
            {legalPages.map((l) => (
              <li key={l.id}><Link className={link} href={pathFor(`legal:${l.id}`, locale)}>{l.title[locale]}</Link></li>
            ))}
            <li><CookieSettingsLink locale={locale} className={link} /></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-page flex flex-col gap-2 py-5 text-xs text-white/70 md:flex-row md:items-center md:justify-between md:pr-24 max-md:pb-24">
          <p>
            © {year} {legalName ?? "youtransfers"}{taxId ? ` · CIF ${taxId}` : ""}. {t.footer.rights}
          </p>
          {payments && payments.length > 0 && <p>{t.footer.payments}: {payments.join(" · ")}</p>}
        </div>
      </div>
    </footer>
  );
}
