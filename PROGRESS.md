# Progress

## Phase 1 — Setup, drawing components, Trail, Blanket, Settings ✅
- Expo SDK 58 app with Expo Router, four tabs, offline storage.
- Shared drawing parts: hook, yarn, loops, chains, stitches, fabric rows, focus ring, arrow, card.
- Yarn Trail, Blanket and Settings screens.

## Phase 2 — Lessons 5 and 7, APK workflow ✅
- Lesson 5 (slip knot and chain) and lesson 7 (single crochet): all drawings done and reviewed.
- Lesson flow: intro, steps (swipe, Back/Next, All steps), Try it, mini-game, reward patch, keep awake, reopen at last step, Read aloud.
- APK workflow builds on every push to main and `claude/**`; main builds are published on Releases.
- First APK published: v1.0.6. Downloaded and checked: package `app.crochetguide.mobile`, version 1.0.6 (code 6), signed (v2), Android 7.0+.

## Phase 3 — Remaining lessons ✅
- All 22 lessons' text, steps, mistakes and games are written.
- Every lesson is drawn and was reviewed as a rendered image: Get Set (hooks, yarn, tools, hands), First Loops, Grow and Shape, Read Patterns (stitch pictures, flat circles, chart symbols), Make Something (gallery, coaster, scarf, granny square, ball).
- A test checks that every picture used by a lesson, game or the Stitch Guide exists.

## Phase 4 — Stitch Guide, games, left-handed, accessibility ✅
- Stitch Guide with search; every entry has a picture.
- All five game types: order the steps, name the stitch, match symbol to stitch, spot the mistake, choose the next step.
- Left-handed mode mirrors drawings but keeps step numbers readable (checked in screenshots).
- Text size Normal/Large/Larger plus the phone's own setting; tab labels wrap instead of being cut off.
- Reduced motion turns off step and reward animations.

## Phase 5 — Quality checks, README, final APK ✅
- Second "teacher" review of all 163 drawings on one contact sheet (`docs/illustrations-overview.jpg`).
- Screens checked at 320×640, 430×932 and 820×1180, with normal and large text, US and UK terms, and left-handed mode.
- README rewritten with screenshots, install steps and the lesson list.
- Permissions the app does not need (storage, overlay, microphone) are blocked.

## Arabic ✅
- Every screen, lesson, game, hint and Stitch Guide entry is in Arabic; Settings has a Language switch (follows the phone at first).
- Right-to-left layout in Arabic, checked in screenshots at small and large phone sizes, with large text, UK terms and left-handed mode.
- Tests finish all 22 lessons in Arabic and check that the Arabic matches the English piece for piece.

## Checks (all passing)
- `npm run typecheck` (tsc)
- `npm run lint` (Expo ESLint config)
- `npm test`: 128 tests, including a walk-through of every lesson in English and in Arabic, saved progress, US/UK terms and project stitch counts.

## Not checked
- The APK has not been installed on a physical phone from this environment (no Android device or emulator available). Its contents and signature were inspected.
- iOS: configuration is ready, but building needs an Apple Developer account.
- Arabic on a real phone: layout was checked in a browser. Text alignment and the Arabic voice on Android and iPhone have not been seen on a device.
- The Arabic has not been reviewed by a native speaker.
