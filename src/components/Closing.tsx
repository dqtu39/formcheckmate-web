import { closing } from "@/content";
import { AppStoreBadge } from "./ui/AppStoreBadge";
import { DeviceFrame } from "./ui/DeviceFrame";

/** The last word: when to expect the app, beside its real first screen. */
export function Closing() {
  return (
    <section className="overflow-hidden bg-surface px-5 sm:px-8">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-10 pt-16 sm:pt-20 md:grid-cols-[1fr_300px] md:gap-20 md:pt-0">
        <div className="md:py-24">
          <h2 className="text-4xl leading-[1.05] font-extrabold tracking-[-0.03em] text-balance sm:text-5xl">
            {closing.title}
          </h2>
          <p className="mt-5 max-w-lg text-lg leading-relaxed text-ink-2 text-pretty">
            {closing.body}
          </p>
          <div className="mt-7">
            <AppStoreBadge />
          </div>
        </div>
        <div className="mx-auto h-[340px] w-[264px] md:h-[440px] md:w-full md:self-end md:pt-10">
          <DeviceFrame shot={closing.shot.name} alt={closing.shot.alt} />
        </div>
      </div>
    </section>
  );
}
