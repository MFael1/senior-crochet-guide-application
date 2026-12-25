import React from 'react';
import { G, Path, Rect } from 'react-native-svg';
import { Frame, Pt, ellipseArc, pt, r, smooth } from './geometry';
import { OUTLINE, P, YARN } from './palette';
import { Arrow, FocusOval, Strand, StrandPts } from './primitives';

/** Outline of a crochet hook in local coordinates: tip at the origin, shaft along +x, throat facing +y. */
export function hookOutline(k: number, length: number): string {
  const f = (n: number) => r(n * k);
  // A rounded head whose beak hangs slightly below the shaft, a clear throat, then a gentle slope back to the shaft.
  return [
    `M ${length} ${-k}`,
    `L ${f(1.0)} ${-k}`,
    `C ${f(-0.45)} ${-k} ${f(-0.75)} ${f(0.9)} ${f(0.4)} ${f(1.25)}`,
    `C ${f(0.95)} ${f(1.42)} ${f(1.55)} ${f(1.3)} ${f(1.78)} ${f(0.92)}`,
    `C ${f(1.86)} ${f(0.55)} ${f(1.86)} ${f(0.05)} ${f(2.05)} ${f(-0.3)}`,
    `C ${f(2.45)} ${f(-0.42)} ${f(3.2)} ${f(0.3)} ${f(3.75)} ${f(0.85)}`,
    `C ${f(3.95)} ${k} ${f(4.2)} ${k} ${f(4.5)} ${k}`,
    `L ${length} ${k}`,
    'Z',
  ].join(' ');
}

export type HookOpts = {
  /** Card position of the hook tip. */
  at: Pt;
  /** Rotation of the shaft (degrees). 0 = head points left, handle right. Negative tilts the handle up. */
  angle?: number;
  /** Shaft half-thickness. */
  size?: number;
  /** Shaft length before the thumb rest. */
  length?: number;
  /** Number of loops sitting on the shaft. */
  loops?: number;
  /** Colors of each loop, nearest the head first. */
  loopColors?: string[];
  /** Yarn wrapped over the hook and caught in the throat. */
  yarnOver?: boolean;
  /** Where the working yarn comes from (card coordinates), usually the left hand. */
  yarnFrom?: Pt;
  /** Where the yarn goes after the throat (card coordinates). Defaults to curling back behind the hook. */
  yarnTo?: Pt[];
  /** Index of the loop (nearest head = 0) that has legs running down to a point. */
  legsTo?: { loop: number; to: Pt; spread?: number } | { loop: number; to: Pt; spread?: number }[];
  /** Index of loop to draw with a hanging tail (e.g. slip knot tail). */
  color?: string;
  /** Hide the handle beyond the thumb rest. */
  short?: boolean;
  /** Length of the handle beyond the thumb rest. */
  handleLength?: number;
  /** Color of the thumb rest. */
  restColor?: string;
};

export const LOOP_GAP = 40;

export function loopX(size: number, i: number) {
  return size * 4.9 + 22 + i * LOOP_GAP;
}

/** Builds the three drawing layers of a hook with its loops so fabric can be layered around it. */
export function buildHook(o: HookOpts) {
  const size = o.size ?? 16;
  const length = o.length ?? 250;
  const angle = o.angle ?? -28;
  const f = new Frame(o.at[0], o.at[1], angle);
  const loops = o.loops ?? 0;
  const ry = size + 18;
  const rx = 15;
  const loopEls: { back: React.ReactNode; front: React.ReactNode }[] = [];
  for (let i = 0; i < loops; i++) {
    const cx = loopX(size, i);
    const color = o.loopColors?.[i] ?? P.yellow;
    const full = ellipseArc(cx, 0, rx, ry, 0, 360, -12, 24);
    const frontArc = ellipseArc(cx, 0, rx, ry, 105, 255, -12, 10);
    loopEls.push({
      back: <Strand key={`lb${i}`} d={full} color={color} width={11} />,
      front: <Strand key={`lf${i}`} d={frontArc} color={color} width={11} />,
    });
  }

  // legs from a loop down to a point in the fabric (drawn in card coordinates)
  const legSpecs = o.legsTo ? (Array.isArray(o.legsTo) ? o.legsTo : [o.legsTo]) : [];
  const legs = (
    <G>
      {legSpecs
        .filter((l) => l.loop < loops)
        .map((l, i) => {
          const cx = loopX(size, l.loop);
          const spread = l.spread ?? 10;
          const a = f.g(cx - rx * 0.6, ry * 0.85);
          const b = f.g(cx + rx * 0.6, ry * 0.85);
          const to = l.to;
          const mid: Pt = [(a[0] + to[0]) / 2, (a[1] + to[1]) / 2];
          return (
            <G key={i}>
              <StrandPts points={[a, [mid[0] - spread, mid[1]], [to[0] - spread * 0.6, to[1]]]} width={9} />
              <StrandPts points={[b, [mid[0] + spread, mid[1]], [to[0] + spread * 0.6, to[1]]]} width={9} />
            </G>
          );
        })}
    </G>
  );

  // yarn over: working yarn comes from behind, passes over the top of the hook to the front and is caught in the throat
  let yoBack: React.ReactNode = null;
  let yoFront: React.ReactNode = null;
  if (o.yarnOver) {
    const k = size;
    const top = f.g(k * 2.75, -k - 8);
    const inThroat = f.g(k * 2.45, k * 0.1);
    const below = f.g(k * 2.35, k + 14);
    const from = o.yarnFrom ?? f.g(-60, -110);
    const midBack: Pt = [(from[0] + top[0]) / 2 + 10, (from[1] + top[1]) / 2 - 8];
    yoBack = (
      <G>
        <StrandPts points={[from, midBack, f.g(k * 3.2, -k - 22), top]} />
        {o.yarnTo ? <StrandPts points={[below, ...o.yarnTo]} /> : <StrandPts points={[below, f.g(k * 3.0, k + 10), f.g(k * 3.6, k * 0.3)]} />}
      </G>
    );
    yoFront = <StrandPts points={[top, f.g(k * 2.45, -k + 2), inThroat, below]} />;
  }

  const thumbX = length;
  const body = (
    <G transform={f.transform}>
      {!o.short ? (
        <Rect x={thumbX + 70} y={-size * 0.85} width={o.handleLength ?? 260} height={size * 1.7} rx={size * 0.85} fill={P.steelDark} stroke={P.navy} strokeWidth={OUTLINE} />
      ) : null}
      <Path d={hookOutline(size, thumbX + 20)} fill={o.color ?? P.steel} stroke={P.navy} strokeWidth={OUTLINE} strokeLinejoin="round" />
      <Rect x={thumbX} y={-size * 1.45} width={80} height={size * 2.9} rx={size * 0.9} fill={o.restColor ?? P.steelDark} stroke={P.navy} strokeWidth={OUTLINE} />
      <Path d={`M ${size * 4.6} ${-size * 0.45} L ${thumbX - 10} ${-size * 0.45}`} stroke={P.white} strokeWidth={Math.max(2, size * 0.28)} strokeLinecap="round" opacity={0.75} />
    </G>
  );

  const back = (
    <G>
      {yoBack}
      <G transform={f.transform}>{loopEls.map((l) => l.back)}</G>
    </G>
  );
  const front = (
    <G>
      <G transform={f.transform}>{loopEls.map((l) => l.front)}</G>
      {legs}
      {yoFront}
    </G>
  );

  return {
    frame: f,
    back,
    body,
    front,
    size,
    /** card position of loop i (nearest head = 0) */
    loopAt: (i: number) => f.g(loopX(size, i), 0),
    throat: f.g(size * 2.1, size * 0.2),
    tip: f.g(0, 0),
    /** Arrow showing the yarn wrapping over the hook (back to front). */
    yoArrow: () => <Arrow from={f.g(size * 4.6, -size - 52)} via={f.g(-size * 0.6, -size - 78)} to={f.g(-size * 1.5, size * 0.4)} />,
    /** Arrow showing the caught yarn being pulled through `n` loops. */
    pullArrow: (n: number) => {
      const end = loopX(size, Math.max(0, n - 1));
      return <Arrow from={f.g(size * 0.4, size + 50)} via={f.g((end + size) / 2, size + 92)} to={f.g(end + 52, size + 44)} />;
    },
    /** Focus ring around the first `n` loops on the hook. */
    loopsFocus: (n: number) => {
      const a = loopX(size, 0);
      const b = loopX(size, Math.max(0, n - 1));
      return <FocusOval at={f.g((a + b) / 2, 0)} rx={(b - a) / 2 + 34} ry={size + 34} rot={angle} />;
    },
  };
}

/** A hook on its own, with optional loops, all in one element. */
export function Hook(props: HookOpts) {
  const h = buildHook(props);
  return (
    <G>
      {h.back}
      {h.body}
      {h.front}
    </G>
  );
}

/** Helper for a free-hanging working yarn going from a loop to the yarn source. */
export function workingYarn(points: Pt[]) {
  return <StrandPts points={points} />;
}

export { pt, smooth, YARN };
