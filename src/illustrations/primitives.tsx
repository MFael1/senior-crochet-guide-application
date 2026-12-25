import React from 'react';
import { Circle, Ellipse, G, Path, Polygon } from 'react-native-svg';
import { OUTLINE, P, YARN, YARN_EDGE } from './palette';
import { Pt, ellipseArc, pt, r, smooth } from './geometry';

type StrandProps = {
  d: string;
  color?: string;
  width?: number;
  edge?: number;
};

/** A strand of yarn: a thick colored stroke with a dark navy outline. */
export function Strand({ d, color = P.yellow, width = YARN, edge = YARN_EDGE }: StrandProps) {
  return (
    <G>
      <Path d={d} stroke={P.navy} strokeWidth={width + edge * 2} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <Path d={d} stroke={color} strokeWidth={width} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </G>
  );
}

/** Strand through a list of points. */
export function StrandPts({ points, closed, ...rest }: Omit<StrandProps, 'd'> & { points: Pt[]; closed?: boolean }) {
  return <Strand d={smooth(points, closed)} {...rest} />;
}

/**
 * The single, subtle curved arrow used to show the direction yarn or hook moves.
 * Drawn as a quadratic curve from `from` to `to`, bending towards `via`.
 */
export function Arrow({ from, via, to, color = P.cream }: { from: Pt; via: Pt; to: Pt; color?: string }) {
  // shorten the shaft so the head sits at `to`
  const dx = to[0] - via[0];
  const dy = to[1] - via[1];
  const len = Math.hypot(dx, dy) || 1;
  const ux = dx / len;
  const uy = dy / len;
  const head = 20;
  const base: Pt = [to[0] - ux * head * 0.8, to[1] - uy * head * 0.8];
  const d = `M ${pt(from)} Q ${pt(via)} ${pt(base)}`;
  const left: Pt = [to[0] - ux * head - uy * head * 0.62, to[1] - uy * head + ux * head * 0.62];
  const right: Pt = [to[0] - ux * head + uy * head * 0.62, to[1] - uy * head - ux * head * 0.62];
  const tri = `${pt(to)} ${pt(left)} ${pt(right)}`;
  return (
    <G>
      <Path d={d} stroke={P.navy} strokeWidth={13} fill="none" strokeLinecap="round" />
      <Polygon points={tri} fill={P.navy} stroke={P.navy} strokeWidth={9} strokeLinejoin="round" />
      <Path d={d} stroke={color} strokeWidth={5} fill="none" strokeLinecap="round" strokeDasharray="1 0" />
      <Polygon points={tri} fill={color} stroke={color} strokeWidth={1} strokeLinejoin="round" />
    </G>
  );
}

/** Coral focus ring with a cream edge: shows exactly where the hook goes. */
export function FocusRing({ at, radius = 30 }: { at: Pt; radius?: number }) {
  return (
    <G>
      <Circle cx={r(at[0])} cy={r(at[1])} r={radius} stroke={P.navy} strokeWidth={17} fill="none" />
      <Circle cx={r(at[0])} cy={r(at[1])} r={radius} stroke={P.cream} strokeWidth={13} fill="none" />
      <Circle cx={r(at[0])} cy={r(at[1])} r={radius} stroke={P.coral} strokeWidth={7} fill="none" />
    </G>
  );
}

/** Oval focus ring, for groups of loops. */
export function FocusOval({ at, rx, ry, rot = 0 }: { at: Pt; rx: number; ry: number; rot?: number }) {
  const t = `rotate(${r(rot)} ${r(at[0])} ${r(at[1])})`;
  return (
    <G transform={t}>
      <Ellipse cx={r(at[0])} cy={r(at[1])} rx={rx} ry={ry} stroke={P.navy} strokeWidth={17} fill="none" />
      <Ellipse cx={r(at[0])} cy={r(at[1])} rx={rx} ry={ry} stroke={P.cream} strokeWidth={13} fill="none" />
      <Ellipse cx={r(at[0])} cy={r(at[1])} rx={rx} ry={ry} stroke={P.coral} strokeWidth={7} fill="none" />
    </G>
  );
}

/** A ball of yarn with wrap lines. */
export function YarnBall({ at, radius = 46, color = P.yellow, tail, line = 4 }: { at: Pt; radius?: number; color?: string; tail?: Pt[]; line?: number }) {
  const [cx, cy] = at;
  const wraps = [
    ellipseArc(cx, cy, radius * 0.95, radius * 0.38, 200, 340, -30),
    ellipseArc(cx, cy, radius * 0.92, radius * 0.5, 190, 350, 35),
    ellipseArc(cx, cy, radius * 0.6, radius * 0.95, 110, 250, 10),
    ellipseArc(cx, cy, radius * 0.7, radius * 0.9, -70, 70, -20),
  ];
  return (
    <G>
      {tail ? <StrandPts points={tail} color={color} /> : null}
      <Circle cx={cx} cy={cy} r={radius} fill={color} stroke={P.navy} strokeWidth={OUTLINE} />
      {wraps.map((d, i) => (
        <Path key={i} d={d} stroke={P.navy} strokeWidth={line} fill="none" strokeLinecap="round" opacity={0.55} />
      ))}
    </G>
  );
}

/** Soft spotlight behind the subject to give depth. */
export function Spotlight({ at = [200, 210] as Pt, radius = 150 }: { at?: Pt; radius?: number }) {
  return <Circle cx={at[0]} cy={at[1]} r={radius} fill={P.slateLight} />;
}

/** Small tick, shown on a "correct" example. Uses no text. */
export function Tick({ at, size = 30, color = P.cream }: { at: Pt; size?: number; color?: string }) {
  const [x, y] = at;
  const s = size;
  const d = `M ${r(x - s * 0.5)} ${r(y)} L ${r(x - s * 0.12)} ${r(y + s * 0.38)} L ${r(x + s * 0.55)} ${r(y - s * 0.42)}`;
  return (
    <G>
      <Circle cx={x} cy={y} r={s * 0.95} fill={P.slateDark} stroke={P.navy} strokeWidth={5} />
      <Path d={d} stroke={color} strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </G>
  );
}

/** Small cross, shown on a "mistake" example. */
export function Cross({ at, size = 30 }: { at: Pt; size?: number }) {
  const [x, y] = at;
  const s = size * 0.42;
  return (
    <G>
      <Circle cx={x} cy={y} r={size * 0.95} fill={P.slateDark} stroke={P.navy} strokeWidth={5} />
      <Path d={`M ${x - s} ${y - s} L ${x + s} ${y + s} M ${x + s} ${y - s} L ${x - s} ${y + s}`} stroke={P.coral} strokeWidth={8} strokeLinecap="round" />
    </G>
  );
}
