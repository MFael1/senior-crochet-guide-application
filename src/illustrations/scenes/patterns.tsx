import React from 'react';
import { Circle, Ellipse, G, Path, Rect } from 'react-native-svg';
import { ChainLinks, RowSpec, StitchKind, chainAlong, linkHalves } from '../fabric';
import { Pt, ellipseArc, r } from '../geometry';
import { P } from '../palette';
import { Arrow, Spotlight, Strand } from '../primitives';
import { MiniDec, MiniInc } from './grow';
import { RingOfStitches } from './finish';
import { rowScene } from './row';

/* ---------------------------------------------------------------
 * Stitch pictures used by abbreviations, US/UK terms and games
 * ------------------------------------------------------------- */

/** Three highlighted stitches of one kind standing on a row of single crochet. */
export const stitchPicture = (kind: StitchKind, noSpot = false) => () => (
  <G transform="translate(200 230) scale(1.35) translate(-200 -230)">
    {rowScene({
      rows: [{ kind: 'ch', from: 0.5, to: 3.5 }, { kind: 'sc', from: 1, to: 3 }, { kind, from: 1, to: 3, highlight: [1, 2, 3] } as RowSpec],
      target: { row: 0, slot: 0 },
      anchor: null,
      loops: 0,
      noHook: true,
      noSpot,
      x0: 108,
      y0: kind === 'dc' ? 320 : kind === 'hdc' ? 300 : 280,
    })}
  </G>
);

export const AbbrCh = () => (
  <G>
    <Spotlight at={[200, 210]} radius={165} />
    <ChainLinks links={chainAlong([84, 220], [316, 220], 6, P.yellow, 54)} width={11} />
  </G>
);
const AbbrChBare = () => <ChainLinks links={chainAlong([84, 220], [316, 220], 6, P.yellow, 54)} width={11} />;
export const AbbrSlst = stitchPicture('slst');
export const AbbrSc = stitchPicture('sc');
export const AbbrHdc = stitchPicture('hdc');
export const AbbrDc = stitchPicture('dc');
export const AbbrInc = MiniInc;
export const AbbrDec = MiniDec;
/** One stitch picked out in a round. */
export const AbbrSt = () => (
  <G>
    <Spotlight at={[200, 210]} radius={165} />
    <Strand d={ellipseArc(200, 220, 46, 46, 0, 360, 0, 24)} color={P.cream} />
    <RingOfStitches center={[200, 220]} radius={46} n={8} color={P.cream} />
    <RingOfStitches center={[200, 220]} radius={46} n={1} color={P.yellow} start={-90} />
  </G>
);

/* ---------------------------------------------------------------
 * Flat circles: rounds of 6, 12, 18, 24 stitches
 * ------------------------------------------------------------- */

const RADII = [34, 68, 102, 136];

/** A flat circle seen from above: each round is a ring of stitch tops with short posts. The newest round is yellow. */
export function FlatCircle({ rounds, center = [200, 214] as Pt, newest = true, color = P.cream, scale = 1 }: { rounds: number; center?: Pt; newest?: boolean; color?: string; scale?: number }) {
  const els: React.ReactNode[] = [];
  for (let k = 0; k < rounds; k++) {
    const n = 6 * (k + 1);
    const rad = RADII[k];
    const inner = k === 0 ? 10 : RADII[k - 1] + 10;
    const c = newest && k === rounds - 1 ? P.yellow : color;
    for (let i = 0; i < n; i++) {
      const a = ((i + 0.5) / n) * 360 - 90;
      const t = (a * Math.PI) / 180;
      const p1: Pt = [Math.cos(t) * inner, Math.sin(t) * inner];
      const p2: Pt = [Math.cos(t) * (rad - 10), Math.sin(t) * (rad - 10)];
      els.push(<Strand key={`p${k}-${i}`} d={`M ${r(p1[0])} ${r(p1[1])} L ${r(p2[0])} ${r(p2[1])}`} color={c} width={7} edge={3} />);
    }
    const halves = Array.from({ length: n }, (_, i) => {
      const a = ((i + 0.5) / n) * 360 - 90;
      const t = (a * Math.PI) / 180;
      return { h: linkHalves([Math.cos(t) * rad, Math.sin(t) * rad], (2 * Math.PI * rad) / n + 6, 9, a + 90), c };
    });
    halves.forEach((x, i) => els.push(<Strand key={`b${k}-${i}`} d={x.h.bottom} color={x.c} width={8} edge={3} />));
    halves.forEach((x, i) => els.push(<Strand key={`t${k}-${i}`} d={x.h.top} color={x.c} width={8} edge={3} />));
  }
  return <G transform={`translate(${r(center[0])} ${r(center[1])}) scale(${scale})`}>{els}</G>;
}

const circleCard = (rounds: number) => () => (
  <G>
    <Spotlight at={[200, 214]} radius={165} />
    <FlatCircle rounds={rounds} scale={Math.min(2.1, 122 / RADII[rounds - 1])} />
  </G>
);
export const Pat1 = circleCard(1);
export const Pat2 = circleCard(2);
export const Pat3 = circleCard(3);
export const Pat4 = circleCard(4);

/** Rows go back and forth: two rows with a turning chain and a U-turn arrow. */
export const Pat5 = () =>
  rowScene({
    rows: [{ kind: 'ch', from: 0, to: 5 }, { kind: 'sc', from: 0, to: 5 }, { kind: 'sc', from: 0, to: 5, highlight: [0, 1, 2, 3, 4, 5] }],
    turning: { row: 2, side: 'right', count: 1 },
    target: { row: 0, slot: 0 },
    anchor: null,
    loops: 0,
    noHook: true,
    x0: 72,
    y0: 330,
    extra: <Arrow from={[60, 150]} via={[200, 80]} to={[340, 150]} />,
  });

/* ---------------------------------------------------------------
 * Chart symbols
 * ------------------------------------------------------------- */

/** Draws a chart symbol in cream with a navy edge, centred at `at`, `s` = size. */
export function ChartSymbol({ kind, at, s = 1, color = P.cream }: { kind: StitchKind; at: Pt; s?: number; color?: string }) {
  const [x, y] = at;
  const line = (d: string, w = 9) => (
    <G>
      <Path d={d} stroke={P.navy} strokeWidth={(w + 8) * s} strokeLinecap="round" fill="none" />
      <Path d={d} stroke={color} strokeWidth={w * s} strokeLinecap="round" fill="none" />
    </G>
  );
  const k = (n: number) => r(n * s);
  if (kind === 'ch')
    return (
      <G>
        <Ellipse cx={x} cy={y} rx={k(34)} ry={k(18)} fill="none" stroke={P.navy} strokeWidth={k(17)} />
        <Ellipse cx={x} cy={y} rx={k(34)} ry={k(18)} fill="none" stroke={color} strokeWidth={k(9)} />
      </G>
    );
  if (kind === 'slst') return <Circle cx={x} cy={y} r={k(18)} fill={color} stroke={P.navy} strokeWidth={k(5)} />;
  if (kind === 'sc') return line(`M ${x - k(26)} ${y - k(26)} L ${x + k(26)} ${y + k(26)} M ${x + k(26)} ${y - k(26)} L ${x - k(26)} ${y + k(26)}`);
  if (kind === 'hdc') return line(`M ${x - k(30)} ${y - k(40)} L ${x + k(30)} ${y - k(40)} M ${x} ${y - k(40)} L ${x} ${y + k(42)}`);
  return line(`M ${x - k(30)} ${y - k(52)} L ${x + k(30)} ${y - k(52)} M ${x} ${y - k(52)} L ${x} ${y + k(52)} M ${x - k(18)} ${y + k(4)} L ${x + k(18)} ${y - k(18)}`);
}

const symbolCard = (kind: StitchKind) => () => (
  <G>
    <Spotlight at={[200, 210]} radius={165} />
    <ChartSymbol kind={kind} at={[200, 214]} s={2.1} />
  </G>
);
export const SymbolCh = symbolCard('ch');
export const SymbolSlst = symbolCard('slst');
export const SymbolSc = symbolCard('sc');
export const SymbolHdc = symbolCard('hdc');
export const SymbolDc = symbolCard('dc');

/** Lesson steps: the symbol on a small paper card beside the real stitch. */
const symWithStitch = (kind: StitchKind) => () => {
  const picture = kind === 'ch' ? AbbrChBare : stitchPicture(kind, true);
  return (
    <G>
      <Spotlight at={[200, 210]} radius={165} />
      <Rect x={40} y={118} width={136} height={170} rx={20} fill={P.cream} stroke={P.navy} strokeWidth={6} />
      <ChartSymbol kind={kind} at={[108, 203]} s={1.25} color={P.navy} />
      <G transform="translate(278 210) scale(0.55) translate(-200 -220)">{picture()}</G>
    </G>
  );
};
export const SymCh = symWithStitch('ch');
export const SymSlst = symWithStitch('slst');
export const SymSc = symWithStitch('sc');
export const SymHdc = symWithStitch('hdc');
export const SymDc = symWithStitch('dc');

/** A round chart: a chain ring, 6 x in round 1, 12 x in round 2, read from the centre out. */
export const SymChart = () => {
  const c: Pt = [200, 214];
  const ring = Array.from({ length: 6 }, (_, i) => (i * 60 * Math.PI) / 180);
  const r1 = Array.from({ length: 6 }, (_, i) => ((i * 60 + 30) * Math.PI) / 180);
  const r2 = Array.from({ length: 12 }, (_, i) => ((i * 30 + 15) * Math.PI) / 180);
  return (
    <G>
      <Spotlight at={c} radius={165} />
      {ring.map((a, i) => (
        <G key={`c${i}`} transform={`rotate(${r((a * 180) / Math.PI + 90)} ${c[0] + Math.cos(a) * 30} ${c[1] + Math.sin(a) * 30})`}>
          <ChartSymbol kind="ch" at={[c[0] + Math.cos(a) * 30, c[1] + Math.sin(a) * 30]} s={0.45} />
        </G>
      ))}
      {r1.map((a, i) => (
        <ChartSymbol key={`a${i}`} kind="sc" at={[c[0] + Math.cos(a) * 76, c[1] + Math.sin(a) * 76]} s={0.55} color={P.yellow} />
      ))}
      {r2.map((a, i) => (
        <ChartSymbol key={`b${i}`} kind="sc" at={[c[0] + Math.cos(a) * 128, c[1] + Math.sin(a) * 128]} s={0.5} />
      ))}
      <Arrow from={[c[0] + 10, c[1] + 4]} via={[c[0] + 60, c[1] - 40]} to={[c[0] + 150, c[1] - 120]} />
    </G>
  );
};

/* ---------------------------------------------------------------
 * US and UK terms
 * ------------------------------------------------------------- */

export const Ukus1 = AbbrSc;
export const Ukus2 = AbbrHdc;
export const Ukus3 = AbbrDc;

/** A short and a tall stitch side by side: the same name can mean either. */
export const Ukus4 = () => (
  <G>
    <Spotlight at={[200, 210]} radius={165} />
    <G transform="translate(118 214) scale(0.62) translate(-200 -220)">{stitchPicture('sc', true)()}</G>
    <G transform="translate(288 214) scale(0.62) translate(-200 -220)">{stitchPicture('dc', true)()}</G>
    <Path d="M 200 120 L 200 320" stroke={P.navy} strokeWidth={6} strokeDasharray="4 14" strokeLinecap="round" />
  </G>
);

/** A large on/off switch, like the one in Settings. */
export const Ukus5 = () => (
  <G>
    <Spotlight at={[200, 210]} radius={165} />
    <Rect x={90} y={160} width={220} height={110} rx={55} fill={P.yellow} stroke={P.navy} strokeWidth={6} />
    <Circle cx={255} cy={215} r={42} fill={P.cream} stroke={P.navy} strokeWidth={6} />
    <Arrow from={[150, 330]} via={[200, 360]} to={[256, 318]} />
  </G>
);
