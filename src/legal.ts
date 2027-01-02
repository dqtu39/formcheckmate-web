/**
 * Privacy policy and terms.
 *
 * NEEDS THE OWNER'S REVIEW before these URLs go into App Store Connect. The
 * text was written from the app's source (FormCheckMate, 2 January 2027), not by a lawyer. It does not name the operator, a minimum
 * age, a legal basis or a governing law: those are the owner's to decide.
 *
 * Every statement describes something the app's code does. When the app's data
 * handling changes, change this file with it, and keep it in step with
 * LegalDocumentLink.swift, AICoachingConsentView.swift and
 * PrivacyInfo.xcprivacy.
 */

import { config } from "@/config";

export type LegalDoc = {
  title: string;
  /** Shown under the title. A page without a date shows `intro` there. */
  updated?: string;
  intro?: string;
  sections: {
    heading: string;
    body: string[];
    links?: { label: string; href: string }[];
  }[];
};

const UPDATED = "2 January 2027";

const contact = config.supportEmail
  ? `For any of this, email ${config.supportEmail}.`
  : "A contact address will be published here before FormCheckMate is released.";

export const privacyPolicy: LegalDoc = {
  title: "Privacy Policy",
  updated: UPDATED,
  sections: [
    {
      heading: "About this policy",
      body: [
        "FormCheckMate is an iPhone app that is not yet on the App Store. This policy describes how the app is built to handle your data, and what this website does.",
      ],
    },
    {
      heading: "Your videos",
      body: [
        "Your videos are analyzed and stored on your iPhone. FormCheckMate never uploads them. The app does not use the microphone, so sets you film in it have no sound. Videos you choose from your photo library are copied into the app as they are, including any sound.",
        "The app leaves its copies of your videos out of your iPhone's backups, so they do not move with you to a new phone. Your sets and settings can be included in those backups.",
        "The app does not collect your location or read Apple Health.",
      ],
    },
    {
      heading: "Your account",
      body: [
        "You need to sign in to use the app, with Apple or with Google. We receive your email address (with Apple, this can be a private relay address). With Google we also receive your basic profile, such as your name and the address of your profile picture.",
      ],
    },
    {
      heading: "What is saved to your account",
      body: [
        "Your coaching answers: main lift, experience, goal, weekly goal, and any aches you choose to tell us about. Aches are information about your health. You can change these answers on the You tab.",
        "Your set history: lift, date, rep count, scores and findings, what could not be checked, the app's coaching notes, and weight and effort (RPE) if you log them. It is backed up when you open the app.",
        "If you tell us a finding was right or wrong: that report, with any reason or comment you add.",
        "If you subscribe: the product, its status and expiry date, and the purchase event we receive about it.",
      ],
    },
    {
      heading: "AI coaching notes",
      body: [
        "The app asks first. If you allow AI coaching notes, it sends the following through our server to Anthropic, which provides the Claude AI model that writes them: the lift, rep count, scores and measured findings; what could not be assessed; your experience level, goal and any aches you reported; how many sessions you have done and the last session's main issue; and the weight and effort for the set, with how your form has compared at light and heavy loads.",
        "Your video is never sent. Your name, email address and account ID are not part of what we send to Anthropic.",
        "Each request is recorded in your account: the lift, the time, and the size and cost of the request. There are daily and weekly limits on every plan; past them, the notes are written on your iPhone.",
        "If you say no, the notes are written on your iPhone and nothing goes to Anthropic. You can change this in Settings → Data.",
      ],
    },
    {
      heading: "Companies that handle data for us",
      body: [
        "Supabase: sign-in, database and server functions.",
        "Anthropic: writes the AI coaching notes, only if you allow it.",
        "RevenueCat: keeps track of subscriptions. It receives your account ID, purchase details and technical details such as your app and iOS version.",
        "Apple: Sign in with Apple and payments. Google: Google sign-in.",
        "PostHog: usage data, only if you turn it on.",
        "Vercel: hosts this website.",
      ],
    },
    {
      heading: "Ads, tracking and usage data",
      body: [
        "The app has no advertising and does not track you across other apps or websites.",
        "Usage data, such as which screens and features are used, is off unless you turn on Share anonymous usage data in Settings → Data. That switch only appears in versions of the app that can send it. It never includes video, your name or your email address.",
        "Reminders, such as the one to recheck a cue, are set on your iPhone. We do not send push notifications.",
        "Crash and performance reports that iOS gives the app stay on your iPhone. The app keeps the latest 30 and sends them nowhere.",
        "This website has no advertising, analytics or cookies. Our host keeps standard server logs, such as IP address and the page requested.",
      ],
    },
    {
      heading: "How long we keep it",
      body: [
        "Account data is kept until you delete your account. Nothing expires automatically. Our servers also keep technical logs, which can include your account ID and error details. What is on your iPhone stays until you delete it or remove the app.",
      ],
    },
    {
      heading: "Export and deletion",
      body: [
        "Settings → Data → Export my data makes a file of the sets and coaching answers on your iPhone.",
        "Settings → Data → Delete all sets removes your sets and videos from your iPhone. At the next sync, the copies in your account are marked as deleted so they do not come back. They are not erased from our database until you delete your account.",
        "Delete account, on the You tab, erases your account and the data saved with it from our database. It also erases that account's sets, videos and coaching answers from the iPhone you delete it on. It does not cancel a subscription, and Apple and RevenueCat may keep purchase records.",
      ],
    },
    {
      heading: "Your rights and contact",
      body: [
        "Depending on where you live, you may have the right to see, correct, receive or delete your data, or to object to how it is used.",
        contact,
      ],
    },
  ],
};

export const termsOfService: LegalDoc = {
  title: "Terms of Service",
  updated: UPDATED,
  sections: [
    {
      heading: "Availability",
      body: [
        "FormCheckMate is not yet on the App Store. These terms describe the app as it is planned to be offered, and may change before release.",
      ],
    },
    {
      heading: "Not medical advice",
      body: [
        "FormCheckMate provides automated exercise form analysis, for information only. It is not medical advice, physical therapy, or a substitute for a qualified coach. It can be wrong. Always use appropriate safety equipment, train within your limits, and see a doctor if something hurts.",
      ],
    },
    {
      heading: "Your account",
      body: [
        "The app requires you to sign in with Apple or Google. You can delete your account in the app at any time.",
      ],
    },
    {
      heading: "Subscriptions",
      body: [
        `The free plan includes ${config.pricing.freeAnalysesPerWeek} analyses a week and ${config.pricing.freeHistoryDays} days of set history.`,
        `Pro is offered as a yearly, a monthly or a weekly subscription. The yearly one starts with ${config.pricing.annualTrialDays} free days for new subscribers. The App Store shows the price in your currency before you buy.`,
        "AI-written coaching notes have daily and weekly limits on every plan. Past them, the notes are written on your iPhone.",
        "Subscriptions are charged to your Apple Account and renew automatically for the same period and price unless cancelled at least 24 hours before the current period ends. Manage or cancel in Settings → your name → Subscriptions. Deleting your FormCheckMate account does not cancel a subscription.",
      ],
    },
    {
      heading: "Contact",
      body: [contact],
    },
  ],
};
