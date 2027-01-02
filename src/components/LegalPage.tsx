import type { LegalDoc } from "@/legal";
import { Footer } from "./Footer";
import { Nav } from "./Nav";

export function LegalPage({ doc }: { doc: LegalDoc }) {
  return (
    <>
      <Nav />
      <main id="main" className="px-5 pt-28 pb-20 sm:px-8 sm:pt-36">
        <article className="mx-auto w-full max-w-2xl">
          <h1 className="text-4xl font-extrabold tracking-[-0.03em] sm:text-5xl">
            {doc.title}
          </h1>
          {doc.updated ? (
            <p className="mt-3 text-ink-3">Last updated {doc.updated}</p>
          ) : (
            <p className="mt-4 text-lg leading-relaxed text-ink-2 text-pretty">{doc.intro}</p>
          )}

          <div className="mt-12 space-y-11">
            {doc.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="text-xl font-bold tracking-tight">{section.heading}</h2>
                {section.body.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="mt-3 leading-relaxed text-ink-2 text-pretty"
                  >
                    {paragraph}
                  </p>
                ))}
                {section.links && (
                  <p className="mt-1 flex flex-wrap gap-x-7">
                    {section.links.map((link) => (
                      <a key={link.href} href={link.href} className="link">
                        {link.label}
                      </a>
                    ))}
                  </p>
                )}
              </section>
            ))}
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
