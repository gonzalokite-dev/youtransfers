import Link from "next/link";
import { postsFor, postsLinkingTo } from "@/lib/content/blog";
import type { Locale } from "@/lib/i18n/locales";
import { pathFor } from "@/lib/i18n/routes";
import { PostCard } from "./PostCard";

/** Reciprocal internal links: service/destination/home pages → supporting blog posts. */
export function FromTheBlog({ locale, service, destination, title, bg = "bg-white" }: { locale: Locale; service?: string; destination?: string; title?: string; bg?: string }) {
  const posts = service || destination ? postsLinkingTo(locale, { service, destination }) : postsFor(locale).slice(0, 3);
  if (posts.length === 0) return null;
  const heading = title ?? (locale === "es" ? "Guías útiles para tu viaje" : "Useful guides for your trip");
  return (
    <section className={`${bg} py-14`} aria-labelledby="from-blog">
      <div className="container-page">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <h2 id="from-blog" className="text-title-2 font-bold">{heading}</h2>
          <Link href={pathFor("static:guides", locale)} className="text-sm font-bold text-cobalt hover:underline">{locale === "es" ? "Ver todo el blog →" : "See all guides →"}</Link>
        </div>
        <ul className="grid gap-5 md:grid-cols-3">
          {posts.map((p, i) => <PostCard key={p.id} post={p} locale={locale} index={i} />)}
        </ul>
      </div>
    </section>
  );
}
