import { STITCH_NAMES, toTerms } from '../src/lib/terms';

describe('US to UK conversion', () => {
  test('stitch names', () => {
    expect(toTerms('single crochet', 'UK')).toBe('double crochet');
    expect(toTerms('half double crochet', 'UK')).toBe('half treble');
    expect(toTerms('double crochet', 'UK')).toBe('treble');
  });

  test('abbreviations', () => {
    expect(toTerms('sc', 'UK')).toBe('dc');
    expect(toTerms('hdc', 'UK')).toBe('htr');
    expect(toTerms('dc', 'UK')).toBe('tr');
    expect(toTerms('sc2tog', 'UK')).toBe('dc2tog');
  });

  test('never converts twice (US sc must not become UK tr)', () => {
    expect(toTerms('Work 1 sc, then 1 dc.', 'UK')).toBe('Work 1 dc, then 1 tr.');
    expect(toTerms('single crochet and double crochet', 'UK')).toBe('double crochet and treble');
  });

  test('keeps capital letters and plurals', () => {
    expect(toTerms('Single crochet', 'UK')).toBe('Double crochet');
    expect(toTerms('Double crochet', 'UK')).toBe('Treble');
    expect(toTerms('two double crochets', 'UK')).toBe('two trebles');
  });

  test('pattern lines', () => {
    expect(toTerms('Rnd 1: 6 sc in magic ring (6)', 'UK')).toBe('Rnd 1: 6 dc in magic ring (6)');
    expect(toTerms('Row 2: ch 2, turn, hdc in each st (20)', 'UK')).toBe('Row 2: ch 2, turn, htr in each st (20)');
    expect(toTerms('Rnd 2: (3 dc, ch 2, 3 dc) in each corner (24)', 'UK')).toBe('Rnd 2: (3 tr, ch 2, 3 tr) in each corner (24)');
  });

  test('does not touch other words', () => {
    expect(toTerms('scissors, describe, scarf, decrease', 'UK')).toBe('scissors, describe, scarf, decrease');
    expect(toTerms('chain and slip stitch', 'UK')).toBe('chain and slip stitch');
  });

  test('US mode leaves text unchanged', () => {
    expect(toTerms('single crochet (sc)', 'US')).toBe('single crochet (sc)');
  });

  test('name table matches the conversion', () => {
    expect(STITCH_NAMES.sc.UK).toEqual(['double crochet', 'dc']);
    expect(STITCH_NAMES.hdc.UK).toEqual(['half treble', 'htr']);
    expect(STITCH_NAMES.dc.UK).toEqual(['treble', 'tr']);
    for (const k of ['sc', 'hdc', 'dc'] as const) {
      expect(toTerms(STITCH_NAMES[k].US[0], 'UK')).toBe(STITCH_NAMES[k].UK[0]);
      expect(toTerms(STITCH_NAMES[k].US[1], 'UK')).toBe(STITCH_NAMES[k].UK[1]);
    }
  });
});
