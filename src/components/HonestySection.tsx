import { honesty } from "@/content";
import { DeviceFrame } from "./ui/DeviceFrame";
import { Section, SectionHeader } from "./ui/Section";

export function HonestySection() {
  return (
    <Section>
      <div className="grid items-center gap-14 lg:grid-cols-[1fr_340px] lg:gap-24">
        <div>
          <SectionHeader title={honesty.title} intro={honesty.intro} />
          <Points points={honesty.points} stacked />
        </div>
        <DeviceFrame
          shot={honesty.shot.name}
          alt={honesty.shot.alt}
          className="mx-auto w-[264px] sm:w-[300px] lg:w-full"
        />
      </div>
    </Section>
  );
}

export function Points({
  points,
  stacked = false,
}: {
  points: { title: string; body: string }[];
  stacked?: boolean;
}) {
  return (
    <ul
      className={
        stacked ? "mt-10 max-w-xl space-y-7" : "mt-12 grid gap-9 md:grid-cols-3 md:gap-10"
      }
    >
      {points.map((point) => (
        <li key={point.title}>
          <h3 className="text-lg font-bold tracking-tight">{point.title}</h3>
          <p className="mt-2 leading-relaxed text-ink-2 text-pretty">{point.body}</p>
        </li>
      ))}
    </ul>
  );
}
