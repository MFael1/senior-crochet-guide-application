import React from 'react';
import { Circle, Ellipse, G, Path, Rect } from 'react-native-svg';
import { ChainLinks, RowSpec } from '../fabric';
import { Pt, ellipseArc, r } from '../geometry';
import { Hook, buildHook, loopX } from '../hook';
import { Needle, StitchMarker } from '../objects';
import { OUTLINE, P } from '../palette';
import { Arrow, FocusRing, Spotlight, Strand, StrandPts, Tick, YarnBall } from '../primitives';
import { FlatCircle } from './patterns';
import { rowScene } from './row';

/* ---------------------------------------------------------------
 * Shared pieces
 * ------------------------------------------------------------- */

/** A soft cloud of toy stuffing. */
function Stuffing({ at, s = 1 }: { at: Pt; s?: number }) {
  const bumps: [number, number, number][] = [
    [-30, 6, 26],
    [0, -10, 32],
    [32, 4, 26],
    [-8, 16, 24],
    [18, 18, 22],
  ];
  return (
    <G transform={`translate(${r(at[0])} ${r(at[1])}) scale(${s})`}>
      {bumps.map(([x, y, rad], i) => (
        <Circle key={`o${i}`} cx={x} cy={y} r={rad} fill={P.white} stroke={P.navy} strokeWidth={OUTLINE} />
      ))}
      {bumps.map(([x, y, rad], i) => (
        <Circle key={`i${i}`} cx={x} cy={y} r={rad - 3} fill={P.white} />
      ))}
    </G>
  );
}

/** A metal key ring. */
function KeyRing({ at, radius = 34 }: { at: Pt; radius?: number }) {
  return (
    <G>
      <Circle cx={at[0]} cy={at[1]} r={radius} fill="none" stroke={P.navy} strokeWidth={18} />
      <Circle cx={at[0]} cy={at[1]} r={radius} fill="none" stroke={P.steel} strokeWidth={9} />
      <Path d={`M ${at[0] + radius - 8} ${at[1] - 8} L ${at[0] + radius + 8} ${at[1] + 6}`} stroke={P.navy} strokeWidth={4} />
    </G>
  );
}

/**
 * A crocheted ball (or cup) seen from the side.
 * `open` = width of the hole at the top (0 = closed). `bands` = number of newest rounds drawn in yellow just below the hole.
 */
function Ball({ c, R, open = 0, bands = 0, tail }: { c: Pt; R: number; open?: number; bands?: number; tail?: Pt[] }) {
  const [cx, cy] = c;
  const half = open / 2;
  const topY = open > 0 ? cy - Math.sqrt(Math.max(0, R * R - half * half)) : cy - R;
  const body =
    open > 0
      ? `M ${r(cx - half)} ${r(topY)} A ${R} ${R} 0 ${topY < cy ? 1 : 0} 0 ${r(cx + half)} ${r(topY)} Z`
      : `M ${cx - R} ${cy} A ${R} ${R} 0 1 0 ${cx + R} ${cy} A ${R} ${R} 0 1 0 ${cx - R} ${cy} Z`;
  // round lines from the bottom up to the hole
  const lines: React.ReactNode[] = [];
  const step = 26;
  for (let y = cy + R - 22; y > topY + 10; y -= step) {
    const dy = y - cy;
    const rx = Math.sqrt(Math.max(0, R * R - dy * dy)) - 3;
    lines.push(<Path key={y} d={ellipseArc(cx, y, rx, rx * 0.18, 8, 172, 0, 14)} stroke={P.navy} strokeWidth={3} strokeDasharray="9 7" fill="none" opacity={0.55} />);
  }
  const bandEls: React.ReactNode[] = [];
  for (let i = 0; i < bands; i++) {
    const y = topY + 14 + i * 22;
    const dy = y - cy;
    const rx = Math.sqrt(Math.max(0, R * R - dy * dy)) - 6;
    bandEls.push(<Strand key={i} d={ellipseArc(cx, y, rx, rx * 0.18, 4, 176, 0, 16)} color={P.yellow} width={12} />);
  }
  return (
    <G>
      {tail ? <StrandPts points={tail} color={P.cream} /> : null}
      <Path d={body} fill={P.cream} stroke={P.navy} strokeWidth={OUTLINE} strokeLinejoin="round" />
      {lines}
      {bandEls}
      {open > 0 ? <Ellipse cx={cx} cy={topY} rx={half} ry={Math.max(6, half * 0.2)} fill={P.slateDark} stroke={P.navy} strokeWidth={OUTLINE} /> : null}
    </G>
  );
}

/* ---------------------------------------------------------------
 * Granny square seen from above
 * ------------------------------------------------------------- */

function GrannySquare({
  c = [200, 214] as Pt,
  rounds,
  groupsInLast,
  colors = [P.yellow, P.cream, P.yellow],
  newest = true,
  scale = 1,
}: {
  c?: Pt;
  rounds: number;
  /** For a round still in progress: groups made so far (each side of round 1 is one group). */
  groupsInLast?: number;
  colors?: string[];
  newest?: boolean;
  scale?: number;
}) {
  const els: React.ReactNode[] = [];
  els.push(<Strand key="ring" d={ellipseArc(0, 0, 18, 18, 0, 360, 0, 20)} color={colors[0]} width={9} edge={3} />);
  for (let k = 1; k <= rounds; k++) {
    const inner = k === 1 ? 24 : 24 + (k - 1) * 46;
    const outer = inner + 38;
    const color = newest && k === rounds ? P.yellow : colors[(k - 1) % colors.length] === P.yellow && newest ? P.cream : colors[(k - 1) % colors.length];
    const perSide = k;
    let made = 0;
    const limit = k === rounds && groupsInLast !== undefined ? groupsInLast : Infinity;
    for (let side = 0; side < 4; side++) {
      const rot = side * 90;
      for (let g = 0; g < perSide; g++) {
        if (made >= limit) break;
        made++;
        const side = 2 * outer * 0.92;
        const gw = (side / perSide) * 0.74;
        const x = -side / 2 + ((g + 0.5) * side) / perSide;
        const posts = [-1, 0, 1].map((o) => (
          <Strand key={`p${o}`} d={`M ${r(x + o * gw * 0.28)} ${r(-inner)} L ${r(x + o * gw * 0.36)} ${r(-outer + 6)}`} color={color} width={8} edge={3} />
        ));
        els.push(
          <G key={`g${k}-${side}-${g}`} transform={`rotate(${rot})`}>
            {posts}
            <Strand d={`M ${r(x - gw / 2)} ${r(-outer + 4)} Q ${r(x)} ${r(-outer - 6)} ${r(x + gw / 2)} ${r(-outer + 4)}`} color={color} width={8} edge={3} />
          </G>,
        );
      }
    }
  }
  return <G transform={`translate(${r(c[0])} ${r(c[1])}) scale(${scale})`}>{els}</G>;
}

/* ---------------------------------------------------------------
 * Lesson 18: style gallery
 * ------------------------------------------------------------- */

export const GalAmigurumi = () => (
  <G>
    <Spotlight at={[200, 214]} radius={165} />
    <Circle cx={128} cy={130} r={30} fill={P.yellow} stroke={P.navy} strokeWidth={OUTLINE} />
    <Circle cx={272} cy={130} r={30} fill={P.yellow} stroke={P.navy} strokeWidth={OUTLINE} />
    <Circle cx={200} cy={222} r={110} fill={P.yellow} stroke={P.navy} strokeWidth={OUTLINE} />
    {[150, 190, 230, 270].map((y) => {
      const dy = y - 222;
      const rx = Math.sqrt(110 * 110 - dy * dy) - 4;
      return <Path key={y} d={ellipseArc(200, y, rx, rx * 0.16, 10, 170, 0, 14)} stroke={P.navy} strokeWidth={3} strokeDasharray="9 7" fill="none" opacity={0.45} />;
    })}
    <Circle cx={162} cy={206} r={11} fill={P.navy} />
    <Circle cx={238} cy={206} r={11} fill={P.navy} />
    <Ellipse cx={200} cy={240} rx={22} ry={15} fill={P.cream} stroke={P.navy} strokeWidth={4} />
    <Circle cx={200} cy={236} r={6} fill={P.navy} />
  </G>
);

/** A scarf hanging in a gentle S, with row lines and fringe. */
export const GalWear = ({ fringe = true }: { fringe?: boolean } = {}) => {
  const band = 'M 120 40 C 190 60 250 60 300 40 L 316 110 C 250 140 200 150 210 230 C 220 300 190 340 150 370 L 90 352 C 140 310 150 280 140 220 C 128 150 160 120 130 96 Z';
  return (
    <G>
      <Spotlight at={[200, 214]} radius={165} />
      <Path d={band} fill={P.yellow} stroke={P.navy} strokeWidth={OUTLINE} strokeLinejoin="round" />
      {[70, 100, 160, 200, 240, 280, 320].map((y, i) => (
        <Path key={y} d={`M ${i < 2 ? 140 + i * 6 : 146 + (i - 2) * 2} ${y} l ${i < 2 ? 150 : 60} ${i < 2 ? -6 : 2}`} stroke={P.navy} strokeWidth={3} strokeDasharray="8 7" opacity={0.5} />
      ))}
      {fringe ? [0, 1, 2, 3].map((i) => (
        <StrandPts key={i} points={[[98 + i * 16, 356 + i * 5], [92 + i * 16, 390 + i * 5]]} width={7} edge={3} />
      )) : null}
    </G>
  );
};

/** A round basket with a coaster in front. */
export const GalHome = () => (
  <G>
    <Spotlight at={[200, 214]} radius={165} />
    <Path d="M 96 130 L 120 300 Q 200 330 280 300 L 304 130 Z" fill={P.cream} stroke={P.navy} strokeWidth={OUTLINE} strokeLinejoin="round" />
    {[170, 210, 250, 285].map((y) => (
      <Path key={y} d={`M ${100 + (y - 130) * 0.13} ${y} Q 200 ${y + 22} ${300 - (y - 130) * 0.13} ${y}`} stroke={P.navy} strokeWidth={3} strokeDasharray="9 7" fill="none" opacity={0.5} />
    ))}
    <Ellipse cx={200} cy={130} rx={104} ry={24} fill={P.slateDark} stroke={P.navy} strokeWidth={OUTLINE} />
    <Strand d={ellipseArc(200, 130, 104, 24, 0, 180, 0, 20)} color={P.yellow} width={12} />
    <G transform="translate(300 330) scale(0.42) translate(-200 -214)">
      <FlatCircle rounds={4} newest={false} color={P.yellow} />
    </G>
  </G>
);

export const GalGranny = () => (
  <G>
    <Spotlight at={[200, 214]} radius={165} />
    <GrannySquare c={[208, 224]} rounds={3} newest={false} scale={0.8} colors={[P.yellow, P.cream, P.yellow]} />
  </G>
);

/* ---------------------------------------------------------------
 * Lesson 19: coaster
 * ------------------------------------------------------------- */

export const Coaster1 = () => (
  <G>
    <Spotlight at={[200, 214]} radius={165} />
    <YarnBall at={[260, 250]} radius={78} color={P.cream} line={3} />
    <Hook at={[46, 236]} angle={-34} size={16} length={160} handleLength={100} />
    <StitchMarker at={[110, 320]} angle={-20} scale={1} />
  </G>
);

const coasterStep = (rounds: number, marker = false) => () => {
  const scale = Math.min(2.1, 122 / [34, 68, 102, 136][rounds - 1]);
  const topR = [34, 68, 102, 136][rounds - 1] * scale;
  return (
    <G>
      <Spotlight at={[200, 214]} radius={165} />
      <FlatCircle rounds={rounds} scale={scale} />
      {marker ? <StitchMarker at={[214, 214 - topR - 30]} angle={8} /> : null}
    </G>
  );
};
export const Coaster2 = coasterStep(1);
export const Coaster3 = coasterStep(1, true);
export const Coaster4 = coasterStep(2);
export const Coaster5 = coasterStep(3);
export const Coaster6 = coasterStep(4);

/** The finished coaster with a mug on it, seen from above. */
export const Coaster7 = () => (
  <G>
    <Spotlight at={[200, 214]} radius={165} />
    <FlatCircle rounds={4} newest={false} scale={1.02} />
    <Rect x={244} y={196} width={74} height={36} rx={18} fill={P.white} stroke={P.navy} strokeWidth={OUTLINE} />
    <Circle cx={196} cy={214} r={74} fill={P.white} stroke={P.navy} strokeWidth={OUTLINE} />
    <Circle cx={196} cy={214} r={56} fill={P.yellowDeep} stroke={P.navy} strokeWidth={4} />
  </G>
);

/* ---------------------------------------------------------------
 * Lesson 20: scarf
 * ------------------------------------------------------------- */

export const Scarf1 = () => (
  <G>
    <Spotlight at={[200, 214]} radius={165} />
    <YarnBall at={[150, 270]} radius={64} />
    <YarnBall at={[280, 270]} radius={64} />
    <YarnBall at={[214, 170]} radius={64} />
    <Hook at={[40, 120]} angle={-14} size={16} length={160} handleLength={140} />
  </G>
);

/** A long, loose starting chain winding across the card, hook at the end. */
export const Scarf2 = () => {
  const path: Pt[] = [];
  for (let i = 0; i < 22; i++) path.push([i < 11 ? 340 - i * 28 : 60 + (i - 11) * 28, i < 11 ? 150 : 300]);
  const links = path.map((p) => ({ at: p, color: P.yellow, w: 36, rot: 0 }));
  const turn = <Strand d="M 60 150 C 8 160 8 290 60 300" color={P.yellow} width={10} />;
  const last = path[path.length - 1];
  const h = buildHook({ at: [last[0] - 100, last[1] - 52], angle: -30, loops: 1, yarnFrom: [last[0] - 100, -12] });
  const loop = h.frame.g(loopX(16, 0) + 2, 33);
  return (
    <G>
      <Spotlight at={[200, 214]} radius={165} />
      {turn}
      <ChainLinks links={links} width={9} />
      <StrandPts points={[loop, [loop[0] - 2, (loop[1] + last[1]) / 2], [last[0] - 14, last[1] - 4]]} width={9} />
      <StrandPts points={[h.frame.g(loopX(16, 0) + 6, -32), h.frame.g(loopX(16, 0) - 20, -70), [last[0] - 60, 20], [last[0] - 70, -12]]} />
      {h.back}
      {h.body}
      {h.front}
    </G>
  );
};

const SCARF_CH: RowSpec = { kind: 'ch', from: 0, to: 6 };

export const Scarf3 = () =>
  rowScene({ rows: [SCARF_CH], target: { row: 0, slot: 4 }, inserted: true, loops: 2, focus: 'stitch', anchor: { row: 0, slot: 6 } });

export const Scarf4 = () =>
  rowScene({
    rows: [SCARF_CH, { kind: 'hdc', from: 0, to: 4, highlight: [0, 1, 2, 3, 4] }],
    target: { row: 0, slot: -1 },
    anchor: { row: 1, slot: 0 },
    loops: 1,
    x0: 150,
    lift: 60,
  });

export const Scarf5 = () =>
  rowScene({
    x0: 60,
    rows: [SCARF_CH, { kind: 'hdc', from: 0, to: 5 }],
    turning: { row: 1, side: 'right', count: 2 },
    target: { row: 1, slot: 6 },
    anchor: 'turning',
    loops: 1,
    y0: 320,
    lift: 58,
    extra: <Arrow from={[70, 180]} via={[96, 104]} to={[172, 100]} />,
  });

/** The scarf grows row by row. */
export const Scarf6 = () => (
  <G>
    <Spotlight at={[200, 214]} radius={165} />
    <Rect x={140} y={40} width={120} height={330} rx={14} fill={P.cream} stroke={P.navy} strokeWidth={OUTLINE} />
    {Array.from({ length: 11 }, (_, i) => (
      <Path key={i} d={`M 148 ${70 + i * 28} L 252 ${70 + i * 28}`} stroke={P.navy} strokeWidth={3} strokeDasharray="9 7" opacity={0.5} />
    ))}
    <Rect x={140} y={318} width={120} height={52} rx={14} fill={P.yellow} stroke={P.navy} strokeWidth={OUTLINE} />
    <Arrow from={[310, 220]} via={[330, 290]} to={[300, 360]} />
  </G>
);

export const Scarf7 = () => (
  <G>
    <GalWear fringe={false} />
    <Tick at={[320, 330]} size={30} />
  </G>
);

/* ---------------------------------------------------------------
 * Lesson 21: granny square
 * ------------------------------------------------------------- */

export const Granny1 = () => (
  <G>
    <Spotlight at={[200, 214]} radius={165} />
    <YarnBall at={[140, 260]} radius={66} color={P.yellow} />
    <YarnBall at={[276, 250]} radius={66} color={P.cream} />
    <Hook at={[60, 130]} angle={-12} size={16} length={160} handleLength={140} />
  </G>
);

function grannyHook(at: Pt) {
  const h = buildHook({ at, angle: -30, loops: 1, yarnFrom: [at[0], -12] });
  return (
    <G>
      <StrandPts points={[h.frame.g(loopX(16, 0) + 6, -32), h.frame.g(loopX(16, 0) - 20, -70), [at[0] + 40, 10], [at[0] + 30, -12]]} />
      {h.back}
      {h.body}
      {h.front}
    </G>
  );
}

export const Granny2 = () => (
  <G>
    <Spotlight at={[200, 214]} radius={165} />
    <GrannySquare c={[190, 244]} rounds={1} groupsInLast={1} scale={1.7} />
    {grannyHook([236, 128])}
  </G>
);
export const Granny3 = () => (
  <G>
    <Spotlight at={[200, 214]} radius={165} />
    <GrannySquare c={[190, 244]} rounds={1} groupsInLast={2} scale={1.7} />
    {grannyHook([236, 128])}
  </G>
);
export const Granny4 = () => (
  <G>
    <Spotlight at={[200, 214]} radius={165} />
    <GrannySquare rounds={1} scale={2} />
  </G>
);
export const Granny5 = () => (
  <G>
    <Spotlight at={[200, 214]} radius={165} />
    <GrannySquare c={[208, 222]} rounds={2} scale={1.12} colors={[P.cream, P.yellow]} />
  </G>
);
export const Granny6 = () => (
  <G>
    <Spotlight at={[200, 214]} radius={165} />
    <GrannySquare c={[208, 224]} rounds={3} scale={0.8} colors={[P.cream, P.cream, P.yellow]} />
  </G>
);
/** Four finished squares joined into a little blanket. */
export const Granny7 = () => (
  <G>
    <Spotlight at={[200, 214]} radius={165} />
    {[
      [118, 132],
      [282, 132],
      [118, 296],
      [282, 296],
    ].map(([x, y], i) => (
      <G key={i}>
        <Rect x={x - 80} y={y - 80} width={160} height={160} rx={10} fill={P.slateDark} stroke={P.navy} strokeWidth={OUTLINE} />
        <GrannySquare c={[x, y]} rounds={3} newest={false} scale={0.52} colors={i % 3 === 0 ? [P.yellow, P.cream, P.yellow] : [P.cream, P.yellow, P.cream]} />
      </G>
    ))}
  </G>
);

/* ---------------------------------------------------------------
 * Lesson 22: amigurumi ball keychain
 * ------------------------------------------------------------- */

export const Ball1 = () => (
  <G>
    <Spotlight at={[200, 214]} radius={165} />
    <YarnBall at={[118, 270]} radius={62} />
    <Stuffing at={[290, 272]} s={1.1} />
    <KeyRing at={[290, 140]} radius={36} />
    <Hook at={[60, 150]} angle={-20} size={13} length={140} handleLength={60} />
  </G>
);

export const Ball2 = () => (
  <G>
    <Spotlight at={[200, 214]} radius={165} />
    <FlatCircle rounds={3} scale={1.18} />
  </G>
);
export const Ball3 = () => (
  <G>
    <Spotlight at={[200, 214]} radius={165} />
    <Ball c={[200, 200]} R={120} open={228} bands={3} />
  </G>
);
export const Ball4 = () => (
  <G>
    <Spotlight at={[200, 214]} radius={165} />
    <Ball c={[200, 226]} R={120} open={150} bands={1} />
  </G>
);
export const Ball5 = () => (
  <G>
    <Spotlight at={[200, 214]} radius={165} />
    <Ball c={[200, 256]} R={110} open={140} />
    <Stuffing at={[200, 86]} s={0.9} />
    <Arrow from={[290, 80]} via={[320, 140]} to={[262, 170]} />
  </G>
);
export const Ball6 = () => (
  <G>
    <Spotlight at={[200, 214]} radius={165} />
    <Ball c={[200, 226]} R={120} open={74} bands={1} />
  </G>
);
export const Ball7 = () => {
  const top: Pt = [200, 112];
  return (
    <G>
      <Spotlight at={[200, 214]} radius={165} />
      <Ball c={[200, 232]} R={120} open={34} />
      <StrandPts points={[[top[0] + 6, top[1] + 2], [top[0] + 30, top[1] - 30], [top[0] + 70, top[1] - 50]]} />
      <Needle at={[top[0] + 60, top[1] - 46]} angle={-28} length={170} thick={10} />
      <FocusRing at={[top[0], top[1] + 4]} radius={28} />
      <Arrow from={[120, 80]} via={[130, 30]} to={[190, 30]} />
    </G>
  );
};
export const Ball8 = () => (
  <G>
    <Spotlight at={[200, 214]} radius={165} />
    <KeyRing at={[200, 70]} radius={34} />
    <StrandPts points={[[200, 104], [196, 120], [200, 132]]} width={9} color={P.cream} />
    <Ball c={[200, 246]} R={116} />
  </G>
);

