import { config } from "@/config";
import { pricing } from "@/content";
import { Section, SectionHeader } from "./ui/Section";

export function Pricing() {
  const { annual, annualPeriod, annualTrialDays, weekly, weeklyPeriod } =
    config.pricing;

  return (
    <Section id="pricing" className="border-t border-line">
      <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <SectionHeader title={pricing.title} intro={pricing.intro} />

        <div>
          <table className="w-full table-fixed border-collapse text-left">
            <caption className="sr-only">What Free and Pro include</caption>
            <thead>
              <tr className="align-top">
                <td className="w-[34%] pb-6" />
                <th scope="col" className="pr-3 pb-6 font-normal">
                  <span className="block text-xl font-bold">Free</span>
                  <span className="mt-1 block text-ink-2">$0</span>
                </th>
                <th scope="col" className="pb-6 font-normal">
                  <span className="block text-xl font-bold">Pro</span>
                  <span className="mt-1 block text-ink-2">
                    {annual} a {annualPeriod}
                    <br />
                    after {annualTrialDays} free days
                  </span>
                  <span className="mt-1 block text-ink-2">
                    or {weekly} a {weeklyPeriod}
                  </span>
                </th>
              </tr>
            </thead>
            <tbody>
              {pricing.rows.map((row) => (
                <tr key={row.label} className="border-t border-line align-top">
                  <th scope="row" className="py-4 pr-3 font-normal text-ink-2">
                    {row.label}
                  </th>
                  <td className="py-4 pr-3 font-semibold">{row.free}</td>
                  <td className="py-4 font-semibold">{row.pro}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-6 text-sm leading-relaxed text-ink-3 text-pretty">
            {pricing.disclosure}
          </p>
        </div>
      </div>
    </Section>
  );
}
