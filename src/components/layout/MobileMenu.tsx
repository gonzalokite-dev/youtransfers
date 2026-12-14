"use client";

import Link from "next/link";
import { ChevronDown, Menu, X } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import type { NavEntry, NavLink } from "./nav";

export function MobileMenu({ entries, secondary, openLabel, closeLabel, languageSlot }: { entries: NavEntry[]; secondary: NavLink[]; openLabel: string; closeLabel: string; languageSlot: ReactNode }) {
  const [open, setOpen] = useState(false);
  const btn = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setOpen(false); btn.current?.focus(); }
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    panel.current?.querySelector<HTMLElement>("a,button")?.focus();
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        ref={btn}
        type="button"
        className="inline-flex h-11 w-11 items-center justify-center rounded-md hover:bg-white/10"
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? closeLabel : openLabel}
        onClick={() => setOpen((v) => !v)}
      >
        {open ? <X size={24} strokeWidth={1.75} aria-hidden="true" /> : <Menu size={24} strokeWidth={1.75} aria-hidden="true" />}
      </button>
      {open && (
        <div id="mobile-menu" ref={panel} className="fixed inset-x-0 top-16 bottom-0 z-40 overflow-y-auto bg-deep px-4 pb-8 pt-2">
          <nav aria-label="Mobile">
            <ul className="divide-y divide-white/10">
              {entries.map((e) =>
                e.kind === "link" ? (
                  <li key={e.href}>
                    <Link href={e.href} onClick={() => setOpen(false)} className="flex min-h-14 items-center text-lg font-semibold text-white">{e.label}</Link>
                  </li>
                ) : (
                  <li key={e.id}>
                    <details className="group">
                      <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between text-lg font-semibold text-white [&::-webkit-details-marker]:hidden">
                        {e.label}
                        <ChevronDown size={22} strokeWidth={1.75} aria-hidden="true" className="transition-transform group-open:rotate-180" />
                      </summary>
                      <ul className="pb-3 pl-3">
                        {[...e.items, ...(e.footer ? [e.footer] : [])].map((l) => (
                          <li key={l.href}>
                            <Link href={l.href} onClick={() => setOpen(false)} className="flex min-h-11 items-center text-base text-white/90">{l.label}</Link>
                          </li>
                        ))}
                      </ul>
                    </details>
                  </li>
                ),
              )}
            </ul>
            <ul className="mt-6 grid grid-cols-2 gap-x-4 text-sm">
              {secondary.map((l) => (
                <li key={l.href}><Link href={l.href} onClick={() => setOpen(false)} className="flex min-h-11 items-center text-white/80 hover:text-white">{l.label}</Link></li>
              ))}
            </ul>
          </nav>
          <div className="mt-6">{languageSlot}</div>
        </div>
      )}
    </div>
  );
}
