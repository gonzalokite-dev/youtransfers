import type { ContentSection } from "@/lib/content/types";

export function ContentSections({ sections }: { sections: ContentSection[] }) {
  return (
    <div className="prose-yt">
      {sections.map((s) => (
        <section key={s.heading} id={s.id} aria-labelledby={s.id ? `${s.id}-h` : undefined}>
          <h2 id={s.id ? `${s.id}-h` : undefined}>{s.heading}</h2>
          {s.paragraphs?.map((p) => <p key={p}>{p}</p>)}
          {s.bullets && <ul>{s.bullets.map((b) => <li key={b}>{b}</li>)}</ul>}
          {s.subsections?.map((sub) => (
            <div key={sub.heading}>
              <h3>{sub.heading}</h3>
              {sub.paragraphs?.map((p) => <p key={p}>{p}</p>)}
              {sub.bullets && <ul>{sub.bullets.map((b) => <li key={b}>{b}</li>)}</ul>}
            </div>
          ))}
        </section>
      ))}
    </div>
  );
}
