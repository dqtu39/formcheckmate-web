import Image from "next/image";
import { lifts } from "@/content";
import { Section, SectionHeader } from "./ui/Section";

type Lift = { file: string; name: string; checks: string };

/** The app's own 3D figures, with the working muscles in coral. */
function Figure({ lift, sizes, className }: { lift: Lift; sizes: string; className: string }) {
  return (
    <Image
      src={`/figures/lifts/${lift.file}.webp`}
      alt=""
      width={800}
      height={800}
      sizes={sizes}
      className={className}
    />
  );
}

export function Lifts() {
  return (
    <Section id="what-it-checks">
      <SectionHeader title={lifts.title} intro={lifts.intro} />

      <ul className="mt-12 grid gap-4 md:grid-cols-3 md:gap-6">
        {lifts.main.map((lift) => (
          <li
            key={lift.file}
            className="grid grid-cols-[132px_1fr] items-center gap-x-5 rounded-[var(--radius-lg)] bg-surface p-4 md:block md:p-6"
          >
            <Figure
              lift={lift}
              sizes="(min-width: 768px) 320px, 132px"
              className="mx-auto h-auto w-full max-w-[320px]"
            />
            <div className="md:mt-4">
              <h3 className="text-xl font-bold tracking-tight md:text-2xl">{lift.name}</h3>
              <p className="mt-1 text-ink-2 text-pretty">{lift.checks}</p>
            </div>
          </li>
        ))}
      </ul>

      <h3 className="mt-14 text-2xl font-bold tracking-tight">{lifts.earlyTitle}</h3>
      <p className="mt-2 max-w-2xl leading-relaxed text-ink-2 text-pretty">
        {lifts.earlyNote}
      </p>
      <ul className="mt-8 grid grid-cols-2 gap-x-5 gap-y-9 sm:grid-cols-3 lg:grid-cols-5">
        {lifts.early.map((lift) => (
          <li key={lift.file}>
            <Figure lift={lift} sizes="200px" className="h-auto w-full max-w-[200px]" />
            <h4 className="mt-3 font-bold">{lift.name}</h4>
            <p className="mt-0.5 text-[15px] leading-snug text-ink-2 text-pretty">
              {lift.checks}
            </p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
