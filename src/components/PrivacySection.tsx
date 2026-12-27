import Link from "next/link";
import { privacy } from "@/content";
import { Points } from "./HonestySection";
import { Section, SectionHeader } from "./ui/Section";

export function PrivacySection() {
  return (
    <Section className="border-t border-line">
      <SectionHeader title={privacy.title} />
      <Points points={privacy.points} />
      <Link href="/privacy" className="link mt-8">
        Read the privacy policy
      </Link>
    </Section>
  );
}
