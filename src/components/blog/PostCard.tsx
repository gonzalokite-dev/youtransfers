import Image from "next/image";
import Link from "next/link";
import { Clock } from "lucide-react";
import { clusterLabels, readingMinutes } from "@/lib/content/blog";
import type { BlogPost } from "@/lib/content/blog/types";
import type { Locale } from "@/lib/i18n/locales";
import { photoForRoute } from "@/lib/content/photos";
import { pathFor } from "@/lib/i18n/routes";

const positions = ["object-[15%_25%]", "object-[75%_15%]", "object-[45%_75%]", "object-[85%_55%]", "object-[30%_45%]"];

export function PostCard({ post, locale, index = 0, headingLevel = 3 }: { post: BlogPost; locale: Locale; index?: number; headingLevel?: 2 | 3 }) {
  const c = post.locales[locale]!;
  const photo = photoForRoute(`blog:${post.id}`);
  const H = headingLevel === 2 ? "h2" : "h3";
  return (
    <li className="group card relative flex flex-col overflow-hidden">
      <div className="relative h-40 overflow-hidden bg-deep">
        <Image src={photo?.src ?? "/images/brand/cintas.webp"} alt={photo?.alt[locale] ?? ""} fill sizes="(min-width: 1024px) 33vw, 100vw" className={`object-cover ${photo ? "object-center" : positions[index % positions.length]} transition-transform duration-500 group-hover:scale-105`} />
        <span className="absolute left-4 top-3 rounded-full bg-white/95 px-2.5 py-0.5 text-xs font-bold text-deep">{clusterLabels[post.cluster][locale]}</span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <H className="font-display text-lg font-semibold leading-snug">
          <Link href={pathFor(`blog:${post.id}`, locale)} className="after:absolute after:inset-0">{c.h1}</Link>
        </H>
        <p className="mt-2 flex-1 text-sm text-ink-soft">{c.excerpt}</p>
        <p className="mt-3 inline-flex items-center gap-1 text-xs text-ink-muted"><Clock size={13} aria-hidden="true" />{readingMinutes(post, locale)} min</p>
      </div>
    </li>
  );
}
