import React from 'react';
import { G } from 'react-native-svg';
import { ChainLink, ChainLinks, RowSpec, StitchKind } from '../fabric';
import { Pt } from '../geometry';
import { buildHook, loopX } from '../hook';
import { P } from '../palette';
import { Arrow, FocusRing, Spotlight, StrandPts } from '../primitives';
import { RowSceneOpts, rowScene } from './row';

/* Base fabric for lessons 6, 8–11: a foundation chain with one row of sc (slots 0..5).
 * The new row (row 2) is worked from right to left, as a right-handed crocheter does after turning. */
const CH: RowSpec = { kind: 'ch', from: 0, to: 6 };
const SC: RowSpec = { kind: 'sc', from: 0, to: 5 };

/** Rows with `done` finished stitches of `kind` already in row 2, at the right-hand end. */
function base(kind: StitchKind, done: number, hl: number[] = []): RowSpec[] {
  const rows: RowSpec[] = [CH, SC];
  if (done > 0) rows.push({ kind, from: 6 - done, to: 5, highlight: hl });
  return rows;
}

/** One stitch of a row in progress: target is row 1, slot 4, with one stitch already made at slot 5. */
function step(kind: StitchKind, o: Partial<RowSceneOpts>) {
  return rowScene({
    rows: base(kind, 1),
    target: { row: 1, slot: 4 },
    anchor: { row: 2, slot: 5 },
    loops: 1,
    y0: kind === 'dc' ? 320 : 300,
    ...o,
  });
}

/* ---------------- Lesson 6: slip stitch ---------------- */

export const Slst1 = () => step('slst', { inserted: true, focus: 'stitch' });
export const Slst2 = () => step('slst', { inserted: true, yo: true, arrow: 'yo' });
export const Slst3 = () => step('slst', { inserted: true, yo: true, arrow: 'pull', focus: 'loops', through: 1 });
export const Slst4 = () =>
  rowScene({ rows: base('slst', 2, [4]), target: { row: 1, slot: 3 }, anchor: { row: 2, slot: 4 }, loops: 1, lift: 66 });
export const Slst7 = () =>
  rowScene({
    rows: base('slst', 4, [2, 3, 4, 5]),
    target: { row: 1, slot: 1 },
    anchor: { row: 2, slot: 2 },
    loops: 1,
    lift: 66,
    focusX: 120,
    extra: <Arrow from={[330, 330]} via={[230, 360]} to={[120, 335]} />,
  });

/** Chain links placed around a circle at the given angles (degrees, clockwise from the right). */
export function ringLinks(c: Pt, radius: number, angles: number[], color: string = P.cream): ChainLink[] {
  return angles.map((a) => {
    const t = (a * Math.PI) / 180;
    return { at: [c[0] + radius * Math.cos(t), c[1] + radius * Math.sin(t)] as Pt, rot: a + 90, color };
  });
}

const RING_C: Pt = [200, 250];
const RING_R = 82;

export const Slst5 = () => {
  const angles = [250, 210, 170, 130, 90, 50, 10, -30, -70];
  const links = ringLinks(RING_C, RING_R, angles);
  const first = links[0];
  const tip: Pt = [first.at[0] - 18, first.at[1] + 6];
  const h = buildHook({ at: tip, angle: -30, loops: 1, yarnFrom: [tip[0], -12] });
  const loop = h.frame.g(loopX(16, 0) + 4, 33);
  const last = links[links.length - 1].at;
  return (
    <G>
      <Spotlight at={[200, 230]} radius={165} />
      <StrandPts points={[[first.at[0] - 22, first.at[1] + 8], [120, 196], [86, 250], [92, 300]]} color={P.cream} />
      <ChainLinks links={links.slice(1)} />
      <StrandPts points={[loop, [(loop[0] + last[0]) / 2 + 12, (loop[1] + last[1]) / 2], [last[0] + 14, last[1] - 6]]} width={10} />
      <StrandPts points={[h.frame.g(loopX(16, 0) + 6, -32), h.frame.g(loopX(16, 0) - 20, -80), [tip[0] + 40, 20], [tip[0] + 30, -12]]} />
      {h.back}
      {h.body}
      {h.front}
      <ChainLinks links={[first]} />
      <FocusRing at={first.at} radius={30} />
    </G>
  );
};

export const Slst6 = () => {
  const angles = Array.from({ length: 9 }, (_, i) => -90 + i * 40);
  const links = ringLinks([200, 270], RING_R, angles).map((l, i) => (i === 0 ? { ...l, color: P.yellow } : l));
  const top = links[0].at;
  const tip: Pt = [top[0] - 95, top[1] - 8];
  const h = buildHook({ at: tip, angle: -30, loops: 1, yarnFrom: [tip[0], -12] });
  const loop = h.frame.g(loopX(16, 0) + 4, 33);
  return (
    <G>
      <Spotlight at={[200, 230]} radius={165} />
      <StrandPts points={[[top[0] - 30, top[1] + 8], [140, 190], [96, 210], [80, 260]]} color={P.cream} />
      <ChainLinks links={links} />
      <StrandPts points={[loop, [loop[0] - 4, (loop[1] + top[1]) / 2], [top[0] + 16, top[1] - 4]]} width={10} />
      <StrandPts points={[h.frame.g(loopX(16, 0) + 6, -32), h.frame.g(loopX(16, 0) - 20, -80), [tip[0] + 40, 10], [tip[0] + 30, -12]]} />
      {h.back}
      {h.body}
      {h.front}
    </G>
  );
};

/* ---------------- Lesson 8: half double crochet ---------------- */

export const Hdc1 = () => step('hdc', { loops: 2, focus: 'loops', through: 2, lift: 70 });
export const Hdc2 = () => step('hdc', { loops: 2, inserted: true, focus: 'stitch' });
export const Hdc3 = () => step('hdc', { loops: 2, inserted: true, yo: true, arrow: 'yo' });
export const Hdc4 = () => step('hdc', { loops: 3, legs: true, arrow: 'pullUp' });
export const Hdc5 = () => step('hdc', { loops: 3, legs: true, yo: true, arrow: 'yo' });
export const Hdc6 = () => step('hdc', { loops: 3, legs: true, yo: true, arrow: 'pull', focus: 'loops', through: 3 });
export const Hdc7 = () =>
  rowScene({ rows: base('hdc', 2, [4]), target: { row: 1, slot: 3 }, anchor: { row: 2, slot: 4 }, loops: 1, lift: 60 });
export const Hdc8 = () =>
  rowScene({
    x0: 50,
    rows: [CH, SC, { kind: 'hdc', from: 0, to: 5 }],
    turning: { row: 2, side: 'right', count: 2 },
    target: { row: 2, slot: 6 },
    anchor: 'turning',
    loops: 1,
    y0: 320,
    lift: 58,
    extra: <Arrow from={[60, 170]} via={[84, 96]} to={[160, 92]} />,
  });

/* ---------------- Lesson 9: double crochet ---------------- */

export const Dc1 = () => step('dc', { loops: 2, focus: 'loops', through: 2, lift: 70 });
export const Dc2 = () => step('dc', { loops: 2, inserted: true, focus: 'stitch' });
export const Dc3 = () => step('dc', { loops: 2, inserted: true, yo: true, arrow: 'yo' });
export const Dc4 = () => step('dc', { loops: 3, legs: true, arrow: 'pullUp' });
export const Dc5 = () => step('dc', { loops: 3, legs: true, yo: true, arrow: 'pull', focus: 'loops', through: 2 });
export const Dc6 = () => step('dc', { loops: 2, legs: true, yo: true, arrow: 'pull', focus: 'loops', through: 2, lift: 110 });
export const Dc7 = () =>
  rowScene({ rows: base('dc', 2, [4]), target: { row: 1, slot: 3 }, anchor: { row: 2, slot: 4 }, loops: 1, lift: 56, y0: 320 });
export const Dc8 = () =>
  rowScene({
    x0: 50,
    rows: [CH, SC, { kind: 'dc', from: 0, to: 5 }],
    turning: { row: 2, side: 'right', count: 3 },
    target: { row: 2, slot: 6 },
    anchor: 'turning',
    loops: 1,
    y0: 340,
    lift: 50,
    extra: <Arrow from={[60, 160]} via={[84, 86]} to={[160, 80]} />,
  });

/* ---------------- Lesson 10: increase (2 sc in one stitch) ---------------- */

const incRow = (made: boolean): RowSpec => ({
  kind: 'sc',
  from: 0,
  to: 0,
  stitches: made
    ? [
        { top: 5.5, base: 5 },
        { top: 4.5, base: 4, hl: true },
        { top: 3.5, base: 4, hl: true },
      ]
    : [
        { top: 5.5, base: 5 },
        { top: 4.5, base: 4, hl: true },
      ],
});

export const Inc1 = () => step('sc', { focus: 'stitch', lift: 70 });
export const Inc2 = () =>
  rowScene({ rows: [CH, SC, incRow(false)], target: { row: 1, slot: 4 }, anchor: { row: 2, slot: 4.5 }, inserted: true, loops: 1, focus: 'stitch' });
export const Inc3 = () =>
  rowScene({ rows: [CH, SC, incRow(true)], target: { row: 1, slot: 3 }, anchor: { row: 2, slot: 3.5 }, loops: 1, lift: 70 });
export const Inc4 = () => {
  const tops = Array.from({ length: 8 }, (_, i) => -0.75 + (i * 6.5) / 7);
  const bases = [0, 0, 1, 2, 3, 4, 5, 5];
  return rowScene({
    rows: [CH, SC, { kind: 'sc', from: 0, to: 0, stitches: tops.map((t, i) => ({ top: t, base: bases[i], hl: i < 2 || i > 5 })) }],
    target: { row: 1, slot: 2.5 },
    anchor: null,
    loops: 0,
    noHook: true,
    x0: 70,
    y0: 270,
    extra: <Arrow from={[240, 120]} via={[320, 80]} to={[370, 140]} />,
  });
};

/* ---------------- Lesson 11: decrease (sc2tog) ---------------- */

const decStep = (o: Partial<RowSceneOpts>) =>
  rowScene({ rows: base('sc', 1), target: { row: 1, slot: 4 }, anchor: { row: 2, slot: 5 }, loops: 1, focusX: 200, ...o });

export const Dec1 = () => decStep({ loops: 2, legs: true, arrow: 'pullUp' });
export const Dec2 = () =>
  decStep({ target: { row: 1, slot: 3 }, inserted: true, loops: 2, legsAt: [{ row: 1, slot: 4 }], focus: 'stitch', focusX: 170 });
export const Dec3 = () =>
  decStep({
    target: { row: 1, slot: 3 },
    loops: 3,
    legsAt: [
      { row: 1, slot: 3 },
      { row: 1, slot: 4 },
    ],
    focusX: 170,
    arrow: 'pullUp',
  });
export const Dec4 = () =>
  decStep({
    target: { row: 1, slot: 3 },
    loops: 3,
    legsAt: [
      { row: 1, slot: 3 },
      { row: 1, slot: 4 },
    ],
    focusX: 170,
    yo: true,
    arrow: 'pull',
    focus: 'loops',
    through: 3,
  });
export const Dec5 = () =>
  rowScene({
    rows: [
      CH,
      SC,
      {
        kind: 'sc',
        from: 0,
        to: 0,
        stitches: [
          { top: 5, base: 5 },
          { top: 3.5, base: 3, base2: 4, hl: true },
        ],
      },
    ],
    target: { row: 1, slot: 2 },
    anchor: { row: 2, slot: 3.5 },
    loops: 1,
    lift: 70,
    focusX: 150,
  });

/* ---------------- Swatches and mini diagrams (intros and games) ---------------- */

const swatchOf = (kind: StitchKind, rows: number, y0: number) => () =>
  rowScene({
    rows: [{ kind: 'ch', from: 0, to: 5 }, ...Array.from({ length: rows }, () => ({ kind, from: 0, to: 5 }) as RowSpec)],
    target: { row: 0, slot: 0 },
    anchor: null,
    loops: 0,
    noHook: true,
    x0: 85,
    y0,
  });

export const SwatchSc = swatchOf('sc', 4, 320);
export const SwatchHdc = swatchOf('hdc', 3, 324);
export const SwatchDc = swatchOf('dc', 3, 346);

const mini = (top: RowSpec['stitches']) => () => (
  <G transform="translate(200 220) scale(1.4) translate(-200 -220)">
    {rowScene({
    rows: [
      { kind: 'ch', from: 0.5, to: 3.5 },
      { kind: 'sc', from: 1, to: 3 },
      { kind: 'sc', from: 0, to: 0, stitches: top },
    ],
    target: { row: 0, slot: 0 },
    anchor: null,
    loops: 0,
    noHook: true,
    x0: 108,
    y0: 280,
    })}
  </G>
);

export const MiniEven = mini([
  { top: 1, base: 1, hl: true },
  { top: 2, base: 2, hl: true },
  { top: 3, base: 3, hl: true },
]);
export const MiniInc = mini([
  { top: 0.5, base: 1 },
  { top: 1.5, base: 2, hl: true },
  { top: 2.5, base: 2, hl: true },
  { top: 3.5, base: 3 },
]);
export const MiniDec = mini([
  { top: 1, base: 1 },
  { top: 2.5, base: 2, base2: 3, hl: true },
]);
