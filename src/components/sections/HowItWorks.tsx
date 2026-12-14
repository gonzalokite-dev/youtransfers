export function HowItWorks({ title, steps }: { title: string; steps: Array<{ title: string; text: string }> }) {
  return (
    <section className="bg-white py-14 md:py-20" aria-labelledby="how-title">
      <div className="container-page">
        <h2 id="how-title" className="text-title-2 font-bold md:text-title-1">{title}</h2>
        <ol className="mt-8 grid gap-6 md:grid-cols-3">
          {steps.map((s, i) => (
            <li key={s.title} className="relative rounded-[var(--radius-lg)] border border-line bg-cal p-6">
              <span className="font-display text-4xl font-bold text-cobalt" aria-hidden="true">{i + 1}</span>
              <h3 className="mt-2 font-display text-lg font-semibold">{s.title}</h3>
              <p className="mt-1 text-sm text-ink-soft">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
