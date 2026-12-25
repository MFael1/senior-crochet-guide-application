// https://docs.expo.dev/guides/using-eslint/
const { defineConfig } = require('eslint/config');
const expoConfig = require('eslint-config-expo/flat');

module.exports = defineConfig([
  expoConfig,
  {
    // scene factories (e.g. stitchPicture('sc')) build many small drawing components for the registry
    files: ['src/illustrations/scenes/**'],
    rules: { 'react/display-name': 'off' },
  },
  {
    ignores: ['dist/*', 'preview/*', 'android/*', 'ios/*', 'coverage/*', 'scripts/.render-bundle.cjs'],
  },
]);
