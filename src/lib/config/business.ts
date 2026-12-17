/**
 * BUSINESS DATA — single source of truth.
 *
 * Every value carries a status:
 *  - "confirmed": real, verified data that may be published.
 *  - "pending":   required but not yet supplied/confirmed. Never published; UI hides it.
 *  - "demo":      synthetic value for development and tests only. Never published in production.
 *
 * Only `confirmed` values reach public pages, structured data, llms.txt or emails
 * (see `publicValue`). Update this file — or the `business_settings` table that overrides it at
 * runtime — as soon as real data is available. The full list lives in docs/BUSINESS_DATA_REQUIRED.md.
 */

export type DataStatus = "confirmed" | "pending" | "demo";

export interface Fact<T> {
  value: T | null;
  status: DataStatus;
  /** Where the confirmed value came from (document, person, date). */
  source?: string;
  note?: string;
}

const pending = <T>(note?: string): Fact<T> => ({ value: null, status: "pending", note });
const confirmed = <T>(value: T, source: string): Fact<T> => ({ value, status: "confirmed", source });

export const business = {
  // ── Identity ──────────────────────────────────────────────────────────────
  /** Brandbook: the wordmark and running text use lowercase "youtransfers". */
  brandName: confirmed("youtransfers", "Brandbook 2026, p.12–14"),
  /** Name used in legal/SEO contexts where a capitalised form reads better. */
  displayName: confirmed("YouTransfers Mallorca", "Project brief (domain youtransfersmallorca.com)"),
  domain: confirmed("youtransfersmallorca.com", "Project brief"),
  legalName: pending<string>("Razón social"),
  taxId: pending<string>("CIF/NIF"),
  registeredAddress: pending<string>("Domicilio social — do NOT invent an office; service-area business"),
  mercantileRegistry: pending<string>("Datos registrales (Registro Mercantil)"),
  transportAuthorisation: pending<string>(
    "Autorización de transporte (VTC / VD discrecional de viajeros) y número. Required before launch; determines whether 'VTC' wording may be used.",
  ),
  insurance: pending<string>("Seguro de viajeros / RC"),

  // ── Contact ───────────────────────────────────────────────────────────────
  phone: pending<string>("Teléfono en formato E.164, p. ej. +34971000000 (the brandbook number is an example)"),
  whatsapp: confirmed("+34663482301", "Facilitado por el cliente, 17/12/2026"),
  email: pending<string>("Email de atención al cliente"),
  bookingsEmail: pending<string>("Email operativo para reservas (remitente de notificaciones)"),
  openingHours: pending<string>("Horario real de atención (no publicar 24/7 sin confirmar)"),
  socialProfiles: pending<string[]>("URLs oficiales de redes sociales"),

  // ── Operations & policies ─────────────────────────────────────────────────
  serviceArea: confirmed("Mallorca (Balearic Islands, Spain)", "Project brief"),
  baseLocation: pending<{ lat: number; lng: number }>("Base/cochera de la flota para calcular reposicionamientos"),
  meetingPointPMI: pending<string>(
    "Punto de encuentro exacto en llegadas de PMI (la señalética del brandbook es un concepto, no un punto existente)",
  ),
  flightTracking: pending<boolean>("Brandbook promise: 'si el vuelo se retrasa, esperamos'. Confirm operational policy."),
  freeWaitingMinutes: pending<number>("Tiempo de espera incluido tras el aterrizaje"),
  delayPolicy: pending<string>("Política de retrasos de vuelos"),
  cancellationPolicy: pending<string>("Política de cancelación y reembolsos (plazos y porcentajes)"),
  minimumNoticeHours: pending<number>("Antelación mínima para reservar online"),
  childSeatPolicy: pending<string>("Sillas infantiles: disponibilidad, tipos y coste"),
  specialLuggagePolicy: pending<string>("Bicicletas, golf, carritos, sillas de ruedas, mascotas"),
  luggagePolicy: pending<string>("Equipaje incluido por vehículo/pasajero"),
  onboardAmenities: pending<string[]>("Brandbook mentions water on board and wifi — confirm before publishing"),
  available24h: pending<boolean>("Do not publish 24h availability until confirmed"),
  languagesSpoken: pending<string[]>("Idiomas que hablan los conductores"),

  // ── Commercial ────────────────────────────────────────────────────────────
  pricingModel: confirmed<"per_vehicle">("per_vehicle", "Brief: 'precio por vehículo' + brandbook 'precio cerrado'"),
  currency: confirmed("EUR", "Spain"),
  vatRatePercent: pending<number>("IVA aplicable al transporte de viajeros (habitualmente 10 %) — confirmar con asesoría fiscal"),
  pricesIncludeVat: pending<boolean>("¿Los precios publicados incluyen IVA? (B2C: deben incluirlo)"),
  paymentMethods: pending<string[]>("Métodos de pago realmente activos en Stripe (tarjeta, Apple Pay, Google Pay)"),
  depositPolicy: pending<string>("¿Se admite depósito parcial? Porcentaje y plazo"),
  tariffsConfirmed: pending<boolean>("Tarifas comerciales reales cargadas y aprobadas en el panel"),
  termsReviewed: pending<boolean>("Condiciones generales y textos legales revisados por un abogado"),
  partnerProgrammeTerms: pending<string>("Condiciones de colaboración B2B (comisiones/descuentos)"),
} as const;

export type BusinessKey = keyof typeof business;

/** Returns the value only when it is confirmed (safe to publish). */
export function publicValue<T>(fact: Fact<T>): T | null {
  return fact.status === "confirmed" ? fact.value : null;
}

/** Services that exist in the business model but must not be published yet. */
export const serviceFlags = {
  airport: true,
  private: true,
  minibus: true,
  family: true,
  group: true,
  wedding: true,
  hotelVilla: true,
  corporate: true,
  // Pending operational confirmation (brief §2): pages are built but return 404 and stay out of sitemaps.
  golf: false,
  cycling: false,
  cruise: false,
  excursions: false,
} as const;

export type ServiceFlag = keyof typeof serviceFlags;

/** Critical requirements that must be confirmed before real bookings and payments are enabled. */
export const launchRequirements: Array<{ key: BusinessKey; label: string }> = [
  { key: "legalName", label: "Razón social" },
  { key: "taxId", label: "CIF" },
  { key: "transportAuthorisation", label: "Autorización de transporte" },
  { key: "insurance", label: "Seguro" },
  { key: "phone", label: "Teléfono de contacto" },
  { key: "email", label: "Email de contacto" },
  { key: "cancellationPolicy", label: "Política de cancelación" },
  { key: "vatRatePercent", label: "IVA aplicable" },
  { key: "tariffsConfirmed", label: "Tarifas reales aprobadas" },
  { key: "termsReviewed", label: "Revisión legal de condiciones" },
  { key: "meetingPointPMI", label: "Punto de encuentro en PMI" },
];

export function missingLaunchRequirements(): Array<{ key: BusinessKey; label: string }> {
  return launchRequirements.filter(({ key }) => business[key].status !== "confirmed");
}
