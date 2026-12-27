import { loop } from "@/content";
import { DeviceFrame } from "./ui/DeviceFrame";
import { Section, SectionHeader } from "./ui/Section";

export function HowItWorks() {
  return (
    <Section id="how-it-works" className="bg-surface">
      <div className="grid items-center gap-14 lg:grid-cols-[1fr_340px] lg:gap-24">
        <div>
          <SectionHeader title={loop.title} intro={loop.intro} />
          <ol className="mt-12 space-y-9">
            {loop.steps.map((step, i) => (
              <li key={step.title} className="grid grid-cols-[2.25rem_1fr] gap-x-4">
                <span
                  aria-hidden
                  className="text-2xl leading-8 font-bold text-accent-text tabular-nums"
                >
                  {i + 1}
                </span>
                <div>
                  <h3 className="text-xl leading-8 font-bold tracking-tight">
                    {step.title}
                  </h3>
                  <p className="mt-1.5 max-w-xl leading-relaxed text-ink-2 text-pretty">
                    {step.body}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <DeviceFrame
          shot={loop.shot.name}
          alt={loop.shot.alt}
          className="mx-auto w-[264px] sm:w-[300px] lg:w-full"
        />
      </div>
    </Section>
  );
}
