import "server-only";
import { demoDataAllowed } from "@/lib/config/env";
import { vehicleCategories } from "@/lib/config/fleet";
import { tariff } from "@/lib/config/tariffs";
import { destinationById } from "@/lib/content/destinations";
import { priceLeg } from "./engine";
import type { FromPrice } from "./from-prices";

/** Cheapest off-season daytime one-way price for one vehicle, from the active tariff. */
export async function computeFromPrice(destinationId: string): Promise<FromPrice | null> {
  const usable = tariff.status === "confirmed" || (demoDataAllowed && tariff.status === "demo");
  if (!usable) return null;
  const d = destinationById.get(destinationId);
  if (!d) return null;
  const cat = vehicleCategories.find((c) => tariff.rates[c.code] && (c.status === "confirmed" || demoDataAllowed));
  if (!cat) return null;
  // A Tuesday in February at noon: no season, no surcharge.
  const p = priceLeg(tariff, cat.code, { direction: "outbound", fromPlaceId: "pmi", toPlaceId: d.placeId, km: d.approxKm, minutes: d.approxMinutes, pickupAt: new Date("2027-02-09T11:00:00Z") }, 1);
  return { amountMinor: p.totalMinor, currency: tariff.currency, isDemo: tariff.status !== "confirmed" };
}
