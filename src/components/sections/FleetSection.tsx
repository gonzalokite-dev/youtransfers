import Image from "next/image";
import { Accessibility, Briefcase, Users } from "lucide-react";
import type { Dictionary } from "@/lib/i18n/dictionary";
import type { Locale } from "@/lib/i18n/locales";
import { publicFleet } from "@/lib/fleet-public";

export function FleetSection({ locale, t, headingLevel = 2 }: { locale: Locale; t: Dictionary; headingLevel?: 2 | 3 }) {
  const fleet = publicFleet();
  const H = headingLevel === 2 ? "h3" : "h4";
  return (
    <div className="grid items-center gap-8 lg:grid-cols-2">
      <figure className="overflow-hidden rounded-[var(--radius-lg)] bg-sea">
        <Image src="/images/fleet/rotulacion-concepto.webp" alt={locale === "es" ? "Ilustración de una furgoneta azul profundo con la rotulación de youtransfers" : "Illustration of a deep-blue van with the youtransfers livery"} width={2400} height={1056} sizes="(min-width: 1024px) 50vw, 100vw" className="h-auto w-full" />
        <figcaption className="bg-white px-4 py-2 text-xs text-ink-muted">{t.fleet.illustrationCaption}</figcaption>
      </figure>
      <div>
        {fleet.length === 0 ? (
          <p className="text-ink-soft">{t.fleet.pendingSpecs}</p>
        ) : (
          <ul className="space-y-4">
            {fleet.map((c) => (
              <li key={c.code} className="card p-5">
                <div className="flex items-center justify-between gap-3">
                  <H className="font-display text-xl font-semibold">{c.name[locale]}</H>
                  {c.isDemo && <span className="rounded-full bg-bougainvillea px-2 py-0.5 text-xs font-bold text-white">DEMO</span>}
                </div>
                <p className="mt-1 text-sm text-ink-soft">{c.description[locale]}</p>
                <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
                  <div className="flex items-center gap-2"><Users size={18} aria-hidden="true" className="text-cobalt" /><dt className="sr-only">{t.booking.passengers}</dt><dd>{t.fleet.upTo} {c.seats} {t.fleet.passengers}</dd></div>
                  <div className="flex items-center gap-2"><Briefcase size={18} aria-hidden="true" className="text-cobalt" /><dt className="sr-only">{t.fleet.luggage}</dt><dd>{c.largeLuggage} {t.fleet.suitcases}</dd></div>
                  {c.equipment[locale].length > 0 && <div className="col-span-2"><dt className="font-semibold text-deep">{t.fleet.equipment}</dt><dd className="text-ink-soft">{c.equipment[locale].join(" · ")}</dd></div>}
                  {c.wheelchairAccessible && <div className="col-span-2 flex items-center gap-2"><Accessibility size={18} aria-hidden="true" className="text-cobalt" /><dd>{t.fleet.accessibility}</dd></div>}
                </dl>
              </li>
            ))}
          </ul>
        )}
        <p className="mt-4 text-xs text-ink-muted">{t.fleet.pendingSpecs}</p>
      </div>
    </div>
  );
}
