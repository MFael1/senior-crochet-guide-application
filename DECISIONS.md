# Decisions

Choices made where the brief left room, always picking what suits a beginner aged 65 or over.

## Teaching

- **Slip knot: the "twist" method.** Lay the yarn over the hook, twist it into a loop and pull through. It needs fewer hand movements than the "pretzel" method and draws more clearly.
- **Yarn colours in drawings.** The yarn being worked is warm yellow; finished fabric and earlier stitches are cream. The eye goes straight to the new part.
- **5 mm hook as the default.** Stitches are larger and easier to see. Lesson 1 says so. The amigurumi ball uses a 4 mm hook so stuffing does not show through.
- **US terms by default**, with a UK switch in Settings. The switch rewrites captions, the Stitch Guide and pattern lines. It uses placeholder tokens so a word is never converted twice (US "sc" → UK "dc", US "dc" → UK "tr").
- **Turning chains are not counted as stitches** in sc, hdc or dc rows in the beginner projects. This is the most common modern convention and keeps the counts simple.
- **Granny square counts 12 / 24 / 36** stitches per round (groups of 3 dc), shown as a count after each round.
- **Captions are 12 words or fewer.** An automatic test enforces this.

## App

- **Expo Router** with four labelled bottom tabs: Trail, Blanket, Stitch Guide, Settings.
- **Nothing is locked.** The trail marks one lesson "Start here": the first lesson not yet finished.
- **Progress and settings are stored on the device** with AsyncStorage. No account, network, ads or tracking.
- **Sound is off by default**, vibration on. Sounds are two soft chimes generated for this project.
- **Text size** has three steps (Normal, Large, Larger) on top of the phone's own text size.
- **Left-handed mode** mirrors the drawing content, not the step number badge.
- **Android app id `app.crochetguide.mobile`.** The iOS bundle id is the same, ready for a later signed build.

## Build

- **APK built by GitHub Actions without an Expo account**: `expo prebuild` and then Gradle `assembleRelease`.
- **Signing.** The release APK is signed with the debug keystore that Expo's prebuild template ships with. It is the same file on every build, so each new APK installs over the previous one. It is fine for sharing with family and friends, but not for the Play Store; that needs your own upload key (see README).
- **Version number** comes from the workflow run number: version `1.0.N`, Android `versionCode` N, so it always increases.
- **Offline package installs.** The build container could not reach `api.expo.dev`, so packages were installed with npm at the exact versions listed in Expo's `bundledNativeModules.json` for this SDK.
- **Illustration previews** are rendered to SVG/PNG by `npm run art` (esbuild + Playwright) for visual review.
