"use client";

import { useEffect, useRef, useState } from "react";
import { depthCheck } from "@/content";
import { FIGURE, LAST_FRAME, REST_FRAME, frameSrc, squatFrame } from "@/lib/squat";
import { VerdictMark } from "./ui/VerdictMark";

/** Room either side of the figure, so the knee line runs past it. */
const SIDE = 430;
const STAGE = FIGURE.width + SIDE * 2;
const left = (x: number) => `${((x + SIDE) / STAGE) * 100}%`;
const top = (y: number) => `${(y / FIGURE.height) * 100}%`;

/**
 * The site's one interactive piece: lower the 3D figure and watch the answer
 * change where the hip crosses knee level. It does one rep when the pictures
 * are ready, unless the visitor prefers reduced motion or has already taken
 * hold of it.
 *
 * The resting picture is plain HTML, so it shows without scripts. Once every
 * frame is decoded a canvas takes over, which can't flicker between pictures.
 */
export function DepthCheck() {
  const [frame, setFrame] = useState(REST_FRAME);
  const [pictures, setPictures] = useState<HTMLImageElement[] | null>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const animation = useRef(0);
  const touched = useRef(false);

  useEffect(() => {
    let current = true;
    const loading = Array.from({ length: LAST_FRAME + 1 }, async (_, i) => {
      const image = new Image();
      image.src = frameSrc(i);
      await image.decode();
      return image;
    });
    Promise.all(loading).then(
      (images) => {
        if (!current) return;
        setPictures(images);
        if (touched.current) return;
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

        // One rep: up from the bottom, then back down.
        let start = 0;
        const step = (now: number) => {
          start ||= now;
          const t = Math.min(1, (now - start) / 2400);
          setFrame(Math.round((REST_FRAME * (1 + Math.cos(t * 2 * Math.PI))) / 2));
          if (t < 1) animation.current = requestAnimationFrame(step);
        };
        animation.current = requestAnimationFrame(step);
      },
      () => {}, // A picture failed to load: the slider still gives its answers.
    );
    return () => {
      current = false;
      cancelAnimationFrame(animation.current);
    };
  }, []);

  useEffect(() => {
    const context = canvas.current?.getContext("2d");
    if (!context || !pictures) return;
    const picture = pictures[frame];
    context.clearRect(0, 0, context.canvas.width, context.canvas.height);
    context.drawImage(picture, 0, 0, context.canvas.width, context.canvas.height);
  }, [frame, pictures]);

  const takeHold = () => {
    touched.current = true;
    cancelAnimationFrame(animation.current);
  };

  const { hip, knee, verdict } = squatFrame(frame);
  const answer = depthCheck.answers[verdict];
  const tone = `var(--color-${verdict})`;
  const figure = { left: left(0), width: `${(FIGURE.width / STAGE) * 100}%` };

  return (
    <figure className="rounded-[var(--radius-xl)] bg-surface p-5 sm:p-7 max-lg:max-w-[30rem]">
      <div
        aria-hidden
        className="relative w-full"
        style={{ aspectRatio: `${STAGE} / ${FIGURE.height}` }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- one of 33 frames, already sized */}
        <img
          src={frameSrc(REST_FRAME)}
          alt=""
          width={528}
          height={920}
          fetchPriority="high"
          className={`absolute top-0 h-full ${pictures ? "invisible" : ""}`}
          style={figure}
        />
        <canvas
          ref={canvas}
          width={528}
          height={920}
          className="absolute top-0 h-full"
          style={figure}
        />

        {/* Knee level, and how far the hip is from it */}
        <svg
          viewBox={`${-SIDE} 0 ${STAGE} ${FIGURE.height}`}
          className="absolute inset-0 h-full w-full"
          fill="none"
          strokeLinecap="round"
        >
          <path
            d={`M${-SIDE + 10} ${knee.y}H${STAGE - SIDE - 10}`}
            stroke="var(--color-ink)"
            strokeWidth="9"
            strokeDasharray="1 30"
          />
          <path d={`M${hip.x} ${hip.y}V${knee.y}`} stroke={tone} strokeWidth="18" />
          <circle
            cx={hip.x}
            cy={hip.y}
            r="34"
            fill="var(--color-surface)"
            stroke={tone}
            strokeWidth="20"
          />
        </svg>

        <span
          className="absolute right-0 -translate-y-full pb-1 text-[15px] font-semibold text-ink-2"
          style={{ top: top(knee.y) }}
        >
          {depthCheck.kneeLabel}
        </span>
        <span
          className="absolute -translate-x-full -translate-y-1/2 pr-5 text-[15px] font-semibold text-ink-2"
          style={{
            left: left(hip.x - 40),
            // Stay on the hip's side of the line, so the line never crosses the word.
            top: top(hip.y > knee.y + 10 ? hip.y + 24 : hip.y - 60),
          }}
        >
          {depthCheck.hipLabel}
        </span>
      </div>

      <div className="mt-5 flex items-start gap-3.5">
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
        max={LAST_FRAME}
        value={frame}
        aria-valuetext={`${answer.name}. ${answer.reason}`}
        onPointerDown={takeHold}
        onChange={(e) => {
          takeHold();
          setFrame(Number(e.target.value));
        }}
        className="depth-slider"
      />
      <figcaption className="text-sm text-ink-3">{depthCheck.note}</figcaption>
    </figure>
  );
}
