"use client";

import Link from "next/link";
import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import { CONSENT_EVENT, readConsent, writeConsent, type ConsentState } from "@/lib/analytics/consent";

const copy = {
  en: {
    title: "Cookies",
    text: "We use necessary cookies to run the website and bookings. With your permission we also use analytics cookies to understand how the site is used. No advertising cookies.",
    accept: "Accept analytics",
    reject: "Necessary only",
    customize: "Settings",
    save: "Save choice",
    analytics: "Analytics cookies (Google Analytics)",
    necessary: "Necessary cookies (always on)",
    policy: "Cookie policy",
  },
  es: {
    title: "Cookies",
    text: "Usamos cookies necesarias para que funcionen la web y las reservas. Con tu permiso, también cookies analíticas para entender cómo se usa la web. No usamos cookies publicitarias.",
    accept: "Aceptar analíticas",
    reject: "Solo necesarias",
    customize: "Configurar",
    save: "Guardar selección",
    analytics: "Cookies analíticas (Google Analytics)",
    necessary: "Cookies necesarias (siempre activas)",
    policy: "Política de cookies",
  },
};

const CONSENT_CHANGED = "yt:consent-changed";
function subscribeConsent(cb: () => void) {
  window.addEventListener(CONSENT_CHANGED, cb);
  return () => window.removeEventListener(CONSENT_CHANGED, cb);
}

function loadGtm(id: string) {
  if (document.getElementById("gtm-script")) return;
  const s = document.createElement("script");
  s.id = "gtm-script";
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(id)}`;
  document.head.appendChild(s);
  window.dataLayer = window.dataLayer ?? [];
  window.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
}

function applyConsent(c: ConsentState, gtmId: string | undefined) {
  window.dataLayer = window.dataLayer ?? [];
  // Google Consent Mode v2 update
  window.dataLayer.push([
    "consent",
    "update",
    {
      analytics_storage: c.analytics ? "granted" : "denied",
      ad_storage: c.ads ? "granted" : "denied",
      ad_user_data: c.ads ? "granted" : "denied",
      ad_personalization: c.ads ? "granted" : "denied",
    },
  ]);
  if (c.analytics && gtmId) loadGtm(gtmId);
}

/**
 * Non-intrusive consent banner (bottom sheet, no wall). "Necessary only" is as prominent as
 * "Accept". Non-essential tags are never loaded before consent.
 */
export function ConsentManager({ locale, gtmId, policyHref }: { locale: "en" | "es"; gtmId?: string; policyHref: string }) {
  const t = copy[locale];
  // "ssr" on the server (banner hidden, no hydration mismatch); on the client, whether a choice exists.
  const decision = useSyncExternalStore(subscribeConsent, () => (readConsent() ? "decided" : "none"), () => "ssr");
  const [reopened, setReopened] = useState(false);
  const [details, setDetails] = useState(false);
  const [analytics, setAnalytics] = useState(false);

  useEffect(() => {
    window.dataLayer = window.dataLayer ?? [];
    window.dataLayer.push(["consent", "default", { analytics_storage: "denied", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied", wait_for_update: 500 }]);
    const existing = readConsent();
    if (existing) applyConsent(existing, gtmId);
    const reopen = () => {
      setAnalytics(readConsent()?.analytics ?? false);
      setDetails(true);
      setReopened(true);
    };
    window.addEventListener(CONSENT_EVENT, reopen);
    return () => window.removeEventListener(CONSENT_EVENT, reopen);
  }, [gtmId]);

  const save = useCallback(
    (a: boolean) => {
      const c = writeConsent({ analytics: a, ads: false });
      applyConsent(c, gtmId);
      setAnalytics(a);
      setReopened(false);
      window.dispatchEvent(new Event(CONSENT_CHANGED));
    },
    [gtmId],
  );

  const open = reopened || decision === "none";
  if (!open) return null;
  return (
    <section
      role="dialog"
      aria-modal="false"
      aria-labelledby="consent-title"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-line bg-white shadow-[var(--shadow-float)] md:inset-x-auto md:bottom-4 md:left-4 md:max-w-md md:rounded-[var(--radius-lg)] md:border"
    >
      <div className="p-5">
        <h2 id="consent-title" className="text-lg font-semibold">{t.title}</h2>
        <p className="mt-2 text-sm text-ink-soft">
          {t.text} <Link href={policyHref} className="font-semibold text-cobalt underline">{t.policy}</Link>
        </p>
        {details && (
          <fieldset className="mt-4 space-y-3 text-sm">
            <label className="flex items-center gap-3 text-ink-muted">
              <input type="checkbox" checked disabled className="h-5 w-5" /> {t.necessary}
            </label>
            <label className="flex items-center gap-3">
              <input type="checkbox" checked={analytics} onChange={(e) => setAnalytics(e.target.checked)} className="h-5 w-5 accent-cobalt" /> {t.analytics}
            </label>
          </fieldset>
        )}
        <div className="mt-4 flex flex-wrap gap-2">
          {details ? (
            <button type="button" className="btn btn-primary flex-1" onClick={() => save(analytics)}>{t.save}</button>
          ) : (
            <>
              <button type="button" className="btn btn-secondary flex-1" onClick={() => save(false)}>{t.reject}</button>
              <button type="button" className="btn btn-primary flex-1" onClick={() => save(true)}>{t.accept}</button>
              <button type="button" className="btn w-full text-cobalt underline" onClick={() => setDetails(true)}>{t.customize}</button>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
