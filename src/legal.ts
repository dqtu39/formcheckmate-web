/**
 * ⚠️  UNREVIEWED DRAFT TEXT — DO NOT LINK FROM APP STORE CONNECT YET.
 *
 * Ported verbatim from the iOS app so the two can't drift:
 *   FormCheckMate/Features/Settings/SettingsView.swift:288 (privacy)
 *   FormCheckMate/Features/Settings/SettingsView.swift:305 (terms)
 *
 * Both are marked "DRAFT — for review before launch" in the app's source and
 * have not been reviewed by anyone qualified. These routes exist so the site
 * structure is ready (LAUNCH_PLAN task A3), NOT so the text can be published
 * as-is. Before entering these URLs into App Store Connect (tasks D3/D4):
 *
 *   1. Have the text reviewed.
 *   2. Update it here AND in SettingsView.swift.
 *   3. Delete the `isDraft` flag below so the draft banner stops rendering.
 */
export const LEGAL_IS_DRAFT = true;

export const privacyPolicy = {
  title: "Privacy Policy",
  sections: [
    {
      heading: "What FormCheckMate collects",
      body: "Your workout videos are recorded, analyzed, and stored entirely on your device. They are never uploaded. Structured analysis findings (exercise type, scores, detected form issues as text) are sent to our AI provider to generate coaching feedback. Your onboarding answers personalize that feedback. Anonymous usage analytics help us improve the app.",
    },
    {
      heading: "What we never collect",
      body: "Your videos, your name, your location, your health data.",
    },
    {
      heading: "Deleting your data",
      body: "Settings → Delete all sessions removes everything from your device immediately.",
    },
  ],
};

export const termsOfService = {
  title: "Terms of Service",
  sections: [
    {
      heading: "Not medical advice",
      body: "FormCheckMate provides automated exercise form analysis for informational purposes only. It is not medical advice, physical therapy, or a substitute for a qualified coach. Always use appropriate safety equipment and train within your limits.",
    },
    {
      heading: "Subscriptions",
      body: "Subscriptions renew automatically and can be managed or cancelled in your App Store account settings.",
    },
  ],
};
