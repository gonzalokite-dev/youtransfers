"use client";

import { CONSENT_EVENT } from "@/lib/analytics/consent";

export function CookieSettingsLink({ locale, className }: { locale: "en" | "es"; className?: string }) {
  return (
    <button type="button" className={className} onClick={() => window.dispatchEvent(new Event(CONSENT_EVENT))}>
      {locale === "es" ? "Configurar cookies" : "Cookie settings"}
    </button>
  );
}
