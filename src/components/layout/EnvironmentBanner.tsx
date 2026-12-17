import { bookingMode, demoDataAllowed } from "@/lib/config/env";
import { bookingEngineEnabled } from "@/lib/config/features";
import { getDictionary } from "@/lib/i18n/dictionary";
import type { Locale } from "@/lib/i18n/locales";

/** Makes demo data impossible to mistake for real offers outside production. */
export function EnvironmentBanner({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  if (demoDataAllowed) {
    return <div role="note" className="bg-bougainvillea px-4 py-1.5 text-center text-xs font-semibold text-white">{t.common.demoBanner}</div>;
  }
  if (bookingEngineEnabled && bookingMode() === "request") {
    return <div role="note" className="bg-sun px-4 py-1.5 text-center text-xs font-semibold text-deep">{t.common.requestModeBanner}</div>;
  }
  return null;
}
