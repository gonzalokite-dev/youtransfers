import type { DataStatus } from "./business";

/**
 * Tariff configuration. ALL VALUES BELOW ARE DEMO — invented placeholders so the booking flow can be
 * built and tested. They are never used in production (pricing refuses non-confirmed tariffs there)
 * and every price computed from them is labelled DEMO in the UI. Real tariffs: docs/BUSINESS_DATA_REQUIRED.md.
 */
export interface CategoryRate {
  baseMinor: number; // fixed part per vehicle and leg
  perKmMinor: number;
  perMinuteMinor: number;
  minimumMinor: number; // minimum per vehicle and leg
}

export interface ZoneFare {
  /** Gazetteer place ids. Matches either direction. */
  a: string;
  b: string;
  categoryCode: string;
  amountMinor: number; // per vehicle, one way
}

export interface Season {
  name: string;
  from: string; // MM-DD inclusive
  to: string; // MM-DD inclusive
  adjustPercent: number; // +10 = 10 % more
}

export interface Surcharge {
  code: "night" | "holiday";
  label: { en: string; es: string };
  /** Minutes since midnight (Madrid) — window may cross midnight. */
  fromMinute?: number;
  toMinute?: number;
  dates?: string[]; // YYYY-MM-DD
  percent: number;
}

export interface ExtraDef {
  code: string;
  label: { en: string; es: string };
  priceMinor: number; // per unit
  maxUnits: number;
  perLeg: boolean;
}

export interface TariffConfig {
  version: string;
  status: DataStatus;
  currency: "EUR";
  vatRatePercent: number;
  pricesIncludeVat: boolean;
  rates: Record<string, CategoryRate>;
  zoneFares: ZoneFare[];
  seasons: Season[];
  surcharges: Surcharge[];
  returnDiscountPercent: number;
  roundToMinor: number; // round each leg up to this step (100 = whole euros)
  extras: ExtraDef[];
  minNoticeHours: number;
  maxAdvanceDays: number;
  quoteValidityMinutes: number;
  holdMinutes: number;
  /** Operational buffers used by availability. */
  prepBufferMinutes: number;
  postBufferMinutes: number;
  /** Where vehicles start/end (for dead-head time). Pending: real base location. */
  basePlaceId: string;
}

export const tariff: TariffConfig = {
  version: "demo-2026-12",
  status: "demo",
  currency: "EUR",
  vatRatePercent: 10,
  pricesIncludeVat: true,
  rates: {
    "minibus-standard": { baseMinor: 2500, perKmMinor: 180, perMinuteMinor: 0, minimumMinor: 6000 },
  },
  zoneFares: [],
  seasons: [{ name: "high", from: "06-01", to: "09-30", adjustPercent: 10 }],
  surcharges: [{ code: "night", label: { en: "Night service (22:00–06:00)", es: "Servicio nocturno (22:00–06:00)" }, fromMinute: 22 * 60, toMinute: 6 * 60, percent: 20 }],
  returnDiscountPercent: 5,
  roundToMinor: 100,
  extras: [
    { code: "child_seat", label: { en: "Child seat", es: "Silla infantil" }, priceMinor: 0, maxUnits: 3, perLeg: false },
    { code: "booster", label: { en: "Booster seat", es: "Elevador" }, priceMinor: 0, maxUnits: 3, perLeg: false },
    { code: "extra_stop", label: { en: "Extra stop on the way", es: "Parada adicional en ruta" }, priceMinor: 1500, maxUnits: 2, perLeg: true },
  ],
  minNoticeHours: 12,
  maxAdvanceDays: 365,
  quoteValidityMinutes: 30,
  holdMinutes: 30,
  prepBufferMinutes: 15,
  postBufferMinutes: 15,
  basePlaceId: "pmi",
};
