import "server-only";
import { vehicleCategories, vehicles } from "@/lib/config/fleet";
import { isProduction } from "@/lib/config/env";
import type { Queryable } from "./client";

/** Syncs the fleet catalogue into the database. Demo vehicles are never inserted in production. */
export async function seedIfEmpty(db: Queryable) {
  for (const c of vehicleCategories) {
    if (isProduction && c.status !== "confirmed") continue;
    await db.query(
      `INSERT INTO vehicle_categories (code,status,name_en,name_es,seats,large_luggage,hand_luggage,sort_order)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8)
       ON CONFLICT (code) DO UPDATE SET status=$2,name_en=$3,name_es=$4,seats=$5,large_luggage=$6,hand_luggage=$7,sort_order=$8`,
      [c.code, c.status, c.name.en, c.name.es, c.seats, c.largeLuggage, c.handLuggage, c.sortOrder],
    );
  }
  for (const v of vehicles) {
    if (isProduction && v.status !== "confirmed") continue;
    await db.query(
      `INSERT INTO vehicles (code,category_code,label,plate,status) VALUES ($1,$2,$3,$4,$5)
       ON CONFLICT (code) DO NOTHING`,
      [v.code, v.categoryCode, v.label, v.plate, v.status],
    );
  }
}
