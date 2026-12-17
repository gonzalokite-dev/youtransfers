import Image from "next/image";
import type { ReactNode } from "react";
import type { Photo } from "@/lib/content/photos";
import type { Locale } from "@/lib/i18n/locales";

/**
 * Brand key visual: the "cintas" (ribbons) from the brandbook, extracted as a clean background.
 * Text sits on the calm area; a deep-blue veil keeps contrast (brandbook p.24: 60 % deep blue).
 */
export function Hero({ eyebrow, title, sub, children, breadcrumbs, compact = false, photo, locale = "en" }: { eyebrow?: string; title: string; sub?: string; children?: ReactNode; breadcrumbs?: ReactNode; compact?: boolean; photo?: Photo; locale?: Locale }) {
  return (
    <section className="on-dark relative isolate overflow-hidden bg-deep text-white">
      <Image src={photo?.src ?? "/images/brand/cintas.webp"} alt={photo?.alt[locale] ?? ""} fill preload sizes="100vw" className="-z-10 object-cover object-center" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-deep/90 via-deep/65 to-deep/25" aria-hidden="true" />
      <div className={`container-page ${compact ? "pb-10 pt-6 md:pb-14 md:pt-8" : "pb-8 pt-8 md:pb-16 md:pt-14"}`}>
        {breadcrumbs && <div className="mb-4">{breadcrumbs}</div>}
        {eyebrow && <p className="font-display text-sm font-semibold uppercase tracking-[0.08em] text-sun">{eyebrow}</p>}
        <h1 className={`mt-2 max-w-3xl font-bold text-white ${compact ? "text-[2rem] leading-tight md:text-title-1" : "text-[2.25rem] leading-[1.08] md:text-display"}`}>{title}</h1>
        {sub && <p className="mt-3 max-w-2xl text-base text-white/90 md:text-lg">{sub}</p>}
        {children && <div className="mt-6 md:mt-8">{children}</div>}
      </div>
    </section>
  );
}
