import Link from "next/link";
import { config } from "@/config";
import { Logo } from "./Logo";

/**
 * `collapse` drops the name below 360px, leaving the mark alone.
 *
 * Only the nav needs it: the name costs ~130px, which is more than a 320px
 * header has left once the App Store CTA is placed, and the badge overflowed
 * the right edge. The footer and legal pages have the width, so they keep the
 * full lockup. The mark carries its own aria-label either way, so collapsing
 * loses nothing for screen readers.
 */
export function Wordmark({
  href = "/",
  collapse = false,
}: {
  href?: string;
  collapse?: boolean;
}) {
  return (
    <Link href={href} className="inline-flex items-center gap-2.5">
      <Logo plate={false} className="h-[22px] w-auto text-ink sm:h-[26px]" />
      <span
        className={`font-[family-name:var(--font-rounded)] text-base font-bold tracking-tight sm:text-lg ${
          collapse ? "hidden min-[360px]:inline" : ""
        }`}
      >
        {config.appName}
      </span>
    </Link>
  );
}
