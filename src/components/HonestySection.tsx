import { honesty } from "@/content";
import { Section, SectionHeader } from "./ui/Section";

export function HonestySection() {
  return (
    <Section>
      <SectionHeader title={honesty.title} intro={honesty.intro} />
      <Points points={honesty.points} />
    </Section>
  );
}

export function Points({ points }: { points: { title: string; body: string }[] }) {
  return (
    <ul className="mt-12 grid gap-9 md:grid-cols-3 md:gap-10">
      {points.map((point) => (
        <li key={point.title}>
          <h3 className="text-lg font-bold tracking-tight">{point.title}</h3>
          <p className="mt-2 leading-relaxed text-ink-2 text-pretty">{point.body}</p>
        </li>
      ))}
    </ul>
  );
}
