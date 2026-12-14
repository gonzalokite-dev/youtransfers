import { destinationById } from "@/lib/content/destinations";
import type { Locale } from "@/lib/i18n/locales";
import { eur, taxiEstimate } from "./taxi";

/** Route rows with distance/time from the destination data and a taxi-meter estimate (2025 official tariff). */
export function taxiRows(ids: string[], locale: Locale): string[][] {
  return ids.map((id) => {
    const d = destinationById.get(id);
    if (!d) throw new Error(`Unknown destination ${id}`);
    return [
      `[${d.copy[locale].name}](@destination:${id})`,
      `${d.approxKm} km`,
      `${d.approxMinutes} min`,
      `${eur(taxiEstimate(d.approxKm, "day"), locale)} – ${eur(taxiEstimate(d.approxKm, "night"), locale)}`,
    ];
  });
}

export function routeRows(ids: string[], locale: Locale, extra?: (id: string) => string): string[][] {
  return ids.map((id) => {
    const d = destinationById.get(id)!;
    return [`[${d.copy[locale].name}](@destination:${id})`, `${d.approxKm} km`, `${d.approxMinutes} min`, ...(extra ? [extra(id)] : [])];
  });
}
