import Link from "next/link";
import { config } from "@/config";
import { footer } from "@/content";
import { Wordmark } from "./ui/Wordmark";

export function Footer() {
  return (
    <footer className="border-t border-line px-5 py-14 sm:px-8">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <Wordmark />
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-ink-3">
            {footer.tagline}
          </p>
        </div>

        <nav aria-label="Footer" className="flex flex-col gap-3 text-sm">
          <Link href="/privacy" className="text-ink-2 transition-colors hover:text-ink">
            Privacy Policy
          </Link>
          <Link href="/terms" className="text-ink-2 transition-colors hover:text-ink">
            Terms of Service
          </Link>
          {config.supportEmail && (
            <a
              href={`mailto:${config.supportEmail}`}
              className="text-ink-2 transition-colors hover:text-ink"
            >
              {config.supportEmail}
            </a>
          )}
        </nav>
      </div>

      <div className="mx-auto mt-12 w-full max-w-6xl border-t border-line pt-6">
        <p className="text-xs text-ink-3">
          © {new Date().getFullYear()} {config.appName}. Not medical advice.
          Automated technique feedback for information only.
        </p>
      </div>
    </footer>
  );
}
