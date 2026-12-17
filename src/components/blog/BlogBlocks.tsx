import Link from "next/link";
import { AlertTriangle, Info, Lightbulb } from "lucide-react";
import type { Block } from "@/lib/content/blog/types";
import { resolveHref } from "@/lib/content/blog/links";
import type { Locale } from "@/lib/i18n/locales";
import { RichText } from "./RichText";
import { WhatsAppIcon } from "@/components/whatsapp/WhatsApp";
import { bookingEngineEnabled } from "@/lib/config/features";
import { getDictionary } from "@/lib/i18n/dictionary";

const tones = {
  info: { Icon: Info, cls: "border-cobalt bg-info-bg" },
  tip: { Icon: Lightbulb, cls: "border-turquoise bg-white" },
  warning: { Icon: AlertTriangle, cls: "border-warning bg-warning-bg" },
};

export function BlogBlocks({ blocks, locale }: { blocks: Block[]; locale: Locale }) {
  return (
    <>
      {blocks.map((b, i) => {
        switch (b.type) {
          case "p":
            return <p key={i}><RichText text={b.text} locale={locale} /></p>;
          case "h3":
            return <h3 key={i}><RichText text={b.text} locale={locale} /></h3>;
          case "ul":
            return <ul key={i}>{b.items.map((it) => <li key={it}><RichText text={it} locale={locale} /></li>)}</ul>;
          case "ol":
            return <ol key={i} className="list-decimal space-y-2 pl-6">{b.items.map((it) => <li key={it} className="pl-1"><RichText text={it} locale={locale} /></li>)}</ol>;
          case "table":
            return (
              <figure key={i} className="not-prose my-6">
                <div className="-mx-4 overflow-x-auto px-4">
                  <table className="w-full min-w-[32rem] border-collapse text-left text-sm">
                    <caption className="mb-2 text-left font-display text-base font-semibold text-deep">{b.caption}</caption>
                    <thead>
                      <tr>{b.head.map((h) => <th key={h} scope="col" className="border-b-2 border-deep px-3 py-2 font-display font-semibold text-deep">{h}</th>)}</tr>
                    </thead>
                    <tbody>
                      {b.rows.map((r, ri) => (
                        <tr key={ri} className="odd:bg-white">
                          {r.map((cell, ci) => (ci === 0 ? <th key={ci} scope="row" className="border-b border-line px-3 py-2 font-semibold text-deep"><RichText text={cell} locale={locale} /></th> : <td key={ci} className="border-b border-line px-3 py-2 text-ink-soft"><RichText text={cell} locale={locale} /></td>))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                {b.note && <figcaption className="mt-2 text-xs text-ink-muted"><RichText text={b.note} locale={locale} /></figcaption>}
              </figure>
            );
          case "callout": {
            const { Icon, cls } = tones[b.tone];
            return (
              <aside key={i} className={`not-prose my-6 flex gap-3 rounded-[var(--radius-lg)] border-l-4 p-4 ${cls}`}>
                <Icon size={20} aria-hidden="true" className="mt-0.5 shrink-0 text-deep" />
                <div className="text-sm text-ink">
                  {b.title && <p className="font-display font-semibold text-deep">{b.title}</p>}
                  <p><RichText text={b.text} locale={locale} /></p>
                </div>
              </aside>
            );
          }
          case "cta": {
            const href = resolveHref(b.href, locale) ?? "#";
            return (
              <aside key={i} className="not-prose on-dark my-8 rounded-[var(--radius-lg)] bg-deep p-6 text-white">
                <p className="font-display text-xl font-semibold text-white">{b.title}</p>
                <p className="mt-1 text-sm text-white/90">{b.text}</p>
                {!bookingEngineEnabled && b.href.startsWith("@book") ? (
                  <a href={href} className="btn btn-accent mt-4 gap-2" data-track="whatsapp_click" data-place="blog_cta" rel="noopener"><WhatsAppIcon />{getDictionary(locale).cta.book}</a>
                ) : (
                  <Link href={href} className="btn btn-accent mt-4" data-track="blog_cta">{b.button}</Link>
                )}
              </aside>
            );
          }
        }
      })}
    </>
  );
}
