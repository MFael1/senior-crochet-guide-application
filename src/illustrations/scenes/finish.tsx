import React from 'react';
import { G } from 'react-native-svg';
import { ChainLinks, RowSpec, StitchPost, buildFabric, linkHalves } from '../fabric';
import { Pt, ellipseArc } from '../geometry';
import { buildHook, loopX } from '../hook';
import { Needle, Scissors, needleEye } from '../objects';
import { P } from '../palette';
import { Arrow, FocusRing, Spotlight, Strand, StrandPts } from '../primitives';

/* ---------------------------------------------------------------
 * Lesson 12: magic ring
 * ------------------------------------------------------------- */

const C: Pt = [200, 276];
const R = 76;
/** Where the ring crosses itself at the bottom. */
const X: Pt = [C[0] + 8, C[1] + R];

function RingBack({ radius = R, center = C }: { radius?: number; center?: Pt }) {
  return <Strand d={ellipseArc(center[0], center[1], radius, radius, 0, 360, 0, 36)} color={P.yellow} />;
}
/** The lower-left part of the ring, drawn over a hook tip that has gone through the ring. */
function RingFront() {
  return <Strand d={ellipseArc(C[0], C[1], R, R, 95, 205, 0, 12)} color={P.yellow} />;
}
function TailDown() {
  return <StrandPts points={[[X[0] - 4, X[1] - 2], [X[0] - 40, X[1] + 30], [X[0] - 80, X[1] + 52], [X[0] - 104, 420]]} />;
}

/** Hook pushed through the centre of the ring, tip coming out under the lower-left edge. */
function ringHook(o: { yo?: boolean; loops?: number }) {
  return buildHook({ at: [C[0] - 50, C[1] + 30], angle: -38, loops: o.loops ?? 0, yarnOver: o.yo, yarnFrom: [322, 170] });
}

export const Ring1 = () => (
  <G>
    <Spotlight at={[200, 230]} radius={165} />
    <TailDown />
    <RingBack />
    <StrandPts points={[[X[0] + 4, X[1] - 2], [X[0] + 60, X[1] - 30], [X[0] + 110, X[1] - 140], [X[0] + 116, -12]]} />
    <Arrow from={[C[0] - 50, C[1] + 118]} via={[C[0] - 150, C[1] + 10]} to={[C[0] - 60, C[1] - 98]} />
  </G>
);

export const Ring2 = () => {
  const h = ringHook({ yo: true });
  return (
    <G>
      <Spotlight at={[200, 230]} radius={165} />
      <TailDown />
      <StrandPts points={[[X[0] + 4, X[1] - 2], [X[0] + 80, X[1] - 30], [X[0] + 116, X[1] - 100], [322, 170]]} />
      <RingBack />
      {h.back}
      {h.body}
      <RingFront />
      {h.front}
      {h.yoArrow()}
    </G>
  );
};

/** Hook above the ring with one loop whose legs go down into the ring. */
function aboveRing(o: { yo?: boolean; chain?: boolean }) {
  const tip: Pt = [92, 166];
  const h = buildHook({ at: tip, angle: -30, loops: 1, yarnOver: o.yo, yarnFrom: [tip[0] + 6, -12], legsTo: o.chain ? undefined : { loop: 0, to: [C[0] - 26, C[1] + 26], spread: 9 } });
  const loop = h.frame.g(loopX(16, 0), 34);
  return { h, tip, loop };
}

export const Ring3 = () => {
  const { h, tip } = aboveRing({});
  return (
    <G>
      <Spotlight at={[200, 230]} radius={165} />
      <TailDown />
      <RingBack />
      <StrandPts points={[h.frame.g(loopX(16, 0) + 6, -32), h.frame.g(loopX(16, 0) - 24, -80), [tip[0] + 60, 10], [tip[0] + 50, -12]]} />
      {h.back}
      {h.body}
      {h.front}
      <RingFront />
      <Arrow from={[C[0] + 4, C[1] + 8]} via={[C[0] + 40, C[1] - 60]} to={[C[0] + 8, C[1] - 118]} />
    </G>
  );
};

export const Ring4 = () => {
  const { h } = aboveRing({ yo: true, chain: true });
  const loop = h.frame.g(loopX(16, 0), 32);
  return (
    <G>
      <Spotlight at={[200, 230]} radius={165} />
      <TailDown />
      <RingBack />
      <StrandPts points={[[C[0] - 30, C[1] - R + 22], [C[0] - 36, C[1] - R - 20], [loop[0] - 8, loop[1] + 6]]} width={9} />
      {h.back}
      {h.body}
      {h.front}
      {h.pullArrow(1)}
    </G>
  );
};

export const Ring5 = () => {
  const h = ringHook({ loops: 1 });
  const loop = h.frame.g(loopX(16, 0) + 2, 33);
  return (
    <G>
      <Spotlight at={[200, 230]} radius={165} />
      <TailDown />
      <StrandPts points={[h.frame.g(loopX(16, 0) + 6, -32), h.frame.g(loopX(16, 0) - 10, -90), [300, 40], [296, -12]]} />
      <RingBack />
      <StrandPts points={[loop, [loop[0] - 30, loop[1] - 10], [C[0] - 30, C[1] - R - 6], [C[0] - 44, C[1] - R + 12]]} width={10} />
      {h.back}
      {h.body}
      <RingFront />
      {h.front}
      <FocusRing at={[C[0] - 40, C[1] + 26]} radius={30} />
    </G>
  );
};

/** n single crochet standing around a ring, tops pointing outwards. */
export function RingOfStitches({ center, radius, n, color = P.yellow, start = -90 }: { center: Pt; radius: number; n: number; color?: string; start?: number }) {
  const items = Array.from({ length: n }, (_, i) => start + (i * 360) / n);
  return (
    <G>
      {items.map((a) => (
        <G key={`p${a}`} transform={`rotate(${a + 90} ${center[0]} ${center[1]})`}>
          <StitchPost kind="sc" base={[center[0], center[1] - radius + 4]} color={color} />
        </G>
      ))}
      {items.map((a) => {
        const h = linkHalves([center[0], center[1] - radius - 44], 46, 15);
        return (
          <G key={`l${a}`} transform={`rotate(${a + 90} ${center[0]} ${center[1]})`}>
            <Strand d={h.bottom} color={color} width={10} />
            <Strand d={h.top} color={color} width={10} />
          </G>
        );
      })}
    </G>
  );
}

export const Ring6 = () => {
  const c: Pt = [200, 262];
  const tip: Pt = [172, 142];
  const h = buildHook({ at: tip, angle: -30, loops: 1, yarnFrom: [tip[0], -12] });
  const loop = h.frame.g(loopX(16, 0) + 2, 33);
  return (
    <G>
      <Spotlight at={[200, 230]} radius={165} />
      <StrandPts points={[[c[0] + 6, c[1] + 40], [c[0] - 10, c[1] + 110], [c[0] - 60, 420]]} />
      <Strand d={ellipseArc(c[0], c[1], 42, 42, 0, 360, 0, 24)} color={P.yellow} />
      <RingOfStitches center={c} radius={42} n={6} start={-60} />
      <StrandPts points={[loop, [loop[0] + 6, loop[1] + 24], [c[0] + 44, c[1] - 72]]} width={10} />
      <StrandPts points={[h.frame.g(loopX(16, 0) + 6, -32), h.frame.g(loopX(16, 0) - 20, -70), [tip[0] + 50, 10], [tip[0] + 40, -12]]} />
      {h.back}
      {h.body}
      {h.front}
    </G>
  );
};

export const Ring7 = () => {
  const c: Pt = [200, 200];
  return (
    <G>
      <Spotlight at={[200, 230]} radius={165} />
      <StrandPts points={[[c[0], c[1] + 8], [c[0] + 4, c[1] + 90], [c[0] - 6, c[1] + 160], [c[0] - 4, 420]]} />
      <Strand d={ellipseArc(c[0], c[1], 14, 14, 0, 360, 0, 16)} color={P.yellow} />
      <RingOfStitches center={c} radius={20} n={6} start={-90} />
      <Arrow from={[c[0] + 54, c[1] + 96]} via={[c[0] + 70, c[1] + 150]} to={[c[0] + 44, c[1] + 196]} />
    </G>
  );
};

/* ---------------------------------------------------------------
 * Lesson 13: fastening off and weaving in
 * ------------------------------------------------------------- */

const SWATCH: RowSpec[] = [
  { kind: 'ch', from: 0, to: 5 },
  { kind: 'sc', from: 0, to: 5 },
  { kind: 'sc', from: 0, to: 5 },
];
function swatch(x0 = 84, y0 = 350) {
  return buildFabric({ x0, y0, rows: SWATCH });
}

export const Fasten1 = () => {
  const fab = swatch();
  const last = fab.top(2, 5);
  const tip: Pt = [last[0] - 108, last[1] - 40];
  const h = buildHook({ at: tip, angle: -30, loops: 1, yarnFrom: [tip[0], -12] });
  const loop = h.frame.g(loopX(16, 0) + 4, 33);
  const yarnTop = h.frame.g(loopX(16, 0) + 6, -32);
  return (
    <G>
      <Spotlight at={[200, 230]} radius={165} />
      {fab.back}
      <StrandPts points={[loop, [loop[0] + 4, (loop[1] + last[1]) / 2], [last[0] + 10, last[1] - 4]]} width={10} />
      <StrandPts points={[yarnTop, [yarnTop[0] - 10, yarnTop[1] - 50], [yarnTop[0] - 6, 40], [yarnTop[0] - 2, -12]]} />
      {h.back}
      {h.body}
      {h.front}
      <Scissors at={[yarnTop[0] - 70, 96]} angle={180} open={30} />
    </G>
  );
};

export const Fasten2 = () => {
  const fab = swatch();
  const last = fab.top(2, 5);
  const c: Pt = [last[0] + 2, last[1] - 66];
  return (
    <G>
      <Spotlight at={[200, 230]} radius={165} />
      {fab.back}
      {/* tail leaving the loop at the back, pulled upwards */}
      <StrandPts points={[c, [c[0] + 10, c[1] - 40], [c[0] + 34, c[1] - 110], [c[0] + 20, c[1] - 170]]} />
      {/* the last loop, drawn large and standing up from the final stitch */}
      <Strand d={ellipseArc(c[0], c[1], 28, 58, 0, 360, 0, 24)} color={P.yellow} />
      {/* the short cut tail entering the loop from the front */}
      <StrandPts points={[[c[0] - 130, c[1] + 10], [c[0] - 60, c[1] + 6], c]} />
      {fab.front}
      <Arrow from={[c[0] - 54, c[1] - 70]} via={[c[0] - 54, c[1] - 150]} to={[c[0] - 4, c[1] - 176]} />
    </G>
  );
};

export const Fasten3 = () => {
  const fab = swatch();
  const last = fab.top(2, 5);
  const knot = linkHalves([last[0] + 2, last[1] - 14], 30, 9, -70);
  return (
    <G>
      <Spotlight at={[200, 230]} radius={165} />
      {fab.back}
      <StrandPts points={[[last[0] + 4, last[1] - 24], [last[0] + 14, last[1] - 70], [last[0] + 4, last[1] - 140], [last[0] + 20, last[1] - 210]]} />
      <Strand d={knot.bottom} color={P.yellow} width={12} />
      <Strand d={knot.top} color={P.yellow} width={12} />
      {fab.front}
      <Arrow from={[last[0] - 60, last[1] - 80]} via={[last[0] - 64, last[1] - 160]} to={[last[0] - 24, last[1] - 206]} />
    </G>
  );
};

export const Fasten4 = () => {
  const at: Pt = [86, 316];
  const angle = -38;
  const eye = needleEye(at, angle, 250);
  return (
    <G>
      <Spotlight at={[200, 230]} radius={165} />
      <StrandPts points={[[eye[0] - 90, eye[1] + 30], [eye[0] - 30, eye[1] + 16], eye]} />
      <Needle at={at} angle={angle} length={250} thick={12} />
      <StrandPts points={[eye, [eye[0] + 28, eye[1] - 14], [eye[0] + 52, eye[1] - 50], [eye[0] + 44, eye[1] - 86]]} />
      <FocusRing at={eye} radius={34} />
      <Arrow from={[eye[0] - 120, eye[1] - 20]} via={[eye[0] - 90, eye[1] - 96]} to={[eye[0] - 20, eye[1] - 86]} />
    </G>
  );
};

/** Posts of the top row drawn again over a needle or tail, so it looks woven in and out. */
function OverPosts({ fab, row, slots }: { fab: ReturnType<typeof buildFabric>; row: number; slots: number[] }) {
  return (
    <G>
      {slots.map((s) => {
        const below = fab.top(row - 1, s);
        return <StitchPost key={s} kind="sc" base={[below[0], below[1] - 4]} />;
      })}
    </G>
  );
}

export const Fasten5 = () => {
  const fab = swatch(70, 350);
  const k = fab.top(2, 5);
  const y = fab.top(1, 0)[1] - 22;
  return (
    <G>
      <Spotlight at={[200, 230]} radius={165} />
      {fab.back}
      {fab.front}
      <StrandPts points={[[k[0] + 6, k[1] - 6], [k[0] + 40, k[1] + 4], [k[0] + 40, y + 2], [k[0] + 10, y + 2]]} />
      <Needle at={[fab.top(2, 1)[0] - 30, y]} angle={0} length={210} thick={11} />
      <OverPosts fab={fab} row={2} slots={[2, 4]} />
      <Arrow from={[300, y - 110]} via={[210, y - 150]} to={[110, y - 104]} />
    </G>
  );
};

export const Fasten6 = () => {
  const fab = swatch(44, 270);
  const k = fab.top(2, 5);
  const y2 = fab.top(1, 0)[1] - 22;
  const y1 = fab.top(0, 0)[1] - 22;
  const left = fab.top(2, 0)[0] + 10;
  return (
    <G>
      <Spotlight at={[200, 230]} radius={165} />
      {fab.back}
      {fab.front}
      <StrandPts points={[[k[0] + 6, k[1] - 6], [k[0] + 36, k[1] + 4], [k[0] + 20, y2 + 2], [left + 20, y2], [left - 12, (y1 + y2) / 2], [left + 20, y1], [k[0] - 10, y1], [k[0] + 34, y1 + 2]]} />
      <OverPosts fab={fab} row={2} slots={[1, 3]} />
      <OverPosts fab={fab} row={1} slots={[2, 4]} />
      <Scissors at={[k[0] + 64, y1 + 56]} angle={60} open={24} scale={0.62} />
      <Arrow from={[left + 60, y2 - 100]} via={[left - 40, y2 - 90]} to={[left - 30, y2 - 20]} />
    </G>
  );
};
