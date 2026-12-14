import Link from "next/link";
import { Fragment, type ReactNode } from "react";
import { LINK_RE, resolveHref } from "@/lib/content/blog/links";
import type { Locale } from "@/lib/i18n/locales";

function bold(text: string, keyBase: string): ReactNode[] {
  return text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
    part.startsWith("**") && part.endsWith("**") ? <strong key={`${keyBase}-${i}`} className="font-semibold text-ink">{part.slice(2, -2)}</strong> : <Fragment key={`${keyBase}-${i}`}>{part}</Fragment>,
  );
}

/** Renders blog inline markup: **bold** and [anchor](@route:key | https://…). */
export function RichText({ text, locale }: { text: string; locale: Locale }) {
  const out: ReactNode[] = [];
  let last = 0;
  let n = 0;
  for (const m of text.matchAll(LINK_RE)) {
    const idx = m.index ?? 0;
    if (idx > last) out.push(...bold(text.slice(last, idx), `t${n}`));
    const href = resolveHref(m[2], locale);
    if (!href) out.push(...bold(m[1], `u${n}`));
    else if (href.startsWith("http")) out.push(<a key={`a${n}`} href={href} rel="noopener nofollow" target="_blank" className="font-semibold text-cobalt underline underline-offset-2">{bold(m[1], `ab${n}`)}</a>);
    else out.push(<Link key={`l${n}`} href={href} className="font-semibold text-cobalt underline underline-offset-2 hover:text-deep">{bold(m[1], `lb${n}`)}</Link>);
    last = idx + m[0].length;
    n++;
  }
  if (last < text.length) out.push(...bold(text.slice(last), "end"));
  return <>{out}</>;
}
