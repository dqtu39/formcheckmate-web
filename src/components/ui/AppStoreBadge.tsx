import { config } from "@/config";

/**
 * The one place that decides whether the app is downloadable.
 *
 * While `config.appStoreUrl` is null the badge renders as a non-interactive
 * "Coming to the App Store" chip. It never links anywhere, and it never claims
 * the app is available. Setting the URL turns every badge on the site into a
 * real link at once.
 */
/**
 * `nav` is a single-line variant. The stacked two-line badge is 58px tall,
 * which in a 64px header leaves under 3px of air above it and reads as though
 * it's falling off the top of the page.
 */
export function AppStoreBadge({ size = "md" }: { size?: "md" | "sm" | "nav" }) {
  const available = config.appStoreUrl !== null;
  // md was 71px tall, which is oversized for a hero CTA and towered over the
  // secondary button beside it. py-2.5 brings the lockup to ~56px.
  const padding =
    size === "nav" ? "px-3.5 py-2" : size === "sm" ? "px-4 py-2.5" : "px-5 py-2.5";

  const inner =
    size === "nav" ? (
      <>
        <AppleMark className="h-4 w-4" />
        <span className="text-sm font-semibold whitespace-nowrap">
          {available ? "App Store" : "Coming soon"}
        </span>
      </>
    ) : (
      <>
        <AppleMark className={size === "sm" ? "h-5 w-5" : "h-6 w-6"} />
        <span className="text-left leading-tight">
          <span className="block text-[10px] tracking-wide text-ink-2 uppercase">
            {available ? "Download on the" : "Coming to the"}
          </span>
          <span
            className={`block font-[family-name:var(--font-rounded)] font-semibold ${
              size === "sm" ? "text-base" : "text-lg"
            }`}
          >
            App Store
          </span>
        </span>
      </>
    );

  const base = `inline-flex items-center rounded-[var(--radius-md)] ${
    size === "nav" ? "gap-2" : "gap-3"
  } ${padding}`;

  if (!available) {
    return (
      <span
        className={`${base} cursor-default border border-line bg-surface text-ink-2`}
        aria-label="FormCheckMate is not yet available on the App Store"
      >
        {inner}
      </span>
    );
  }

  return (
    <a
      href={config.appStoreUrl!}
      className={`${base} bg-ink text-bg transition-transform hover:scale-[1.02] active:scale-[0.98]`}
    >
      {inner}
    </a>
  );
}

function AppleMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
      <path d="M16.36 12.72c-.02-2.3 1.88-3.4 1.96-3.46-1.07-1.56-2.73-1.78-3.32-1.8-1.42-.14-2.76.83-3.48.83-.72 0-1.82-.81-2.99-.79-1.54.02-2.96.89-3.75 2.26-1.6 2.78-.41 6.9 1.15 9.16.76 1.1 1.67 2.34 2.86 2.3 1.15-.05 1.58-.74 2.97-.74 1.39 0 1.78.74 2.99.72 1.23-.02 2.01-1.12 2.77-2.23.87-1.28 1.23-2.52 1.25-2.58-.03-.01-2.4-.92-2.42-3.67zM14.1 5.9c.63-.77 1.06-1.83.94-2.9-.91.04-2.01.61-2.67 1.37-.59.68-1.1 1.76-.96 2.8 1.01.08 2.05-.51 2.69-1.27z" />
    </svg>
  );
}
