import Link from "next/link";
import { LEGAL_IS_DRAFT } from "@/legal";
import { Footer } from "./Footer";
import { Wordmark } from "./ui/Wordmark";

type LegalDoc = {
  title: string;
  sections: { heading: string; body: string }[];
};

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

          {LEGAL_IS_DRAFT && (
            <p className="mt-8 rounded-[var(--radius-md)] border border-score-yellow/40 bg-score-yellow/10 p-4 text-sm leading-relaxed text-ink-2">
              <strong className="text-ink">Draft.</strong> This text has not been
              legally reviewed and may change before {" "}
              {`FormCheckMate`} is released. It is published here so the app and
              this page stay in sync, not as a final agreement.
            </p>
          )}

          <div className="mt-10 space-y-10">
            {doc.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="font-[family-name:var(--font-rounded)] text-xl font-semibold">
                  {section.heading}
                </h2>
                <p className="mt-3 leading-relaxed text-ink-2 text-pretty">
                  {section.body}
                </p>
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
