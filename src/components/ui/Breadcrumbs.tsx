import Link from "next/link";
import { ChevronRight } from "lucide-react";

export function Breadcrumbs({ items, dark = false }: { items: Array<{ name: string; href: string }>; dark?: boolean }) {
  return (
    <nav aria-label="Breadcrumb" className={`text-sm ${dark ? "text-white/80" : "text-ink-muted"}`}>
      <ol className="flex flex-wrap items-center gap-1">
        {items.map((it, i) => {
          const last = i === items.length - 1;
          return (
            <li key={it.href} className="flex items-center gap-1">
              {last ? (
                <span aria-current="page" className={dark ? "text-white" : "text-ink"}>{it.name}</span>
              ) : (
                <>
                  <Link href={it.href} className="underline-offset-2 hover:underline">{it.name}</Link>
                  <ChevronRight aria-hidden="true" size={14} strokeWidth={1.75} />
                </>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
