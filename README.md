# Crochet Guide

A calm, game-like mobile app that teaches complete beginners to crochet, one clear picture at a time. It is designed to be comfortable for older adults and enjoyable for anyone picking up a hook for the first time.

![App screens: the Yarn Trail, a lesson, a step card, a pattern decoder, the blanket, the Stitch Guide and Settings](docs/screens/app-screens.jpg)

## Features

- **Yarn Trail:** a lesson map that follows a strand of yarn through five phases. Nothing is locked. The suggested lesson is marked "Start here", and a phase menu jumps straight to any phase.
- **Picture steps:** every lesson shows large numbered cards, one action at a time, each with a caption of 12 words or fewer. Swipe or use Back and Next, or open "All steps" to see them all at once.
- **Try it:** "I did it" and "Help, it looks wrong" buttons, with common mistakes and how to fix them.
- **Mini-games (about one minute):** put the steps in order, name the stitch, match symbols to stitches, spot the mistake, or choose the next step. There are no timers, lives or penalties, only friendly hints.
- **Growing blanket:** every finished lesson sews a patch into your own virtual blanket.
- **Stitch Guide:** a searchable list of stitches, abbreviations and chart symbols, each with a picture.
- **Picks up where you left off:** each lesson reopens at the last step you saw.
- **English and Arabic (العربية):** the whole app, including every lesson and game, with a right-to-left layout in Arabic. It follows the phone's language, or choose in Settings.

## Designed for comfort

- Body text of 18 points or more, buttons of at least 48 points, and strong contrast
- Three text sizes. The phone's own text size is also respected.
- Left-handed mode: drawings are mirrored so the hook is in the left hand (numbers stay readable)
- "Read aloud" for every step
- US or UK crochet terms
- English or Arabic, with right-to-left layout
- The screen stays on during lessons, while your hands are busy
- Gentle vibration (can be turned off). Sound is off by default.
- VoiceOver and TalkBack labels, and reduced motion is respected
- Works offline, with no sign-up, ads or tracking

## Lessons

All 22 lessons are finished. Each has an intro, picture steps, a try-it check, a mini-game and a reward patch.

| Phase | Lessons |
| --- | --- |
| **1. Get Set** | 1 Hooks · 2 Yarn · 3 Accessories · 4 Holding the hook and yarn |
| **2. First Loops** | 5 Slip knot and chain · 6 Slip stitch · 7 Single crochet |
| **3. Grow and Shape** | 8 Half double crochet · 9 Double crochet · 10 Increase · 11 Decrease · 12 Magic ring · 13 Fastening off and weaving in ends |
| **4. Read Patterns** | 14 Abbreviations · 15 Written patterns · 16 Chart symbols · 17 US and UK terms |
| **5. Make Something** | 18 Style gallery · 19 Coaster · 20 Simple scarf · 21 Granny square · 22 Amigurumi ball keychain |

Lessons use US terms by default. Switch to UK terms in Settings.

## Illustrations

Every picture is drawn in code with `react-native-svg`, using shared building blocks for the hook, yarn, loops and fabric. A coral ring marks where the hook goes in.

![All illustrations in the app](docs/illustrations-overview.jpg)

## Install on Android

1. On your Android phone, open the [Releases page](https://github.com/MFael1/senior-crochet-guide-application/releases).
2. Under the newest release, tap the file that ends in `.apk` to download it.
3. Open the downloaded file. If the phone asks, allow your browser or Files app to "install unknown apps", then tap **Install**.
4. Open **Crochet Guide** from your home screen.

A new APK is built automatically each time the main branch changes.

## Run from source

You need [Node.js](https://nodejs.org) 20 or newer.

```bash
npm install
```

```bash
npx expo start
```

Then scan the QR code with the Expo Go app on your phone, or press `a` for an Android emulator, `i` for the iOS simulator, or `w` for a web browser.

Checks:

```bash
npm test
```

```bash
npm run typecheck
```

```bash
npm run lint
```

To render every illustration to SVG with a contact sheet:

```bash
npm run art -- preview/all
```

### iPhone

The iOS settings are ready in `app.json` (bundle identifier `app.crochetguide.mobile`). Building an iPhone app for your own phone or the App Store needs an Apple Developer account:

```bash
npx eas-cli@latest build --platform ios
```

## Roadmap

- [x] Yarn Trail, blanket, Settings and shared illustration components
- [x] All 22 lessons with pictures, try-it checks and mini-games
- [x] Stitch Guide, left-handed mode, text sizes, read aloud
- [x] Android APK built by GitHub Actions and published on Releases
- [x] Arabic language with right-to-left layout
- [ ] Arabic review by a native-speaking crocheter
- [ ] Recorded narration in place of the phone's built-in voice
- [ ] More projects (hat, basket, small bag)
- [ ] App Store and Google Play listings

## Technology

- [React Native](https://reactnative.dev) with [Expo](https://expo.dev) and Expo Router, one codebase for Android and iPhone
- `react-native-svg` for all illustrations
- Jest and React Native Testing Library for tests
- GitHub Actions to build the Android APK

Design choices are recorded in [DECISIONS.md](DECISIONS.md), and build progress in [PROGRESS.md](PROGRESS.md).
