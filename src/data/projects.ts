/**
 * Machine-checkable versions of the project patterns. Tests simulate each round
 * or row and confirm the stitch counts printed in the lessons are correct.
 */

/** One instruction inside a round: how many old stitches it uses and new stitches it makes. */
export type Op =
  | { op: 'sc'; times: number } // 1 into 1
  | { op: 'hdc'; times: number }
  | { op: 'dc'; times: number }
  | { op: 'inc'; times: number } // 2 into 1
  | { op: 'dec'; times: number }; // 1 into 2 (sc2tog)

export const USES: Record<Op['op'], number> = { sc: 1, hdc: 1, dc: 1, inc: 1, dec: 2 };
export const MAKES: Record<Op['op'], number> = { sc: 1, hdc: 1, dc: 1, inc: 2, dec: 1 };

export type Round = {
  label: string;
  /** Starting round worked into a magic ring or chain: makes `start` stitches from nothing. */
  start?: number;
  /** Ops repeated `repeat` times (default 1). */
  ops?: Op[];
  repeat?: number;
  /** Stitch count printed in the pattern. */
  expected: number;
};

export type WorkResult = { uses: number; makes: number };

export function workRound(r: Round): WorkResult {
  if (r.start !== undefined) return { uses: 0, makes: r.start };
  const rep = r.repeat ?? 1;
  let uses = 0;
  let makes = 0;
  for (const o of r.ops ?? []) {
    uses += USES[o.op] * o.times;
    makes += MAKES[o.op] * o.times;
  }
  return { uses: uses * rep, makes: makes * rep };
}

/** Simulates a project. Returns counts after each round and any problems found. */
export function simulate(rounds: Round[]): { counts: number[]; problems: string[] } {
  const counts: number[] = [];
  const problems: string[] = [];
  let prev = 0;
  rounds.forEach((r, i) => {
    const w = workRound(r);
    if (i > 0 && r.start === undefined && w.uses !== prev) problems.push(`${r.label}: uses ${w.uses} stitches but previous round has ${prev}`);
    if (w.makes !== r.expected) problems.push(`${r.label}: makes ${w.makes} but pattern says ${r.expected}`);
    counts.push(w.makes);
    prev = w.makes;
  });
  return { counts, problems };
}

export const COASTER: Round[] = [
  { label: 'Rnd 1', start: 6, expected: 6 },
  { label: 'Rnd 2', ops: [{ op: 'inc', times: 1 }], repeat: 6, expected: 12 },
  { label: 'Rnd 3', ops: [{ op: 'sc', times: 1 }, { op: 'inc', times: 1 }], repeat: 6, expected: 18 },
  { label: 'Rnd 4', ops: [{ op: 'sc', times: 2 }, { op: 'inc', times: 1 }], repeat: 6, expected: 24 },
];

export const BALL: Round[] = [
  { label: 'Rnd 1', start: 6, expected: 6 },
  { label: 'Rnd 2', ops: [{ op: 'inc', times: 1 }], repeat: 6, expected: 12 },
  { label: 'Rnd 3', ops: [{ op: 'sc', times: 1 }, { op: 'inc', times: 1 }], repeat: 6, expected: 18 },
  { label: 'Rnd 4', ops: [{ op: 'sc', times: 18 }], expected: 18 },
  { label: 'Rnd 5', ops: [{ op: 'sc', times: 18 }], expected: 18 },
  { label: 'Rnd 6', ops: [{ op: 'sc', times: 18 }], expected: 18 },
  { label: 'Rnd 7', ops: [{ op: 'sc', times: 1 }, { op: 'dec', times: 1 }], repeat: 6, expected: 12 },
  { label: 'Rnd 8', ops: [{ op: 'dec', times: 1 }], repeat: 6, expected: 6 },
];

/** Scarf: chain 22, first hdc in 3rd chain from hook (2 chains skipped), turning ch 2 never counts. */
export const SCARF_CHAIN = 22;
export const SCARF_SKIPPED = 2;
export const SCARF: Round[] = [
  { label: 'Row 1', start: SCARF_CHAIN - SCARF_SKIPPED, expected: 20 },
  { label: 'Row 2', ops: [{ op: 'hdc', times: 20 }], expected: 20 },
  { label: 'Row 3', ops: [{ op: 'hdc', times: 20 }], expected: 20 },
];

/** Flat circle used in the written pattern lesson. */
export const FLAT_CIRCLE = COASTER;

/** Granny square: double crochet groups of 3. Corners hold 2 groups, sides 1 group per side space. */
export type GrannyRound = { label: string; cornerGroups: number; sideGroups: number; expected: number };
export const GRANNY: GrannyRound[] = [
  { label: 'Rnd 1', cornerGroups: 4, sideGroups: 0, expected: 12 },
  { label: 'Rnd 2', cornerGroups: 8, sideGroups: 0, expected: 24 },
  { label: 'Rnd 3', cornerGroups: 8, sideGroups: 4, expected: 36 },
];
export const grannyCount = (r: GrannyRound) => (r.cornerGroups + r.sideGroups) * 3;
/** Side spaces available in round n (n >= 2): each previous side group leaves spaces either side. */
export const grannySideSpaces = (roundIndex: number) => (roundIndex <= 1 ? 0 : 4 * (roundIndex - 1));
