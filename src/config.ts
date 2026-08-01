/**
 * Every value that changes between now and launch lives here.
 *
 * `appStoreUrl` is the launch switch. While it is null, every App Store badge
 * renders disabled as "Coming to the App Store" — no dead links, no claiming
 * availability that doesn't exist. Setting the URL activates all of them.
 */
export const config = {
  appName: "FormCheckMate",

  appStoreUrl: null as string | null,

  // Placeholder until the domain is bought. Used for metadataBase and OG images.
  siteUrl: "https://formcheckmate.app",

  supportEmail: "support@formcheckmate.app",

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
