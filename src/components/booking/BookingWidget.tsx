"use client";

import { ArrowUpDown, Users } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { track } from "@/lib/analytics/events";
import { defaultSearch, toSearchParams, totalPassengers, type LocationValue, type SearchState } from "@/lib/booking/search";
import { todayInMadrid } from "@/lib/utils/time";
import { Counter } from "./Counter";
import { PlaceInput } from "./PlaceInput";

export interface WidgetText {
  title: string;
  oneWay: string;
  return: string;
  from: string;
  to: string;
  fromPlaceholder: string;
  toPlaceholder: string;
  date: string;
  time: string;
  returnDate: string;
  returnTime: string;
  passengers: string;
  adults: string;
  children: string;
  infants: string;
  luggage: string;
  submit: string;
  swap: string;
  passengersLabel: string; // pre-rendered e.g. "2 passengers"
  errors: { from: string; to: string; date: string; time: string; returnDate: string; same: string };
}

interface Props {
  locale: "en" | "es";
  bookPath: string;
  text: WidgetText;
  initialFrom?: LocationValue;
  initialTo?: LocationValue;
  remotePlaces: boolean;
  compact?: boolean;
  pageType?: string;
  initial?: SearchState;
  submitLabel?: string;
}

/** Hero/landing booking widget. Collects the journey and hands over to /book via URL params. */
export function BookingWidget({ locale, bookPath, text, initialFrom, initialTo, remotePlaces, pageType = "home", initial, submitLabel }: Props) {
  const router = useRouter();
  const id = useId();
  const [s, setS] = useState<SearchState>(initial ?? { ...defaultSearch, from: initialFrom, to: initialTo });
  const [paxOpen, setPaxOpen] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<keyof WidgetText["errors"], string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const paxRef = useRef<HTMLDivElement>(null);
  const today = todayInMadrid();

  useEffect(() => {
    track("booking_widget_view", { language: locale, page_type: pageType, destination: initialTo?.id });
  }, [locale, pageType, initialTo?.id]);

  useEffect(() => {
    if (!paxOpen) return;
    const close = (e: MouseEvent) => { if (paxRef.current && !paxRef.current.contains(e.target as Node)) setPaxOpen(false); };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, [paxOpen]);

  const set = <K extends keyof SearchState>(k: K, v: SearchState[K]) => setS((p) => ({ ...p, [k]: v }));
  const pax = totalPassengers(s);

  function validate(): boolean {
    const e: typeof errors = {};
    if (!s.from) e.from = text.errors.from;
    if (!s.to) e.to = text.errors.to;
    if (s.from && s.to && s.from.label === s.to.label) e.to = text.errors.same;
    if (!s.date || s.date < today) e.date = text.errors.date;
    if (!s.time) e.time = text.errors.time;
    if (s.trip === "return" && (!s.returnDate || !s.returnTime || (s.date && s.returnDate < s.date))) e.returnDate = text.errors.returnDate;
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function submit(ev: React.FormEvent) {
    ev.preventDefault();
    if (submitting || !validate()) return;
    setSubmitting(true);
    setTimeout(() => setSubmitting(false), 1500);
    track("booking_search", { language: locale, page_type: pageType, trip_type: s.trip, passengers: pax, destination: s.to?.id ?? "address", origin_type: s.from?.type });
    router.push(`${bookPath}?${toSearchParams(s).toString()}`);
  }

  return (
    <form onSubmit={submit} noValidate aria-label={text.title} className="card p-4 text-ink shadow-[var(--shadow-float)] md:p-5">
      <fieldset className="mb-3 flex gap-1 rounded-[var(--radius-md)] bg-surface-alt p-1" aria-label={text.title}>
        <legend className="sr-only">{text.title}</legend>
        {(["oneway", "return"] as const).map((t) => (
          <label key={t} className={`flex-1 cursor-pointer rounded-[8px] px-3 py-2 text-center text-sm font-semibold ${s.trip === t ? "bg-white text-deep shadow-sm" : "text-ink-muted"}`}>
            <input type="radio" name={`${id}-trip`} value={t} checked={s.trip === t} onChange={() => set("trip", t)} className="sr-only" />
            {t === "oneway" ? text.oneWay : text.return}
          </label>
        ))}
      </fieldset>

      <div className="grid gap-3 md:grid-cols-12 md:items-start">
        <div className="relative grid gap-3 md:col-span-6 md:grid-cols-2">
          <PlaceInput name="from" label={text.from} placeholder={text.fromPlaceholder} value={s.from} onChange={(v) => set("from", v)} remote={remotePlaces} locale={locale} error={errors.from} />
          <button
            type="button"
            onClick={() => setS((p) => ({ ...p, from: p.to, to: p.from }))}
            aria-label={text.swap}
            className="absolute right-2 top-[3.6rem] z-10 inline-flex h-9 w-9 items-center justify-center rounded-full border border-line bg-white text-cobalt shadow-sm md:left-1/2 md:right-auto md:top-7 md:-translate-x-1/2"
          >
            <ArrowUpDown size={16} aria-hidden="true" className="md:rotate-90" />
          </button>
          <PlaceInput name="to" label={text.to} placeholder={text.toPlaceholder} value={s.to} onChange={(v) => set("to", v)} remote={remotePlaces} locale={locale} error={errors.to} />
        </div>
        <div className="grid grid-cols-2 gap-3 md:col-span-3">
          <div>
            <label htmlFor={`${id}-date`} className="field-label">{text.date}</label>
            <input id={`${id}-date`} type="date" className="field" min={today} value={s.date ?? ""} onChange={(e) => set("date", e.target.value)} aria-invalid={errors.date ? true : undefined} aria-describedby={errors.date ? `${id}-date-err` : undefined} required />
            {errors.date && <p id={`${id}-date-err`} className="field-error">{errors.date}</p>}
          </div>
          <div>
            <label htmlFor={`${id}-time`} className="field-label">{text.time}</label>
            <input id={`${id}-time`} type="time" step={300} className="field" value={s.time ?? ""} onChange={(e) => set("time", e.target.value)} aria-invalid={errors.time ? true : undefined} aria-describedby={errors.time ? `${id}-time-err` : undefined} required />
            {errors.time && <p id={`${id}-time-err`} className="field-error">{errors.time}</p>}
          </div>
        </div>
        <div className="relative md:col-span-3" ref={paxRef}>
          <span className="field-label" id={`${id}-pax-label`}>{text.passengers}</span>
          <button type="button" className="field flex items-center gap-2 text-left" aria-expanded={paxOpen} aria-controls={`${id}-pax`} aria-labelledby={`${id}-pax-label ${id}-pax-value`} onClick={() => setPaxOpen((v) => !v)}>
            <Users size={16} aria-hidden="true" className="text-cobalt" />
            <span id={`${id}-pax-value`}>{text.passengersLabel.replace("{n}", String(pax))} · {s.luggage} {text.luggage.toLowerCase()}</span>
          </button>
          {paxOpen && (
            <div id={`${id}-pax`} className="absolute right-0 z-30 mt-1 w-full min-w-72 rounded-[var(--radius-md)] border border-line bg-white p-3 shadow-[var(--shadow-float)]">
              <Counter label={text.adults} value={s.adults} min={1} onChange={(v) => set("adults", v)} />
              <Counter label={text.children} value={s.children} onChange={(v) => set("children", v)} />
              <Counter label={text.infants} value={s.infants} onChange={(v) => set("infants", v)} max={20} />
              <hr className="my-1 border-line" />
              <Counter label={text.luggage} value={s.luggage} onChange={(v) => set("luggage", v)} max={99} />
              <button type="button" className="btn btn-secondary mt-2 w-full" onClick={() => setPaxOpen(false)}>OK</button>
            </div>
          )}
        </div>
      </div>

      {s.trip === "return" && (
        <div className="mt-3 grid grid-cols-2 gap-3 md:max-w-md">
          <div>
            <label htmlFor={`${id}-rdate`} className="field-label">{text.returnDate}</label>
            <input id={`${id}-rdate`} type="date" className="field" min={s.date ?? today} value={s.returnDate ?? ""} onChange={(e) => set("returnDate", e.target.value)} aria-invalid={errors.returnDate ? true : undefined} />
          </div>
          <div>
            <label htmlFor={`${id}-rtime`} className="field-label">{text.returnTime}</label>
            <input id={`${id}-rtime`} type="time" step={300} className="field" value={s.returnTime ?? ""} onChange={(e) => set("returnTime", e.target.value)} />
          </div>
          {errors.returnDate && <p className="field-error col-span-2">{errors.returnDate}</p>}
        </div>
      )}

      <button type="submit" className="btn btn-primary btn-lg mt-4 w-full" disabled={submitting} data-track="booking_search">
        {submitLabel ?? text.submit}
      </button>
    </form>
  );
}
