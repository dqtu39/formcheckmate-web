"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { loop } from "@/content";
import { shot } from "@/screenshots";
import { DeviceFrame } from "./ui/DeviceFrame";
import { Section, SectionHeader } from "./ui/Section";

export function LoopSection() {
  const [active, setActive] = useState(0);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);
  const reduced = useReducedMotion();

  // Drive the sticky device from whichever step is nearest the viewport middle.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (!visible) return;
        const index = stepRefs.current.indexOf(visible.target as HTMLDivElement);
        if (index >= 0) setActive(index);
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: [0, 0.5, 1] },
    );

    stepRefs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const activeShot = shot(loop.steps[active].shot);
  // Only some steps have a real capture. Keep the column mounted so the grid
  // doesn't reflow as you scroll past a step that has none — the device just
  // fades out and the space stays reserved.
  const anyShot = loop.steps.some((s) => shot(s.shot));

  return (
    <Section id="how-it-works">
      <SectionHeader eyebrow={loop.eyebrow} title={loop.title} intro={loop.intro} />

      <div className="mt-16 grid gap-12 lg:grid-cols-[1fr_360px] lg:gap-20">
        {/* Steps */}
        <ol className="space-y-4">
          {loop.steps.map((step, i) => {
            const stepShot = shot(step.shot);
            const isActive = i === active;

            return (
              <li key={step.n}>
                <div
                  ref={(el) => {
                    stepRefs.current[i] = el;
                  }}
                  className={`rounded-[var(--radius-lg)] border p-6 transition-colors duration-300 sm:p-8 ${
                    isActive
                      ? "border-accent/40 bg-surface"
                      : "border-line bg-surface/40"
                  }`}
                >
                  <div className="flex items-baseline gap-4">
                    <span
                      className={`font-[family-name:var(--font-mono)] text-sm transition-colors ${
                        isActive ? "text-accent" : "text-ink-3"
                      }`}
                    >
                      {step.n}
                    </span>
                    <h3 className="font-[family-name:var(--font-rounded)] text-xl font-semibold sm:text-2xl">
                      {step.title}
                    </h3>
                  </div>
                  <p className="mt-3 leading-relaxed text-ink-2 text-pretty">
                    {step.body}
                  </p>

                  {/* On narrow screens each step carries its own screenshot,
                      since there's no room for a sticky column. */}
                  {stepShot && (
                    <DeviceFrame
                      src={stepShot}
                      alt={step.alt}
                      className="mt-6 w-[210px] lg:hidden"
                    />
                  )}
                </div>
              </li>
            );
          })}
        </ol>

        {/* Sticky device — desktop only */}
        {anyShot && (
          <div className="hidden lg:block">
            <div className="sticky top-28">
              <AnimatePresence mode="wait">
                {activeShot && (
                  <motion.div
                    key={activeShot}
                    initial={reduced ? { opacity: 0 } : { opacity: 0, y: 12 }}
                    animate={reduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
                    exit={reduced ? { opacity: 0 } : { opacity: 0, y: -12 }}
                    transition={
                      reduced
                        ? { duration: 0.15 }
                        : { type: "spring", stiffness: 300, damping: 30 }
                    }
                  >
                    <DeviceFrame
                      src={activeShot}
                      alt={loop.steps[active].alt}
                      className="w-full"
                    />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        )}
      </div>
    </Section>
  );
}
