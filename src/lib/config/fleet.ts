import type { DataStatus } from "./business";

/**
 * Fleet catalogue — vehicle categories and the individual vehicles that belong to them.
 * The real fleet (3 minibuses) has NOT been confirmed: brand, model, plates, seats and luggage
 * are pending. The values below are DEMO data, used only outside production and to seed the
 * development database. Public pages in production hide any category that is not "confirmed".
 *
 * Note: the brandbook uses a Mercedes-Benz Vito Tourer-type van as the livery reference vehicle,
 * while the brief describes minibuses. Confirm the real vehicles (docs/BUSINESS_DATA_REQUIRED.md).
 */
export interface VehicleCategoryDef {
  code: string;
  status: DataStatus;
  name: { en: string; es: string };
  description: { en: string; es: string };
  seats: number; // passenger seats (excluding driver)
  largeLuggage: number;
  handLuggage: number;
  equipment: { en: string[]; es: string[] };
  wheelchairAccessible: boolean;
  sortOrder: number;
}

export interface VehicleDef {
  code: string;
  categoryCode: string;
  status: DataStatus;
  label: string;
  plate: string | null;
}

export const vehicleCategories: VehicleCategoryDef[] = [
  {
    code: "minibus-standard",
    status: "demo",
    name: { en: "Minibus", es: "Minibús" },
    description: {
      en: "Minibus with professional driver for families and groups.",
      es: "Minibús con conductor profesional para familias y grupos.",
    },
    seats: 8,
    largeLuggage: 8,
    handLuggage: 8,
    equipment: { en: ["Air conditioning"], es: ["Aire acondicionado"] },
    wheelchairAccessible: false,
    sortOrder: 1,
  },
];

export const vehicles: VehicleDef[] = [
  { code: "V1", categoryCode: "minibus-standard", status: "demo", label: "Minibus 1 (demo)", plate: null },
  { code: "V2", categoryCode: "minibus-standard", status: "demo", label: "Minibus 2 (demo)", plate: null },
  { code: "V3", categoryCode: "minibus-standard", status: "demo", label: "Minibus 3 (demo)", plate: null },
];
