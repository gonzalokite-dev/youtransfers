"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useId, useState } from "react";
import { Notice } from "@/components/ui/Notice";
import { track } from "@/lib/analytics/events";
import type { BookingView } from "@/lib/booking/service";
import { BookingDetails } from "./BookingDetails";

const copy = {
  en: {
    title: "Manage your booking", intro: "Enter your booking reference and the email you used. We will send you a secure link to view your booking.",
    ref: "Booking reference", email: "Email", submit: "Send me the link", sent: "If the details match a booking, you will receive an email with a secure link in a few minutes.",
    devLink: "Development only (emails are not sent locally):", open: "Open link",
    changes: "Need to change or cancel?", changesText: "Contact us with your booking reference. Changes and cancellations follow the cancellation policy.", contact: "Contact us",
    invalid: "The link is not valid or has expired. Request a new one below.", status: "Status",
    statuses: { confirmed: "Confirmed", pending_payment: "Awaiting payment", payment_received_unconfirmed: "Payment received — confirming", request_received: "Request received", expired: "Not completed", cancelled: "Cancelled", completed: "Completed", refunded: "Refunded", no_show: "No show", pending_confirmation: "Pending confirmation" } as Record<string, string>,
  },
  es: {
    title: "Gestiona tu reserva", intro: "Introduce tu localizador y el email que usaste. Te enviaremos un enlace seguro para ver tu reserva.",
    ref: "Localizador", email: "Email", submit: "Enviarme el enlace", sent: "Si los datos coinciden con una reserva, recibirás un email con un enlace seguro en unos minutos.",
    devLink: "Solo en desarrollo (en local no se envían emails):", open: "Abrir enlace",
    changes: "¿Necesitas cambiar o cancelar?", changesText: "Contáctanos indicando tu localizador. Los cambios y cancelaciones siguen la política de cancelación.", contact: "Contactar",
    invalid: "El enlace no es válido o ha caducado. Solicita uno nuevo abajo.", status: "Estado",
    statuses: { confirmed: "Confirmada", pending_payment: "Pendiente de pago", payment_received_unconfirmed: "Pago recibido — confirmando", request_received: "Solicitud recibida", expired: "No completada", cancelled: "Cancelada", completed: "Completada", refunded: "Reembolsada", no_show: "No presentado", pending_confirmation: "Pendiente de confirmar" } as Record<string, string>,
  },
};

export function ManageView({ locale, contactPath }: { locale: "en" | "es"; contactPath: string }) {
  const t = copy[locale];
  const id = useId();
  const sp = useSearchParams();
  const ref = sp.get("ref") ?? "";
  const token = sp.get("t") ?? "";
  const [b, setB] = useState<BookingView | null>(null);
  const [invalid, setInvalid] = useState(false);
  const [sent, setSent] = useState<{ devLink?: string } | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!ref || !token) return;
    fetch(`/api/bookings/status/?ref=${encodeURIComponent(ref)}&t=${encodeURIComponent(token)}`, { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => { if (d) { setB(d); track("manage_booking_access", { language: locale }); } else setInvalid(true); })
      .catch(() => setInvalid(true));
  }, [ref, token, locale]);

  async function request(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    setBusy(true);
    const r = await fetch("/api/manage/", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ref: fd.get("ref"), email: fd.get("email"), locale }) }).catch(() => null);
    setBusy(false);
    setSent(r?.ok ? await r.json() : {});
  }

  if (b) {
    return (
      <div className="grid gap-8 lg:grid-cols-[1fr_24rem]">
        <div>
          <h1 className="text-title-1 font-bold">{t.title}</h1>
          <p className="mt-3"><span className="text-ink-muted">{t.status}: </span><strong>{t.statuses[b.status] ?? b.status}</strong></p>
          <section className="card mt-6 p-5">
            <h2 className="font-display text-lg font-semibold">{t.changes}</h2>
            <p className="mt-1 text-sm text-ink-soft">{t.changesText}</p>
            <Link href={contactPath} className="btn btn-secondary mt-3">{t.contact}</Link>
          </section>
        </div>
        <BookingDetails b={b} locale={locale} />
      </div>
    );
  }
  return (
    <div className="max-w-xl">
      <h1 className="text-title-1 font-bold">{t.title}</h1>
      {invalid && <div className="mt-4"><Notice tone="warning">{t.invalid}</Notice></div>}
      <p className="mt-3 text-ink-soft">{t.intro}</p>
      {sent ? (
        <div className="mt-6 space-y-3" role="status">
          <Notice tone="success">{t.sent}</Notice>
          {sent.devLink && <p className="text-sm">{t.devLink} <a href={sent.devLink} className="font-bold text-cobalt underline">{t.open}</a></p>}
        </div>
      ) : (
        <form onSubmit={request} className="mt-6 space-y-4">
          <div>
            <label htmlFor={`${id}-ref`} className="field-label">{t.ref}</label>
            <input id={`${id}-ref`} name="ref" required pattern="[Yy][Tt]-[A-Za-z0-9]{6}" placeholder="YT-XXXXXX" className="field uppercase" autoComplete="off" />
          </div>
          <div>
            <label htmlFor={`${id}-email`} className="field-label">{t.email}</label>
            <input id={`${id}-email`} name="email" type="email" required className="field" autoComplete="email" />
          </div>
          <button type="submit" className="btn btn-primary btn-lg" disabled={busy}>{t.submit}</button>
        </form>
      )}
    </div>
  );
}
