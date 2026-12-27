import type { Verdict } from "@/lib/squat";

const shape: Record<Verdict, string> = {
  deep: "M7.2 12.4 10.6 15.8 16.8 8.8",
  close: "M9.4 9.6a2.6 2.6 0 1 1 3.9 2.3c-.9.5-1.3 1-1.3 1.9M12 16.9v.01",
  high: "M12 16.8V7.4M8.2 11.1 12 7.3l3.8 3.8",
};

/** The app's three marks. Always shown next to the answer in words. */
export function VerdictMark({
  verdict,
  className = "h-7 w-7",
}: {
  verdict: Verdict;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 24 24" className={`shrink-0 ${className}`} aria-hidden>
      <circle cx="12" cy="12" r="12" fill={`var(--color-${verdict})`} />
      <path
        d={shape[verdict]}
        fill="none"
        stroke="var(--color-on-verdict)"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
