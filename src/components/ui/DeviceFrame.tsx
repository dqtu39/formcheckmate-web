import Image from "next/image";
import { SHOT_HEIGHT, SHOT_WIDTH, type Shot, shotSrc } from "@/screenshots";

/** iPhone bezel around a real screenshot, in the visitor's light or dark mode. */
export function DeviceFrame({
  shot,
  alt,
  note,
  className = "",
}: {
  shot: Shot;
  alt: string;
  /** Shown under the phone, for screens that hold sample numbers. */
  note?: string;
  className?: string;
}) {
  return (
    <figure className={className}>
    <div className="relative rounded-[46px] bg-[#1a1a1d] p-2.5 ring-1 ring-line-strong">
      <div className="relative overflow-hidden rounded-[36px]">
        {(["light", "dark"] as const).map((mode) => (
          <Image
            key={mode}
            src={shotSrc(shot, mode)}
            alt={alt}
            width={SHOT_WIDTH}
            height={SHOT_HEIGHT}
            sizes="340px"
            className={`h-auto w-full ${mode === "light" ? "block dark:hidden" : "hidden dark:block"}`}
          />
        ))}
        {/* Dynamic Island */}
        <div
          aria-hidden
          className="absolute top-2.5 left-1/2 h-[22px] w-[86px] -translate-x-1/2 rounded-full bg-black"
        />
      </div>
    </div>
      {note && (
        <figcaption className="mt-4 text-center text-sm text-ink-3">{note}</figcaption>
      )}
    </figure>
  );
}
