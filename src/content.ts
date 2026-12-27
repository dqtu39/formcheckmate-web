/**
 * All marketing copy, kept out of the layout so it can be edited without
 * touching components.
 *
 * COPY RULES (see docs spec §4) — do not relax these without a decision:
 *  - No accuracy percentages or detection-rate claims. Nothing has been measured.
 *  - No testimonials, user counts, star ratings, or press logos.
 *  - No "replaces a coach", no injury-prevention or medical promise.
 *  - Only what the launch build does: back squat depth and a rep count. The
 *    app's LaunchScope.swift switches off the score, the other lifts and
 *    checks, set-to-set comparison and AI notes. Add them here when it adds
 *    them there.
 * Everything below is verifiable from the app's source.
 */

export const hero = {
  headline: ["Film your squat.", "Check your depth."],
  subhead:
    "Film one back squat set from the side. FormCheckMate counts your reps and shows which ones were deep enough, right on your iPhone. When it can’t tell, it says so.",
  cta: "See how it works",
};

/** The drawing in the hero. It explains the question; it isn’t a result. */
export const depthCheck = {
  label: "Lower the squat",
  note: "A drawing to show the idea. The app reads your own video.",
  answers: {
    high: { name: "High", reason: "The hip stayed clearly above the knee." },
    close: {
      name: "Too close to call",
      reason: "The hip is about level with the knee, so the app doesn’t guess.",
    },
    deep: { name: "Deep enough", reason: "The hip ended up clearly below the knee." },
  },
};

export const answers = {
  title: "One lift. One question.",
  intro:
    "Was that rep deep enough? FormCheckMate checks back squat depth and counts your reps, and nothing else yet. Every rep gets one of three answers.",
  items: [
    {
      verdict: "high" as const,
      name: "High",
      desc: "Your hip stayed clearly above your knee. You get one cue and one drill for it.",
    },
    {
      verdict: "close" as const,
      name: "Too close to call",
      desc: "Your hip ended up about level with your knee. One camera can’t say which side of parallel that is.",
    },
    {
      verdict: "deep" as const,
      name: "Deep enough",
      desc: "At the bottom, your hip ended up clearly below your knee.",
    },
  ],
};

export const loop = {
  title: "Film a set. See every rep.",
  intro:
    "Depth is hard to feel and hard to see from under the bar. A phone at the side of the rack can show you.",
  shot: {
    name: "placement" as const,
    alt: "The app’s camera guide: phone at hip height, about 2.5 metres away, filming a squat from the side",
  },
  steps: [
    {
      title: "Set your phone side-on",
      body: "Hip height, about 2.5 metres back, directly to your side. The app shows you where it goes before your first set.",
    },
    {
      title: "See which reps were deep enough",
      body: "Each rep is judged by where your hip ends up against your knee at the bottom.",
    },
    {
      title: "Watch the rep, take one cue",
      body: "If a rep was high, you get one cue and one drill to try. Play that rep back in slow motion to see it for yourself.",
    },
    {
      title: "Keep a record",
      body: "Add the weight and how hard the set felt, set a weekly goal, and look back at the sets you’ve filmed.",
    },
  ],
};

export const honesty = {
  title: "It tells you when it can’t tell.",
  intro:
    "A phone video doesn’t show everything. When FormCheckMate can’t see enough to answer, it says so and tells you how to film the next set.",
  points: [
    {
      title: "No made-up answers",
      body:
        "If your hips or knees are hidden, the set comes back as not checked, with the reason and how to fix it.",
    },
    {
      title: "Side-on, or not at all",
      body:
        "Depth only shows properly from the side. Clips filmed from the front or at an angle are turned away.",
    },
    {
      title: "You can correct it",
      body:
        "If it counted a rep that wasn’t one, such as re-racking the bar, delete it from the set.",
    },
  ],
};

export const privacy = {
  title: "Your video is never uploaded.",
  points: [
    {
      title: "The check runs on your iPhone",
      body:
        "Apple’s Vision framework finds your joints on the phone itself. The video isn’t sent to us or to anyone else, and the app never asks for the microphone.",
    },
    {
      title: "Your results are backed up",
      body:
        "You sign in with Apple or Google, and your results, weights and weekly goal are saved to your account. The videos are not.",
    },
    {
      title: "You can delete all of it",
      body:
        "Delete your account in the app to erase what we store, along with that account’s sessions and videos on your iPhone.",
    },
  ],
};

// Only what the app does today. Free is limited to 3 analyses a week and
// 7 days of history (FeatureGate.swift); Pro lifts those two limits.
export const pricing = {
  title: "Start free. Pro lifts two limits.",
  intro:
    "The depth check is the same in both. Pay only if you want to check more sets or look further back.",
  rows: [
    { label: "Sets you can check", free: "3 a week", pro: "Unlimited" },
    { label: "Session history", free: "Last 7 days", pro: "All of it" },
    { label: "Depth check and rep count", free: "Yes", pro: "Yes" },
  ],
  disclosure:
    "FormCheckMate is not on the App Store yet. Prices are planned and may change. Subscriptions will be charged to your Apple Account and renew automatically unless cancelled at least 24 hours before the end of the current period.",
};

export const faq = [
  {
    q: "How does it decide a rep was deep enough?",
    a: "It follows your body frame by frame and looks at where your hip ends up against your knee at the bottom of each rep. Clearly below is deep enough, clearly above is high, and about level is too close to call.",
  },
  {
    q: "Is it a competition judge?",
    a: "No. It reads a video from one phone, and it can be wrong. Use it to check your own training, not to settle whether a lift would pass at a meet.",
  },
  {
    q: "Why does the camera have to be side-on?",
    a: "Depth only shows properly from the side. Prop the phone at hip height, 2 to 4 metres away, with your whole body in frame.",
  },
  {
    q: "Does it check anything besides squat depth?",
    a: "It counts your reps. It doesn’t check your back, your knees or your bar path, and it doesn’t check other lifts.",
  },
  {
    q: "Does this replace a coach?",
    a: "No. It answers one question about one lift. A coach sees your whole body, your programme and your history. FormCheckMate is for the sets you do alone.",
  },
  {
    q: "What data leaves my phone?",
    a: "Never your video. Your sign-in details, weekly goal and session history (dates, results, weights and effort) are saved to your account. The privacy policy lists it all.",
  },
  {
    q: "Does it work without internet?",
    a: "Yes, once you have signed in. The check runs on your iPhone, and your history is backed up the next time you’re online.",
  },
  {
    q: "Is this medical or injury advice?",
    a: "No. It’s automated feedback for information only, not medical advice, physical therapy, or a substitute for a qualified coach. Train within your limits.",
  },
];

export const closing = {
  title: "For the sets you do alone.",
  body: "Free to start, with 3 checks a week. All you need is an iPhone and something to prop it on.",
  shot: {
    name: "home" as const,
    alt: "The app’s home screen, ready to check a back squat set",
  },
};

export const footer = {
  disclaimer: "Not medical advice. Automated feedback for information only.",
};
