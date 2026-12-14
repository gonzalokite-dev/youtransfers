import { Suspense } from "react";
import { BookingFlow } from "@/components/booking/BookingFlow";
import { widgetText } from "@/components/booking/widgetText";
import { bookingMode } from "@/lib/config/env";
import { tariff } from "@/lib/config/tariffs";
import { mapsProviderConfigured } from "@/lib/geo/provider";
import { getDictionary } from "@/lib/i18n/dictionary";
import type { Locale } from "@/lib/i18n/locales";
import { pathFor } from "@/lib/i18n/routes";
import { flowCopy } from "@/components/booking/flowCopy";

export function BookPage({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  return (
    <section className="container-page py-8 md:py-12">
      <h1 className="mb-6 text-title-2 font-bold md:text-title-1">{flowCopy[locale].title}</h1>
      <Suspense fallback={<p className="text-ink-soft">{flowCopy[locale].loading}</p>}>
        <BookingFlow
          locale={locale}
          bookPath={pathFor("static:book", locale)}
          widget={widgetText(t, locale)}
          remotePlaces={mapsProviderConfigured()}
          mode={bookingMode()}
          extras={tariff.extras.map((e) => ({ code: e.code, label: e.label[locale], priceMinor: e.priceMinor, maxUnits: e.maxUnits, perLeg: e.perLeg }))}
          links={{
            terms: pathFor("legal:terms", locale), cancellation: pathFor("legal:cancellation", locale), privacy: pathFor("legal:privacy", locale),
            group: `${pathFor("service:group", locale)}#quote`, contact: pathFor("static:contact", locale),
          }}
        />
      </Suspense>
    </section>
  );
}
