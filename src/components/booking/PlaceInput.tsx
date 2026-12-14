"use client";

import { MapPin, Plane, Ship, Building2 } from "lucide-react";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import type { LocationValue } from "@/lib/booking/search";
import { searchPlaces } from "@/lib/geo/places";

interface Props {
  label: string;
  placeholder: string;
  value?: LocationValue;
  onChange: (v: LocationValue | undefined) => void;
  remote: boolean; // query /api/places for addresses/hotels (maps provider configured)
  locale: "en" | "es";
  error?: string;
  name: string;
}

type Option = LocationValue & { secondary?: string };

const iconFor = (t?: string) => (t === "airport" ? Plane : t === "port" ? Ship : t === "hotel" || t === "address" ? Building2 : MapPin);

/** ARIA 1.2 combobox with listbox popup. Works with keyboard and screen readers. */
export function PlaceInput({ label, placeholder, value, onChange, remote, locale, error, name }: Props) {
  const id = useId();
  const listId = `${id}-list`;
  const [text, setText] = useState(value?.label ?? "");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const [remoteResults, setRemoteResults] = useState<{ q: string; items: Option[] }>({ q: "", items: [] });
  const abort = useRef<AbortController | null>(null);

  // Keep the text in sync when the value changes from outside (e.g. swap button).
  const [prevLabel, setPrevLabel] = useState(value?.label);
  if (prevLabel !== value?.label) {
    setPrevLabel(value?.label);
    if (value?.label) setText(value.label);
  }

  const q = text.trim();
  const options = useMemo<Option[]>(() => {
    const local: Option[] = searchPlaces(q).map((p) => ({ id: p.id, label: p.name, lat: p.lat, lng: p.lng, type: p.type }));
    return remoteResults.q === q ? [...local, ...remoteResults.items] : local;
  }, [q, remoteResults]);

  useEffect(() => {
    if (!open || !remote || q.length < 3) return;
    const t = setTimeout(async () => {
      abort.current?.abort();
      abort.current = new AbortController();
      try {
        const r = await fetch(`/api/places/?q=${encodeURIComponent(q)}&locale=${locale}`, { signal: abort.current.signal });
        if (!r.ok) return;
        const data = (await r.json()) as { results: Array<{ id: string; label: string; secondary?: string }> };
        setRemoteResults({ q, items: data.results.filter((x) => x.id.startsWith("g:")).map((x) => ({ id: x.id, label: x.label, secondary: x.secondary, lat: 0, lng: 0, type: "address" as const })) });
      } catch {
        /* aborted or offline: keep local results */
      }
    }, 250);
    return () => clearTimeout(t);
  }, [q, open, remote, locale]);

  async function choose(o: Option) {
    setOpen(false);
    setText(o.label);
    if (o.id?.startsWith("g:")) {
      // Resolve coordinates server-side (API key stays private).
      const r = await fetch(`/api/places/details/?id=${encodeURIComponent(o.id)}&locale=${locale}`);
      if (r.ok) {
        const d = (await r.json()) as LocationValue;
        onChange(d);
        return;
      }
      onChange(undefined);
      return;
    }
    onChange({ id: o.id, label: o.label, lat: o.lat, lng: o.lng, type: o.type });
  }

  function onKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "ArrowDown") { e.preventDefault(); setOpen(true); setActive((a) => Math.min(a + 1, options.length - 1)); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setActive((a) => Math.max(a - 1, 0)); }
    else if (e.key === "Enter" && open && active >= 0 && options[active]) { e.preventDefault(); void choose(options[active]); }
    else if (e.key === "Escape") { setOpen(false); }
  }

  const errId = `${id}-err`;
  return (
    <div className="relative">
      <label htmlFor={id} className="field-label">{label}</label>
      <input
        id={id}
        name={name}
        type="text"
        role="combobox"
        aria-autocomplete="list"
        aria-expanded={open && options.length > 0}
        aria-controls={listId}
        aria-activedescendant={active >= 0 ? `${listId}-${active}` : undefined}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errId : undefined}
        autoComplete="off"
        className="field"
        placeholder={placeholder}
        value={text}
        onChange={(e) => { setText(e.target.value); setOpen(true); setActive(-1); if (value) onChange(undefined); }}
        onFocus={() => setOpen(true)}
        onBlur={() => setTimeout(() => setOpen(false), 150)}
        onKeyDown={onKeyDown}
      />
      {open && options.length > 0 && (
        <ul id={listId} role="listbox" className="absolute z-30 mt-1 max-h-72 w-full overflow-auto rounded-[var(--radius-md)] border border-line bg-white py-1 shadow-[var(--shadow-float)]">
          {options.map((o, i) => {
            const Icon = iconFor(o.type);
            return (
              <li
                key={`${o.id}-${i}`}
                id={`${listId}-${i}`}
                role="option"
                aria-selected={i === active}
                className={`flex cursor-pointer items-start gap-2 px-3 py-2.5 text-sm ${i === active ? "bg-info-bg" : "hover:bg-surface-alt"}`}
                onMouseDown={(e) => { e.preventDefault(); void choose(o); }}
              >
                <Icon aria-hidden="true" size={16} strokeWidth={1.75} className="mt-0.5 shrink-0 text-cobalt" />
                <span>
                  <span className="block font-semibold text-ink">{o.label}</span>
                  {o.secondary && <span className="block text-xs text-ink-muted">{o.secondary}</span>}
                </span>
              </li>
            );
          })}
        </ul>
      )}
      {error && <p id={errId} className="field-error">{error}</p>}
    </div>
  );
}
