"use client";

import { Minus, Plus } from "lucide-react";

export function Counter({ label, hint, value, min = 0, max = 60, onChange }: { label: string; hint?: string; value: number; min?: number; max?: number; onChange: (v: number) => void }) {
  return (
    <div className="flex items-center justify-between gap-3 py-2">
      <div>
        <div className="text-sm font-semibold text-ink">{label}</div>
        {hint && <div className="text-xs text-ink-muted">{hint}</div>}
      </div>
      <div className="flex items-center gap-2" role="group" aria-label={label}>
        <button type="button" className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line-strong text-cobalt disabled:opacity-40" onClick={() => onChange(Math.max(min, value - 1))} disabled={value <= min} aria-label={`− ${label}`}>
          <Minus size={16} aria-hidden="true" />
        </button>
        <output className="w-6 text-center font-semibold" aria-live="polite">{value}</output>
        <button type="button" className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line-strong text-cobalt disabled:opacity-40" onClick={() => onChange(Math.min(max, value + 1))} disabled={value >= max} aria-label={`+ ${label}`}>
          <Plus size={16} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
