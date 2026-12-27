import Link from "next/link";
import { config } from "@/config";
import { Logo } from "./Logo";

export function Wordmark() {
  return (
    <Link href="/" className="inline-flex min-h-11 items-center gap-2.5">
      <Logo className="h-[22px] w-auto text-ink sm:h-[26px]" />
      <span className="text-[17px] font-bold tracking-tight">
        {config.appName}
      </span>
    </Link>
  );
}
