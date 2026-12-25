// Version numbers come from the CI build number so every APK installs over the previous one.
const build = Math.max(1, parseInt(process.env.APP_BUILD_NUMBER || '1', 10) || 1);

module.exports = ({ config }) => ({
  ...config,
  version: `1.0.${build}`,
  android: { ...config.android, versionCode: build },
  ios: { ...config.ios, buildNumber: String(build) },
});
