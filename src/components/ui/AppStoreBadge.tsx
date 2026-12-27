import { config } from "@/config";

/**
 * The one place that decides whether the app is downloadable.
 *
 * While `config.appStoreUrl` is null this is plain text, "Coming to the App
 * Store": not a link, and not styled like a button, so nobody taps it and
 * waits. Setting the URL turns every one on the site into a real link at once.
 *
 * Apple's badge artwork and logo may not be redrawn: to show the badge, add
 * Apple's official file and use it here.
 *
 * `nav` is the short variant for the 64px header.
 */
export function AppStoreBadge({ size = "md" }: { size?: "md" | "nav" }) {
  const nav = size === "nav";

  if (config.appStoreUrl === null) {
    return (
      <span className={`font-semibold whitespace-nowrap ${nav ? "text-[15px] text-ink-2" : ""}`}>
        {nav ? "Coming soon" : "Coming to the App Store"}
      </span>
    );
  }

  return (
    <a href={config.appStoreUrl} className={nav ? "button button-small" : "button"}>
      {nav ? "Get the app" : "Get it on the App Store"}
    </a>
  );
}
