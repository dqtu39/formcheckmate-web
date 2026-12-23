import { config } from "@/config";

/**
 * The one place that decides whether the app is downloadable.
 *
 * While `config.appStoreUrl` is null this renders as a non-interactive
 * "Coming to the App Store" chip. It never links anywhere, and it never claims
 * the app is available. Setting the URL turns every one on the site into a
 * real link at once.
 *
 * It is deliberately plain text. Apple's badge artwork and logo may not be
 * redrawn: to show the badge, add Apple's official file and use it here.
 */
/**
 * `nav` is the short variant, sized for the 64px header.
 */
export function AppStoreBadge({ size = "md" }: { size?: "md" | "nav" }) {
  const available = config.appStoreUrl !== null;

  const label =
    size === "nav"
      ? available
        ? "Get the app"
        : "Coming soon"
      : available
        ? "Get it on the App Store"
        : "Coming to the App Store";

  const base = `inline-flex items-center rounded-[var(--radius-md)] font-semibold whitespace-nowrap ${
    size === "nav" ? "px-3.5 py-2 text-sm" : "px-5 py-3.5 text-base"
  }`;

  if (!available) {
    return (
      <span
        className={`${base} cursor-default border border-line bg-surface text-ink-2`}
      >
        {label}
      </span>
    );
  }

  return (
    <a
      href={config.appStoreUrl!}
      className={`${base} bg-ink text-bg transition-transform hover:scale-[1.02] active:scale-[0.98]`}
    >
      {label}
    </a>
  );
}
