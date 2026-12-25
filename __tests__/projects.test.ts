import { BALL, COASTER, FLAT_CIRCLE, GRANNY, SCARF, SCARF_CHAIN, SCARF_SKIPPED, grannyCount, grannySideSpaces, simulate, workRound } from '../src/data/projects';
import { LESSONS } from '../src/data/lessons';

const counts = (pattern: string | undefined) => (pattern ? [...pattern.matchAll(/\((\d+)\)/g)].map((m) => Number(m[1])) : []);
const lessonCounts = (id: string) => LESSONS.find((l) => l.id === id)!.steps.flatMap((s) => counts(s.pattern));

describe('project stitch counts', () => {
  test('coaster rounds are 6, 12, 18, 24 and each round uses every stitch of the last', () => {
    const r = simulate(COASTER);
    expect(r.problems).toEqual([]);
    expect(r.counts).toEqual([6, 12, 18, 24]);
  });

  test('coaster lesson prints the same counts as the simulation', () => {
    expect(lessonCounts('coaster')).toEqual([6, 12, 18, 24]);
  });

  test('flat circle in the written pattern lesson matches 6, 12, 18, 24', () => {
    expect(simulate(FLAT_CIRCLE).counts).toEqual([6, 12, 18, 24]);
    expect(lessonCounts('patterns').slice(0, 4)).toEqual([6, 12, 18, 24]);
  });

  test('amigurumi ball grows to 18, holds, then closes to 6', () => {
    const r = simulate(BALL);
    expect(r.problems).toEqual([]);
    expect(r.counts).toEqual([6, 12, 18, 18, 18, 18, 12, 6]);
    expect(lessonCounts('ball')).toEqual([6, 12, 18, 18, 12, 6]);
  });

  test('a decrease round uses 3 stitches per repeat and makes 2', () => {
    expect(workRound(BALL[6])).toEqual({ uses: 18, makes: 12 });
    expect(workRound(BALL[7])).toEqual({ uses: 12, makes: 6 });
  });

  test('scarf: chain 22, skip 2, then 20 stitches in every row', () => {
    expect(SCARF_CHAIN - SCARF_SKIPPED).toBe(20);
    const r = simulate(SCARF);
    expect(r.problems).toEqual([]);
    expect(r.counts.every((c) => c === 20)).toBe(true);
    expect(lessonCounts('scarf')).toEqual([20, 20]);
    expect(LESSONS.find((l) => l.id === 'scarf')!.steps.some((s) => s.pattern === 'Ch 22')).toBe(true);
  });

  test('granny square: 12, 24, 36 double crochet, with side spaces filling in from round 3', () => {
    expect(GRANNY.map(grannyCount)).toEqual([12, 24, 36]);
    GRANNY.forEach((r) => expect(grannyCount(r)).toBe(r.expected));
    expect(GRANNY[2].sideGroups).toBe(grannySideSpaces(2));
    expect(lessonCounts('granny')).toEqual([12, 24, 36]);
  });

  test('a simulation reports a wrong printed count', () => {
    const bad = simulate([
      { label: 'Rnd 1', start: 6, expected: 6 },
      { label: 'Rnd 2', ops: [{ op: 'inc', times: 1 }], repeat: 6, expected: 14 },
    ]);
    expect(bad.problems.length).toBe(1);
  });
});
