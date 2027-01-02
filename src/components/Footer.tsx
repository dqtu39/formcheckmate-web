import Link from "next/link";
import { config } from "@/config";
import { footer } from "@/content";
import { Wordmark } from "./ui/Wordmark";

export function Footer() {
  return (
    <footer className="border-t border-line px-5 py-10 sm:px-8">
      <div className="mx-auto w-full max-w-6xl">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <Wordmark />
          <nav aria-label="Footer" className="flex flex-wrap gap-x-7">
            <Link href="/privacy" className="link">
              Privacy Policy
            </Link>
            <Link href="/terms" className="link">
              Terms of Service
            </Link>
            <Link href="/support" className="link">
              Support
            </Link>
            {config.supportEmail && (
              <a href={`mailto:${config.supportEmail}`} className="link">
                {config.supportEmail}
              </a>
            )}
          </nav>
        </div>
        <p className="mt-6 text-sm leading-relaxed text-ink-3">
          © {new Date().getFullYear()} {config.appName}. {footer.disclaimer}
        </p>
      </div>
    </footer>
  );
}
