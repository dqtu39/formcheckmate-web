/**
 * Privacy policy and terms.
 *
 * NEEDS THE OWNER'S REVIEW before these URLs go into App Store Connect. The
 * text was written from the app's source (FormCheckMate, master f270127), not
 * by a lawyer. It does not name the operator, a minimum age, a legal basis or a
 * governing law: those are the owner's to decide.
 *
 * Every statement describes something the app's code does. When the app's data
 * handling changes, change this file with it, and keep it in step with
 * LegalDocumentLink.swift, AICoachingConsentView.swift and
 * PrivacyInfo.xcprivacy.
 */

import { config } from "@/config";

export type LegalDoc = {
  title: string;
  updated: string;
  sections: { heading: string; body: string[] }[];
};

const UPDATED = "23 December 2026";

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
        "Your videos are analyzed and stored on your iPhone. FormCheckMate never uploads them. Recordings made in the app include sound, and videos you choose from your photo library are copied into the app.",
        "Like other app data, they can be included in your iPhone's own backups, such as iCloud Backup or a backup to a computer.",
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
        "Your coaching answers: main lift, experience, goal, weekly goal, and any aches or concerns you told us about, such as knee or lower-back pain. That is information about your health, and you can leave it out. These answers are saved when you change them.",
        "Your session history: lift, date, rep count, scores, findings, what could not be assessed, coaching notes, and weight and effort (RPE) if you log them. It is backed up when you open the app.",
        "If you tell us a finding was right or wrong: that report, with any reason or comment you add.",
        "For each AI coaching request: the lift, the time, and the size and cost of the request.",
        "If you subscribe: the product, its status and expiry date, and the purchase event we receive about it.",
      ],
    },
    {
      heading: "AI coaching notes",
      body: [
        "The app asks first. If you allow AI coaching notes, it sends the following through our server to Anthropic, which provides the Claude AI model that writes them: the lift, rep count, scores and measured findings; what could not be assessed; your experience level, goal and any aches you reported; how many sessions you have done and the last session's main issue; and the weight and effort for the set, with how your form has compared at light and heavy loads.",
        "Your video is never sent. Your name, email address and account ID are not part of what we send to Anthropic.",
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
        "Vercel: hosts this website.",
      ],
    },
    {
      heading: "Ads and tracking",
      body: [
        "The app has no advertising and no analytics or tracking tools.",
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
        "Settings → Data → Export my data makes a file of the sessions and coaching answers on your iPhone.",
        "Settings → Data → Delete all sessions removes your sessions and videos from your iPhone. At the next sync, the copies in your account are marked as deleted so they do not come back. They are not erased from our database until you delete your account.",
        "Delete account, on the You tab, erases your account and the data saved with it from our database. It does not erase what is on your iPhone, it does not cancel a subscription, and it does not erase the purchase records that Apple and RevenueCat keep.",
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
        "FormCheckMate provides automated exercise form analysis for information only. It is not medical advice, physical therapy, or a substitute for a qualified coach. It can be wrong. Always use appropriate safety equipment, train within your limits, and see a doctor if something hurts.",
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
        `The free plan includes ${config.pricing.freeAnalysesPerWeek} analyses a week and ${config.pricing.freeHistoryDays} days of session history.`,
        "Subscriptions are charged to your Apple Account and renew automatically for the same period and price unless cancelled at least 24 hours before the current period ends. Manage or cancel in Settings → your name → Subscriptions. Deleting your FormCheckMate account does not cancel a subscription.",
      ],
    },
    {
      heading: "Contact",
      body: [contact],
    },
  ],
};
