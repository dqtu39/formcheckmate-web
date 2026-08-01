import { lifts } from "@/content";
import { Reveal } from "./ui/Reveal";
import { Section, SectionHeader } from "./ui/Section";

const toneColor = {
  green: "var(--color-score-green)",
  yellow: "var(--color-score-yellow)",
  orange: "var(--color-score-orange)",
} as const;

export function LiftRules() {
  return (
    <Section id="what-it-checks" className="border-t border-line">
      <SectionHeader eyebrow={lifts.eyebrow} title={lifts.title} intro={lifts.intro} />

      <div className="mt-14 grid gap-6 md:grid-cols-3">
        {lifts.groups.map((group, i) => (
          <Reveal key={group.lift} delay={i * 0.08}>
            <div className="h-full rounded-[var(--radius-lg)] border border-line bg-surface p-6">
              <div className="flex items-center gap-3">
                <span
                  aria-hidden
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ background: toneColor[group.tone] }}
                />
                <h3 className="font-[family-name:var(--font-rounded)] text-xl font-semibold">
                  {group.lift}
                </h3>
              </div>

              <p className="mt-1 font-[family-name:var(--font-mono)] text-xs text-ink-3">
                {group.checks.length} checks
              </p>

              <ul className="mt-6 space-y-4">
                {group.checks.map((check) => (
                  <li key={check.name} className="border-l-2 border-line pl-4">
                    <p className="font-semibold">{check.name}</p>
                    <p className="mt-0.5 text-sm leading-relaxed text-ink-2">
                      {check.desc}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
