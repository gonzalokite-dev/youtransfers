import { Suspense } from "react";
import { ConfirmationView } from "@/components/booking/ConfirmationView";
import type { Locale } from "@/lib/i18n/locales";
import { pathFor } from "@/lib/i18n/routes";

export function ConfirmationPage({ locale }: { locale: Locale }) {
  return (
    <section className="container-page py-10 md:py-14">
      <Suspense fallback={null}>
        <ConfirmationView locale={locale} bookPath={pathFor("static:book", locale)} managePath={pathFor("static:manage", locale)} homePath={pathFor("static:home", locale)} />
      </Suspense>
    </section>
  );
}
