import { faq } from "@/content";
import { Section, SectionHeader } from "./ui/Section";

export function Faq() {
  return (
    <Section id="faq" className="border-t border-line">
      <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <SectionHeader title="Questions" />

        {/* Native details/summary: keyboard and screen-reader behaviour for free. */}
        <div className="divide-y divide-line">
          {faq.map((item) => (
            <details key={item.q} className="group">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-6 py-4 text-left text-lg font-semibold hover:text-accent-text [&::-webkit-details-marker]:hidden">
                {item.q}
                <svg
                  viewBox="0 0 20 20"
                  aria-hidden
                  className="h-5 w-5 shrink-0 text-ink-3 transition-transform duration-200 group-open:rotate-180"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="m5 7.5 5 5 5-5" />
                </svg>
              </summary>
              <p className="max-w-2xl pb-6 leading-relaxed text-ink-2 text-pretty">
                {item.a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </Section>
  );
}
