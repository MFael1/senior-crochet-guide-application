// Renders every illustration in the registry to SVG + an HTML contact sheet.
// Usage: node scripts/render.mjs [outDir] [filterPrefix]
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import * as fs from 'fs';
import * as path from 'path';
import { ILLUSTRATIONS } from '../src/illustrations/registry';
import { IllustrationCard } from '../src/illustrations/Card';
import { LESSONS } from '../src/data/lessons';

const out = process.argv[2] || 'preview';
const filter = process.argv[3] || '';
const mirrored = process.argv[4] === 'mirror';
fs.mkdirSync(out, { recursive: true });
const captions: Record<string, string> = {};
const numbers: Record<string, number> = {};
for (const l of LESSONS) l.steps.forEach((s, i) => { captions[s.art] = `L${l.number} · ${s.caption}`; numbers[s.art] = i + 1; });
const cells: string[] = [];
for (const [id, render] of Object.entries(ILLUSTRATIONS)) {
  if (filter && !filter.split(',').some((f) => id.startsWith(f))) continue;
  const svg = renderToStaticMarkup(
    <IllustrationCard number={numbers[id]} uid={id} size={400} mirrored={mirrored}>{render()}</IllustrationCard>,
  );
  fs.writeFileSync(path.join(out, `${id}.svg`), svg);
  cells.push(`<figure><div class="c">${svg}</div><figcaption><b>${id}</b><br/>${captions[id] ?? ''}</figcaption></figure>`);
}
fs.writeFileSync(
  path.join(out, 'sheet.html'),
  `<!doctype html><html><head><style>body{margin:0;padding:16px;background:#f3efe6;font-family:sans-serif;display:flex;flex-wrap:wrap;gap:16px;width:${process.env.SHEET_W || 1700}px}
figure{margin:0;width:${process.env.CELL || 400}px}.c svg{width:100% !important;height:auto !important;display:block}figcaption{font-size:14px;color:#1e2b45;padding:4px 2px;height:38px;overflow:hidden}</style></head><body>${cells.join('')}</body></html>`,
);
console.log(`rendered ${cells.length} illustrations to ${out}`);
