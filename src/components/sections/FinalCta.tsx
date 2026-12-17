import Image from "next/image";
import Link from "next/link";
import { WhatsAppButton } from "@/components/whatsapp/WhatsApp";
import type { Locale } from "@/lib/i18n/locales";
import type { WhatsAppTopic } from "@/lib/whatsapp";

export function FinalCta({ title, text, locale, topic, secondary }: { title: string; text: string; locale: Locale; topic?: WhatsAppTopic; secondary?: { href: string; label: string } }) {
  return (
    <section className="on-dark relative isolate overflow-hidden bg-deep py-16 text-white md:py-20">
      <Image src="/images/brand/cintas.webp" alt="" fill sizes="100vw" className="-z-10 object-cover object-[20%_80%] opacity-70" />
      <div className="container-page">
        <h2 className="max-w-2xl text-title-2 font-bold text-white md:text-title-1">{title}</h2>
        <p className="mt-3 max-w-xl text-white/90">{text}</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <WhatsAppButton locale={locale} topic={topic} place="final_cta" />
          {secondary && <Link href={secondary.href} className="btn btn-ghost-light btn-lg">{secondary.label}</Link>}
        </div>
      </div>
    </section>
  );
}
