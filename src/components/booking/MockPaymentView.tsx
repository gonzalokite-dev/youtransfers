"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { Notice } from "@/components/ui/Notice";
import type { BookingView } from "@/lib/booking/service";
import { BookingDetails } from "./BookingDetails";

const copy = {
  en: { title: "Test payment", note: "This page only exists in development. No card is requested and no money moves. In production, payment happens on Stripe's secure page and is confirmed only by Stripe's signed webhook.", ok: "Simulate successful payment", ko: "Simulate failed payment", wait: "Processing…", notFound: "Booking not found." },
  es: { title: "Pago de prueba", note: "Esta página solo existe en desarrollo. No se pide ninguna tarjeta ni se mueve dinero. En producción, el pago se hace en la página segura de Stripe y solo se confirma con su webhook firmado.", ok: "Simular pago correcto", ko: "Simular pago fallido", wait: "Procesando…", notFound: "Reserva no encontrada." },
};

export function MockPaymentView({ locale, confirmationPath }: { locale: "en" | "es"; confirmationPath: string }) {
  const t = copy[locale];
  const sp = useSearchParams();
  const router = useRouter();
  const ref = sp.get("ref") ?? "";
  const token = sp.get("t") ?? "";
  const [b, setB] = useState<BookingView | null | undefined>(undefined);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    fetch(`/api/bookings/status/?ref=${encodeURIComponent(ref)}&t=${encodeURIComponent(token)}`, { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then(setB)
      .catch(() => setB(null));
  }, [ref, token]);

  async function pay(outcome: "success" | "failure") {
    setBusy(true);
    await fetch("/api/payments/mock/", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ref, t: token, outcome }) }).catch(() => null);
    router.push(`${confirmationPath}?ref=${encodeURIComponent(ref)}&t=${encodeURIComponent(token)}`);
  }

  if (b === undefined) return null;
  if (b === null) return <Notice tone="warning">{t.notFound}</Notice>;
  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_24rem]">
      <div>
        <h1 className="text-title-1 font-bold">{t.title}</h1>
        <div className="mt-4"><Notice tone="warning">{t.note}</Notice></div>
        <div className="mt-6 flex flex-wrap gap-3">
          <button type="button" className="btn btn-primary btn-lg" disabled={busy || b.status !== "pending_payment"} onClick={() => pay("success")}>{busy ? t.wait : t.ok}</button>
          <button type="button" className="btn btn-secondary btn-lg" disabled={busy || b.status !== "pending_payment"} onClick={() => pay("failure")}>{t.ko}</button>
        </div>
      </div>
      <BookingDetails b={b} locale={locale} />
    </div>
  );
}
