import { faq } from "@/content";
import { Section, SectionHeader } from "./ui/Section";

export function Faq() {
  return (
    <Section id="faq" className="border-t border-line">
      <SectionHeader title="Questions worth asking" />

      {/* Native details/summary: keyboard and screen-reader behaviour for free. */}
      <div className="mt-12 divide-y divide-line border-y border-line">
        {faq.map((item) => (
          <details key={item.q} className="group">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-left font-[family-name:var(--font-rounded)] text-lg font-semibold transition-colors hover:text-accent">
              {item.q}
              <span
                aria-hidden
                className="shrink-0 text-2xl leading-none font-light text-ink-3 transition-transform duration-200 group-open:rotate-45"
              >
                +
              </span>
            </summary>
            <p className="max-w-3xl pb-6 leading-relaxed text-ink-2 text-pretty">
              {item.a}
            </p>
          </details>
        ))}
      </div>
    </Section>
  );
}
