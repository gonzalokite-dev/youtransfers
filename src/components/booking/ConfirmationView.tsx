"use client";

import Link from "next/link";
import { CheckCircle2, Clock, Mail, XCircle } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { Notice } from "@/components/ui/Notice";
import { trackPurchaseOnce } from "@/lib/analytics/events";
import type { BookingView } from "@/lib/booking/service";
import { BookingDetails } from "./BookingDetails";

const copy = {
  en: {
    loading: "Loading your booking…",
    notFound: "We could not find this booking. Check the link in your email or contact us.",
    confirmed: { title: "Your transfer is confirmed", text: "We have sent the details to your email. Keep your booking reference handy." },
    pending_payment: { title: "Confirming your payment…", text: "This usually takes a few seconds. Please do not pay again." },
    payment_received_unconfirmed: { title: "Payment received — confirming your vehicle", text: "We have received your payment and our team is confirming a vehicle for your time. We will contact you shortly. If we cannot confirm it, you will receive a full refund." },
    request_received: { title: "Request received", text: "We will check availability and reply by email with your confirmation. You have not been charged." },
    expired: { title: "Payment not completed", text: "Your booking was not completed and you have not been charged. You can search again." },
    cancelled: { title: "Booking cancelled", text: "This booking has been cancelled." },
    manage: "Manage booking", again: "Make another booking", home: "Back to home",
  },
  es: {
    loading: "Cargando tu reserva…",
    notFound: "No encontramos esta reserva. Revisa el enlace de tu email o contáctanos.",
    confirmed: { title: "Tu traslado está confirmado", text: "Te hemos enviado los detalles por email. Ten a mano tu localizador." },
    pending_payment: { title: "Confirmando tu pago…", text: "Suele tardar unos segundos. No vuelvas a pagar." },
    payment_received_unconfirmed: { title: "Pago recibido — confirmando tu vehículo", text: "Hemos recibido tu pago y nuestro equipo está confirmando un vehículo para tu horario. Te contactaremos en breve. Si no podemos confirmarlo, recibirás el reembolso completo." },
    request_received: { title: "Solicitud recibida", text: "Comprobaremos la disponibilidad y te responderemos por email con la confirmación. No se te ha cobrado nada." },
    expired: { title: "Pago no completado", text: "La reserva no se completó y no se te ha cobrado nada. Puedes volver a buscar." },
    cancelled: { title: "Reserva cancelada", text: "Esta reserva se ha cancelado." },
    manage: "Gestionar reserva", again: "Hacer otra reserva", home: "Volver al inicio",
  },
};

export function ConfirmationView({ locale, bookPath, managePath, homePath }: { locale: "en" | "es"; bookPath: string; managePath: string; homePath: string }) {
  const t = copy[locale];
  const sp = useSearchParams();
  const ref = sp.get("ref") ?? "";
  const token = sp.get("t") ?? "";
  const [b, setB] = useState<BookingView | null>(null);
  const [state, setState] = useState<"loading" | "ok" | "notfound">("loading");

  useEffect(() => {
    let stop = false;
    let tries = 0;
    async function load() {
      const r = await fetch(`/api/bookings/status/?ref=${encodeURIComponent(ref)}&t=${encodeURIComponent(token)}`, { cache: "no-store" }).catch(() => null);
      if (stop) return;
      if (!r || !r.ok) { setState("notfound"); return; }
      const data = (await r.json()) as BookingView;
      setB(data);
      setState("ok");
      if (data.status === "confirmed") trackPurchaseOnce(data.reference, { value: data.totalMinor / 100, currency: data.currency, vehicle_category: data.categoryCode, language: locale, booking_channel: "web" });
      // Webhooks can arrive a few seconds after the redirect: poll while pending (max ~2 min).
      if (data.status === "pending_payment" && tries++ < 40) setTimeout(load, 3000);
    }
    void load();
    return () => { stop = true; };
  }, [ref, token, locale]);

  if (state === "loading") return <p role="status" className="text-ink-soft">{t.loading}</p>;
  if (state === "notfound" || !b) return <Notice tone="warning">{t.notFound}</Notice>;
  const s = (t as Record<string, unknown>)[b.status] as { title: string; text: string } | undefined;
  const Icon = b.status === "confirmed" ? CheckCircle2 : b.status === "expired" || b.status === "cancelled" ? XCircle : b.status === "request_received" ? Mail : Clock;
  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_24rem]">
      <div>
        <Icon size={40} strokeWidth={1.75} aria-hidden="true" className={b.status === "confirmed" ? "text-success" : b.status === "expired" ? "text-danger" : "text-cobalt"} />
        <h1 className="mt-3 text-title-1 font-bold" aria-live="polite">{s?.title ?? b.status}</h1>
        <p className="mt-2 max-w-xl text-ink-soft">{s?.text}</p>
        <div className="mt-6 flex flex-wrap gap-3">
          {b.status === "expired" ? <Link href={bookPath} className="btn btn-primary">{t.again}</Link> : <Link href={`${managePath}?ref=${encodeURIComponent(ref)}&t=${encodeURIComponent(token)}`} className="btn btn-primary">{t.manage}</Link>}
          <Link href={homePath} className="btn btn-secondary">{t.home}</Link>
        </div>
      </div>
      <BookingDetails b={b} locale={locale} />
    </div>
  );
}
