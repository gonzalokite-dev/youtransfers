import { describe, expect, it } from "vitest";
import { tariff, type TariffConfig } from "@/lib/config/tariffs";
import { priceLeg, priceQuote, vatIncluded, vehiclesNeeded } from "@/lib/pricing/engine";
import { madridToUtc } from "@/lib/utils/time";

const t: TariffConfig = { ...tariff, seasons: [{ name: "high", from: "06-01", to: "09-30", adjustPercent: 10 }], returnDiscountPercent: 5, roundToMinor: 100 };
const day = (d: string, h = "12:00") => madridToUtc(d, h);
const leg = (over: Partial<Parameters<typeof priceLeg>[2]> = {}) => ({ direction: "outbound" as const, km: 60, minutes: 50, pickupAt: day("2027-02-09"), ...over });

describe("pricing engine", () => {
  it("applies base + per km and rounds up to whole euros", () => {
    const p = priceLeg(t, "minibus-standard", leg(), 1);
    expect(p.totalMinor).toBe(2500 + 60 * 180); // 13300, already whole euros
    expect(p.totalMinor % 100).toBe(0);
  });
  it("enforces the minimum fare", () => {
    expect(priceLeg(t, "minibus-standard", leg({ km: 5 }), 1).totalMinor).toBe(6000);
  });
  it("adds the season adjustment in high season", () => {
    const low = priceLeg(t, "minibus-standard", leg(), 1).totalMinor;
    const high = priceLeg(t, "minibus-standard", leg({ pickupAt: day("2027-07-15") }), 1).totalMinor;
    expect(high).toBe(Math.ceil((low * 1.1) / 100) * 100);
  });
  it("applies the night surcharge across midnight (Madrid time)", () => {
    const night = priceLeg(t, "minibus-standard", leg({ pickupAt: day("2027-02-09", "23:30") }), 1);
    const early = priceLeg(t, "minibus-standard", leg({ pickupAt: day("2027-02-09", "05:30") }), 1);
    const dayP = priceLeg(t, "minibus-standard", leg({ pickupAt: day("2027-02-09", "06:00") }), 1);
    expect(night.lines.some((l) => l.code === "surcharge_night")).toBe(true);
    expect(early.lines.some((l) => l.code === "surcharge_night")).toBe(true);
    expect(dayP.lines.some((l) => l.code === "surcharge_night")).toBe(false);
  });
  it("multiplies by vehicles and discounts the return leg", () => {
    const q = priceQuote(t, "minibus-standard", [leg(), leg({ direction: "return" })], 2);
    expect(q.legs[0].totalMinor).toBe(13300 * 2);
    expect(q.legs[1].totalMinor).toBe(13300 * 2 - Math.round(13300 * 2 * 0.05));
    expect(q.totalMinor).toBe(q.legs[0].totalMinor + q.legs[1].totalMinor);
  });
  it("breaks out included VAT", () => {
    expect(vatIncluded(11000, 10)).toBe(1000);
  });
  it("computes vehicles needed by seats and luggage", () => {
    expect(vehiclesNeeded({ seats: 8, largeLuggage: 8 }, 8, 8)).toBe(1);
    expect(vehiclesNeeded({ seats: 8, largeLuggage: 8 }, 9, 2)).toBe(2);
    expect(vehiclesNeeded({ seats: 8, largeLuggage: 8 }, 4, 12)).toBe(2);
  });
  it("lines always add up to the leg total", () => {
    for (const p of [priceLeg(t, "minibus-standard", leg({ pickupAt: day("2027-08-01", "23:00"), km: 37.3 }), 3), priceLeg(t, "minibus-standard", leg({ direction: "return", km: 11 }), 2)]) {
      expect(p.lines.reduce((s, l) => s + l.amountMinor, 0)).toBe(p.totalMinor);
    }
  });
});

describe("Europe/Madrid conversion", () => {
  it("handles CET and CEST", () => {
    expect(madridToUtc("2027-01-15", "10:00").toISOString()).toBe("2027-01-15T09:00:00.000Z");
    expect(madridToUtc("2027-07-15", "10:00").toISOString()).toBe("2027-07-15T08:00:00.000Z");
  });
  it("handles the DST change days", () => {
    expect(madridToUtc("2027-03-28", "01:30").toISOString()).toBe("2027-03-28T00:30:00.000Z");
    expect(madridToUtc("2027-10-31", "04:00").toISOString()).toBe("2027-10-31T03:00:00.000Z");
  });
});
