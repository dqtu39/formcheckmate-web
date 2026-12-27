import { answers } from "@/content";
import { EXAMPLE_DEPTH } from "@/lib/squat";
import { Section, SectionHeader } from "./ui/Section";
import { SquatFigure } from "./ui/SquatFigure";
import { VerdictMark } from "./ui/VerdictMark";

export function Answers() {
  return (
    <Section id="what-it-checks">
      <SectionHeader title={answers.title} intro={answers.intro} />

      <ul className="mt-12 grid gap-6 md:grid-cols-3 md:gap-8">
        {answers.items.map((item) => (
          <li
            key={item.verdict}
            className="grid grid-cols-[128px_1fr] items-center gap-x-5 md:block"
          >
            <div className="rounded-[var(--radius-lg)] bg-surface p-2 md:p-4">
              <SquatFigure
                depth={EXAMPLE_DEPTH[item.verdict]}
                className="mx-auto block h-auto w-full max-w-[320px]"
              />
            </div>
            <div>
            <h3 className="flex items-center gap-2.5 text-xl font-bold tracking-tight md:mt-5">
              <VerdictMark verdict={item.verdict} className="h-6 w-6" />
              {item.name}
            </h3>
            <p className="mt-2 leading-relaxed text-ink-2 text-pretty">{item.desc}</p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
