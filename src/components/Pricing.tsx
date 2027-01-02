import { config } from "@/config";
import { pricing } from "@/content";
import { Section, SectionHeader } from "./ui/Section";

export function Pricing() {
  const p = config.pricing;
  const plans = [
    {
      name: pricing.plans.annual,
      price: p.annual,
      period: p.annualPeriod,
      note: `${p.annualTrialDays} days free first`,
    },
    {
      name: pricing.plans.monthly,
      price: p.monthly,
      period: p.monthlyPeriod,
      note: pricing.noTrial,
    },
    {
      name: pricing.plans.weekly,
      price: p.weekly,
      period: p.weeklyPeriod,
      note: pricing.noTrial,
    },
  ];

  return (
    <Section id="pricing" className="border-t border-line">
      <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <SectionHeader title={pricing.title} intro={pricing.intro} />

        <div>
          <table className="w-full table-fixed border-collapse text-left">
            <caption className="sr-only">What Free and Pro include</caption>
            <thead>
              <tr>
                <td className="w-[40%] pb-4" />
                <th scope="col" className="pr-3 pb-4 text-xl font-bold">
                  Free
                </th>
                <th scope="col" className="pb-4 text-xl font-bold">
                  Pro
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

          <h3 className="mt-10 text-xl font-bold tracking-tight">Pro, three ways to pay</h3>
          <ul className="mt-4 grid gap-3 sm:grid-cols-3">
            {plans.map((plan) => (
              <li
                key={plan.name}
                className="grid grid-cols-[1fr_auto] items-baseline gap-x-4 rounded-[var(--radius-md)] bg-surface p-4 sm:block sm:p-5"
              >
                <p className="font-semibold">{plan.name}</p>
                <p className="text-right sm:mt-3 sm:text-left">
                  <span className="text-2xl font-bold tracking-tight">{plan.price}</span>{" "}
                  <span className="whitespace-nowrap text-ink-2">a {plan.period}</span>
                </p>
                <p className="text-[15px] text-ink-2 max-sm:col-span-2 sm:mt-1">{plan.note}</p>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm leading-relaxed text-ink-3 text-pretty">
            {pricing.disclosure}
          </p>
        </div>
      </div>
    </Section>
  );
}
