import Link from "next/link";
import { config } from "@/config";
import { Logo } from "./Logo";

export function Wordmark({ href = "/" }: { href?: string }) {
  return (
    <Link href={href} className="inline-flex items-center gap-2.5">
      <Logo plate={false} className="h-[26px] w-auto text-ink" />
      <span className="font-[family-name:var(--font-rounded)] text-lg font-bold tracking-tight">
        {config.appName}
      </span>
    </Link>
  );
}
