# formcheckmate-web

Marketing site for **FormCheckMate**, the iOS app that checks squat depth from a video. Next.js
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
every button becomes live. They are plain text buttons: Apple's badge artwork
may not be redrawn, so to show the badge add the official file in
`src/components/ui/AppStoreBadge.tsx`.

### 2. `src/screenshots.ts` is the honesty gate

A filename resolves to an image **only** if it is listed in the `captured` set,
and it goes in that set only after the real screen has been captured from the
app. Anything unlisted returns `null` and the component renders with no device
frame rather than a mockup pretending to be a screenshot.

Captured so far: `home.png`, `placement.png`.

Still missing: `results-depth.png`, `correction.png` and `history.png`. The
first two need a completed analysis, which needs real side-on squat footage; the
Simulator has no camera, and the app's debug gallery shows made-up numbers.
`history.png` needs a real history. Film sets on a real device, take the
screenshots, drop them in `public/screenshots/`, add the filenames to the set.
The layout picks them up with no other change.

The copy follows the app's launch scope (`LaunchScope.swift`): back squat depth
and a rep count, no score, no other lifts, no AI notes. When the app switches one
of those on, update `src/content.ts` and `src/legal.ts` with it.

To capture from a booted Simulator:

```bash
xcrun simctl io booted screenshot public/screenshots/<name>.png
```

### 3. `src/legal.ts` needs a legal review and a contact address

The privacy policy and terms were written from the app's source, not by a
lawyer. **Do not enter these URLs into App Store Connect until you have reviewed
them**, including what they leave out: the operator's name, a minimum age and a
governing law.

`config.supportEmail` is null, so no address is shown. Set it to a mailbox that
receives mail before release.

The app's in-app text (`LegalDocumentLink.swift`) is a separate, shorter copy
and still has to be brought in line.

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
