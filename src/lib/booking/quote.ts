import "server-only";
import { z } from "zod";
import { demoDataAllowed, isProduction } from "@/lib/config/env";
import { tariff } from "@/lib/config/tariffs";
import type { Queryable } from "@/lib/db/client";
import { inServiceArea, placeById } from "@/lib/geo/places";
import { routeBetween } from "@/lib/geo/provider";
import { priceQuote, vehiclesNeeded, type LegInput, type QuotePrice } from "@/lib/pricing/engine";
import { madridToUtc } from "@/lib/utils/time";
import { freeVehicles, occupationWindow, releaseExpiredHolds } from "./availability";
import { locationSchema } from "./search";

export const quoteRequestSchema = z
  .object({
    trip: z.enum(["oneway", "return"]),
    from: locationSchema,
    to: locationSchema,
    date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    time: z.string().regex(/^\d{2}:\d{2}$/),
    returnDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
    returnTime: z.string().regex(/^\d{2}:\d{2}$/).optional(),
    adults: z.number().int().min(1).max(60),
    children: z.number().int().min(0).max(60),
    infants: z.number().int().min(0).max(20),
    luggage: z.number().int().min(0).max(99),
    handLuggage: z.number().int().min(0).max(99),
    special: z.number().int().min(0).max(20),
  })
  .refine((r) => r.trip === "oneway" || (r.returnDate && r.returnTime), { message: "return_required", path: ["returnDate"] });
export type QuoteRequest = z.infer<typeof quoteRequestSchema>;

export interface QuoteLeg extends LegInput {
  fromLabel: string;
  toLabel: string;
  from: { lat: number; lng: number };
  to: { lat: number; lng: number };
  toPickupMinutes: number;
  backToBaseMinutes: number;
}

export interface QuoteOption {
  categoryCode: string;
  name: { en: string; es: string };
  seats: number;
  largeLuggage: number;
  vehicles: number;
  available: boolean;
  reason?: "no_availability" | "group_too_large";
  price: QuotePrice;
}

export interface QuoteResult {
  id: string;
  expiresAt: string;
  isDemo: boolean;
  legs: Array<Pick<QuoteLeg, "direction" | "fromLabel" | "toLabel" | "km" | "minutes"> & { pickupAt: string }>;
  routeSource: "google" | "estimate";
  options: QuoteOption[];
}

export type QuoteError = "outside_area" | "too_soon" | "too_far" | "return_before_outbound" | "same_place" | "no_tariff";

export class QuoteRejected extends Error {
  constructor(public code: QuoteError) {
    super(code);
  }
}

function tariffUsable() {
  return tariff.status === "confirmed" || (demoDataAllowed && tariff.status === "demo");
}

export async function buildLegs(r: QuoteRequest): Promise<{ legs: QuoteLeg[]; source: "google" | "estimate" }> {
  const base = placeById.get(tariff.basePlaceId)!;
  const mk = async (direction: "outbound" | "return", from: typeof r.from, to: typeof r.to, date: string, time: string) => {
    const pickupAt = madridToUtc(date, time);
    const [main, toPickup, back] = await Promise.all([routeBetween(from, to, pickupAt), routeBetween(base, from), routeBetween(to, base)]);
    return {
      leg: {
        direction, pickupAt, km: main.km, minutes: main.minutes,
        fromPlaceId: from.id, toPlaceId: to.id, fromLabel: from.label, toLabel: to.label,
        from: { lat: from.lat, lng: from.lng }, to: { lat: to.lat, lng: to.lng },
        toPickupMinutes: toPickup.minutes, backToBaseMinutes: back.minutes,
      } satisfies QuoteLeg,
      source: main.source,
    };
  };
  const out = [await mk("outbound", r.from, r.to, r.date, r.time)];
  if (r.trip === "return") out.push(await mk("return", r.to, r.from, r.returnDate!, r.returnTime!));
  return { legs: out.map((o) => o.leg), source: out.every((o) => o.source === "google") ? "google" : "estimate" };
}

export function validateRequest(r: QuoteRequest, legs: QuoteLeg[], now = new Date()) {
  if (!tariffUsable()) throw new QuoteRejected("no_tariff");
  if (!inServiceArea(r.from) || !inServiceArea(r.to)) throw new QuoteRejected("outside_area");
  if (Math.abs(r.from.lat - r.to.lat) < 0.002 && Math.abs(r.from.lng - r.to.lng) < 0.002) throw new QuoteRejected("same_place");
  const first = legs[0].pickupAt.getTime();
  if (first < now.getTime() + tariff.minNoticeHours * 3600000) throw new QuoteRejected("too_soon");
  if (first > now.getTime() + tariff.maxAdvanceDays * 86400000) throw new QuoteRejected("too_far");
  if (legs[1] && legs[1].pickupAt.getTime() <= first + legs[0].minutes * 60000) throw new QuoteRejected("return_before_outbound");
}

export async function createQuote(db: Queryable, r: QuoteRequest): Promise<QuoteResult> {
  const { legs, source } = await buildLegs(r);
  validateRequest(r, legs);
  await releaseExpiredHolds(db);
  const cats = await db.query<{ code: string; name_en: string; name_es: string; seats: number; large_luggage: number; status: string; units: number }>(
    `SELECT c.code, c.name_en, c.name_es, c.seats, c.large_luggage, c.status,
            (SELECT count(*)::int FROM vehicles v WHERE v.category_code = c.code AND v.active) AS units
     FROM vehicle_categories c WHERE c.active ORDER BY c.sort_order`,
  );
  const pax = r.adults + r.children + r.infants;
  const options: QuoteOption[] = [];
  for (const c of cats) {
    if (!tariff.rates[c.code]) continue;
    if (isProduction && c.status !== "confirmed") continue;
    const n = vehiclesNeeded({ seats: c.seats, largeLuggage: c.large_luggage }, pax, r.luggage + r.special);
    const price = priceQuote(tariff, c.code, legs, n);
    let available = n <= c.units;
    let reason: QuoteOption["reason"] = available ? undefined : "group_too_large";
    if (available) {
      for (const l of legs) {
        const w = occupationWindow(tariff, l.pickupAt, l.minutes, l.toPickupMinutes, l.backToBaseMinutes);
        if ((await freeVehicles(db, c.code, w)).length < n) {
          available = false;
          reason = "no_availability";
          break;
        }
      }
    }
    options.push({ categoryCode: c.code, name: { en: c.name_en, es: c.name_es }, seats: c.seats, largeLuggage: c.large_luggage, vehicles: n, available, reason, price });
  }
  const isDemo = tariff.status !== "confirmed" || cats.some((c) => c.status !== "confirmed");
  const expiresAt = new Date(Date.now() + tariff.quoteValidityMinutes * 60000);
  const [row] = await db.query<{ id: string }>(
    `INSERT INTO quotes (request, options, tariff_version, is_demo, expires_at) VALUES ($1,$2,$3,$4,$5) RETURNING id`,
    [JSON.stringify(r), JSON.stringify({ legs, options }), tariff.version, isDemo, expiresAt.toISOString()],
  );
  return {
    id: row.id,
    expiresAt: expiresAt.toISOString(),
    isDemo,
    routeSource: source,
    legs: legs.map((l) => ({ direction: l.direction, fromLabel: l.fromLabel, toLabel: l.toLabel, km: l.km, minutes: l.minutes, pickupAt: l.pickupAt.toISOString() })),
    options,
  };
}
