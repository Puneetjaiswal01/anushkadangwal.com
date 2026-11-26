# A little love for 29 November

The former multi-room app has been replaced with one focused good-luck page for Anushka’s CAT exam on **29 November 2026**, using the date supplied by the owner. It wishes her a calm day and reminds her that no result changes how loved she is. The page includes a personal note dialog, seven original gentle reminders, and three optional care notes. It has no study tools, scoring, countdown, relationship sections, date invitation, music or external embeds.

The familiar fixed entry code remains **0205**. This is a browser-level gift welcome lock, not server authentication or email OTP. A tab’s unlocked state is remembered in sessionStorage. Previous browser-local writing is not read or deleted by this page.

## Run and verify

```sh
npm ci
npm run build
npm run preview
```

`npm test` runs the focused Playwright checks against a production preview at4173; `SITE_URL` can override the address. This cloud environment supplies Playwright and Chromium. Tests cover code entry, letter dialog/focus, reminders, the supplied exam date, phone/desktop layout and offline use.

Pushes to main deploy through the existing Vercel integration. GitHub Actions independently verifies the exact compiled assets, install icons, manifest and offline worker, and confirms the retired music/auth paths are unavailable.

The smiling-A icon and Safari Add to Home Screen support remain. A versioned offline shell replaces old app caches after the new worker activates. No personal writing is uploaded, no analytics or third-party players are included, and nothing is sent automatically.
