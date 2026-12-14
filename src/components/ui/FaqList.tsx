import type { Faq } from "@/lib/content/types";
import { ChevronDown } from "lucide-react";

/** Native <details> accordion: keyboard accessible, works without JavaScript, content stays crawlable. */
export function FaqList({ faqs, headingLevel = 3 }: { faqs: Faq[]; headingLevel?: 2 | 3 }) {
  const H = headingLevel === 2 ? "h2" : "h3";
  return (
    <div className="divide-y divide-line rounded-[var(--radius-lg)] border border-line bg-white">
      {faqs.map((f) => (
        <details key={f.q} className="group px-5 py-1 [&_summary::-webkit-details-marker]:hidden">
          <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 py-3">
            <H className="font-sans text-base font-semibold text-deep">{f.q}</H>
            <ChevronDown aria-hidden="true" size={20} strokeWidth={1.75} className="shrink-0 text-cobalt transition-transform group-open:rotate-180" />
          </summary>
          <p className="pb-4 text-ink-soft">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
