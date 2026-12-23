/**
 * Every value that changes between now and launch lives here.
 *
 * `appStoreUrl` is the launch switch. While it is null, every App Store badge
 * renders disabled as "Coming to the App Store" — no dead links, no claiming
 * availability that doesn't exist. Setting the URL activates all of them.
 */
/**
 * Where this build is actually served from. Canonical URLs, the sitemap,
 * robots.txt and the absolute OG image URL are all built from it, so a wrong
 * value silently breaks link previews rather than failing the build.
 *
 * Resolved rather than hardcoded: pointing it at a domain that hasn't been
 * bought yet published a sitemap of URLs that didn't resolve and an OG image
 * every scraper 404'd on.
 *
 *  - NEXT_PUBLIC_SITE_URL wins, for when the custom domain is live.
 *  - Otherwise Vercel's own production domain for the project, which tracks
 *    the custom domain automatically once one is attached.
 *  - Otherwise localhost, for `next build` on a dev machine.
 */
function resolveSiteUrl(): string {
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL;
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  }
  return "http://localhost:3000";
}

export const config = {
  appName: "FormCheckMate",

  appStoreUrl: null as string | null,

  siteUrl: resolveSiteUrl(),

  /**
   * The only contact address on the site (footer and legal pages). Null until
   * there is a mailbox that receives mail: nothing is shown in its place.
   */
  supportEmail: null as string | null,

  pricing: {
    annual: "$79.99",
    annualPeriod: "year",
    annualTrialDays: 3,
    weekly: "$6.99",
    weeklyPeriod: "week",
    freeAnalysesPerWeek: 3,
    freeHistoryDays: 7,
  },
} as const;
