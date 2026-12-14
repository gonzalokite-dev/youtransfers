/**
 * Official Mallorca taxi tariff — latest published version (2025, Decreto 20/2025, de 23 de mayo),
 * as shown by the Ajuntament de Palma on 14 Dec 2026. No 2026 update had been published.
 * Estimates below are meter-fare calculations, not official fixed prices.
 */
export const TAXI_2025 = {
  day: { flagFall: 2.5, perKm: 1.2, waitingHour: 19.4 }, // Mon–Fri 07:00–21:00
  night: { flagFall: 2.85, perKm: 1.35, waitingHour: 21.4 }, // Mon–Fri 21:00–07:00, weekends, public holidays
  airportMinimum: 16.95, // includes flag fall, airport supplement and 7 km
  airportSupplement: 4.65, // airport or ports, once per service
  passengers5to6: 3,
  passengers7to8: 6,
  radioSupplement: 1.15,
  christmasNewYear: 4.75,
  mountain1: 8.52, // Sa Calobra, Cala Tuent, Cap de Formentor
  mountain2: 4.26, // Banyalbufar, Estellencs, Deià, Valldemossa coast, Escorca, Orient, Coll de Sóller
};

/** Meter estimate from the airport for 1–4 passengers, rounded to whole euros. */
export function taxiEstimate(km: number, band: "day" | "night"): number {
  const t = TAXI_2025[band];
  return Math.max(TAXI_2025.airportMinimum, Math.round(t.flagFall + t.perKm * km + TAXI_2025.airportSupplement));
}

export const eur = (n: number, locale: "en" | "es") =>
  new Intl.NumberFormat(locale === "es" ? "es-ES" : "en-GB", { style: "currency", currency: "EUR", minimumFractionDigits: Number.isInteger(n) ? 0 : 2 }).format(n);
