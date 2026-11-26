# A universe for Anushka

A public, midnight-blue and gold good-luck website from Puneet for Anushka’s CAT exam on **29 November 2026**, using the date supplied by the owner. Seven interactive stars hold personal blessings. An inclusive prayer, a fully visible personal letter, four rotating reminders, and a final wish affirm that no result changes how loved she is. The footer reads **Powered by your Puneet**.

The previous welcome gate and entry code have been removed. Everyone can open the page directly, including in a fresh tab. No account, email, passcode, or browser storage is needed. Sharing uses the device share sheet, or copies the public URL when supported, and only happens after a visitor presses the share button. No analytics, external players, or automatic messages are included.

## Run and verify

```sh
npm ci
npm run build
npm run preview
```

`npm test` runs Playwright checks against a production preview at port4173; `SITE_URL` can override the address. This cloud environment supplies Playwright and Chromium. Tests cover direct public entry, all seven blessings, the visible letter, reminders, sharing outcomes, phone/tablet/desktop layouts, reduced motion, and offline access.

Pushes to main deploy through the existing Vercel integration. GitHub Actions independently verifies the exact compiled assets, public metadata, celestial art, install icons, manifest and offline worker at the live domain. The retired music and auth endpoints remain absent.

The matching celestial icon supports Safari Add to Home Screen. A versioned offline shell includes the local artwork and fonts, replaces older app caches after activation, and keeps the page public offline too. No personal writing is collected or read from past app versions.
