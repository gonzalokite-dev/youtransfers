import { getDictionary } from "@/lib/i18n/dictionary";
import type { Locale } from "@/lib/i18n/locales";
import { whatsappHref, whatsappNumber, type WhatsAppTopic } from "@/lib/whatsapp";

export function WhatsAppIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12.04 2a9.9 9.9 0 0 0-8.5 15L2 22l5.13-1.5a9.9 9.9 0 1 0 4.91-18.5Zm0 18.1a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-3.05.9.9-2.97-.2-.31a8.2 8.2 0 1 1 6.83 3.71Zm4.5-6.13c-.25-.12-1.46-.72-1.69-.8-.22-.09-.39-.13-.55.12-.17.25-.64.8-.78.97-.14.16-.29.18-.53.06a6.7 6.7 0 0 1-3.35-2.93c-.25-.44.25-.4.72-1.35.08-.16.04-.31-.02-.43-.06-.13-.55-1.34-.76-1.83-.2-.48-.4-.41-.55-.42h-.47a.9.9 0 0 0-.66.31c-.22.25-.86.84-.86 2.05s.88 2.38 1 2.54c.13.17 1.74 2.66 4.22 3.73 1.57.68 2.18.73 2.97.62.48-.07 1.46-.6 1.67-1.18.2-.58.2-1.07.14-1.18-.06-.1-.22-.16-.47-.28Z" />
    </svg>
  );
}

/** Booking call to action. Opens WhatsApp with a pre-filled message. */
export function WhatsAppButton({ locale, topic, label, className = "btn btn-accent btn-lg", place }: { locale: Locale; topic?: WhatsAppTopic; label?: string; className?: string; place: string }) {
  const live = Boolean(whatsappNumber());
  return (
    <a href={whatsappHref(locale, topic)} className={`${className} gap-2`} data-track="whatsapp_click" data-place={place} {...(live ? { target: "_blank", rel: "noopener" } : {})}>
      {live && <WhatsAppIcon />}
      {label ?? getDictionary(locale).cta.book}
    </a>
  );
}

/** Floating button on every page. Hidden until there is a real number to open. */
export function WhatsAppFloat({ locale }: { locale: Locale }) {
  if (!whatsappNumber()) return null;
  const label = getDictionary(locale).cta.book;
  return (
    <a
      href={whatsappHref(locale)}
      target="_blank"
      rel="noopener"
      aria-label={label}
      data-track="whatsapp_click"
      data-place="floating"
      className="fixed bottom-4 right-4 z-30 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-[#062B5C] shadow-[var(--shadow-float)] transition-transform hover:scale-105 md:bottom-6 md:right-6"
    >
      <WhatsAppIcon size={30} />
    </a>
  );
}
