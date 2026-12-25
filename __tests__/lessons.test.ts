import { LESSONS, PHASES } from '../src/data/lessons';
import { GUIDE, DECODE } from '../src/data/guide';
import { ILLUSTRATIONS } from '../src/illustrations/registry';
import { decodeLine } from '../src/lib/decode';

const words = (s: string) => s.trim().split(/\s+/).length;


describe('lesson content', () => {
  test('every art id used anywhere has a drawing', () => {
    const used = new Set<string>();
    for (const l of LESSONS) {
      used.add(l.intro.art);
      l.steps.forEach((s) => used.add(s.art));
      const g = l.game;
      if (g.type === 'order') g.rounds.forEach((r) => r.arts.forEach((a) => used.add(a)));
      if (g.type === 'quiz') g.rounds.forEach((r) => { if (r.art) used.add(r.art); r.options.forEach((o) => o.art && used.add(o.art)); });
      if (g.type === 'match') g.pairs.forEach((p) => { if (p.leftArt) used.add(p.leftArt); if (p.rightArt) used.add(p.rightArt); });
    }
    GUIDE.forEach((e) => used.add(e.art));
    Object.values(DECODE).forEach((d) => d.art && used.add(d.art));
    expect([...used].filter((a) => !ILLUSTRATIONS[a])).toEqual([]);
  });

  test('22 lessons in 5 phases, numbered in order', () => {
    expect(LESSONS).toHaveLength(22);
    expect(PHASES).toHaveLength(5);
    LESSONS.forEach((l, i) => expect(l.number).toBe(i + 1));
    expect(LESSONS.filter((l) => l.phase === 1).map((l) => l.number)).toEqual([1, 2, 3, 4]);
    expect(LESSONS.filter((l) => l.phase === 2).map((l) => l.number)).toEqual([5, 6, 7]);
    expect(LESSONS.filter((l) => l.phase === 3).map((l) => l.number)).toEqual([8, 9, 10, 11, 12, 13]);
    expect(LESSONS.filter((l) => l.phase === 4).map((l) => l.number)).toEqual([14, 15, 16, 17]);
    expect(LESSONS.filter((l) => l.phase === 5).map((l) => l.number)).toEqual([18, 19, 20, 21, 22]);
  });

  test.each(LESSONS.map((l) => [l.number, l.title, l] as const))('lesson %i (%s) is complete', (_n, _t, l) => {
    expect(l.steps.length).toBeGreaterThanOrEqual(4);
    expect(ILLUSTRATIONS[l.intro.art]).toBeDefined();
    for (const s of l.steps) {
      expect(ILLUSTRATIONS[s.art]).toBeDefined();
      expect(words(s.caption)).toBeLessThanOrEqual(12);
      expect(s.caption).not.toMatch(/coming soon|todo|placeholder/i);
    }
    const g = l.game;
    if (g.type === 'order') g.rounds.forEach((r) => r.arts.forEach((a) => expect(ILLUSTRATIONS[a]).toBeDefined()));
    if (g.type === 'quiz')
      g.rounds.forEach((r) => {
        expect(r.options.filter((o) => o.correct)).toHaveLength(1);
        r.options.filter((o) => !o.correct).forEach((o) => expect(o.hint).toBeTruthy());
        if (r.art) expect(ILLUSTRATIONS[r.art]).toBeDefined();
        r.options.forEach((o) => o.art && expect(ILLUSTRATIONS[o.art]).toBeDefined());
      });
    if (g.type === 'match') g.pairs.forEach((p) => [p.leftArt, p.rightArt].forEach((a) => a && expect(ILLUSTRATIONS[a]).toBeDefined()));
    (l.needs ?? []).forEach((n) => expect(LESSONS.find((x) => x.id === n)!.number).toBeLessThan(l.number));
  });

  test('every stitch lesson has a Try it section with 2-3 mistakes', () => {
    const stitchLessons = ['holding', 'chain', 'slst', 'sc', 'hdc', 'dc', 'inc', 'dec', 'ring', 'fasten', 'coaster', 'scarf', 'granny', 'ball'];
    for (const id of stitchLessons) {
      const l = LESSONS.find((x) => x.id === id)!;
      expect(l.tryIt?.mistakes.length).toBeGreaterThanOrEqual(2);
      expect(l.tryIt!.mistakes.length).toBeLessThanOrEqual(3);
    }
  });

  test('all five mini-game kinds are used', () => {
    const kinds = new Set(LESSONS.map((l) => (l.game.type === 'quiz' ? l.game.kind : l.game.type)));
    for (const k of ['order', 'name', 'match', 'spot', 'next']) expect(kinds.has(k as never)).toBe(true);
  });

  test('every caption is 12 words or fewer', () => {
    LESSONS.forEach((l) => l.steps.forEach((s) => expect([l.id, s.caption, words(s.caption) <= 12]).toEqual([l.id, s.caption, true])));
  });

  test('stitch guide entries have pictures', () => {
    GUIDE.forEach((g) => expect(ILLUSTRATIONS[g.art]).toBeDefined());
    Object.values(DECODE).forEach((d) => d.art && expect(ILLUSTRATIONS[d.art]).toBeDefined());
  });

  test('pattern lines decode piece by piece', () => {
    const pieces = decodeLine('Rnd 1: 6 sc in magic ring (6)');
    expect(pieces.map((p) => p.text)).toEqual(['Rnd 1:', '6', 'sc', 'in', 'magic ring', '(6)']);
    expect(pieces.find((p) => p.text === 'sc')!.meaning).toBe('single crochet');
    expect(pieces.find((p) => p.text === '(6)')!.meaning).toMatch(/6 stitches/);
    expect(pieces.find((p) => p.text === 'in')!.meaning).toBeUndefined();
  });

  test('chart symbols and US/UK lesson teach the exact pairs', () => {
    const ukus = LESSONS.find((l) => l.id === 'ukus')!;
    const text = ukus.steps.map((s) => s.caption).join(' ');
    expect(text).toMatch(/single crochet \(sc\) is UK double crochet \(dc\)/);
    expect(text).toMatch(/half double crochet \(hdc\) is UK half treble \(htr\)/);
    expect(text).toMatch(/double crochet \(dc\) is UK treble \(tr\)/);
    const sym = LESSONS.find((l) => l.id === 'symbols')!.steps.map((s) => s.caption).join(' ');
    expect(sym).toMatch(/oval is a chain/);
    expect(sym).toMatch(/dot is a slip stitch/);
    expect(sym).toMatch(/x or a \+ is a single crochet/);
    expect(sym).toMatch(/plain T is a half double/);
    expect(sym).toMatch(/T with one slash is a double/);
  });
});
