import React from 'react';
import { G } from 'react-native-svg';
import { Pt, pt, r, smooth } from './geometry';
import { P } from './palette';
import { Strand } from './primitives';

export type StitchKind = 'ch' | 'slst' | 'sc' | 'hdc' | 'dc';

export const STITCH_HEIGHT: Record<StitchKind, number> = { ch: 0, slst: 10, sc: 40, hdc: 58, dc: 82 };

/** Top half (back loop) and bottom half (front loop) of an almond-shaped link centred at c, rotated by `rot` degrees. */
export function linkHalves(c: Pt, w = 48, h = 16, rot = 0) {
  const [x, y] = c;
  const a = (rot * Math.PI) / 180;
  const R = (lx: number, ly: number): Pt => [x + lx * Math.cos(a) - ly * Math.sin(a), y + lx * Math.sin(a) + ly * Math.cos(a)];
  const hw = w / 2;
  const L = R(-hw, 0);
  const Rr = R(hw, 0);
  const T = R(0, -h * 1.6);
  const B = R(0, h * 1.6);
  return {
    top: `M ${pt(L)} Q ${pt(T)} ${pt(Rr)}`,
    bottom: `M ${pt(L)} Q ${pt(B)} ${pt(Rr)}`,
  };
}

export type ChainLink = { at: Pt; color?: string; rot?: number; w?: number };

/** A run of interlocking chain links. Bottom arcs are drawn first, then top arcs, which makes them look woven. */
export function ChainLinks({ links, width = 10 }: { links: ChainLink[]; width?: number }) {
  const halves = links.map((l) => ({ ...linkHalves(l.at, l.w ?? 48, 16, l.rot ?? 0), color: l.color ?? P.cream }));
  return (
    <G>
      {halves.map((h, i) => (
        <Strand key={`b${i}`} d={h.bottom} color={h.color} width={width} />
      ))}
      {halves.map((h, i) => (
        <Strand key={`t${i}`} d={h.top} color={h.color} width={width} />
      ))}
    </G>
  );
}

/** Chain links along a straight line, spaced so neighbours overlap. */
export function chainAlong(from: Pt, to: Pt, n: number, color: string = P.cream, w = 48): ChainLink[] {
  const out: ChainLink[] = [];
  const ang = (Math.atan2(to[1] - from[1], to[0] - from[0]) * 180) / Math.PI;
  const rot = Math.abs(ang) > 90 ? ang + 180 : ang;
  for (let i = 0; i < n; i++) {
    const t = n === 1 ? 0 : i / (n - 1);
    out.push({ at: [from[0] + (to[0] - from[0]) * t, from[1] + (to[1] - from[1]) * t], color, rot, w });
  }
  return out;
}

/** n links starting at `from` heading in direction `deg`, each `step` apart. */
export function chainFrom(from: Pt, deg: number, n: number, color: string = P.cream, step = 40): ChainLink[] {
  const a = (deg * Math.PI) / 180;
  const to: Pt = [from[0] + Math.cos(a) * step * (n - 1), from[1] + Math.sin(a) * step * (n - 1)];
  return chainAlong(from, to, n, color);
}

/** Post (the body) of one stitch, from its base up to its top link. */
export function StitchPost({ kind, base, color = P.cream, width = 10 }: { kind: StitchKind; base: Pt; color?: string; width?: number }) {
  const h = STITCH_HEIGHT[kind];
  const [x, y] = base;
  const top = y - h;
  if (kind === 'ch' || kind === 'slst') return null;
  if (kind === 'sc') {
    return (
      <G>
        <Strand d={`M ${x - 13} ${y} Q ${x - 3} ${y - h * 0.5} ${x + 9} ${top + 6}`} color={color} width={width} />
        <Strand d={`M ${x + 13} ${y} Q ${x + 3} ${y - h * 0.5} ${x - 9} ${top + 6}`} color={color} width={width} />
      </G>
    );
  }
  if (kind === 'hdc') {
    return (
      <G>
        <Strand d={`M ${x - 11} ${y} L ${x - 10} ${top + 7}`} color={color} width={width} />
        <Strand d={`M ${x + 11} ${y} L ${x + 10} ${top + 7}`} color={color} width={width} />
        <Strand d={`M ${x - 19} ${top + 22} Q ${x} ${top + 14} ${x + 19} ${top + 22}`} color={color} width={width} />
      </G>
    );
  }
  // dc: tall post with one diagonal wrap
  return (
    <G>
      <Strand d={`M ${x - 11} ${y} L ${x - 10} ${top + 7}`} color={color} width={width} />
      <Strand d={`M ${x + 11} ${y} L ${x + 10} ${top + 7}`} color={color} width={width} />
      <Strand d={`M ${x - 18} ${y - h * 0.36} L ${x + 18} ${y - h * 0.6}`} color={color} width={width} />
    </G>
  );
}

export type RowSpec = {
  kind: StitchKind;
  /** First and last slot filled (inclusive). Slots count from the left. */
  from: number;
  to: number;
  color?: string;
  /** Slots drawn in a highlight color. */
  highlight?: number[];
};

export type FabricSpec = {
  /** Card x of slot 0. */
  x0: number;
  /** Card y of the foundation chain centre line. */
  y0: number;
  /** Distance between slots. */
  gap?: number;
  rows: RowSpec[];
  /** Link a hook is pushed through: drawn in front of the hook. */
  pierce?: { row: number; slot: number };
  /** Turning chain drawn at one end of a row. */
  turning?: { row: number; side: 'left' | 'right'; count: number };
  highlightColor?: string;
};

/** Lays out rows of stitches on a foundation chain and returns back/front layers. */
export function buildFabric(spec: FabricSpec) {
  const gap = spec.gap ?? 46;
  const back: React.ReactNode[] = [];
  const front: React.ReactNode[] = [];
  const topYs: number[] = [];
  let turnTop: Pt | null = null;
  let baseY = spec.y0;
  spec.rows.forEach((row, ri) => {
    const isChain = row.kind === 'ch';
    const h = isChain ? 0 : STITCH_HEIGHT[row.kind];
    const topY = isChain ? baseY : baseY - h - 6;
    const posts: React.ReactNode[] = [];
    const links: { at: Pt; color: string; pierced: boolean }[] = [];
    for (let s = row.from; s <= row.to; s++) {
      const x = spec.x0 + s * gap;
      const color = row.highlight?.includes(s) ? spec.highlightColor ?? P.yellow : row.color ?? P.cream;
      if (!isChain) posts.push(<StitchPost key={`p${ri}-${s}`} kind={row.kind} base={[x, baseY - 4]} color={color} />);
      const pierced = !!spec.pierce && spec.pierce.row === ri && spec.pierce.slot === s;
      links.push({ at: [x, topY], color, pierced });
    }
    back.push(<G key={`posts${ri}`}>{posts}</G>);
    const normal = links.filter((l) => !l.pierced);
    back.push(<ChainLinks key={`links${ri}`} links={normal.map((l) => ({ at: l.at, color: l.color }))} />);
    const pierced = links.filter((l) => l.pierced);
    if (pierced.length) front.push(<ChainLinks key={`pl${ri}`} links={pierced.map((l) => ({ at: l.at, color: l.color }))} />);
    if (spec.turning && spec.turning.row === ri) {
      const slot = spec.turning.side === 'right' ? row.to + 1 : row.from - 1;
      const x = spec.x0 + slot * gap - (spec.turning.side === 'right' ? 6 : -6);
      const tl: { at: Pt; color: string }[] = [];
      for (let i = 0; i < spec.turning.count; i++) tl.push({ at: [x, topY - 8 - i * 32], color: row.color ?? P.cream });
      back.push(<VerticalChain key={`turn${ri}`} links={tl} />);
      turnTop = [x, topY - 8 - (spec.turning.count - 1) * 32 - 20];
    }
    topYs.push(topY);
    baseY = topY;
  });
  return {
    back: <G>{back}</G>,
    front: <G>{front}</G>,
    /** Card position of the top link of a slot in a row. */
    top: (row: number, slot: number): Pt => [spec.x0 + slot * gap, topYs[row] ?? spec.y0],
    /** Top of the turning chain, if any. */
    turnTop: () => turnTop,
    gap,
  };
}

/** Chain links stacked vertically (turning chain). */
export function VerticalChain({ links }: { links: { at: Pt; color: string }[] }) {
  return (
    <G>
      {links.map((l, i) => {
        const [x, y] = l.at;
        const d = `M ${x} ${y + 20} Q ${x - 26} ${y} ${x} ${y - 20} Q ${x + 26} ${y} ${x} ${y + 20}`;
        return <Strand key={i} d={d} color={l.color} width={10} />;
      })}
    </G>
  );
}

export function Fabric(spec: FabricSpec) {
  const f = buildFabric(spec);
  return (
    <G>
      {f.back}
      {f.front}
    </G>
  );
}

/** A loose strand of yarn through points (card coordinates). */
export function Tail({ points, color = P.yellow }: { points: Pt[]; color?: string }) {
  return <Strand d={smooth(points)} color={color} />;
}
