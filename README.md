# formcheckmate-web

Marketing site for **FormCheckMate**, the iOS barbell form-analysis app. Next.js
15 App Router, TypeScript, Tailwind v4. Every route is statically generated.

Design spec: `FormCoach/docs/superpowers/specs/2026-08-01-formcheckmate-web-landing-design.md`

## Run it

```bash
npm install
npm run dev
```

## The three things that will bite you

### 1. `src/config.ts` is the launch switch

`appStoreUrl` is `null`. While it is null every App Store button renders as a
non-interactive "Coming to the App Store" chip — the site never emits a dead
link to a listing that doesn't exist. Paste the real URL in on launch day and
every button becomes live. Nothing else needs to change.

### 2. `src/screenshots.ts` is the honesty gate

A filename resolves to an image **only** if it is listed in the `captured` set,
and it goes in that set only after the real screen has been captured from the
app. Anything unlisted returns `null` and the component renders with no device
frame rather than a mockup pretending to be a screenshot.

Captured so far: `home.png`, `placement.png`.

Still missing — `results.png`, `correction.png`, `capture-cue.png`,
`compare.png`. All four require a completed analysis, which requires real
side-on barbell footage. The Simulator has no camera and its photo library is
empty, so they cannot be captured there. Record a set on a real device, take
the screenshots, drop them in `public/screenshots/`, add the filenames to the
set. The layout picks them up with no other change.

To capture from a booted Simulator:

```bash
xcrun simctl io booted screenshot public/screenshots/<name>.png
```

### 3. `src/legal.ts` is unreviewed draft text

`LEGAL_IS_DRAFT = true` renders a "Draft" banner on `/privacy` and `/terms`.
The text is ported verbatim from `SettingsView.swift`, where it is also marked
draft.

**Do not enter these URLs into App Store Connect until the text has been
reviewed.** When it has: update it here *and* in `SettingsView.swift` so the app
and the site agree, then set `LEGAL_IS_DRAFT = false`.

## Deploying to Vercel

Not yet deployed. Steps:

1. Push this repo to GitHub.
2. In Vercel, **Add New → Project**, import the repo. The framework preset is
   detected as Next.js; the defaults are correct.
3. Deploy. No environment variables are needed — the site is fully static and
   talks to no backend.
4. Add the domain under **Settings → Domains** and point DNS at Vercel.
5. Set `siteUrl` in `src/config.ts` to the real domain, then redeploy —
   `sitemap.xml`, `robots.txt`, and the OpenGraph tags all read from it.

`vercel.json` sets security headers and long cache lifetimes for the
screenshots. `next build` must be clean before you push.
