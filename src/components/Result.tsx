import { result } from "@/content";
import { DeviceFrame } from "./ui/DeviceFrame";
import { Section, SectionHeader } from "./ui/Section";
import { VerdictMark } from "./ui/VerdictMark";

export function Result() {
  return (
    <Section className="bg-surface">
      <div className="grid items-center gap-14 lg:grid-cols-[340px_1fr] lg:gap-24">
        <DeviceFrame
          shot={result.shot.name}
          alt={result.shot.alt}
          note={result.shot.note}
          className="mx-auto w-[264px] sm:w-[300px] lg:w-full"
        />
        <div className="max-lg:order-first">
          <SectionHeader title={result.title} intro={result.intro} />

          <h3 className="mt-11 text-xl font-bold tracking-tight">{result.repsTitle}</h3>
          <ul className="mt-5 space-y-5">
            {result.reps.map((rep) => (
              <li key={rep.verdict} className="grid grid-cols-[1.75rem_1fr] gap-x-4">
                <VerdictMark verdict={rep.verdict} />
                <div>
                  <p className="font-bold leading-7">{rep.name}</p>
                  <p className="leading-relaxed text-ink-2 text-pretty">{rep.desc}</p>
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-8 max-w-xl leading-relaxed text-ink-2 text-pretty">
            {result.replay}
          </p>
        </div>
      </div>
    </Section>
  );
}
