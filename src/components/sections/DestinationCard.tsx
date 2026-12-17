import Image from "next/image";
import Link from "next/link";
import type { Photo } from "@/lib/content/photos";
import type { Locale } from "@/lib/i18n/locales";
import { ArrowRight, Clock, Route } from "lucide-react";

const positions = ["object-[10%_20%]", "object-[80%_10%]", "object-[50%_80%]", "object-[30%_60%]", "object-[90%_50%]", "object-[60%_30%]"];

export function DestinationCard({ href, name, text, km, minutes, approx, cta, index = 0, photo, locale = "en" }: { href: string; name: string; text: string; km: number; minutes: number; approx: string; cta: string; index?: number; photo?: Photo; locale?: Locale }) {
  return (
    <li className="group card relative flex flex-col overflow-hidden">
      <div className="on-dark relative h-44 overflow-hidden bg-deep">
        <Image src={photo?.src ?? "/images/brand/cintas.webp"} alt={photo?.alt[locale] ?? ""} fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className={`object-cover ${photo ? "object-center" : positions[index % positions.length]} transition-transform duration-500 group-hover:scale-105`} />
        <div className="absolute inset-0 bg-gradient-to-t from-deep/80 via-deep/10 to-transparent" aria-hidden="true" />
        <h3 className="absolute bottom-3 left-4 font-display text-2xl font-bold text-white">{name}</h3>
      </div>
      <div className="flex flex-1 flex-col p-4">
        <p className="text-sm text-ink-soft">{text}</p>
        <p className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-dato font-semibold text-deep">
          <span className="inline-flex items-center gap-1"><Route size={14} aria-hidden="true" className="text-cobalt" />PMI → {name} · {approx} {km} km</span>
          <span className="inline-flex items-center gap-1"><Clock size={14} aria-hidden="true" className="text-cobalt" />{approx} {minutes} min</span>
        </p>
        <Link href={href} className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-cobalt after:absolute after:inset-0 hover:underline">
          {cta} <span className="sr-only">: {name}</span>
          <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </div>
    </li>
  );
}
