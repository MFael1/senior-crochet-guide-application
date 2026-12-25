import React from 'react';
import { G } from 'react-native-svg';
import { RowSpec, StitchKind } from '../fabric';
import { P } from '../palette';
import { Arrow } from '../primitives';
import { rowScene } from './row';

/* Foundation: 7 chains in slots 0..6. The loop on the hook sits beside slot 6 (1st chain from hook). */
const CH: RowSpec = { kind: 'ch', from: 0, to: 6 };

/* ---------------------------------------------------------------
 * Lesson 7: single crochet (sc) into a foundation chain
 * ------------------------------------------------------------- */

export const Sc1 = () => rowScene({ rows: [CH], target: { row: 0, slot: 5 }, loops: 1, focus: 'stitch', anchor: { row: 0, slot: 6 }, lift: 70 });
export const Sc2 = () => rowScene({ rows: [CH], target: { row: 0, slot: 5 }, inserted: true, loops: 1, focus: 'stitch' });
export const Sc3 = () => rowScene({ rows: [CH], target: { row: 0, slot: 5 }, inserted: true, loops: 1, yo: true, arrow: 'yo' });
export const Sc4 = () => rowScene({ rows: [CH], target: { row: 0, slot: 5 }, loops: 2, legs: true, arrow: 'pullUp' });
export const Sc5 = () => rowScene({ rows: [CH], target: { row: 0, slot: 5 }, loops: 2, legs: true, yo: true, arrow: 'yo' });
export const Sc6 = () => rowScene({ rows: [CH], target: { row: 0, slot: 5 }, loops: 2, legs: true, yo: true, arrow: 'pull', focus: 'loops', through: 2 });
export const Sc7 = () =>
  rowScene({
    rows: [CH, { kind: 'sc', from: 5, to: 5, highlight: [5] }],
    target: { row: 0, slot: 4 },
    focus: 'stitch',
    loops: 1,
    anchor: { row: 1, slot: 5 },
    lift: 70,
  });
export const Sc8 = () =>
  rowScene({
    x0: 124,
    rows: [CH, { kind: 'sc', from: 0, to: 5 }],
    target: { row: 1, slot: -1 },
    loops: 1,
    anchor: { row: 1, slot: 0 },
    lift: 66,
  });
export const Sc9 = () =>
  rowScene({
    x0: 50,
    rows: [CH, { kind: 'sc', from: 0, to: 5 }],
    turning: { row: 1, side: 'right', count: 1 },
    target: { row: 1, slot: 6 },
    loops: 1,
    anchor: 'turning',
    lift: 70,
    extra: <Arrow from={[60, 200]} via={[90, 110]} to={[170, 120]} />,
  });
export const Sc10 = () =>
  rowScene({
    x0: 50,
    rows: [CH, { kind: 'sc', from: 0, to: 5, highlight: [0, 1, 2, 3, 4, 5] }],
    target: { row: 1, slot: 6 },
    turning: { row: 1, side: 'right', count: 1 },
    loops: 1,
    anchor: 'turning',
    lift: 70,
  });

/* ---------------------------------------------------------------
 * Generic "work into the next stitch of a row" scenes, reused by
 * slip stitch, hdc, dc, increase and decrease.
 * Base fabric: chain + one row of sc (slots 0..5); new row worked right to left.
 * ------------------------------------------------------------- */

export function workRow(kind: StitchKind, done: number, extra: Partial<Parameters<typeof rowScene>[0]> = {}) {
  const rows: RowSpec[] = [CH, { kind: 'sc', from: 0, to: 5 }];
  if (done > 0) rows.push({ kind, from: 6 - done, to: 5 });
  return { rows, ...extra };
}

/** Shared palette re-export for scenes that tint a new stitch. */
export const NEW = P.yellow;
