import type { Locale } from "@/lib/i18n/locales";
import { fromPriceFor } from "@/lib/pricing/from-prices";

/** "From" price — only rendered when it comes from the live tariff engine (brief §9/§18). */
export async function FromPrice({ destinationId, locale }: { destinationId: string; locale: Locale }) {
  const p = await fromPriceFor(destinationId);
  if (!p) return null;
  const fmt = new Intl.NumberFormat(locale === "es" ? "es-ES" : "en-GB", { style: "currency", currency: p.currency, maximumFractionDigits: 0 });
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-sun px-3 py-0.5 text-deep">
      {locale === "es" ? "desde" : "from"} {fmt.format(p.amountMinor / 100)} {locale === "es" ? "por vehículo" : "per vehicle"}
      {p.isDemo && <span className="text-xs font-bold">(DEMO)</span>}
    </span>
  );
}
