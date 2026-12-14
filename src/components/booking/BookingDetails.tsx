"use client";

import type { BookingView } from "@/lib/booking/service";

const copy = {
  en: { ref: "Booking reference", outbound: "Outbound", ret: "Return", flight: "Flight", vehicle: "Vehicle", pax: "Passengers", total: "Total", vat: "VAT included", demo: "TEST BOOKING — development environment, not a real booking." },
  es: { ref: "Localizador", outbound: "Ida", ret: "Vuelta", flight: "Vuelo", vehicle: "Vehículo", pax: "Pasajeros", total: "Total", vat: "IVA incluido", demo: "RESERVA DE PRUEBA — entorno de desarrollo, no es una reserva real." },
};

export function BookingDetails({ b, locale }: { b: BookingView; locale: "en" | "es" }) {
  const t = copy[locale];
  const intl = locale === "es" ? "es-ES" : "en-GB";
  const money = new Intl.NumberFormat(intl, { style: "currency", currency: b.currency }).format(b.totalMinor / 100);
  return (
    <div className="card p-5">
      {b.isDemo && <p className="mb-4 rounded-md bg-bougainvillea px-3 py-1.5 text-xs font-bold text-white">{t.demo}</p>}
      <p className="text-sm text-ink-muted">{t.ref}</p>
      <p className="font-display text-3xl font-bold tracking-wide text-deep">{b.reference}</p>
      <dl className="mt-5 space-y-4">
        {b.legs.map((l) => (
          <div key={l.direction}>
            <dt className="text-xs font-bold uppercase tracking-wider text-cobalt">{l.direction === "return" ? t.ret : t.outbound}</dt>
            <dd>
              <p className="font-semibold">{l.from} → {l.to}</p>
              <p className="text-sm text-ink-soft">{new Intl.DateTimeFormat(intl, { timeZone: "Europe/Madrid", dateStyle: "full", timeStyle: "short" }).format(new Date(l.pickupAt))}{l.flightNumber ? ` · ${t.flight} ${l.flightNumber}` : ""}</p>
            </dd>
          </div>
        ))}
        <div className="grid grid-cols-2 gap-4 border-t border-line pt-4 text-sm">
          <div><dt className="text-ink-muted">{t.vehicle}</dt><dd className="font-semibold">{b.categoryName[locale]} × {b.vehicles}</dd></div>
          <div><dt className="text-ink-muted">{t.pax}</dt><dd className="font-semibold">{b.passengers.adults + b.passengers.children + b.passengers.infants}</dd></div>
        </div>
        <div className="flex items-baseline justify-between border-t border-line pt-4">
          <dt className="font-semibold">{t.total}</dt>
          <dd className="text-right"><span className="font-display text-2xl font-bold text-deep">{money}</span><span className="block text-xs text-ink-muted">{t.vat}</span></dd>
        </div>
      </dl>
    </div>
  );
}
