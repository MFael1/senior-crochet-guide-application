import React from 'react';
import { G, Path } from 'react-native-svg';
import { buildFabric } from '../fabric';
import { Pt, ellipseArc, pt, smooth } from '../geometry';
import { buildHook, loopX } from '../hook';
import { OUTLINE, P } from '../palette';
import { Arrow, Spotlight, Strand, StrandPts, Tick } from '../primitives';

/** One finger: a capsule from base to tip, with a soft crease. */
function Finger({ base, tip, w, crease = true }: { base: Pt; tip: Pt; w: number; crease?: boolean }) {
  const dx = tip[0] - base[0];
  const dy = tip[1] - base[1];
  const len = Math.hypot(dx, dy) || 1;
  const ux = dx / len;
  const uy = dy / len;
  const nx = -uy * (w / 2);
  const ny = ux * (w / 2);
  const a: Pt = [base[0] + nx, base[1] + ny];
  const b: Pt = [tip[0] + nx, tip[1] + ny];
  const c: Pt = [tip[0] - nx, tip[1] - ny];
  const d: Pt = [base[0] - nx, base[1] - ny];
  const capB: Pt = [b[0] + ux * w * 0.62, b[1] + uy * w * 0.62];
  const capC: Pt = [c[0] + ux * w * 0.62, c[1] + uy * w * 0.62];
  const path = `M ${pt(d)} L ${pt(a)} L ${pt(b)} C ${pt(capB)} ${pt(capC)} ${pt(c)} Z`;
  const k = 0.55;
  const m: Pt = [base[0] + dx * k, base[1] + dy * k];
  return (
    <G>
      <Path d={path} fill={P.skin} stroke={P.navy} strokeWidth={OUTLINE} strokeLinejoin="round" />
      {crease ? (
        <Path d={`M ${pt([m[0] + nx * 0.5, m[1] + ny * 0.5])} L ${pt([m[0] - nx * 0.5, m[1] - ny * 0.5])}`} stroke={P.skinShade} strokeWidth={4} strokeLinecap="round" />
      ) : null}
    </G>
  );
}

function Blob({ points }: { points: Pt[] }) {
  return <Path d={smooth(points, true)} fill={P.skin} stroke={P.navy} strokeWidth={OUTLINE} strokeLinejoin="round" />;
}

/* ---------------------------------------------------------------
 * The yarn hand (left hand for right-handers), palm towards you.
 * ------------------------------------------------------------- */

const INDEX = { base: [244, 250] as Pt, tip: [266, 146] as Pt, w: 33 };
const LITTLE = { base: [140, 262] as Pt, tip: [112, 182] as Pt, w: 29 };
const THUMB = { base: [272, 318] as Pt, tip: [336, 254] as Pt, w: 37 };

function YarnHand() {
  return (
    <G>
      <Finger {...LITTLE} />
      <Finger base={[176, 250]} tip={[164, 146]} w={32} />
      <Finger base={[210, 246]} tip={[214, 128]} w={34} />
      <Finger {...INDEX} />
      <Blob points={[[124, 250], [200, 230], [276, 246], [292, 310], [272, 372], [256, 430], [150, 430], [128, 372], [118, 310]]} />
      <Path d="M 150 300 Q 200 286 250 300" stroke={P.skinShade} strokeWidth={4} fill="none" strokeLinecap="round" />
      <Finger {...THUMB} />
    </G>
  );
}

/** Yarn passing over the pointer finger (back to front) and up to the work. */
export const Hold3 = () => (
  <G>
    <Spotlight at={[200, 210]} radius={165} />
    {/* behind the finger, rising to the work */}
    <StrandPts points={[[252, 196], [300, 150], [340, 90], [352, -12]]} />
    <YarnHand />
    {/* in front: from below, across the palm to the finger */}
    <StrandPts points={[[60, 420], [140, 330], [214, 250], [258, 200], [276, 190]]} />
    <Arrow from={[320, 200]} via={[372, 150]} to={[372, 80]} />
  </G>
);

/** Yarn wrapped once around the little finger, then over the pointer finger. */
export const Hold4 = () => {
  const c: Pt = [126, 222];
  return (
    <G>
      <Spotlight at={[200, 210]} radius={165} />
      <StrandPts points={[[252, 196], [300, 150], [340, 90], [352, -12]]} />
      <Strand d={ellipseArc(c[0], c[1], 28, 12, 180, 360, -20, 10)} />
      <YarnHand />
      <Strand d={ellipseArc(c[0], c[1], 28, 12, 0, 180, -20, 10)} />
      <StrandPts points={[[40, 420], [70, 330], [98, 240]]} />
      <StrandPts points={[[152, 216], [200, 236], [240, 216], [276, 190]]} />
      <Arrow from={[60, 150]} via={[60, 210]} to={[92, 270]} />
    </G>
  );
};

/** The wrong way: yarn running over the thumb. */
export const HoldThumb = () => (
  <G>
    <Spotlight at={[200, 210]} radius={165} />
    <StrandPts points={[[316, 270], [356, 220], [372, 120], [380, -12]]} />
    <YarnHand />
    <StrandPts points={[[60, 420], [170, 380], [260, 320], [320, 286], [346, 276]]} />
  </G>
);

/* ---------------------------------------------------------------
 * The hook hand (right hand), seen from above.
 * ------------------------------------------------------------- */

/** Pencil grip: thumb and pointer pinch the thumb rest, the hook rests on the middle finger. */
function PencilGrip() {
  const h = buildHook({ at: [60, 330], angle: -32, size: 16, length: 190, handleLength: 160 });
  return (
    <G>
      <Finger base={[352, 268]} tip={[262, 238]} w={30} />
      {h.back}
      {h.body}
      {h.front}
      <Blob points={[[290, 150], [350, 110], [420, 120], [430, 260], [380, 300], [330, 270], [300, 220]]} />
      <Finger base={[330, 258]} tip={[240, 232]} w={34} />
      <Finger base={[318, 146]} tip={[226, 190]} w={32} />
    </G>
  );
}

export const Hold1 = () => (
  <G>
    <Spotlight at={[200, 210]} radius={165} />
    <PencilGrip />
  </G>
);

/** Knife grip: the hand over the hook, pointer finger along the top. */
export const Hold2 = () => {
  const h = buildHook({ at: [46, 300], angle: -16, size: 16, length: 190, handleLength: 200 });
  return (
    <G>
      <Spotlight at={[200, 210]} radius={165} />
      {h.back}
      {h.body}
      {h.front}
      <Blob points={[[240, 200], [300, 130], [400, 130], [430, 250], [360, 280], [280, 262]]} />
      <Finger base={[350, 270]} tip={[330, 300]} w={34} crease={false} />
      <Finger base={[390, 262]} tip={[372, 296]} w={32} crease={false} />
      <Finger base={[300, 262]} tip={[250, 290]} w={34} />
      <Finger base={[282, 216]} tip={[176, 238]} w={31} />
    </G>
  );
};

/** Both hands: the left hand pinches the work below the hook. */
export const Hold5 = () => {
  const f = buildFabric({ x0: 60, y0: 380, rows: [{ kind: 'ch', from: 0, to: 4 }, { kind: 'sc', from: 0, to: 4 }, { kind: 'sc', from: 0, to: 4 }] });
  const t = f.top(2, 3);
  const h = buildHook({ at: [t[0] - 30, t[1] - 70], angle: -32, size: 15, length: 150, handleLength: 160, loops: 1 });
  const loop = h.frame.g(loopX(15, 0) + 2, 32);
  return (
    <G>
      <Spotlight at={[200, 210]} radius={165} />
      {/* fingers of the left hand behind the work */}
      <Finger base={[0, 312]} tip={[74, 290]} w={32} crease={false} />
      {f.back}
      {f.front}
      <StrandPts points={[loop, [loop[0] + 6, (loop[1] + t[1]) / 2], [t[0] + 40, t[1] - 4]]} width={10} />
      {h.back}
      {h.body}
      {h.front}
      {/* right hand in a pencil grip near the thumb rest */}
      <Blob points={[[318, 110], [380, 80], [430, 100], [430, 230], [372, 230], [330, 180]]} />
      <Finger base={[350, 210]} tip={[290, 170]} w={30} />
      <Finger base={[336, 112]} tip={[270, 136]} w={30} />
      {/* left thumb in front, pinching the work */}
      <Finger base={[0, 430]} tip={[110, 340]} w={42} />
      <Tick at={[340, 330]} size={28} />
    </G>
  );
};

