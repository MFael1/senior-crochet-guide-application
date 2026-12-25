// Screenshots an HTML file to PNG with Playwright: node scripts/shoot.mjs in.html out.png [width]
const { chromium } = require('playwright');
(async () => {
const [, , input, output, width = '1732'] = process.argv;
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: Number(width), height: 800 }, deviceScaleFactor: 1 });
await page.goto('file://' + input);
await page.screenshot({ path: output, fullPage: true });
await browser.close();
})();
