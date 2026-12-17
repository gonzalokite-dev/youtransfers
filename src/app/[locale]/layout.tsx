import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import "../globals.css";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { WhatsAppFloat } from "@/components/whatsapp/WhatsApp";
import { ConsentManager } from "@/components/consent/ConsentManager";
import { EnvironmentBanner } from "@/components/layout/EnvironmentBanner";
import { siteUrl } from "@/lib/config/env";
import { manrope, outfit } from "@/lib/fonts";
import { getDictionary } from "@/lib/i18n/dictionary";
import { isLocale, localeMeta, locales } from "@/lib/i18n/locales";
import { pathFor, routes } from "@/lib/i18n/routes";

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: "youtransfers",
  formatDetection: { telephone: false },
  manifest: "/manifest.webmanifest",
  // Google Search Console "HTML tag" verification (only the content value, not the whole tag).
  ...(process.env.GOOGLE_SITE_VERIFICATION ? { verification: { google: process.env.GOOGLE_SITE_VERIFICATION } } : {}),
};

export const viewport: Viewport = {
  themeColor: "#062B5C",
  width: "device-width",
  initialScale: 1,
};

export default async function LocaleLayout({ children, params }: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDictionary(locale);
  // Slug pairs for the language switcher (only routes that exist in both locales).
  const slugPairs = routes.filter((r) => r.published && r.locales.length > 1).map((r) => [r.slug.en, r.slug.es] as [string, string]);
  return (
    <html lang={localeMeta[locale].htmlLang} className={`${outfit.variable} ${manrope.variable}`}>
      <body className="flex min-h-dvh flex-col">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-2 focus:top-2 focus:z-50 focus:rounded-md focus:bg-sun focus:px-4 focus:py-2 focus:font-semibold focus:text-deep">
          {t.nav.skip}
        </a>
        <EnvironmentBanner locale={locale} />
        <Header locale={locale} t={t} slugPairs={slugPairs} />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer locale={locale} t={t} />
        <WhatsAppFloat locale={locale} />
        <ConsentManager locale={locale} gtmId={process.env.NEXT_PUBLIC_GTM_ID} policyHref={pathFor("legal:cookies", locale)} />
      </body>
    </html>
  );
}
