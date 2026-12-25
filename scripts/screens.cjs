// Serves the web export and screenshots app screens at several device sizes.
// Usage: node scripts/screens.cjs <webDir> <outDir> [routes...]
const http = require('http');
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const [, , webDir, outDir, ...routeArgs] = process.argv;
const routes = routeArgs.length ? routeArgs : ['/'];
fs.mkdirSync(outDir, { recursive: true });
const types = { '.js': 'application/javascript', '.html': 'text/html', '.css': 'text/css', '.png': 'image/png', '.ico': 'image/x-icon', '.json': 'application/json', '.wav': 'audio/wav', '.ttf': 'font/ttf' };
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0]);
  let f = path.join(webDir, p);
  if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) f = path.join(webDir, 'index.html');
  res.writeHead(200, { 'Content-Type': types[path.extname(f)] || 'application/octet-stream' });
  fs.createReadStream(f).pipe(res);
});

const DEVICES = {
  small: { width: 320, height: 640 },
  large: { width: 430, height: 932 },
  tablet: { width: 820, height: 1180 },
};

(async () => {
  await new Promise((r) => server.listen(8765, r));
  const browser = await chromium.launch();
  const devices = (process.env.DEVICES || 'small,large,tablet').split(',');
  const settings = process.env.SETTINGS || '';
  const progress = process.env.PROGRESS || '';
  const tag = process.env.TAG || '';
  for (const d of devices) {
    const ctx = await browser.newContext({ viewport: DEVICES[d], deviceScaleFactor: 1, hasTouch: true });
    const page = await ctx.newPage();
    const errors = [];
    page.on('pageerror', (e) => errors.push(String(e)));
    page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
    await page.goto('http://localhost:8765/');
    await page.evaluate(([s, p]) => {
      if (s) localStorage.setItem('crochet-guide/settings/v1', s);
      if (p) localStorage.setItem('crochet-guide/progress/v1', p);
    }, [settings, progress]);
    for (const r of routes) {
      const [route, action] = r.split('#');
      await page.goto('http://localhost:8765' + route);
      await page.waitForTimeout(1200);
      if (action) {
        for (const a of action.split('|')) {
          await page.getByRole('button', { name: a, exact: false }).first().click();
          await page.waitForTimeout(500);
        }
      }
      const name = `${d}${tag ? '-' + tag : ''}-${(route.replace(/\//g, '_') || 'home') + (action ? '-' + action.replace(/[^a-z0-9]+/gi, '_') : '')}.png`;
      await page.screenshot({ path: path.join(outDir, name) });
    }
    if (errors.length) console.log(d, 'ERRORS:', errors.slice(0, 5).join('\n'));
    await ctx.close();
  }
  await browser.close();
  server.close();
  console.log('done');
})();
