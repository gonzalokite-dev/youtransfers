"use client";

import { useId, useState } from "react";
import { track } from "@/lib/analytics/events";
import { Notice } from "@/components/ui/Notice";

const copy = {
  en: { name: "Full name", email: "Email", phone: "Phone (with country code)", company: "Company (optional)", date: "Date(s)", people: "Approximate number of people", details: "Pickups, destinations and timings", consent: "I have read the privacy policy and agree that youtransfers uses these details to answer my request.", submit: "Send request", sending: "Sending…", ok: "Thank you. We have received your request and will reply by email.", err: "We could not send your request. Please try again or contact us by email.", required: "This field is required." },
  es: { name: "Nombre y apellidos", email: "Email", phone: "Teléfono (con prefijo)", company: "Empresa (opcional)", date: "Fecha(s)", people: "Número aproximado de personas", details: "Recogidas, destinos y horarios", consent: "He leído la política de privacidad y acepto que youtransfers use estos datos para responder a mi solicitud.", submit: "Enviar solicitud", sending: "Enviando…", ok: "Gracias. Hemos recibido tu solicitud y te responderemos por email.", err: "No hemos podido enviar tu solicitud. Inténtalo de nuevo o escríbenos por email.", required: "Este campo es obligatorio." },
};

/** Group / event / partner / contact lead form. Posts to /api/leads (validated + rate limited server-side). */
export function QuoteRequestForm({ locale, leadType, showCompany = true, analyticsEvent = "partner_lead" }: { locale: "en" | "es"; leadType: string; showCompany?: boolean; analyticsEvent?: "partner_lead" | "contact_form_submit" }) {
  const t = copy[locale];
  const id = useId();
  const [state, setState] = useState<"idle" | "sending" | "ok" | "error">("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (state === "sending") return;
    const fd = new FormData(e.currentTarget);
    const data = Object.fromEntries(fd.entries()) as Record<string, string>;
    const errs: Record<string, string> = {};
    for (const k of ["name", "email", "details"]) if (!data[k]?.trim()) errs[k] = t.required;
    if (!fd.get("consent")) errs.consent = t.required;
    setErrors(errs);
    if (Object.keys(errs).length) return;
    setState("sending");
    try {
      const r = await fetch("/api/leads/", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...data, consent: true, leadType, locale }) });
      if (!r.ok) throw new Error(String(r.status));
      setState("ok");
      track(analyticsEvent, { lead_type: leadType, language: locale });
      e.currentTarget.reset();
    } catch {
      setState("error");
    }
  }

  const f = (name: string, label: string, type = "text", required = false, autoComplete?: string) => (
    <div>
      <label htmlFor={`${id}-${name}`} className="field-label">{label}{required && " *"}</label>
      <input id={`${id}-${name}`} name={name} type={type} className="field" autoComplete={autoComplete} aria-invalid={errors[name] ? true : undefined} aria-describedby={errors[name] ? `${id}-${name}-e` : undefined} required={required} />
      {errors[name] && <p id={`${id}-${name}-e`} className="field-error">{errors[name]}</p>}
    </div>
  );

  if (state === "ok") return <div className="mt-6"><Notice tone="success" role="status">{t.ok}</Notice></div>;
  return (
    <form onSubmit={onSubmit} noValidate className="mt-6 grid gap-4 md:grid-cols-2">
      {f("name", t.name, "text", true, "name")}
      {f("email", t.email, "email", true, "email")}
      {f("phone", t.phone, "tel", false, "tel")}
      {showCompany && f("company", t.company, "text", false, "organization")}
      {f("dates", t.date)}
      {f("people", t.people, "number")}
      <div className="md:col-span-2">
        <label htmlFor={`${id}-details`} className="field-label">{t.details} *</label>
        <textarea id={`${id}-details`} name="details" rows={4} className="field" maxLength={3000} aria-invalid={errors.details ? true : undefined} aria-describedby={errors.details ? `${id}-details-e` : undefined} />
        {errors.details && <p id={`${id}-details-e`} className="field-error">{errors.details}</p>}
      </div>
      {/* Honeypot: hidden from people, catches naive bots */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <div className="md:col-span-2">
        <label className="flex items-start gap-3 text-sm text-ink-soft">
          <input type="checkbox" name="consent" className="mt-0.5 h-5 w-5 shrink-0 accent-cobalt" aria-invalid={errors.consent ? true : undefined} />
          {t.consent}
        </label>
        {errors.consent && <p className="field-error">{errors.consent}</p>}
      </div>
      {state === "error" && <div className="md:col-span-2"><Notice tone="danger" role="alert">{t.err}</Notice></div>}
      <div className="md:col-span-2">
        <button type="submit" className="btn btn-primary btn-lg" disabled={state === "sending"}>{state === "sending" ? t.sending : t.submit}</button>
      </div>
    </form>
  );
}
