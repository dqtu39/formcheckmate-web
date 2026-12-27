"use client";

import { useEffect, useRef, useState } from "react";
import { depthCheck } from "@/content";
import { EXAMPLE_DEPTH, squatPose } from "@/lib/squat";
import { SquatFigure } from "./ui/SquatFigure";
import { VerdictMark } from "./ui/VerdictMark";

const REST = EXAMPLE_DEPTH.deep;

/**
 * The site's one interactive piece: lower the squat and watch the answer
 * change where the hip crosses the knee line. Plays one rep on load, unless
 * the visitor prefers reduced motion or has already taken hold of it.
 */
export function DepthCheck() {
  const [depth, setDepth] = useState(REST);
  const frame = useRef(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let start = 0;
    const step = (now: number) => {
      start ||= now;
      const t = Math.min(1, (now - start) / 1600);
      setDepth(Math.round(REST * (1 - Math.pow(1 - t, 3))));
      if (t < 1) frame.current = requestAnimationFrame(step);
    };
    frame.current = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame.current);
  }, []);

  const { verdict } = squatPose(depth);
  const answer = depthCheck.answers[verdict];

  return (
    <figure className="rounded-[var(--radius-xl)] bg-surface p-5 sm:p-7">
      <SquatFigure depth={depth} labels className="block h-auto w-full" />

      <div className="mt-4 flex items-start gap-3.5">
        <VerdictMark verdict={verdict} className="mt-0.5 h-8 w-8" />
        <div className="min-h-[5.25rem] sm:min-h-[4rem]">
          <p className="text-2xl leading-tight font-bold tracking-tight">
            {answer.name}
          </p>
          <p className="mt-1 text-ink-2">{answer.reason}</p>
        </div>
      </div>

      <label htmlFor="depth" className="mt-4 block font-semibold">
        {depthCheck.label}
      </label>
      <input
        id="depth"
        type="range"
        min={0}
        max={100}
        value={depth}
        aria-valuetext={`${answer.name}. ${answer.reason}`}
        onPointerDown={() => cancelAnimationFrame(frame.current)}
        onChange={(e) => {
          cancelAnimationFrame(frame.current);
          setDepth(Number(e.target.value));
        }}
        className="depth-slider"
      />
      <figcaption className="text-sm text-ink-3">{depthCheck.note}</figcaption>
    </figure>
  );
}
