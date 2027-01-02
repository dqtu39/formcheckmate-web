# formcheckmate-web

Marketing site for **FormCheckMate**, the iOS app that checks your lifts from a video. Next.js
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
mode, and is registered in that file: `start`, `setup`, `result`, `not-scored`
and `recap`. The Simulator has no camera, so `start`, `result` and `recap` show
the app's built-in sample data, and the page says "sample numbers" beside the
ones a visitor could take for a real result. Replace them with captures of a real
filmed set when you have one.

The 3D figures (`public/figures/`) are drawn from the app's own models. The hero
slider steps through the squat frames; `src/lib/squat-frames.json` holds the hip
and knee positions for each frame. They are figures, not a recording, and the
page says so.

The copy follows what the app ships today: 13 lifts (three main, ten early), a
score, what couldn't be checked, and optional AI notes. When the app changes one
of those, update `src/content.ts`, `src/legal.ts` and `src/support.ts` with it.

To capture from a booted Simulator:

```bash
xcrun simctl io booted screenshot <name>-light.png
cwebp -q 82 <name>-light.png -o public/screenshots/<name>-light.webp
```

### 3. `src/legal.ts` needs a legal review and a contact address

The privacy policy and terms were written from the app's source, not by a
lawyer. **Do not enter these URLs into App Store Connect until you have reviewed
them**, including what they leave out: the operator's name, a minimum age and a
governing law.

`config.supportEmail` is null, so no address is shown. Set it to a mailbox that
receives mail before release: `/support` is the Support URL for App Store Connect,
and Apple expects a way to contact you there.

`config.ts` also holds the prices. They must match App Store Connect.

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

`vercel.json` sets security headers and caches the screenshots and figures for a
year, so give a changed picture a new name.
