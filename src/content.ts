/**
 * All marketing copy, kept out of the layout so it can be edited without
 * touching components.
 *
 * COPY RULES (see docs spec §4): do not relax these without a decision.
 *  - No accuracy percentages or detection-rate claims. Nothing has been measured.
 *  - No testimonials, user counts, star ratings, or press logos.
 *  - No "replaces a coach", no injury-prevention or medical promise.
 *  - Only what the app does today. Its LaunchScope.swift is set to `everyLift`:
 *    13 lifts, scores and coaching notes. `showsChange` is off there, so never
 *    write "improved", "regressed" or any claim about progress between sets.
 *  - The ten newer lifts always carry the early-support note.
 * Everything below is verifiable from the app's source.
 */

export const hero = {
  headline: ["Film your set.", "Fix one thing."],
  subhead:
    "Prop up your iPhone and film a set of any of 13 lifts. FormCheckMate counts your reps, checks your form and gives you one cue for the next set. When it can’t tell, it says so.",
  cta: "See how it works",
};

/** The figure in the hero. It explains one check; it isn’t a result. */
export const depthCheck = {
  label: "Lower the squat",
  note: "A 3D figure to show one of the checks. The app reads your own video.",
  kneeLabel: "Knee level",
  hipLabel: "Hip",
  answers: {
    high: { name: "High", reason: "The hip stayed clearly above the knee." },
    close: {
      name: "Too close to call",
      reason: "The hip is about level with the knee, so the app doesn’t guess.",
    },
    deep: { name: "Deep enough", reason: "The hip ended up clearly below the knee." },
  },
};

export const lifts = {
  title: "13 lifts, each with its own checks",
  intro: "A squat and a pull-up go wrong in different ways, so the app looks for different things.",
  main: [
    { file: "backSquat", name: "Back squat", checks: "Depth, lean and bar path" },
    {
      file: "conventionalDeadlift",
      name: "Deadlift",
      checks: "Setup, hip timing and lockout",
    },
    { file: "benchPress", name: "Bench press", checks: "Bar path, elbows and touch point" },
  ],
  earlyTitle: "Early support",
  earlyNote:
    "These ten lifts are newer. Their feedback hasn’t been checked on real footage or by a coach yet, and the app tells you so.",
  early: [
    {
      file: "romanianDeadlift",
      name: "Romanian deadlift",
      checks: "Hinge range, lockout and knee bend",
    },
    { file: "hipThrust", name: "Hip thrust", checks: "Hip lockout and range" },
    { file: "calfRaise", name: "Calf raise", checks: "Knees and sway, not rise height" },
    { file: "overheadPress", name: "Overhead press", checks: "Lockout, range and lean-back" },
    { file: "pushUp", name: "Push-up", checks: "Depth, lockout and body line" },
    { file: "barbellRow", name: "Barbell row", checks: "Range and torso position" },
    { file: "pullUp", name: "Pull-up", checks: "Range, full hang and body swing" },
    { file: "barbellCurl", name: "Barbell curl", checks: "Range, upper arms and swing" },
    {
      file: "tricepsPushdown",
      name: "Triceps pushdown",
      checks: "Range, upper arms and swing",
    },
    {
      file: "hangingLegRaise",
      name: "Hanging leg raise",
      checks: "Leg height, return and swing",
    },
  ],
};

export const result = {
  title: "One cue, not a list of faults",
  intro:
    "You get a score out of 100 for what the app could see. Under it is the one thing worth fixing first, with a cue and a drill.",
  shot: {
    name: "result" as const,
    alt: "A back squat result: score 70 out of 100, one thing to fix called Depth Not Reached, and the cue “Sit down between your heels.”",
    note: "The app’s result screen, with sample numbers",
  },
  repsTitle: "For squats, every rep gets an answer",
  reps: [
    {
      verdict: "deep" as const,
      name: "Deep enough",
      desc: "At the bottom, your hip was clearly below your knee.",
    },
    {
      verdict: "close" as const,
      name: "Too close to call",
      desc: "About level. One camera can’t say which side of parallel that is.",
    },
    {
      verdict: "high" as const,
      name: "High",
      desc: "Your hip stayed clearly above your knee.",
    },
  ],
  replay:
    "Play the rep back in slow motion to see it for yourself, or put two of your sets side by side.",
};

export const loop = {
  title: "Film, read, lift again",
  intro: "Form is hard to feel and hard to see from under the bar. A phone beside the rack can show you.",
  shot: {
    name: "setup" as const,
    alt: "The app’s camera guide for a back squat: phone about 8 feet away, side-on, lens at hip height, head to feet and the whole plate in frame",
  },
  steps: [
    {
      title: "Set your phone side-on",
      body: "About 8 feet (2.5 metres) away, lens at hip height. The app shows you where it goes for each lift.",
    },
    {
      title: "Lift",
      body: "Film in the app, or pick a side-on video you already have in Photos.",
    },
    {
      title: "Read one cue",
      body: "The check runs on your iPhone. You see your reps, your score and the one thing to work on.",
    },
    {
      title: "Use it on the next set",
      body: "Keep the cue in mind and film again. If you like, the app reminds you to recheck in a few days.",
    },
  ],
};

export const gym = {
  title: "Useful between sets, too",
  intro: "The phone is already by the rack, so the app covers the small jobs around the lift.",
  shot: {
    name: "recap" as const,
    alt: "The December recap poster: 33 sets filmed on 15 days, with a 3D figure squatting and a list of the lifts filmed",
    note: "The monthly recap, with sample numbers",
  },
  points: [
    { title: "Rest timer and plates", body: "Time your rest and see which plates to load." },
    { title: "Hands-free", body: "Film sets in a row without walking back to the phone." },
    { title: "Training log", body: "Save weight, reps and effort (RPE) with each set you film." },
    { title: "Monthly recap", body: "A poster of your month, made for sharing." },
    { title: "English and Vietnamese", body: "The whole app works in both languages." },
  ],
};

export const honesty = {
  title: "It tells you when it can’t tell",
  intro:
    "A phone video doesn’t show everything. When FormCheckMate can’t see enough to judge a set, it gives no score and tells you how to film the next one.",
  shot: {
    name: "not-scored" as const,
    alt: "A result marked Not scored, with advice to film side-on in even light and a note that the set didn’t use a free analysis",
  },
  points: [
    {
      title: "No made-up scores",
      body: "If your joints are hidden, the set comes back as “Not scored”, with the reason. It doesn’t use up a free analysis.",
    },
    {
      title: "It says what it skipped",
      body: "A side-on phone can’t see everything. Checks it couldn’t make are listed, not passed.",
    },
    {
      title: "You can correct it",
      body: "If a finding is wrong, say so. If a rep wasn’t a rep, such as re-racking the bar, delete it.",
    },
  ],
};

export const privacy = {
  title: "Your video is never uploaded",
  points: [
    {
      title: "The check runs on your iPhone",
      body: "Apple’s Vision framework finds your joints on the phone itself. The video isn’t sent to us or to anyone else, and the app never asks for the microphone.",
    },
    {
      title: "AI notes ask first",
      body: "If you say yes, the numbers from your set go to Anthropic’s Claude to write your coaching notes, never the video. If you say no, the notes are written on your iPhone.",
    },
    {
      title: "You can delete all of it",
      body: "Results and weights are saved to your account. Delete the account in the app to erase them, along with its sets and videos on your iPhone.",
    },
  ],
};

// Only what the app does today. Free is limited to 3 analyses a week and
// 7 days of history (FeatureGate.swift); Pro lifts those two limits.
export const pricing = {
  title: "Start free. Pro lifts two limits.",
  intro:
    "Every lift and every check is in both. Pay only if you want to film more sets or look further back.",
  plans: { annual: "Yearly", monthly: "Monthly", weekly: "Weekly" },
  noTrial: "No free trial",
  rows: [
    { label: "Sets you can check", free: "3 a week", pro: "Unlimited" },
    { label: "Set history", free: "Last 7 days", pro: "All of it" },
    { label: "All 13 lifts", free: "Yes", pro: "Yes" },
    { label: "Scores, cues and drills", free: "Yes", pro: "Yes" },
  ],
  disclosure:
    "FormCheckMate is not on the App Store yet. Prices are planned and may change. Subscriptions will be charged to your Apple Account and renew automatically unless cancelled at least 24 hours before the end of the current period. AI coaching notes have daily and weekly limits on every plan.",
};

export const faq = [
  {
    q: "How does it check my form?",
    a: "It follows your joints frame by frame on your iPhone, splits the set into reps, and measures what matters for that lift. For a squat that includes where your hip ends up against your knee, how far you lean, and the path of the bar.",
  },
  {
    q: "How accurate is it?",
    a: "We haven’t published an accuracy figure, because we haven’t measured one we’d stand behind. It reads a video from one phone and it can be wrong. Use it to check your own training, not to settle whether a lift would pass at a meet.",
  },
  {
    q: "What does “early support” mean?",
    a: "Back squat, deadlift and bench press came first. The other ten lifts are newer, and their feedback hasn’t been checked on real footage or by a coach yet. The app marks them so you can weigh what it says.",
  },
  {
    q: "Why does the camera have to be side-on?",
    a: "Depth, lean and bar path only show properly from the side. Prop the phone about 8 feet (2.5 metres) away at the height the app suggests, with your whole body and the whole plate in frame.",
  },
  {
    q: "Does this replace a coach?",
    a: "No. A coach sees your whole body, your programme and your history. FormCheckMate is for the sets you do alone.",
  },
  {
    q: "What data leaves my phone?",
    a: "Never your video. Your sign-in details, coaching answers and set history (dates, results, weights and effort) are saved to your account. If you allow AI notes, the numbers from each set go to Anthropic. The privacy policy lists it all.",
  },
  {
    q: "Does it work without internet?",
    a: "Yes, once you have signed in. The check runs on your iPhone, and your history is backed up the next time you’re online. AI notes need a connection; without one, the notes are written on your iPhone.",
  },
  {
    q: "Is this medical or injury advice?",
    a: "No. It’s automated feedback for information only, not medical advice, physical therapy, or a substitute for a qualified coach. Train within your limits.",
  },
];

export const closing = {
  title: "For the sets you do alone",
  body: "Free to start, with 3 checks a week. All you need is an iPhone and something to prop it on.",
  shot: {
    name: "start" as const,
    alt: "The app’s first screen, with a button to film a back squat and 3D figures for each lift",
  },
};

export const footer = {
  disclaimer: "Not medical advice. Automated feedback for information only.",
};
