import React from 'react';
import { G } from 'react-native-svg';
import { Pt } from '../geometry';
import { buildHook, loopX } from '../hook';
import { FabricSpec, buildFabric } from '../fabric';
import { Arrow, FocusRing, Spotlight, StrandPts } from '../primitives';

export type RowSceneOpts = {
  rows: FabricSpec['rows'];
  /** Row and slot the hook goes into (or hovers above). */
  target: { row: number; slot: number };
  /** Hook pushed through the target stitch. */
  inserted?: boolean;
  /** Loops on the hook, including any yarn-over wraps on the shaft. */
  loops: number;
  /** Yarn wrapped over the hook and caught in the throat. */
  yo?: boolean;
  /** Newest loop (nearest head) still has legs down to the target stitch. */
  legs?: boolean;
  /** Loops 0, 1, … each with legs down to these stitches (decreases). */
  legsAt?: { row: number; slot: number }[];
  arrow?: 'insert' | 'yo' | 'pullUp' | 'pull' | 'none';
  /** Number of loops to pull through (focus + arrow). */
  through?: number;
  focus?: 'stitch' | 'loops' | 'none';
  /** Where the last loop on the hook is anchored (defaults to the stitch to the right of the target). */
  anchor?: { row: number; slot: number } | 'turning' | null;
  turning?: FabricSpec['turning'];
  x0?: number;
  /** Card x where the target stitch is placed (ignored when x0 is given). */
  focusX?: number;
  y0?: number;
  gap?: number;
  /** How high the hook hovers above the target when not inserted. */
  lift?: number;
  angle?: number;
  highlightColor?: string;
  extra?: React.ReactNode;
  /** Draw only the fabric (no hook or yarn). */
  noHook?: boolean;
  /** Leave out the soft spotlight behind the scene. */
  noSpot?: boolean;
  /** Optional chain tail hanging from the slip knot end of the foundation chain. */
  tail?: boolean;
};

/** The standard scene for any stitch worked into a row: fabric, hook, loops, focus ring and arrow. */
export function rowScene(o: RowSceneOpts) {
  const gap = o.gap ?? 46;
  const fab = buildFabric({
    x0: o.x0 ?? (o.focusX ?? 165) - o.target.slot * gap,
    y0: o.y0 ?? 300,
    gap: o.gap,
    rows: o.rows,
    pierce: o.inserted ? { row: o.target.row, slot: o.target.slot } : undefined,
    turning: o.turning,
    highlightColor: o.highlightColor,
  });
  const t = fab.top(o.target.row, o.target.slot);
  const lift = o.lift ?? 62;
  const angle = o.angle ?? -30;
  const anchorSpec = o.anchor === null ? null : o.anchor ?? { row: o.target.row, slot: o.target.slot + 1 };
  const anchorPt: Pt | null = anchorSpec ? (anchorSpec === 'turning' ? fab.turnTop() ?? t : fab.top(anchorSpec.row, anchorSpec.slot)) : null;
  const size = 16;
  const rad = (angle * Math.PI) / 180;
  // place the hook so that a given loop sits at a given point
  const tipFor = (loopIndex: number, at: Pt): Pt => {
    const lx = loopX(size, loopIndex);
    return [at[0] - lx * Math.cos(rad), at[1] - lx * Math.sin(rad)];
  };
  let tip: Pt;
  if (o.inserted) tip = [t[0] - 20, t[1] + 6];
  else if (o.legs) tip = tipFor(0, [t[0] + 8, t[1] - (o.lift ?? 96)]);
  else if (o.legsAt?.length) {
    const l0 = fab.top(o.legsAt[0].row, o.legsAt[0].slot);
    tip = tipFor(0, [l0[0] + 8, l0[1] - (o.lift ?? 96)]);
  }
  else if (anchorPt) tip = tipFor(o.loops - 1, [anchorPt[0] + 4, anchorPt[1] - lift]);
  else tip = [t[0] + 4, t[1] - lift];
  const h = buildHook({
    at: tip,
    angle,
    loops: o.loops,
    yarnOver: o.yo,
    yarnFrom: [tip[0] - 10, -12],
    legsTo: o.legs
      ? { loop: 0, to: [t[0], t[1] + 8], spread: 8 }
      : o.legsAt?.map((l, i) => {
          const p = fab.top(l.row, l.slot);
          return { loop: i, to: [p[0], p[1] + 8] as Pt, spread: 7 };
        }),
  });
  const lastLoop = o.loops - 1;
  let anchor: React.ReactNode = null;
  if (anchorPt && o.loops > 0) {
    const a = anchorPt;
    const lx = loopX(h.size, lastLoop);
    const from = h.frame.g(lx + 4, h.size + 17);
    anchor = <StrandPts points={[from, [(from[0] + a[0]) / 2 + 6, (from[1] + a[1]) / 2], [a[0] + 10, a[1] - 4]]} width={10} />;
  }
  const working = !o.yo && o.loops > 0 ? (
    <StrandPts
      points={[h.frame.g(loopX(h.size, lastLoop) + 6, -h.size - 16), h.frame.g(loopX(h.size, lastLoop) - 30, -h.size - 60), [tip[0] + 6, 40], [tip[0] - 10, -12]]}
    />
  ) : null;
  const through = o.through ?? o.loops;
  return (
    <G>
      {o.noSpot ? null : <Spotlight at={[200, 220]} radius={165} />}
      {fab.back}
      {o.noHook ? null : (
        <G>
          {anchor}
          {working}
          {h.back}
          {h.body}
          {h.front}
        </G>
      )}
      {fab.front}
      {o.extra}
      {o.focus === 'stitch' ? <FocusRing at={[t[0], t[1] + 2]} radius={30} /> : null}
      {o.focus === 'loops' ? h.loopsFocus(through) : null}
      {o.arrow === 'insert' ? <Arrow from={[t[0] + 70, t[1] - 96]} via={[t[0] - 30, t[1] - 90]} to={[t[0] - 6, t[1] - 30]} /> : null}
      {o.arrow === 'yo' ? h.yoArrow() : null}
      {o.arrow === 'pullUp' ? <Arrow from={[t[0] + 52, t[1] - 4]} via={[t[0] + 74, t[1] - 50]} to={[t[0] + 46, t[1] - lift - 24]} /> : null}
      {o.arrow === 'pull' ? h.pullArrow(through) : null}
    </G>
  );
}
