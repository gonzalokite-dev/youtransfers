import { z } from "zod";

/**
 * Journey search state. Lives in the URL so it survives reloads, back navigation and language
 * changes, and can be preconfigured by landing pages (?to=alcudia).
 */
export const locationSchema = z.object({
  id: z.string().max(200).optional(), // gazetteer id or "g:<google place id>"
  label: z.string().min(2).max(200),
  lat: z.number().min(-90).max(90),
  lng: z.number().min(-180).max(180),
  type: z.enum(["airport", "port", "town", "resort", "city", "address", "hotel"]).optional(),
});
export type LocationValue = z.infer<typeof locationSchema>;

export interface SearchState {
  trip: "oneway" | "return";
  from?: LocationValue;
  to?: LocationValue;
  date?: string; // YYYY-MM-DD (Europe/Madrid)
  time?: string; // HH:mm
  returnDate?: string;
  returnTime?: string;
  adults: number;
  children: number;
  infants: number;
  luggage: number;
  handLuggage: number;
  special: number;
}

export const defaultSearch: SearchState = { trip: "oneway", adults: 2, children: 0, infants: 0, luggage: 2, handLuggage: 2, special: 0 };

function encLoc(prefix: string, l: LocationValue | undefined, p: URLSearchParams) {
  if (!l) return;
  if (l.id && !l.id.startsWith("g:")) {
    p.set(prefix, l.id);
    return;
  }
  p.set(`${prefix}Label`, l.label);
  p.set(`${prefix}Lat`, l.lat.toFixed(6));
  p.set(`${prefix}Lng`, l.lng.toFixed(6));
  if (l.id) p.set(`${prefix}Id`, l.id);
}

export function toSearchParams(s: SearchState): URLSearchParams {
  const p = new URLSearchParams();
  p.set("trip", s.trip);
  encLoc("from", s.from, p);
  encLoc("to", s.to, p);
  if (s.date) p.set("date", s.date);
  if (s.time) p.set("time", s.time);
  if (s.trip === "return") {
    if (s.returnDate) p.set("rdate", s.returnDate);
    if (s.returnTime) p.set("rtime", s.returnTime);
  }
  p.set("ad", String(s.adults));
  if (s.children) p.set("ch", String(s.children));
  if (s.infants) p.set("in", String(s.infants));
  p.set("lg", String(s.luggage));
  if (s.handLuggage) p.set("hl", String(s.handLuggage));
  if (s.special) p.set("sp", String(s.special));
  return p;
}

const int = (v: string | null, def: number, max: number) => {
  const n = v == null ? def : Number.parseInt(v, 10);
  return Number.isFinite(n) && n >= 0 ? Math.min(n, max) : def;
};

export function fromSearchParams(
  p: URLSearchParams,
  resolvePlace: (id: string) => LocationValue | undefined,
): SearchState {
  const decLoc = (prefix: string): LocationValue | undefined => {
    const id = p.get(prefix);
    if (id) return resolvePlace(id);
    const label = p.get(`${prefix}Label`);
    const lat = Number(p.get(`${prefix}Lat`));
    const lng = Number(p.get(`${prefix}Lng`));
    if (!label || !Number.isFinite(lat) || !Number.isFinite(lng)) return undefined;
    const parsed = locationSchema.safeParse({ id: p.get(`${prefix}Id`) ?? undefined, label, lat, lng, type: "address" });
    return parsed.success ? parsed.data : undefined;
  };
  const dateRe = /^\d{4}-\d{2}-\d{2}$/;
  const timeRe = /^\d{2}:\d{2}$/;
  const date = p.get("date");
  const time = p.get("time");
  const rdate = p.get("rdate");
  const rtime = p.get("rtime");
  return {
    trip: p.get("trip") === "return" ? "return" : "oneway",
    from: decLoc("from"),
    to: decLoc("to"),
    date: date && dateRe.test(date) ? date : undefined,
    time: time && timeRe.test(time) ? time : undefined,
    returnDate: rdate && dateRe.test(rdate) ? rdate : undefined,
    returnTime: rtime && timeRe.test(rtime) ? rtime : undefined,
    adults: Math.max(1, int(p.get("ad"), 2, 60)),
    children: int(p.get("ch"), 0, 60),
    infants: int(p.get("in"), 0, 20),
    luggage: int(p.get("lg"), 2, 99),
    handLuggage: int(p.get("hl"), 0, 99),
    special: int(p.get("sp"), 0, 20),
  };
}

export const totalPassengers = (s: Pick<SearchState, "adults" | "children" | "infants">) => s.adults + s.children + s.infants;
