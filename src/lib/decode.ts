import { DECODE } from '../data/guide';

export type Piece = { text: string; meaning?: string; art?: string };

const TOKEN = /(Rnds? \d+(?: to \d+)?:?|Row \d+:?|\(\d+\)|\*|sl st|magic ring|\d+(?:st|nd|rd|th)|[A-Za-z]+|\d+|[,.:;])/g;

/** Splits a pattern line into pieces, each with a plain-language meaning when it has one. */
export function decodeLine(line: string): Piece[] {
  const out: Piece[] = [];
  const tokens = line.match(TOKEN) ?? [];
  tokens.forEach((tok, i) => {
    const lower = tok.toLowerCase();
    let m: { meaning: string; art?: string } | undefined;
    const rnd = /^rnds? (\d+)(?: to (\d+))?:?$/i.exec(tok);
    const row = /^row (\d+):?$/i.exec(tok);
    const count = /^\((\d+)\)$/.exec(tok);
    const ord = /^(\d+)(st|nd|rd|th)$/.exec(tok);
    if (rnd) m = { meaning: rnd[2] ? `rounds ${rnd[1]} to ${rnd[2]}` : `round ${rnd[1]}`, art: 'pat-2' };
    else if (row) m = { meaning: `row ${row[1]}`, art: 'sc-8' };
    else if (count) m = { meaning: `stitch count: you should now have ${count[1]} stitches`, art: 'sc-10' };
    else if (ord) m = { meaning: `the ${tok} one, counting from the hook`, art: 'sc-1' };
    else if (/^\d+$/.test(tok)) {
      const nextTok = tokens[i + 1]?.toLowerCase();
      m = nextTok === 'times' ? { meaning: `repeat ${tok} times in all` } : { meaning: `work ${tok} of the next stitch` };
    } else if (DECODE[lower]) m = DECODE[lower];
    out.push({ text: tok, meaning: m?.meaning, art: m?.art });
  });
  return out;
}
