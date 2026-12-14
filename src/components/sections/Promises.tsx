import { Ring } from "@/components/ui/Logo";

export function Promises({ items }: { items: Array<{ title: string; text: string }> }) {
  return (
    <section aria-label="youtransfers" className="border-b border-line bg-white">
      <ul className="container-page grid gap-6 py-8 md:grid-cols-3">
        {items.map((p) => (
          <li key={p.title} className="flex gap-3">
            <Ring size={22} className="mt-0.5 shrink-0" />
            <div>
              <h2 className="font-display text-lg font-semibold">{p.title}</h2>
              <p className="text-sm text-ink-soft">{p.text}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
