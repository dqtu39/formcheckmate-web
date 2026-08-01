import Link from "next/link";
import { config } from "@/config";

export function Wordmark({ href = "/" }: { href?: string }) {
  return (
    <Link href={href} className="inline-flex items-center gap-2.5">
      <span
        aria-hidden
        className="grid h-8 w-8 place-items-center rounded-[10px] bg-accent"
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="#fff" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 12.5 9.5 18 20 6.5" />
        </svg>
      </span>
      <span className="font-[family-name:var(--font-rounded)] text-lg font-bold tracking-tight">
        {config.appName}
      </span>
    </Link>
  );
}
