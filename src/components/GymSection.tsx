import { gym } from "@/content";
import { DeviceFrame } from "./ui/DeviceFrame";
import { Section, SectionHeader } from "./ui/Section";

export function GymSection() {
  return (
    <Section className="bg-surface">
      <div className="grid items-center gap-14 lg:grid-cols-[340px_1fr] lg:gap-24">
        <DeviceFrame
          shot={gym.shot.name}
          alt={gym.shot.alt}
          note={gym.shot.note}
          className="mx-auto w-[264px] sm:w-[300px] lg:w-full"
        />
        <div className="max-lg:order-first">
          <SectionHeader title={gym.title} intro={gym.intro} />
          <dl className="mt-10 divide-y divide-line border-y border-line">
            {gym.points.map((point) => (
              <div key={point.title} className="py-4 sm:grid sm:grid-cols-[13rem_1fr] sm:gap-6">
                <dt className="font-bold">{point.title}</dt>
                <dd className="text-ink-2 text-pretty">{point.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </Section>
  );
}
