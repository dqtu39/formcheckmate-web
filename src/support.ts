/**
 * The support page: App Store Connect's Support URL points here.
 *
 * Apple expects a way to reach you on this page. Until `config.supportEmail`
 * is set it says that no address exists yet, so set it before submitting.
 */

import { config } from "@/config";
import type { LegalDoc } from "@/legal";

export const support: LegalDoc = {
  title: "Support",
  intro: "Help with filming, results, subscriptions and your account.",
  sections: [
    {
      heading: "Contact us",
      body: config.supportEmail
        ? [
            "Tell us which lift it was, your iPhone model and your iOS version. Please don’t send a video unless we ask for one.",
          ]
        : [
            "FormCheckMate isn’t on the App Store yet. A support email address will be published here before it is.",
          ],
      links: config.supportEmail
        ? [{ label: config.supportEmail, href: `mailto:${config.supportEmail}` }]
        : undefined,
    },
    {
      heading: "My set came back as “Not scored”",
      body: [
        "The app couldn’t see enough of the lift to judge it. The result says what was missing. It didn’t use up one of your free analyses.",
        "Most of the time, the fix is the camera: prop the phone directly side-on, about 8 feet (2.5 metres) away, at the height the app suggests. Keep your head, your feet and the whole plate in frame, with even light and nobody walking in front.",
      ],
    },
    {
      heading: "A rep or a finding is wrong",
      body: [
        "Open the set. If a counted rep wasn’t one, such as re-racking the bar, mark it “Not a rep”. If a finding is wrong, report it on the same screen.",
        "The feedback is automated and can be wrong. It isn’t medical advice. If something hurts, stop and see a doctor.",
      ],
    },
    {
      heading: "Change or cancel a subscription",
      body: [
        "Apple handles the payments, so you manage Pro in your Apple Account: on your iPhone, open Settings → your name → Subscriptions → FormCheckMate. Cancel at least 24 hours before the current period ends to avoid the next charge.",
        "Deleting the app or your FormCheckMate account does not cancel a subscription.",
      ],
      links: [
        { label: "Manage subscriptions", href: "https://apps.apple.com/account/subscriptions" },
      ],
    },
    {
      heading: "Ask for a refund",
      body: [
        "Refunds for App Store purchases are decided by Apple. Sign in to Apple’s page, choose “Request a refund” and pick the FormCheckMate purchase.",
      ],
      links: [{ label: "Request a refund from Apple", href: "https://reportaproblem.apple.com" }],
    },
    {
      heading: "Pro isn’t showing after I paid",
      body: [
        "Check that you’re signed in to the App Store with the Apple Account that paid. Then open the Pro screen in FormCheckMate and tap Restore Purchase.",
      ],
    },
    {
      heading: "Use the app in Vietnamese or English",
      body: [
        "In FormCheckMate, open Settings → Language. If Language isn’t listed in iOS Settings, first add a second language to your iPhone in Settings → General → Language & Region.",
      ],
    },
    {
      heading: "Get a new phone",
      body: [
        "Sign in with the same account and your results come back. Videos don’t move to a new phone, because they are only ever stored on the iPhone that filmed them.",
      ],
    },
    {
      heading: "Export or delete your data",
      body: [
        "To get a copy, open Settings → Data → Export my data. To remove your sets and videos from your iPhone, use Delete all sets in the same place.",
        "To erase your account and what we store with it, open the You tab and choose Delete account.",
      ],
      links: [{ label: "Privacy Policy", href: "/privacy" }],
    },
  ],
};
