import { demoDataAllowed } from "@/lib/config/env";
import { vehicleCategories, vehicles, type VehicleCategoryDef } from "@/lib/config/fleet";

/** Categories that may be shown publicly: confirmed ones, plus demo ones outside production. */
export function publicFleet(): Array<VehicleCategoryDef & { units: number; isDemo: boolean }> {
  return vehicleCategories
    .filter((c) => c.status === "confirmed" || (demoDataAllowed && c.status === "demo"))
    .sort((a, b) => a.sortOrder - b.sortOrder)
    .map((c) => ({
      ...c,
      units: vehicles.filter((v) => v.categoryCode === c.code && (v.status === "confirmed" || demoDataAllowed)).length,
      isDemo: c.status !== "confirmed",
    }));
}
