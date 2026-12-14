import { business, publicValue } from "@/lib/config/business";
import { siteUrl } from "@/lib/config/env";
import { formatMadrid } from "@/lib/utils/time";

export interface BookingEmailData {
  reference: string;
  locale: "en" | "es";
  customerName: string;
  status: string;
  totalMinor: number;
  currency: string;
  isDemo: boolean;
  manageUrl: string;
  legs: Array<{ direction: string; pickupAt: Date; fromLabel: string; toLabel: string; flightNumber?: string | null }>;
  vehicles: number;
  categoryName: string;
  passengers: number;
}

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

const copy = {
  en: {
    confirmed: { subject: "Your transfer is confirmed", intro: "Your transfer is confirmed. Here are the details." },
    request: { subject: "We have received your booking request", intro: "We have received your request. We will confirm availability and reply by email. You have not been charged." },
    unconfirmed: { subject: "Payment received — we are confirming your transfer", intro: "We have received your payment, but we need to confirm a vehicle for your time. Our team will contact you shortly; if we cannot confirm, you will receive a full refund." },
    outbound: "Outbound", return: "Return", ref: "Booking reference", total: "Total paid", vehicle: "Vehicle", pax: "Passengers", manage: "Manage your booking", demo: "TEST ENVIRONMENT — this is not a real booking.",
    contact: "Questions? Reply to this email.",
  },
  es: {
    confirmed: { subject: "Tu traslado está confirmado", intro: "Tu traslado está confirmado. Estos son los detalles." },
    request: { subject: "Hemos recibido tu solicitud de reserva", intro: "Hemos recibido tu solicitud. Confirmaremos la disponibilidad y te responderemos por email. No se ha realizado ningún cargo." },
    unconfirmed: { subject: "Pago recibido — estamos confirmando tu traslado", intro: "Hemos recibido tu pago, pero necesitamos confirmar un vehículo para tu horario. Te contactaremos en breve; si no podemos confirmarlo, recibirás el reembolso completo." },
    outbound: "Ida", return: "Vuelta", ref: "Localizador", total: "Total pagado", vehicle: "Vehículo", pax: "Pasajeros", manage: "Gestionar tu reserva", demo: "ENTORNO DE PRUEBAS — no es una reserva real.",
    contact: "¿Dudas? Responde a este email.",
  },
};

export function bookingEmail(kind: "confirmed" | "request" | "unconfirmed", d: BookingEmailData): { subject: string; html: string; text: string } {
  const t = copy[d.locale];
  const intl = d.locale === "es" ? "es-ES" : "en-GB";
  const money = new Intl.NumberFormat(intl, { style: "currency", currency: d.currency }).format(d.totalMinor / 100);
  const subject = `${d.isDemo ? "[TEST] " : ""}${t[kind].subject} · ${d.reference}`;
  const legsTxt = d.legs.map((l) => `${l.direction === "return" ? t.return : t.outbound}: ${formatMadrid(l.pickupAt, intl)} — ${l.fromLabel} → ${l.toLabel}${l.flightNumber ? ` (${l.flightNumber})` : ""}`);
  const phone = publicValue(business.phone);
  const text = [d.isDemo ? t.demo : "", t[kind].intro, "", `${t.ref}: ${d.reference}`, ...legsTxt, `${t.vehicle}: ${d.categoryName} × ${d.vehicles}`, `${t.pax}: ${d.passengers}`, kind === "request" ? "" : `${t.total}: ${money}`, "", `${t.manage}: ${d.manageUrl}`, phone ? phone : t.contact].filter((x) => x !== "").join("\n");
  const html = `<!doctype html><html lang="${d.locale}"><body style="margin:0;background:#FAF7F0;font-family:Manrope,Arial,sans-serif;color:#0B1B33">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" style="padding:24px">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;background:#fff;border-radius:16px;overflow:hidden">
<tr><td style="background:#062B5C;padding:20px 24px"><img src="${siteUrl}/images/brand/logo-principal-sin-lema.svg" alt="youtransfers" height="28"></td></tr>
${d.isDemo ? `<tr><td style="background:#E6377A;color:#fff;padding:8px 24px;font-weight:700;font-size:13px">${t.demo}</td></tr>` : ""}
<tr><td style="padding:24px"><p style="font-size:16px;line-height:24px">${esc(d.customerName)},</p><p style="font-size:16px;line-height:24px">${t[kind].intro}</p>
<p style="font-size:13px;color:#4A5A75;margin:16px 0 4px">${t.ref}</p><p style="font-size:22px;font-weight:700;margin:0;color:#062B5C">${d.reference}</p>
${legsTxt.map((l) => `<p style="font-size:15px;line-height:22px;margin:12px 0 0">${esc(l)}</p>`).join("")}
<p style="font-size:15px;margin:12px 0 0">${t.vehicle}: ${esc(d.categoryName)} × ${d.vehicles} · ${t.pax}: ${d.passengers}</p>
${kind === "request" ? "" : `<p style="font-size:15px;margin:12px 0 0"><strong>${t.total}: ${money}</strong></p>`}
<p style="margin:24px 0"><a href="${d.manageUrl}" style="background:#0A4DA2;color:#fff;text-decoration:none;padding:12px 20px;border-radius:10px;font-weight:700;display:inline-block">${t.manage}</a></p>
<p style="font-size:13px;color:#4A5A75">${phone ? esc(phone) : t.contact}</p></td></tr></table></td></tr></table></body></html>`;
  return { subject, html, text };
}
