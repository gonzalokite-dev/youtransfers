"use client";

import { AlertTriangle, Check, Clock, Luggage, Pencil, Route, Users } from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import { Notice } from "@/components/ui/Notice";
import { track } from "@/lib/analytics/events";
import { fromSearchParams, totalPassengers, type SearchState } from "@/lib/booking/search";
import { placeToLocation } from "@/lib/geo/client-places";
import type { QuoteOption, QuoteResult } from "@/lib/booking/quote";
import { BookingWidget, type WidgetText } from "./BookingWidget";
import { flowCopy } from "./flowCopy";

export interface ExtraOption {
  code: string;
  label: string;
  priceMinor: number;
  maxUnits: number;
  perLeg: boolean;
}

interface Props {
  locale: "en" | "es";
  bookPath: string;
  widget: WidgetText;
  remotePlaces: boolean;
  mode: "instant" | "manual" | "request";
  extras: ExtraOption[];
  links: { terms: string; cancellation: string; privacy: string; group: string; contact: string };
}

type Step = "vehicle" | "details";

function isComplete(s: SearchState) {
  return Boolean(s.from && s.to && s.date && s.time && (s.trip === "oneway" || (s.returnDate && s.returnTime)));
}

export function BookingFlow(props: Props) {
  const { locale, bookPath, widget, remotePlaces, mode, extras: extraDefs, links } = props;
  const t = flowCopy[locale];
  const sp = useSearchParams();
  const router = useRouter();
  const search = useMemo(() => fromSearchParams(new URLSearchParams(sp.toString()), placeToLocation), [sp]);
  const complete = isComplete(search);
  const [editing, setEditing] = useState(!complete);
  const [quote, setQuote] = useState<QuoteResult | null>(null);
  const [loading, setLoading] = useState(complete);
  const [quoteError, setQuoteError] = useState<string | null>(null);
  const [selected, setSelected] = useState<string | null>(null);
  const [step, setStep] = useState<Step>("vehicle");
  const intl = locale === "es" ? "es-ES" : "en-GB";
  const money = useCallback((m: number) => new Intl.NumberFormat(intl, { style: "currency", currency: "EUR" }).format(m / 100), [intl]);

  // Bumped to force a fresh quote (e.g. after the price expired).
  const [refresh, setRefresh] = useState(0);

  useEffect(() => {
    if (!isComplete(search)) return;
    let cancelled = false;
    fetch("/api/quote/", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(search) })
      .then(async (r) => ({ ok: r.ok, data: await r.json() }))
      .then(({ ok, data }) => {
        if (cancelled) return;
        if (!ok) {
          setQuote(null);
          setQuoteError(data.error ?? "generic");
          track("booking_failed", { error_code: data.error ?? "quote_http", language: locale });
          return;
        }
        const q = data as QuoteResult;
        setQuote(q);
        const firstAvailable = q.options.find((o) => o.available);
        setSelected((prev) => (prev && q.options.some((o) => o.categoryCode === prev && o.available) ? prev : firstAvailable?.categoryCode ?? null));
        track("quote_generated", { language: locale, trip_type: search.trip, passengers: totalPassengers(search), destination: search.to?.id ?? "address", value: firstAvailable ? firstAvailable.price.totalMinor / 100 : undefined, currency: "EUR" });
      })
      .catch(() => { if (!cancelled) setQuoteError("generic"); })
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, [search, locale, refresh]);

  // Reset the wizard when the journey in the URL changes (adjusting state during render).
  const [prevSearch, setPrevSearch] = useState(search);
  if (prevSearch !== search) {
    setPrevSearch(search);
    setEditing(!isComplete(search));
    setStep("vehicle");
    setLoading(isComplete(search));
    setQuoteError(null);
  }


  const option = quote?.options.find((o) => o.categoryCode === selected) ?? null;
  const stepIndex = editing || !quote ? 0 : step === "vehicle" ? 1 : 2;

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_22rem]">
      <div className="min-w-0">
        <ol className="mb-6 flex flex-wrap gap-x-6 gap-y-2 text-sm" aria-label={t.title}>
          {t.steps.map((label, i) => (
            <li key={label} aria-current={i === stepIndex ? "step" : undefined} className={`flex items-center gap-2 ${i === stepIndex ? "font-bold text-deep" : i < stepIndex ? "text-cobalt" : "text-ink-muted"}`}>
              <span className={`inline-flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold ${i < stepIndex ? "bg-cobalt text-white" : i === stepIndex ? "bg-deep text-white" : "border border-line-strong"}`}>{i < stepIndex ? <Check size={14} aria-hidden="true" /> : i + 1}</span>
              {label}
            </li>
          ))}
        </ol>

        {editing ? (
          <BookingWidget locale={locale} bookPath={bookPath} text={widget} remotePlaces={remotePlaces} initial={search} pageType="book" submitLabel={t.next} />
        ) : (
          <JourneySummary search={search} quote={quote} locale={locale} onEdit={() => setEditing(true)} />
        )}

        {quoteError && (
          <div className="mt-6" role="alert">
            <Notice tone="warning">{t.errors[quoteError] ?? t.errors.generic}</Notice>
            {(quoteError === "too_soon" || quoteError === "no_tariff") && <Link href={links.contact} className="btn btn-secondary mt-3">{locale === "es" ? "Contactar" : "Contact us"}</Link>}
          </div>
        )}

        {loading && <p className="mt-6 text-ink-soft" role="status">{t.loading}</p>}

        {!editing && quote && !loading && step === "vehicle" && (
          <section className="mt-8" aria-labelledby="veh-title">
            <h2 id="veh-title" className="text-title-2 font-bold">{t.chooseVehicle}</h2>
            {quote.isDemo && <div className="mt-3"><Notice tone="warning">{t.demo}</Notice></div>}
            <ul className="mt-4 space-y-3">
              {quote.options.map((o) => (
                <VehicleOption key={o.categoryCode} o={o} locale={locale} selected={selected === o.categoryCode} money={money} onSelect={() => { setSelected(o.categoryCode); track("vehicle_selected", { vehicle_category: o.categoryCode, vehicles: o.vehicles, value: o.price.totalMinor / 100, currency: "EUR" }); }} groupHref={links.group} />
              ))}
            </ul>
            <p className="mt-3 text-xs text-ink-muted">{t.estimate} {t.quoteValid(30)}</p>
            <button type="button" className="btn btn-primary btn-lg mt-6 w-full sm:w-auto" disabled={!option?.available} onClick={() => { setStep("details"); track("begin_checkout", { value: option ? option.price.totalMinor / 100 : undefined, currency: "EUR", vehicle_category: option?.categoryCode, booking_mode: mode }); window.scrollTo({ top: 0, behavior: "smooth" }); }}>
              {t.next}
            </button>
          </section>
        )}

        {!editing && quote && option && step === "details" && (
          <DetailsForm locale={locale} quote={quote} option={option} search={search} mode={mode} extraDefs={extraDefs} links={links} money={money} onBack={() => setStep("vehicle")} onExpired={() => { setLoading(true); setQuoteError(null); setStep("vehicle"); setRefresh((n) => n + 1); }} router={router} />
        )}
      </div>

      <aside className="lg:sticky lg:top-24 lg:self-start">
        <PriceSummary locale={locale} search={search} option={option} quote={quote} money={money} />
      </aside>
    </div>
  );
}

function JourneySummary({ search, quote, locale, onEdit }: { search: SearchState; quote: QuoteResult | null; locale: "en" | "es"; onEdit: () => void }) {
  const t = flowCopy[locale];
  const intl = locale === "es" ? "es-ES" : "en-GB";
  const legs = quote?.legs ?? [];
  return (
    <section className="card p-5" aria-label={t.summary}>
      <div className="flex items-start justify-between gap-4">
        <div className="space-y-3">
          {(legs.length ? legs : [{ direction: "outbound", fromLabel: search.from?.label ?? "", toLabel: search.to?.label ?? "", km: 0, minutes: 0, pickupAt: "" }]).map((l) => (
            <div key={l.direction}>
              <p className="text-xs font-bold uppercase tracking-wider text-cobalt">{l.direction === "return" ? t.returnLeg : t.outbound}</p>
              <p className="font-display text-lg font-semibold">{l.fromLabel} → {l.toLabel}</p>
              {l.pickupAt && (
                <p className="flex flex-wrap gap-x-4 text-sm text-ink-soft">
                  <span><Clock size={14} aria-hidden="true" className="mr-1 inline text-cobalt" />{new Intl.DateTimeFormat(intl, { timeZone: "Europe/Madrid", dateStyle: "full", timeStyle: "short" }).format(new Date(l.pickupAt))}</span>
                  <span><Route size={14} aria-hidden="true" className="mr-1 inline text-cobalt" />≈ {Math.round(l.km)} km · {l.minutes} min</span>
                </p>
              )}
            </div>
          ))}
          <p className="flex gap-4 text-sm text-ink-soft">
            <span><Users size={14} aria-hidden="true" className="mr-1 inline text-cobalt" />{totalPassengers(search)} {t.passengers.toLowerCase()}</span>
            <span><Luggage size={14} aria-hidden="true" className="mr-1 inline text-cobalt" />{search.luggage} {t.luggage.toLowerCase()}</span>
          </p>
        </div>
        <button type="button" onClick={onEdit} className="btn btn-secondary min-h-10 shrink-0 px-3 text-sm"><Pencil size={14} aria-hidden="true" />{t.editJourney}</button>
      </div>
    </section>
  );
}

function VehicleOption({ o, locale, selected, money, onSelect, groupHref }: { o: QuoteOption; locale: "en" | "es"; selected: boolean; money: (m: number) => string; onSelect: () => void; groupHref: string }) {
  const t = flowCopy[locale];
  return (
    <li>
      <label className={`card flex cursor-pointer flex-col gap-3 p-5 sm:flex-row sm:items-center ${selected ? "ring-2 ring-cobalt" : ""} ${o.available ? "" : "cursor-not-allowed opacity-70"}`}>
        <input type="radio" name="vehicle" className="sr-only" checked={selected} disabled={!o.available} onChange={onSelect} />
        <div className="flex-1">
          <p className="font-display text-lg font-semibold">{o.name[locale]} <span className="text-sm font-normal text-ink-muted">· {t.vehicles(o.vehicles)}</span></p>
          <p className="text-sm text-ink-soft">{t.upTo(o.seats, o.largeLuggage)}</p>
          {!o.available && o.reason && (
            <p className="mt-2 flex items-start gap-1.5 text-sm text-warning"><AlertTriangle size={16} aria-hidden="true" className="mt-0.5 shrink-0" />{t.unavailable[o.reason]} {o.reason === "group_too_large" && <Link href={groupHref} className="font-bold underline">{t.groupQuote}</Link>}</p>
          )}
        </div>
        <div className="text-left sm:text-right">
          <p className="font-display text-2xl font-bold text-deep">{money(o.price.totalMinor)}</p>
          <p className="text-xs text-ink-muted">{t.total} · {t.vatIncluded}</p>
        </div>
        {o.available && <span className={`btn min-h-10 px-4 text-sm ${selected ? "btn-primary" : "btn-secondary"}`} aria-hidden="true">{selected ? t.selected : t.select}</span>}
      </label>
    </li>
  );
}

function PriceSummary({ locale, search, option, quote, money }: { locale: "en" | "es"; search: SearchState; option: QuoteOption | null; quote: QuoteResult | null; money: (m: number) => string }) {
  const t = flowCopy[locale];
  if (!option || !quote) {
    return <div className="card p-5 text-sm text-ink-soft">{t.empty}</div>;
  }
  return (
    <section className="card p-5" aria-labelledby="price-title">
      <h2 id="price-title" className="font-display text-lg font-semibold">{t.breakdown}</h2>
      {quote.isDemo && <p className="mt-2 rounded-md bg-bougainvillea px-2 py-1 text-xs font-bold text-white">DEMO</p>}
      <dl className="mt-3 space-y-2 text-sm">
        {option.price.legs.map((leg) => (
          <div key={leg.direction}>
            <dt className="font-semibold text-deep">{leg.direction === "return" ? t.returnLeg : t.outbound}</dt>
            {leg.lines.map((l) => (
              <dd key={l.code} className="flex justify-between text-ink-soft"><span>{l.label[locale]}</span><span>{money(l.amountMinor)}</span></dd>
            ))}
          </div>
        ))}
      </dl>
      <div className="mt-4 flex items-baseline justify-between border-t border-line pt-3">
        <span className="font-semibold">{t.total}</span>
        <span className="font-display text-2xl font-bold text-deep" aria-live="polite">{money(option.price.totalMinor)}</span>
      </div>
      <p className="text-xs text-ink-muted">{t.vatIncluded} · {totalPassengers(search)} {t.passengers.toLowerCase()} · {t.vehicles(option.vehicles)}</p>
    </section>
  );
}

function DetailsForm({ locale, quote, option, search, mode, extraDefs, links, money, onBack, onExpired, router }: {
  locale: "en" | "es"; quote: QuoteResult; option: QuoteOption; search: SearchState; mode: Props["mode"]; extraDefs: ExtraOption[]; links: Props["links"];
  money: (m: number) => string; onBack: () => void; onExpired: () => void; router: ReturnType<typeof useRouter>;
}) {
  const t = flowCopy[locale];
  const id = useId();
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [extras, setExtras] = useState<Record<string, number>>({});
  const idem = useRef<string | null>(null);
  const fromAirport = search.from?.type === "airport";
  const returnToAirport = search.trip === "return" && search.to?.type !== "airport" && search.from?.type === "airport";
  const needsPickupDetails = search.from?.type !== "airport" && search.from?.type !== "port";
  const extrasTotal = extraDefs.reduce((s, e) => s + (extras[e.code] ?? 0) * e.priceMinor * (e.perLeg ? quote.legs.length : 1), 0);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (submitting) return;
    const fd = new FormData(e.currentTarget);
    const v = (k: string) => String(fd.get(k) ?? "").trim();
    const errs: Record<string, string> = {};
    if (v("name").length < 2) errs.name = t.required;
    if (!/^\S+@\S+\.\S+$/.test(v("email"))) errs.email = v("email") ? t.invalid : t.required;
    if (!/^\+?[0-9 ()-]{7,20}$/.test(v("phone"))) errs.phone = v("phone") ? t.invalid : t.required;
    const flightRe = /^[A-Za-z0-9]{2,3}\s?\d{1,5}[A-Za-z]?$/;
    if (v("flight") && !flightRe.test(v("flight"))) errs.flight = t.invalid;
    if (v("returnFlight") && !flightRe.test(v("returnFlight"))) errs.returnFlight = t.invalid;
    if (needsPickupDetails && v("pickupDetails").length < 3) errs.pickupDetails = t.required;
    if (!fd.get("terms")) errs.terms = t.required;
    setErrors(errs);
    if (Object.keys(errs).length) {
      document.getElementById(`${id}-${Object.keys(errs)[0]}`)?.focus();
      return;
    }
    setSubmitting(true);
    setFormError(null);
    idem.current ??= `${quote.id}-${crypto.randomUUID()}`;
    const selectedExtras = Object.entries(extras).filter(([, u]) => u > 0).map(([code, units]) => ({ code, units }));
    if (selectedExtras.length) track("extras_selected", { extras: selectedExtras.map((x) => x.code).join(",") });
    track("add_payment_info", { value: (option.price.totalMinor + extrasTotal) / 100, currency: "EUR", booking_mode: mode });
    try {
      const r = await fetch("/api/bookings/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          quoteId: quote.id, categoryCode: option.categoryCode, locale, idempotencyKey: idem.current, extras: selectedExtras,
          customer: { name: v("name"), email: v("email"), phone: v("phone"), country: v("country") || undefined },
          flightNumber: v("flight") || "", returnFlightNumber: v("returnFlight") || "", pickupDetails: v("pickupDetails") || undefined, notes: v("notes") || undefined,
          termsAccepted: true, marketingConsent: Boolean(fd.get("marketing")),
        }),
      });
      const data = await r.json();
      if (!r.ok) {
        setSubmitting(false);
        track("booking_failed", { error_code: data.error ?? "http", language: locale });
        if (data.error === "quote_expired" || data.error === "quote_not_found") { onExpired(); return; }
        if (data.error === "invalid_request" && Array.isArray(data.fields)) {
          const map: Record<string, string> = {};
          for (const f of data.fields as string[]) map[f.replace("customer.", "").replace("flightNumber", "flight").replace("returnFlightNumber", "returnFlight")] = t.invalid;
          setErrors(map);
        }
        setFormError(t.errors[data.error] ?? t.errors.generic);
        idem.current = null;
        return;
      }
      const url = data.redirectUrl as string;
      if (/^https?:\/\//.test(url)) window.location.assign(url);
      else router.push(url);
    } catch {
      setSubmitting(false);
      setFormError(t.errors.generic);
    }
  }

  const field = (name: string, label: string, opts: { type?: string; autoComplete?: string; hint?: string; required?: boolean; textarea?: boolean } = {}) => {
    const fid = `${id}-${name}`;
    const describedBy = [opts.hint ? `${fid}-hint` : "", errors[name] ? `${fid}-err` : ""].filter(Boolean).join(" ") || undefined;
    return (
      <div className={opts.textarea ? "sm:col-span-2" : ""}>
        <label htmlFor={fid} className="field-label">{label}{opts.required && <span aria-hidden="true"> *</span>}</label>
        {opts.textarea ? (
          <textarea id={fid} name={name} rows={3} maxLength={name === "notes" ? 1000 : 300} className="field" aria-invalid={errors[name] ? true : undefined} aria-describedby={describedBy} required={opts.required} />
        ) : (
          <input id={fid} name={name} type={opts.type ?? "text"} autoComplete={opts.autoComplete} className="field" aria-invalid={errors[name] ? true : undefined} aria-describedby={describedBy} required={opts.required} />
        )}
        {opts.hint && <p id={`${fid}-hint`} className="mt-1 text-xs text-ink-muted">{opts.hint}</p>}
        {errors[name] && <p id={`${fid}-err`} className="field-error">{errors[name]}</p>}
      </div>
    );
  };

  return (
    <form onSubmit={submit} noValidate className="mt-8 space-y-8">
      <section aria-labelledby={`${id}-dt`}>
        <h2 id={`${id}-dt`} className="text-title-2 font-bold">{t.details}</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {field("name", t.name, { autoComplete: "name", required: true })}
          {field("email", t.email, { type: "email", autoComplete: "email", required: true })}
          {field("phone", t.phone, { type: "tel", autoComplete: "tel", required: true })}
          {field("country", t.country, { autoComplete: "country-name" })}
          {fromAirport && field("flight", t.flight, { hint: t.flightHint, autoComplete: "off" })}
          {returnToAirport && field("returnFlight", t.returnFlight, { autoComplete: "off" })}
          {needsPickupDetails && field("pickupDetails", t.pickupDetails, { required: true, textarea: true })}
          {field("notes", t.notes, { textarea: true })}
        </div>
      </section>

      {extraDefs.length > 0 && (
        <fieldset>
          <legend className="font-display text-lg font-semibold">{t.extras}</legend>
          <p className="text-xs text-ink-muted">{t.extrasHint}</p>
          <ul className="mt-3 grid gap-3 sm:grid-cols-2">
            {extraDefs.map((e) => (
              <li key={e.code} className="flex items-center justify-between gap-3 rounded-[var(--radius-md)] border border-line bg-white px-4 py-3">
                <label htmlFor={`${id}-x-${e.code}`} className="text-sm">
                  <span className="font-semibold">{e.label}</span>
                  <span className="block text-xs text-ink-muted">{e.priceMinor === 0 ? (locale === "es" ? "Sin coste" : "No charge") : `${money(e.priceMinor)}${e.perLeg ? (locale === "es" ? " por trayecto" : " per journey") : ""}`}</span>
                </label>
                <select id={`${id}-x-${e.code}`} className="field w-20" value={extras[e.code] ?? 0} onChange={(ev) => setExtras((p) => ({ ...p, [e.code]: Number(ev.target.value) }))}>
                  {Array.from({ length: e.maxUnits + 1 }, (_, i) => <option key={i} value={i}>{i}</option>)}
                </select>
              </li>
            ))}
          </ul>
        </fieldset>
      )}

      <div className="space-y-3">
        <label className="flex items-start gap-3 text-sm">
          <input id={`${id}-terms`} type="checkbox" name="terms" className="mt-0.5 h-5 w-5 shrink-0 accent-cobalt" aria-invalid={errors.terms ? true : undefined} aria-describedby={errors.terms ? `${id}-terms-err` : undefined} />
          <span>{t.terms} (<Link href={links.terms} target="_blank" className="text-cobalt underline">{t.termsLinks.terms}</Link> · <Link href={links.cancellation} target="_blank" className="text-cobalt underline">{t.termsLinks.cancellation}</Link> · <Link href={links.privacy} target="_blank" className="text-cobalt underline">{t.termsLinks.privacy}</Link>)</span>
        </label>
        {errors.terms && <p id={`${id}-terms-err`} className="field-error">{errors.terms}</p>}
        <label className="flex items-start gap-3 text-sm text-ink-soft">
          <input type="checkbox" name="marketing" className="mt-0.5 h-5 w-5 shrink-0 accent-cobalt" />
          {t.marketing}
        </label>
      </div>

      {mode === "request" && <Notice tone="info">{t.requestNote}</Notice>}
      {formError && <div role="alert"><Notice tone="danger">{formError}</Notice></div>}

      <div className="flex flex-col-reverse gap-3 sm:flex-row">
        <button type="button" className="btn btn-secondary" onClick={onBack}>{t.back}</button>
        <button type="submit" className="btn btn-primary btn-lg flex-1" disabled={submitting} aria-busy={submitting}>
          {submitting ? t.paying : mode === "request" ? t.request : `${t.pay} · ${money(option.price.totalMinor + extrasTotal)}`}
        </button>
      </div>
    </form>
  );
}
