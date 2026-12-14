import { Suspense } from "react";
import { ManageView } from "@/components/booking/ManageView";
import type { Locale } from "@/lib/i18n/locales";
import { pathFor } from "@/lib/i18n/routes";

export function ManagePage({ locale }: { locale: Locale }) {
  return (
    <section className="container-page py-10 md:py-14">
      <Suspense fallback={null}>
        <ManageView locale={locale} contactPath={pathFor("static:contact", locale)} />
      </Suspense>
    </section>
  );
}
