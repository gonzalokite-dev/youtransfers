/** Active locales are published. Planned locales are scaffolded but never routed until translated & reviewed. */
export const locales = ["en", "es"] as const;
export const plannedLocales = ["de", "fr", "it", "nl"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export const localeMeta: Record<Locale, { label: string; htmlLang: string; hreflang: string; ogLocale: string; intl: string }> = {
  en: { label: "English", htmlLang: "en-GB", hreflang: "en", ogLocale: "en_GB", intl: "en-GB" },
  es: { label: "Español", htmlLang: "es-ES", hreflang: "es", ogLocale: "es_ES", intl: "es-ES" },
};

export function isLocale(v: string | undefined | null): v is Locale {
  return !!v && (locales as readonly string[]).includes(v);
}

export type Localized<T> = Record<Locale, T>;
