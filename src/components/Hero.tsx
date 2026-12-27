import { hero } from "@/content";
import { DepthCheck } from "./DepthCheck";
import { AppStoreBadge } from "./ui/AppStoreBadge";

export function Hero() {
  return (
    <section className="px-5 pt-24 pb-16 sm:px-8 sm:pt-32 sm:pb-24">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
        <div>
          <h1 className="text-[clamp(2.25rem,11vw,4.75rem)] leading-[1.02] font-extrabold tracking-[-0.035em] lg:text-[clamp(3rem,5.1vw,4.25rem)] lg:whitespace-nowrap">
            <span className="block">{hero.headline[0]}</span>
            <span className="block text-accent-text">{hero.headline[1]}</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-2 text-pretty sm:text-xl">
            {hero.subhead}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <a href="#how-it-works" className="button">
              {hero.cta}
            </a>
            <AppStoreBadge />
          </div>
        </div>

        <DepthCheck />
      </div>
    </section>
  );
}
