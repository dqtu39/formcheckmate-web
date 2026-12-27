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

`appStoreUrl` is `null`. While it is null every App Store spot on the site is
plain text, "Coming to the App Store", so the site never emits a dead link. Paste
the real URL in on launch day and they all become links. They are plain text
buttons: Apple's badge artwork may not be redrawn, so to show the badge add the
official file in `src/components/ui/AppStoreBadge.tsx`.

### 2. `src/screenshots.ts` is the honesty gate

Every screenshot on the site is a real capture from the app, in light and dark
mode, and is registered in that file. Captured so far: `home` and `placement`.

Still missing: the depth result, the correction card and history. The first two
need a completed analysis, which needs real side-on squat footage; the Simulator
has no camera, and the app's debug gallery shows made-up numbers. History needs a
real history. Until then the site explains depth with a drawing
(`src/lib/squat.ts`), labelled as a drawing.

The copy follows the app's launch scope (`LaunchScope.swift`): back squat depth
and a rep count, no score, no other lifts, no AI notes. When the app switches one
of those on, update `src/content.ts` and `src/legal.ts` with it.

To capture from a booted Simulator:

```bash
xcrun simctl io booted screenshot public/screenshots/<name>-light.png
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

## Deploying

Live at <https://www.formcheckmate.com> (`formcheckmate.com` redirects there), on
the Vercel project `formcheckmate-web`. Pushing to GitHub does **not** deploy:
the project isn't connected to this repo. From an up-to-date `master`:

```bash
npm run lint && npm run build
vercel --prod
```

No environment variables are needed: the site is fully static and talks to no
backend. The sitemap, canonical links and link previews use the address in
`resolveSiteUrl()` in `src/config.ts`.

`vercel.json` sets security headers and caches the screenshots for a year, so
give a changed screenshot a new name.
