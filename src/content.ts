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
    "Film one back squat set from the side. FormCheckMate counts your reps and shows which ones were deep enough, right on your iPhone. When it can't tell, it says so.",
  secondaryCta: "See how it works",
};

export const trustStrip = [
  "Checked on your iPhone",
  "Your video is never uploaded",
  "Back squat depth and reps",
];

export const loop = {
  eyebrow: "How it works",
  title: "Film a set. See every rep.",
  intro:
    "Depth is hard to feel and hard to see from under the bar. A phone at the side of the rack can show you.",
  steps: [
    {
      n: "01",
      title: "Set your phone side-on",
      body:
        "Hip height, about 2.5 metres back, directly to your side. The app shows you where it goes before your first set.",
      shot: "placement.png",
      alt: "Camera guide: phone at hip height, about 2.5 metres away, filming a squat from the side",
    },
    {
      n: "02",
      title: "See which reps were deep enough",
      body:
        "Each rep comes back as deep enough, high, or too close to call, judged by where your hip ends up against your knee at the bottom.",
      shot: "results-depth.png",
      alt: "Squat depth result counting the reps that were deep enough, too close to call and high",
    },
    {
      n: "03",
      title: "Watch the rep, take one cue",
      body:
        "If a rep was high, you get one cue and one drill to try. Play that rep back in slow motion to see it for yourself.",
      shot: "correction.png",
      alt: "The depth correction card with one coaching cue and one drill",
    },
    {
      n: "04",
      title: "Keep a record",
      body:
        "Add the weight and how hard the set felt, set a weekly goal, and look back at the sets you've filmed.",
      shot: "history.png",
      alt: "Training history with a weekly goal and the depth result of each squat set",
    },
  ],
};

export const lifts = {
  eyebrow: "What it checks",
  title: "One lift. One question.",
  intro:
    "FormCheckMate checks back squat depth and counts your reps. It doesn't check anything else yet, and it won't hint that it does. These are the answers a rep can get.",
  groups: [
    {
      name: "Deep enough",
      tone: "green" as const,
      desc: "At the bottom, your hip ended up clearly below your knee.",
    },
    {
      name: "Too close to call",
      tone: "neutral" as const,
      desc: "Your hip ended up about level with your knee. One camera can't say which side of parallel that is, so the app doesn't guess.",
    },
    {
      name: "High",
      tone: "orange" as const,
      desc: "Your hip stayed clearly above your knee. You get one cue and one drill for it.",
    },
  ],
};

export const honesty = {
  eyebrow: "What it won't do",
  title: "It tells you when it can't tell.",
  intro:
    "A phone video doesn't show everything. When FormCheckMate can't see enough to answer, it says so and tells you how to film the next set.",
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
        "If it counted a rep that wasn't one, such as re-racking the bar, delete it from the set.",
    },
  ],
};

export const privacy = {
  eyebrow: "Privacy",
  title: "Your video is never uploaded.",
  points: [
    {
      title: "The check runs on your iPhone",
      body:
        "Apple's Vision framework finds your joints on the phone itself. The video isn't sent to us or to anyone else, and the app never asks for the microphone.",
    },
    {
      title: "Your results are backed up",
      body:
        "You sign in with Apple or Google, and your results, weights and weekly goal are saved to your account. The videos are not.",
    },
    {
      title: "You can delete all of it",
      body:
        "Delete your account in the app to erase what we store, along with that account's sessions and videos on your iPhone.",
    },
  ],
};

export const pricing = {
  eyebrow: "Planned pricing",
  title: "Start free. Upgrade if it earns it.",
  free: {
    name: "Free",
    price: "$0",
    period: "",
    features: [
      "3 analyses per week",
      "7 days of session history",
      "Squat depth and a rep count for every set you check",
    ],
  },
  // Only what the app does today. Free is limited to 3 analyses a week and
  // 7 days of history (FeatureGate.swift); Pro lifts those two limits.
  pro: {
    name: "Pro",
    features: [
      "Unlimited analyses, not 3 a week",
      "Your whole session history, past the free 7 days",
      "The same squat depth check as Free",
    ],
  },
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
    a: "It counts your reps. It doesn't check your back, your knees or your bar path, and it doesn't check other lifts.",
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
    a: "Yes, once you have signed in. The check runs on your iPhone, and your history is backed up the next time you're online.",
  },
  {
    q: "Is this medical or injury advice?",
    a: "No. It's automated feedback for information only, not medical advice, physical therapy, or a substitute for a qualified coach. Train within your limits.",
  },
];

export const footer = {
  tagline: "A squat depth check that says when it can't tell.",
};
