// Converts SVG files to PNG with Playwright: node scripts/svg2png.cjs in.svg out.png size [transparent]
const { chromium } = require('playwright');
const fs = require('fs');
(async () => {
  const jobs = [];
  for (let i = 2; i < process.argv.length; i += 3) jobs.push([process.argv[i], process.argv[i + 1], Number(process.argv[i + 2])]);
  const browser = await chromium.launch();
  for (const [input, output, size] of jobs) {
    const page = await browser.newPage({ viewport: { width: size, height: size }, deviceScaleFactor: 1 });
    const svg = fs.readFileSync(input, 'utf8').replace(/width="\d+" height="\d+"/, `width="${size}" height="${size}"`);
    await page.setContent(`<html><body style="margin:0;background:transparent">${svg}</body></html>`);
    await page.screenshot({ path: output, omitBackground: true, clip: { x: 0, y: 0, width: size, height: size } });
    await page.close();
  }
  await browser.close();
})();
