/**
 * All marketing copy, kept out of the layout so it can be edited without
 * touching components.
 *
 * COPY RULES (see docs spec §4) — do not relax these without a decision:
 *  - No accuracy percentages or detection-rate claims. Nothing has been measured.
 *  - No testimonials, user counts, star ratings, or press logos.
 *  - No "replaces a coach", no injury-prevention or medical promise.
 * Everything below is verifiable from the app's source.
 */

export const hero = {
  headline: ["Film one set.", "Get one thing to fix."],
  subhead:
    "On-device form analysis for the squat, deadlift, and bench press. FormCheckMate finds the single highest-priority fix in your set — and tells you when it can't be sure.",
  secondaryCta: "See how it works",
};

export const trustStrip = [
  "Analysis runs on your device",
  "Your video never leaves your phone",
  "Squat · Deadlift · Bench press",
];

export const loop = {
  eyebrow: "How it works",
  title: "Record, correct, retry, compare.",
  intro:
    "Most form apps hand you a list of everything that's wrong. That's not how anyone gets better. FormCheckMate runs a loop instead.",
  steps: [
    {
      n: "01",
      title: "Film a set",
      body:
        "Prop your phone side-on. The app shows you where to stand and checks your framing before you lift, so you don't find out the angle was wrong after the set.",
      shot: "placement.png",
      alt: "Camera placement guide showing where to position the phone for a side-on view",
    },
    {
      n: "02",
      title: "Get your one thing to fix",
      body:
        "Not twelve problems. One correction, ranked by how much it actually matters, with the cue to think about and a drill to try.",
      shot: "correction.png",
      alt: "The prioritized correction card showing a single fix with a coaching cue",
    },
    {
      n: "03",
      title: "Retry with the cue",
      body:
        "The cue stays pinned on screen while you film your next set. No memorising it between sets, no rewatching footage in the rack.",
      shot: "capture-cue.png",
      alt: "The capture screen with the coaching cue pinned above the viewfinder",
    },
    {
      n: "04",
      title: "See what actually changed",
      body:
        "Before and after, matched at the same point in the rep. The verdict comes from the form measurement itself — never from whether the lighting happened to improve.",
      shot: "compare.png",
      alt: "Before and after comparison showing matched frames from two attempts",
    },
  ],
};

export const lifts = {
  eyebrow: "What it checks",
  title: "Twelve checks across three lifts.",
  intro:
    "Every check is a biomechanical rule running over the pose data from your video. Each one has a name, a threshold, and a reason — nothing is hidden behind a score.",
  groups: [
    {
      lift: "Back squat",
      tone: "green" as const,
      checks: [
        { name: "Depth", desc: "Hip crease relative to the knee at the bottom." },
        { name: "Forward lean", desc: "Torso angle through the ascent." },
        { name: "Bar path", desc: "Horizontal drift of the bar over the midfoot." },
      ],
    },
    {
      lift: "Conventional deadlift",
      tone: "yellow" as const,
      checks: [
        { name: "Early hip rise", desc: "Hips shooting up before the bar leaves the floor." },
        { name: "Setup bar distance", desc: "How far the bar sits from the shins at the start." },
        { name: "Bar path", desc: "Drift away from the body on the pull." },
        { name: "Lockout hyperextension", desc: "Leaning back past a neutral finish." },
      ],
    },
    {
      lift: "Bench press",
      tone: "orange" as const,
      checks: [
        { name: "Elbow flare", desc: "Upper-arm angle relative to the torso." },
        { name: "Bar path", desc: "The press groove from chest to lockout." },
        { name: "Touch position", desc: "Where the bar meets the chest each rep." },
        { name: "Bounce", desc: "Using the ribcage to rebound out of the bottom." },
        { name: "Feet off floor", desc: "Losing the base of support mid-set." },
      ],
    },
  ],
};

export const honesty = {
  eyebrow: "The part nobody else says",
  title: "It tells you when it can't tell.",
  intro:
    "A pose model looking at a phone video does not see everything. Most apps paper over that and produce a confident number anyway. This one refuses to.",
  points: [
    {
      title: "Partial results, not invented ones",
      body:
        "If your knees are hidden or the angle is off, the app reports that aspect as not assessed — with the reason and how to fix the setup — instead of guessing at a score.",
    },
    {
      title: "Better lighting is not better form",
      body:
        "Improvement is measured from the form itself. A clearer video raises detection confidence, which is reported separately, so a sharper camera never gets counted as progress.",
    },
    {
      title: "Side-on, or not at all",
      body:
        "The analysis is only valid from a fixed side view. If the framing is poor, you're asked to re-record rather than handed a number that doesn't mean anything.",
    },
  ],
};

export const privacy = {
  eyebrow: "Privacy",
  title: "Your video stays on your phone.",
  points: [
    {
      title: "Pose detection is on-device",
      body:
        "Apple's Vision framework extracts the keypoints locally. The video file is never uploaded, to us or to anyone else.",
    },
    {
      title: "Only findings leave, never footage",
      body:
        "To write the coaching text, the app sends structured findings — the lift, the scores, the names of detected issues. Never the video, never an image.",
    },
    {
      title: "Delete it whenever",
      body:
        "One tap in Settings removes every session from the device immediately.",
    },
  ],
};

export const pricing = {
  eyebrow: "Pricing",
  title: "Start free. Upgrade if it earns it.",
  free: {
    name: "Free",
    price: "$0",
    period: "",
    features: [
      "3 analyses per week",
      "7 days of session history",
      "All three lifts, all twelve checks",
      "The full record → correct → retry loop",
    ],
  },
  // Mirrors the in-app paywall exactly — verified against the running app.
  // Do not add a fifth benefit that the app doesn't promise.
  pro: {
    name: "Pro",
    badge: "Most popular",
    features: [
      "Unlimited form analyses",
      "Full progress history and trends",
      "Side-by-side reference comparison",
      "Personalized coaching after every set",
    ],
  },
  disclosure:
    "Payment is charged to your Apple ID at confirmation of purchase. Subscriptions renew automatically unless cancelled at least 24 hours before the end of the current period. Manage or cancel in your App Store account settings.",
};

export const faq = [
  {
    q: "Why does the camera have to be side-on?",
    a: "Depth, torso angle, and bar path are only measurable from the side. Testing showed pose detection holds up well from a fixed side view and collapses when the camera moves, so the app enforces the setup that actually works rather than pretending any angle is fine.",
  },
  {
    q: "Does this replace a coach?",
    a: "No. It measures a specific set of things from a video and tells you which one to work on first. A coach sees load management, programming, your history, and everything happening off-camera. FormCheckMate is for the sessions you train alone.",
  },
  {
    q: "Which lifts are supported?",
    a: "Back squat, conventional deadlift, and flat barbell bench press. Nothing else for now — each lift needs its own rules, and shipping a lift with weak rules would be worse than not shipping it.",
  },
  {
    q: "What data leaves my phone?",
    a: "Structured findings only: the exercise, the scores, and the names of the detected issues, which are used to generate the written coaching. Your video is analyzed on-device and stays there.",
  },
  {
    q: "Does it work without internet?",
    a: "The analysis does — pose detection and every rule run locally. Without a connection you still get your score, your findings, and your priority fix; the written coaching falls back to built-in text instead of being generated.",
  },
  {
    q: "Is this medical or injury advice?",
    a: "No. It's automated technique feedback for information only, not medical advice, physical therapy, or a substitute for a qualified coach. Train within your limits.",
  },
];

export const footer = {
  tagline: "Barbell form analysis that admits what it doesn't know.",
};
