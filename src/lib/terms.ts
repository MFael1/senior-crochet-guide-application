export type Terms = 'US' | 'UK';

/** US to UK names. Order matters: longest phrases first. */
const PHRASES: [RegExp, string][] = [
  [/\bhalf double crochets?\b/gi, 'half treble'],
  [/\bhalf doubles?\b/gi, 'half treble'],
  [/\bdouble crochets?\b/gi, 'treble'],
  [/\bsingle crochets?\b/gi, 'double crochet'],
];
const ABBR: [RegExp, string][] = [
  [/\bhdc\b/g, 'htr'],
  [/\bdc\b/g, 'tr'],
  [/\bsc2tog\b/g, 'dc2tog'],
  [/\bsc\b/g, 'dc'],
];

/**
 * Converts US crochet terms in a sentence or pattern line to UK terms.
 * Uses placeholders so that a converted word is never converted twice
 * (US "single crochet" becomes UK "double crochet", which must not then become "treble").
 */
export function toTerms(text: string, terms: Terms): string {
  if (terms === 'US') return text;
  const slots: string[] = [];
  let out = text;
  const keep = (value: string, original: string) => {
    const v = matchCase(value, original);
    slots.push(v);
    return `\u0000${slots.length - 1}\u0000`;
  };
  for (const [re, uk] of PHRASES) out = out.replace(re, (m) => keep(uk + (/s$/i.test(m) && !/s$/.test(uk) ? 's' : ''), m));
  for (const [re, uk] of ABBR) out = out.replace(re, (m) => keep(uk, m));
  return out.replace(/\u0000(\d+)\u0000/g, (_, i) => slots[Number(i)]);
}

function matchCase(value: string, original: string) {
  if (original[0] && original[0] === original[0].toUpperCase() && original[0] !== original[0].toLowerCase()) {
    return value[0].toUpperCase() + value.slice(1);
  }
  return value;
}

export type StitchKey = 'ch' | 'slst' | 'sc' | 'hdc' | 'dc';
export const STITCH_NAMES: Record<StitchKey, { US: [string, string]; UK: [string, string] }> = {
  ch: { US: ['chain', 'ch'], UK: ['chain', 'ch'] },
  slst: { US: ['slip stitch', 'sl st'], UK: ['slip stitch', 'sl st'] },
  sc: { US: ['single crochet', 'sc'], UK: ['double crochet', 'dc'] },
  hdc: { US: ['half double crochet', 'hdc'], UK: ['half treble', 'htr'] },
  dc: { US: ['double crochet', 'dc'], UK: ['treble', 'tr'] },
};
