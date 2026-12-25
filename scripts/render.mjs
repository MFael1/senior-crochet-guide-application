// Bundles the renderer with esbuild (react-native-svg mapped to DOM SVG) and runs it.
import { build } from 'esbuild';
import { execFileSync } from 'child_process';
import path from 'path';
import { fileURLToPath } from 'url';
const dir = path.dirname(fileURLToPath(import.meta.url));
const outfile = path.join(dir, '.render-bundle.cjs');
await build({
  entryPoints: [path.join(dir, process.env.ENTRY || 'render-illustrations.tsx')],
  bundle: true,
  platform: 'node',
  format: 'cjs',
  outfile,
  jsx: 'automatic',
  alias: { 'react-native-svg': path.join(dir, 'svg-dom-mock.tsx') },
  external: ['react', 'react-dom', 'react-native'],
  logLevel: 'warning',
});
execFileSync('node', [outfile, ...process.argv.slice(2)], { stdio: 'inherit' });
