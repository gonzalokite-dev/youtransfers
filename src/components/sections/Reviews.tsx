import type { Locale } from "@/lib/i18n/locales";

export interface VerifiedReview {
  id: string;
  author: string; // as published on the source, with permission
  rating: number;
  text: string;
  source: "google" | "tripadvisor" | "direct";
  sourceUrl?: string;
  date: string;
}

/**
 * Real reviews only (brief §9 / brandbook p.41). Renders nothing until verified reviews exist,
 * and never emits AggregateRating/Review markup from unverified data.
 */
export function Reviews({ reviews, locale }: { reviews: VerifiedReview[]; locale: Locale }) {
  if (reviews.length === 0) return null;
  return (
    <section className="py-14" aria-labelledby="reviews-title">
      <div className="container-page">
        <h2 id="reviews-title" className="text-title-2 font-bold">{locale === "es" ? "Opiniones de clientes" : "Customer reviews"}</h2>
        <ul className="mt-6 grid gap-5 md:grid-cols-3">
          {reviews.map((r) => (
            <li key={r.id} className="card p-5">
              <p className="text-sm font-semibold text-deep">{"★".repeat(r.rating)}<span className="sr-only">{r.rating}/5</span></p>
              <blockquote className="mt-2 text-ink-soft">{r.text}</blockquote>
              <p className="mt-3 text-xs text-ink-muted">{r.author} · {r.source}{r.sourceUrl && <> · <a className="underline" href={r.sourceUrl} rel="noopener">{locale === "es" ? "ver" : "view"}</a></>}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
