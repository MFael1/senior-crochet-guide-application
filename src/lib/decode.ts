import { DECODE } from '../data/guide';
import { AR_DECODE, AR_DECODE_TEMPLATES } from '../i18n/ar/guide';
import type { Lang } from './state';

const EN_TEMPLATES: typeof AR_DECODE_TEMPLATES = {
  rounds: (a, b) => `rounds ${a} to ${b}`,
  round: (a) => `round ${a}`,
  row: (n) => `row ${n}`,
  count: (n) => `stitch count: you should now have ${n} stitches`,
  ordinal: (n) => `the ${n} one, counting from the hook`,
  times: (n) => `repeat ${n} times in all`,
  number: (n) => `work ${n} of the next stitch`,
};

export type Piece = { text: string; meaning?: string; art?: string };

const TOKEN = /(Rnds? \d+(?: to \d+)?:?|Row \d+:?|\(\d+\)|\*|sl st|magic ring|\d+(?:st|nd|rd|th)|[A-Za-z]+|\d+|[,.:;])/g;

/** Splits a pattern line into pieces, each with a plain-language meaning when it has one. */
export function decodeLine(line: string, lang: Lang = 'en'): Piece[] {
  const T = lang === 'ar' ? AR_DECODE_TEMPLATES : EN_TEMPLATES;
  const out: Piece[] = [];
  const tokens = line.match(TOKEN) ?? [];
  tokens.forEach((tok, i) => {
    const lower = tok.toLowerCase();
    let m: { meaning: string; art?: string } | undefined;
    const rnd = /^rnds? (\d+)(?: to (\d+))?:?$/i.exec(tok);
    const row = /^row (\d+):?$/i.exec(tok);
    const count = /^\((\d+)\)$/.exec(tok);
    const ord = /^(\d+)(st|nd|rd|th)$/.exec(tok);
    if (rnd) m = { meaning: rnd[2] ? T.rounds(rnd[1], rnd[2]) : T.round(rnd[1]), art: 'pat-2' };
    else if (row) m = { meaning: T.row(row[1]), art: 'sc-8' };
    else if (count) m = { meaning: T.count(count[1]), art: 'sc-10' };
    else if (ord) m = { meaning: lang === 'ar' ? T.ordinal(ord[1]) : T.ordinal(tok), art: 'sc-1' };
    else if (/^\d+$/.test(tok)) {
      const nextTok = tokens[i + 1]?.toLowerCase();
      m = nextTok === 'times' ? { meaning: T.times(tok) } : { meaning: T.number(tok) };
    } else if (DECODE[lower]) m = lang === 'ar' && AR_DECODE[lower] ? { ...DECODE[lower], meaning: AR_DECODE[lower] } : DECODE[lower];
    out.push({ text: tok, meaning: m?.meaning, art: m?.art });
  });
  return out;
}
