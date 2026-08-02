import { hero, trustStrip } from "@/content";
import { shot } from "@/screenshots";
import { AppStoreBadge } from "./ui/AppStoreBadge";
import { DeviceFrame } from "./ui/DeviceFrame";
import { Reveal } from "./ui/Reveal";

// The results screen is the shot this section wants, but it needs a completed
// analysis to exist (see screenshots.ts). Until someone captures one on a real
// device, fall back to the home screen — also a real capture, never a mockup.
const heroShot = shot("results.png") ?? shot("home.png");
const heroAlt = shot("results.png")
  ? "FormCheckMate results screen showing a form score and the highest-priority fix"
  : "FormCheckMate home screen asking which lift you're filming, with squat, deadlift and bench press";

export function Hero() {

  return (
    <section className="relative overflow-hidden px-5 pt-32 pb-20 sm:px-8 sm:pt-40 sm:pb-28">
      {/* Accent glow behind the device */}
      <div
        aria-hidden
        className="pointer-events-none absolute top-[-10%] left-1/2 h-[560px] w-[560px] -translate-x-1/2 rounded-full opacity-40 blur-[120px] lg:left-[72%]"
        style={{ background: "var(--color-accent-glow)" }}
      />

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-16 lg:grid-cols-[1.1fr_0.9fr]">
        <Reveal>
          <h1 className="font-[family-name:var(--font-rounded)] text-5xl leading-[1.05] font-bold tracking-tight text-balance sm:text-6xl lg:text-7xl">
            {hero.headline[0]}
            <br />
            <span className="text-accent">{hero.headline[1]}</span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-2 text-pretty sm:text-xl">
            {hero.subhead}
          </p>

          {/* items-stretch, not items-center: the badge is a two-line lockup and
              the secondary CTA is one line, so centring them left the two
              sharing no edge. Stretching keeps them the same height even if the
              badge copy changes from "Coming to the" to "Download on the". */}
          <div className="mt-9 flex flex-wrap items-stretch gap-4">
            <AppStoreBadge />
            <a
              href="#how-it-works"
              className="inline-flex items-center rounded-[var(--radius-md)] border border-line px-5 py-3.5 text-base font-semibold transition-colors hover:border-accent hover:text-accent"
            >
              {hero.secondaryCta}
            </a>
          </div>

          <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-sm text-ink-3">
            {trustStrip.map((item) => (
              <li key={item} className="flex items-center gap-2">
                <span aria-hidden className="h-1 w-1 rounded-full bg-accent" />
                {item}
              </li>
            ))}
          </ul>
        </Reveal>

        {heroShot && (
          <Reveal delay={0.12} className="justify-self-center lg:justify-self-end">
            <DeviceFrame
              src={heroShot}
              alt={heroAlt}
              priority
              className="w-[260px] sm:w-[300px]"
            />
          </Reveal>
        )}
      </div>
    </section>
  );
}
