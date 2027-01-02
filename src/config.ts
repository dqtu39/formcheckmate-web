/**
 * Every value that changes between now and launch lives here.
 *
 * `appStoreUrl` is the launch switch. While it is null, every App Store
 * spot on the site is plain text, "Coming to the App Store": no dead links, no
 * claiming availability that doesn't exist. Setting the URL makes them all links.
 */
/**
 * Where this build is actually served from. Canonical URLs, the sitemap,
 * robots.txt and the absolute OG image URL are all built from it, so a wrong
 * value silently breaks link previews rather than failing the build.
 *
 *  - NEXT_PUBLIC_SITE_URL wins, for trying another address.
 *  - On Vercel it is the live domain. Vercel's own production address isn't
 *    used: it put formcheckmate-web.vercel.app in the sitemap and link
 *    previews while the site was already served from the domain below.
 *  - Otherwise localhost, for `next build` on a dev machine.
 */
function resolveSiteUrl(): string {
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL;
  if (process.env.VERCEL) return "https://www.formcheckmate.com";
  return "http://localhost:3000";
}

export const config = {
  appName: "FormCheckMate",

  appStoreUrl: null as string | null,

  siteUrl: resolveSiteUrl(),

  /**
   * The only contact address on the site (footer, support and legal pages). Null until
   * there is a mailbox that receives mail: nothing is shown in its place.
   */
  supportEmail: null as string | null,

  pricing: {
    annual: "$79.99",
    annualPeriod: "year",
    annualTrialDays: 3,
    monthly: "$12.99",
    monthlyPeriod: "month",
    weekly: "$6.99",
    weeklyPeriod: "week",
    freeAnalysesPerWeek: 3,
    freeHistoryDays: 7,
  },
} as const;
