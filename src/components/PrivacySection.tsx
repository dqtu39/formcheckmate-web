import { privacy } from "@/content";
import { Reveal } from "./ui/Reveal";
import { Section, SectionHeader } from "./ui/Section";

export function PrivacySection() {
  return (
    <Section className="border-t border-line">
      <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <SectionHeader eyebrow={privacy.eyebrow} title={privacy.title} />

        <dl className="space-y-8">
          {privacy.points.map((point, i) => (
            <Reveal key={point.title} delay={i * 0.06}>
              <dt className="font-[family-name:var(--font-rounded)] text-lg font-semibold">
                {point.title}
              </dt>
              <dd className="mt-2 leading-relaxed text-ink-2 text-pretty">
                {point.body}
              </dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </Section>
  );
}
