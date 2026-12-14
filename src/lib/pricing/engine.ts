/**
 * Pricing engine — pure functions, no I/O, amounts in minor units (cents).
 * Order: base fare (zone fare or distance formula, with minimum) → season → surcharges →
 * rounding → × vehicles → return discount (return leg) → extras. VAT is included and broken out.
 */
import type { TariffConfig } from "@/lib/config/tariffs";
import { madridDateString, madridMinuteOfDay } from "@/lib/utils/time";

export interface LegInput {
  direction: "outbound" | "return";
  fromPlaceId?: string;
  toPlaceId?: string;
  km: number;
  minutes: number;
  pickupAt: Date;
}

export interface PriceLine {
  code: string;
  label: { en: string; es: string };
  amountMinor: number;
}

export interface LegPrice {
  direction: "outbound" | "return";
  perVehicleMinor: number;
  lines: PriceLine[];
  totalMinor: number;
}

export interface QuotePrice {
  categoryCode: string;
  vehicles: number;
  legs: LegPrice[];
  extras: PriceLine[];
  totalMinor: number;
  vatMinor: number;
  currency: "EUR";
  tariffVersion: string;
}

const pct = (amount: number, percent: number) => Math.round((amount * percent) / 100);

function inSeason(date: string, from: string, to: string): boolean {
  const md = date.slice(5);
  return from <= to ? md >= from && md <= to : md >= from || md <= to;
}

function inWindow(minute: number, from: number, to: number): boolean {
  return from <= to ? minute >= from && minute < to : minute >= from || minute < to;
}

export function priceLeg(t: TariffConfig, categoryCode: string, leg: LegInput, vehicles: number): LegPrice {
  const rate = t.rates[categoryCode];
  if (!rate) throw new Error(`No rate for category ${categoryCode}`);
  const lines: PriceLine[] = [];
  const zone = t.zoneFares.find(
    (z) => z.categoryCode === categoryCode && ((z.a === leg.fromPlaceId && z.b === leg.toPlaceId) || (z.a === leg.toPlaceId && z.b === leg.fromPlaceId)),
  );
  let base: number;
  if (zone) {
    base = zone.amountMinor;
    lines.push({ code: "fare", label: { en: "Fixed route fare", es: "Tarifa fija de la ruta" }, amountMinor: base });
  } else {
    base = Math.max(rate.minimumMinor, rate.baseMinor + Math.round(leg.km * rate.perKmMinor) + Math.round(leg.minutes * rate.perMinuteMinor));
    lines.push({ code: "fare", label: { en: "Transfer fare", es: "Tarifa del trayecto" }, amountMinor: base });
  }
  let running = base;
  const day = madridDateString(leg.pickupAt);
  for (const s of t.seasons) {
    if (inSeason(day, s.from, s.to) && s.adjustPercent !== 0) {
      const amt = pct(base, s.adjustPercent);
      running += amt;
      lines.push({ code: `season_${s.name}`, label: { en: "Season adjustment", es: "Ajuste de temporada" }, amountMinor: amt });
    }
  }
  const minute = madridMinuteOfDay(leg.pickupAt);
  // Only the highest applicable surcharge applies (no stacking of night + holiday).
  const applicable = t.surcharges.filter((s) =>
    s.dates ? s.dates.includes(day) : s.fromMinute != null && s.toMinute != null && inWindow(minute, s.fromMinute, s.toMinute),
  );
  const top = applicable.sort((a, b) => b.percent - a.percent)[0];
  if (top) {
    const amt = pct(running, top.percent);
    running += amt;
    lines.push({ code: `surcharge_${top.code}`, label: top.label, amountMinor: amt });
  }
  const step = t.roundToMinor || 1;
  const rounded = Math.ceil(running / step) * step;
  if (rounded !== running) lines.push({ code: "rounding", label: { en: "Rounding", es: "Redondeo" }, amountMinor: rounded - running });
  let total = rounded * vehicles;
  if (vehicles > 1) lines.push({ code: "vehicles", label: { en: `× ${vehicles} vehicles`, es: `× ${vehicles} vehículos` }, amountMinor: rounded * (vehicles - 1) });
  if (leg.direction === "return" && t.returnDiscountPercent > 0) {
    const disc = pct(total, t.returnDiscountPercent);
    total -= disc;
    lines.push({ code: "return_discount", label: { en: "Return trip discount", es: "Descuento ida y vuelta" }, amountMinor: -disc });
  }
  return { direction: leg.direction, perVehicleMinor: rounded, lines, totalMinor: total };
}

export interface ExtraSelection {
  code: string;
  units: number;
}

export function priceExtras(t: TariffConfig, selections: ExtraSelection[], legs: number): PriceLine[] {
  const out: PriceLine[] = [];
  for (const sel of selections) {
    const def = t.extras.find((e) => e.code === sel.code);
    if (!def || sel.units <= 0) continue;
    const units = Math.min(sel.units, def.maxUnits);
    const amount = def.priceMinor * units * (def.perLeg ? legs : 1);
    out.push({ code: def.code, label: { en: `${def.label.en} × ${units}`, es: `${def.label.es} × ${units}` }, amountMinor: amount });
  }
  return out;
}

export function vatIncluded(totalMinor: number, ratePercent: number): number {
  return totalMinor - Math.round(totalMinor / (1 + ratePercent / 100));
}

export function priceQuote(t: TariffConfig, categoryCode: string, legs: LegInput[], vehicles: number, extras: ExtraSelection[] = []): QuotePrice {
  const legPrices = legs.map((l) => priceLeg(t, categoryCode, l, vehicles));
  const extraLines = priceExtras(t, extras, legs.length);
  const total = legPrices.reduce((s, l) => s + l.totalMinor, 0) + extraLines.reduce((s, e) => s + e.amountMinor, 0);
  return {
    categoryCode,
    vehicles,
    legs: legPrices,
    extras: extraLines,
    totalMinor: total,
    vatMinor: t.pricesIncludeVat ? vatIncluded(total, t.vatRatePercent) : 0,
    currency: t.currency,
    tariffVersion: t.version,
  };
}

/** Vehicles needed for a group: seats (infants need a seat too) and large luggage. */
export function vehiclesNeeded(cat: { seats: number; largeLuggage: number }, passengers: number, largeLuggage: number): number {
  const bySeats = Math.ceil(passengers / cat.seats);
  const byLuggage = cat.largeLuggage > 0 ? Math.ceil(largeLuggage / cat.largeLuggage) : 1;
  return Math.max(1, bySeats, byLuggage);
}
