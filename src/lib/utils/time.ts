/**
 * Operational timezone: Europe/Madrid. Customers enter local wall-clock times; the database stores
 * UTC instants (timestamptz). Conversion handles CET/CEST changes, including the non-existent
 * hour in March (shifted forward) and the repeated hour in October (first occurrence).
 */
export const TZ = "Europe/Madrid";

function partsIn(date: Date, timeZone = TZ) {
  const f = new Intl.DateTimeFormat("en-GB", { timeZone, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", second: "2-digit", hourCycle: "h23" });
  const o: Record<string, string> = {};
  for (const p of f.formatToParts(date)) o[p.type] = p.value;
  return { y: +o.year, m: +o.month, d: +o.day, h: +o.hour, mi: +o.minute, s: +o.second };
}

/** Offset (minutes) of Europe/Madrid from UTC at a given instant. */
export function madridOffsetMinutes(at: Date): number {
  const p = partsIn(at);
  const asUtc = Date.UTC(p.y, p.m - 1, p.d, p.h, p.mi, p.s);
  return Math.round((asUtc - at.getTime()) / 60000);
}

/** Converts a Madrid wall-clock date (YYYY-MM-DD) and time (HH:mm) to a UTC Date. */
export function madridToUtc(date: string, time: string): Date {
  const [y, m, d] = date.split("-").map(Number);
  const [h, mi] = time.split(":").map(Number);
  const naive = Date.UTC(y, m - 1, d, h, mi);
  // Two passes resolve the offset around DST transitions.
  let guess = naive - madridOffsetMinutes(new Date(naive)) * 60000;
  guess = naive - madridOffsetMinutes(new Date(guess)) * 60000;
  return new Date(guess);
}

export function todayInMadrid(now = new Date()): string {
  const p = partsIn(now);
  return `${p.y}-${String(p.m).padStart(2, "0")}-${String(p.d).padStart(2, "0")}`;
}

export function formatMadrid(d: Date, locale: string, opts: Intl.DateTimeFormatOptions = { dateStyle: "full", timeStyle: "short" }): string {
  return new Intl.DateTimeFormat(locale, { timeZone: TZ, ...opts }).format(d);
}

/** Minutes since midnight in Madrid for an instant (used by night-surcharge rules). */
export function madridMinuteOfDay(d: Date): number {
  const p = partsIn(d);
  return p.h * 60 + p.mi;
}

export function madridDateString(d: Date): string {
  const p = partsIn(d);
  return `${p.y}-${String(p.m).padStart(2, "0")}-${String(p.d).padStart(2, "0")}`;
}
