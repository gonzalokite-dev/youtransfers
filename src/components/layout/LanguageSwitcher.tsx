"use client";

import { usePathname } from "next/navigation";
import { Globe } from "lucide-react";
import { locales, localeMeta, type Locale } from "@/lib/i18n/locales";

/**
 * Switches language keeping the equivalent page (slug map from the route registry) and the query
 * string, so an in-progress booking search survives the change. Falls back to the locale home.
 */
export function LanguageSwitcher({ locale, label, slugPairs }: { locale: Locale; label: string; slugPairs: Array<[string, string]> }) {
  const pathname = usePathname() ?? "/";
  const slug = pathname.replace(/^\/(en|es)\/?/, "").replace(/\/$/, "");

  const target = (to: Locale): string => {
    if (to === locale) return pathname;
    const pair = slugPairs.find(([en, es]) => (locale === "en" ? en : es) === slug);
    if (!pair) return `/${to}/`;
    const s = to === "en" ? pair[0] : pair[1];
    return s ? `/${to}/${s}/` : `/${to}/`;
  };

  return (
    <nav aria-label={label} className="flex items-center gap-1 text-sm">
      <Globe aria-hidden="true" size={16} strokeWidth={1.75} className="text-white/70" />
      {locales.map((l) => (
        <a
          key={l}
          href={target(l)}
          hrefLang={localeMeta[l].hreflang}
          lang={localeMeta[l].htmlLang}
          aria-current={l === locale ? "true" : undefined}
          onClick={(e) => {
            try { document.cookie = `NEXT_LOCALE=${l}; path=/; max-age=31536000; samesite=lax`; } catch {}
            // Keep the query string (booking search state) when an equivalent page exists.
            const href = target(l);
            if (window.location.search && href !== `/${l}/`) {
              e.preventDefault();
              window.location.assign(href + window.location.search);
            }
          }}
          className={`rounded px-1.5 py-1 font-semibold uppercase ${l === locale ? "text-sun" : "text-white/80 hover:text-white"}`}
        >
          <span className="sr-only">{localeMeta[l].label}</span>
          <span aria-hidden="true">{l}</span>
        </a>
      ))}
    </nav>
  );
}
