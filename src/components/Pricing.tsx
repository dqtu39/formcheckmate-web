import { config } from "@/config";
import { pricing } from "@/content";
import { AppStoreBadge } from "./ui/AppStoreBadge";
import { Reveal } from "./ui/Reveal";
import { Section, SectionHeader } from "./ui/Section";

export function Pricing() {
  const { annual, annualPeriod, annualTrialDays, weekly, weeklyPeriod } =
    config.pricing;

  return (
    <Section id="pricing" className="border-t border-line">
      <SectionHeader
        eyebrow={pricing.eyebrow}
        title={pricing.title}
        align="center"
      />

      <div className="mx-auto mt-14 grid max-w-4xl gap-6 md:grid-cols-2">
        {/* Free */}
        <Reveal>
          <div className="flex h-full flex-col rounded-[var(--radius-lg)] border border-line bg-surface p-8">
            <h3 className="font-[family-name:var(--font-rounded)] text-xl font-semibold">
              {pricing.free.name}
            </h3>
            <p className="mt-4 font-[family-name:var(--font-mono)] text-4xl font-bold">
              {pricing.free.price}
            </p>
            <ul className="mt-8 space-y-3">
              {pricing.free.features.map((f) => (
                <Feature key={f} label={f} />
              ))}
            </ul>
          </div>
        </Reveal>

        {/* Pro */}
        <Reveal delay={0.08}>
          <div className="relative flex h-full flex-col rounded-[var(--radius-lg)] border border-accent/40 bg-surface p-8">
            <span className="absolute -top-3 left-8 rounded-[var(--radius-sm)] bg-accent px-3 py-1 text-xs font-semibold text-white">
              {pricing.pro.badge}
            </span>

            <h3 className="font-[family-name:var(--font-rounded)] text-xl font-semibold">
              {pricing.pro.name}
            </h3>

            <p className="mt-4 flex items-baseline gap-2">
              <span className="font-[family-name:var(--font-mono)] text-4xl font-bold">
                {annual}
              </span>
              <span className="text-ink-2">/ {annualPeriod}</span>
            </p>
            <p className="mt-2 text-sm text-accent">
              {annualTrialDays}-day free trial
            </p>
            <p className="mt-1 text-sm text-ink-3">
              or {weekly} / {weeklyPeriod}
            </p>

            <ul className="mt-8 space-y-3">
              {pricing.pro.features.map((f) => (
                <Feature key={f} label={f} accent />
              ))}
            </ul>
          </div>
        </Reveal>
      </div>

      <div className="mx-auto mt-10 flex max-w-4xl flex-col items-center gap-6">
        <AppStoreBadge />
        <p className="max-w-2xl text-center text-xs leading-relaxed text-ink-3">
          {pricing.disclosure}
        </p>
      </div>
    </Section>
  );
}

function Feature({ label, accent = false }: { label: string; accent?: boolean }) {
  return (
    <li className="flex items-start gap-3">
      <svg
        viewBox="0 0 24 24"
        aria-hidden
        className={`mt-0.5 h-5 w-5 shrink-0 ${accent ? "text-accent" : "text-ink-3"}`}
        fill="none"
        stroke="currentColor"
        strokeWidth={2.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M4 12.5 9.5 18 20 6.5" />
      </svg>
      <span className="text-ink-2">{label}</span>
    </li>
  );
}
