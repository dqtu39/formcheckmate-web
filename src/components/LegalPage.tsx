import Link from "next/link";
import type { LegalDoc } from "@/legal";
import { Footer } from "./Footer";
import { Wordmark } from "./ui/Wordmark";

export function LegalPage({ doc }: { doc: LegalDoc }) {
  return (
    <>
      <header className="border-b border-line px-5 py-5 sm:px-8">
        <div className="mx-auto w-full max-w-3xl">
          <Wordmark />
        </div>
      </header>

      <main className="px-5 py-16 sm:px-8 sm:py-20">
        <article className="mx-auto w-full max-w-3xl">
          <h1 className="font-[family-name:var(--font-rounded)] text-4xl font-bold tracking-tight">
            {doc.title}
          </h1>

          <p className="mt-3 text-sm text-ink-3">Last updated {doc.updated}</p>

          <div className="mt-10 space-y-10">
            {doc.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="font-[family-name:var(--font-rounded)] text-xl font-semibold">
                  {section.heading}
                </h2>
                {section.body.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="mt-3 leading-relaxed text-ink-2 text-pretty"
                  >
                    {paragraph}
                  </p>
                ))}
              </section>
            ))}
          </div>

          <Link
            href="/"
            className="mt-14 inline-block text-sm text-accent transition-opacity hover:opacity-80"
          >
            ← Back to FormCheckMate
          </Link>
        </article>
      </main>

      <Footer />
    </>
  );
}
