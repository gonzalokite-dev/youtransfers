import { placeById } from "./places";
import type { LocationValue } from "@/lib/booking/search";

export function placeToLocation(id: string): LocationValue | undefined {
  const p = placeById.get(id);
  return p ? { id: p.id, label: p.name, lat: p.lat, lng: p.lng, type: p.type } : undefined;
}
