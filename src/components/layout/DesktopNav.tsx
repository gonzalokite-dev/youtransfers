"use client";

import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { NavEntry } from "./nav";

/**
 * Desktop navigation with dropdowns. Panels are always rendered in the HTML (crawlable) and only
 * hidden visually; they open on hover, click or keyboard, and close with Escape or an outside click.
 */
export function DesktopNav({ entries, label }: { entries: NavEntry[]; label: string }) {
  const [open, setOpen] = useState<string | null>(null);
  const root = useRef<HTMLElement>(null);
  /** True when the open menu was opened by click/keyboard (stays open on mouse leave). */
  const pinned = useRef(false);
  const close = () => { pinned.current = false; setOpen(null); };

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        root.current?.querySelector<HTMLButtonElement>(`[aria-controls="nav-${open}"]`)?.focus();
        close();
      }
    };
    const onClick = (e: MouseEvent) => { if (!root.current?.contains(e.target as Node)) close(); };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => { document.removeEventListener("keydown", onKey); document.removeEventListener("mousedown", onClick); };
  }, [open]);

  const item = "inline-flex items-center gap-1 whitespace-nowrap rounded-md px-2 py-2 text-sm font-semibold text-white/90 hover:bg-white/10 hover:text-white";

  return (
    <nav ref={root} aria-label={label} className="ml-2 hidden xl:block">
      <ul className="flex items-center gap-0.5">
        {entries.map((e) =>
          e.kind === "link" ? (
            <li key={e.href}><Link href={e.href} className={item}>{e.label}</Link></li>
          ) : (
            <li
              key={e.id}
              className="relative"
              onMouseEnter={() => setOpen(e.id)}
              onMouseLeave={() => { if (!pinned.current) setOpen((o) => (o === e.id ? null : o)); }}
              onBlur={(ev) => { if (ev.relatedTarget && !ev.currentTarget.contains(ev.relatedTarget as Node) && open === e.id) close(); }}
            >
              <button type="button" className={item} aria-expanded={open === e.id} aria-controls={`nav-${e.id}`} onClick={() => { if (open === e.id && pinned.current) close(); else { pinned.current = true; setOpen(e.id); } }}>
                {e.label}
                <ChevronDown size={16} strokeWidth={1.75} aria-hidden="true" className={`transition-transform ${open === e.id ? "rotate-180" : ""}`} />
              </button>
              <div
                id={`nav-${e.id}`}
                className={`absolute left-0 top-full z-50 pt-2 ${open === e.id ? "visible opacity-100" : "invisible opacity-0"} transition-opacity`}
              >
                <div className={`rounded-[var(--radius-lg)] bg-white p-3 text-ink shadow-xl ring-1 ring-black/5 ${e.columns === 2 ? "w-[34rem]" : "w-72"}`}>
                  <ul className={e.columns === 2 ? "grid grid-cols-2 gap-1" : "grid gap-1"}>
                    {e.items.map((l) => (
                      <li key={l.href}>
                        <Link href={l.href} onClick={close} className="flex items-baseline justify-between gap-3 rounded-md px-3 py-2 text-sm font-semibold text-deep hover:bg-surface-alt">
                          <span>{l.label}</span>
                          {l.hint && <span className="shrink-0 text-xs font-normal text-ink-muted">{l.hint}</span>}
                        </Link>
                      </li>
                    ))}
                  </ul>
                  {e.footer && (
                    <Link href={e.footer.href} onClick={close} className="mt-2 block border-t border-line px-3 pt-3 text-sm font-bold text-cobalt hover:underline">
                      {e.footer.label} →
                    </Link>
                  )}
                </div>
              </div>
            </li>
          ),
        )}
      </ul>
    </nav>
  );
}
