import { honesty } from "@/content";
import { Reveal } from "./ui/Reveal";
import { Section, SectionHeader } from "./ui/Section";

export function HonestySection() {
  return (
    <Section className="border-t border-line">
      <div className="rounded-[var(--radius-xl)] border border-accent/25 bg-accent-dim p-8 sm:p-12">
        <SectionHeader
          eyebrow={honesty.eyebrow}
          title={honesty.title}
          intro={honesty.intro}
        />

        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {honesty.points.map((point, i) => (
            <Reveal key={point.title} delay={i * 0.08}>
              <h3 className="font-[family-name:var(--font-rounded)] text-lg font-semibold">
                {point.title}
              </h3>
              <p className="mt-2.5 leading-relaxed text-ink-2 text-pretty">
                {point.body}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
