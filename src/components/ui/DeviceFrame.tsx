import Image from "next/image";
import { SHOT_HEIGHT, SHOT_WIDTH } from "@/screenshots";

/**
 * iPhone bezel around a real screenshot. Renders nothing when `src` is null —
 * see screenshots.ts for why that matters.
 */
export function DeviceFrame({
  src,
  alt,
  priority = false,
  className = "",
}: {
  src: string | null;
  alt: string;
  priority?: boolean;
  className?: string;
}) {
  if (!src) return null;

  return (
    <div
      className={`relative rounded-[44px] border border-white/12 bg-[#1a1a1d] p-2.5 shadow-[0_40px_120px_-30px_rgba(0,0,0,0.9)] ${className}`}
    >
      <div className="relative overflow-hidden rounded-[34px] bg-black">
        <Image
          src={src}
          alt={alt}
          width={SHOT_WIDTH}
          height={SHOT_HEIGHT}
          priority={priority}
          sizes="(max-width: 640px) 70vw, 320px"
          className="block h-auto w-full"
        />
        {/* Dynamic Island */}
        <div
          aria-hidden
          className="absolute top-2.5 left-1/2 h-[22px] w-[86px] -translate-x-1/2 rounded-full bg-black"
        />
      </div>
    </div>
  );
}
