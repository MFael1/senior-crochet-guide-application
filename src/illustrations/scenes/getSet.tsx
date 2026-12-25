import React from 'react';
import { Circle, G, Path, Rect } from 'react-native-svg';
import { buildFabric, RowSpec } from '../fabric';
import { Frame, Pt, ellipseArc, r } from '../geometry';
import { Hook } from '../hook';
import { Needle, Scissors, StitchMarker, needleEye } from '../objects';
import { OUTLINE, P } from '../palette';
import { FocusRing, Spotlight, Strand, StrandPts, Tick, YarnBall } from '../primitives';

/* ---------------------------------------------------------------
 * Lesson 1: hooks
 * ------------------------------------------------------------- */

export const Hooks1 = () => (
  <G>
    <Spotlight at={[200, 210]} radius={165} />
    <Hook at={[46, 290]} angle={-24} size={21} length={150} handleLength={140} />
  </G>
);

/** Three hooks, 3, 4 and 5 mm, thin to thick. */
export const Hooks2 = () => (
  <G>
    <Spotlight at={[200, 210]} radius={165} />
    <Hook at={[54, 172]} angle={-24} size={9} length={170} handleLength={200} />
    <Hook at={[54, 262]} angle={-24} size={12.5} length={170} handleLength={200} />
    <Hook at={[54, 356]} angle={-24} size={16} length={170} handleLength={200} />
  </G>
);

function scaledSwatch(scale: number, rows: number, cx: number, cy: number, kind: RowSpec['kind'] = 'sc') {
  const spec: RowSpec[] = [{ kind: 'ch', from: 0, to: 5 }, ...Array.from({ length: rows }, () => ({ kind, from: 0, to: 5 }) as RowSpec)];
  const f = buildFabric({ x0: 0, y0: 0, rows: spec });
  const h = rows * 46;
  return (
    <G transform={`translate(${r(cx)} ${r(cy)}) scale(${scale}) translate(${-115} ${h / 2})`}>
      {f.back}
      {f.front}
    </G>
  );
}

export const Hooks3 = () => (
  <G>
    <Spotlight at={[200, 210]} radius={165} />
    {scaledSwatch(0.62, 4, 200, 268)}
    <Hook at={[86, 132]} angle={-24} size={9} length={170} />
  </G>
);

export const Hooks4 = () => (
  <G>
    <Spotlight at={[200, 210]} radius={165} />
    {scaledSwatch(1.12, 3, 196, 280)}
    <Hook at={[130, 112]} angle={-24} size={19} length={170} />
  </G>
);

/** Hook beside a strand of yarn of about the same thickness. */
export const Hooks5 = () => (
  <G>
    <Spotlight at={[200, 210]} radius={165} />
    <Hook at={[40, 196]} angle={-12} size={14} length={170} />
    <Strand d="M 30 300 C 120 266 200 330 290 292 S 380 270 420 280" color={P.yellow} width={26} edge={5} />
    <Tick at={[330, 352]} size={30} />
  </G>
);

export const Hooks6 = () => (
  <G>
    <Spotlight at={[200, 210]} radius={165} />
    <YarnBall at={[268, 274]} radius={70} tail={[[210, 300], [150, 330], [90, 320]]} />
    <Hook at={[40, 220]} angle={-28} size={16} length={170} />
    <Tick at={[126, 104]} size={30} />
  </G>
);

export const Hook3mm = () => (
  <G>
    <Spotlight at={[200, 210]} radius={165} />
    <Hook at={[60, 300]} angle={-36} size={9} length={200} />
  </G>
);
export const Hook5mm = () => (
  <G>
    <Spotlight at={[200, 210]} radius={165} />
    <Hook at={[60, 300]} angle={-36} size={17} length={200} />
  </G>
);
/** Close-up of the hook head with the throat ringed. */
export const HookPartThroat = () => {
  const f = new Frame(70, 250, -20);
  const k = 34;
  return (
    <G>
      <Spotlight at={[200, 210]} radius={165} />
      <Hook at={[70, 250]} angle={-20} size={k} length={300} short />
      <FocusRing at={f.g(k * 2.05, k * 0.45)} radius={40} />
    </G>
  );
};
export const HookPartThumb = () => {
  const f = new Frame(50, 320, -34);
  return (
    <G>
      <Spotlight at={[200, 210]} radius={165} />
      <Hook at={[50, 320]} angle={-34} size={16} length={170} />
      <FocusRing at={f.g(210, 0)} radius={44} />
    </G>
  );
};

/* ---------------------------------------------------------------
 * Lesson 2: yarn
 * ------------------------------------------------------------- */

/** A ball with a fuzzy halo of short fibres (wool, mohair). */
function FuzzyBall({ at, radius, color, line = 4 }: { at: Pt; radius: number; color: string; line?: number }) {
  const hairs = Array.from({ length: 28 }, (_, i) => {
    const a = (i / 28) * Math.PI * 2;
    const x1 = at[0] + Math.cos(a) * (radius - 2);
    const y1 = at[1] + Math.sin(a) * (radius - 2);
    const x2 = at[0] + Math.cos(a + 0.08) * (radius + 12);
    const y2 = at[1] + Math.sin(a + 0.08) * (radius + 12);
    return `M ${r(x1)} ${r(y1)} L ${r(x2)} ${r(y2)}`;
  }).join(' ');
  return (
    <G>
      <Path d={hairs} stroke={P.navy} strokeWidth={9} strokeLinecap="round" />
      <Path d={hairs} stroke={color} strokeWidth={4} strokeLinecap="round" />
      <YarnBall at={at} radius={radius} color={color} line={line} />
    </G>
  );
}

/** A small round coaster seen from above. */
function Coaster({ at, radius }: { at: Pt; radius: number }) {
  return (
    <G>
      <Circle cx={at[0]} cy={at[1]} r={radius} fill={P.cream} stroke={P.navy} strokeWidth={OUTLINE} />
      {[0.72, 0.46, 0.2].map((k) => (
        <Circle key={k} cx={at[0]} cy={at[1]} r={radius * k} fill="none" stroke={P.navy} strokeWidth={3} strokeDasharray="10 7" opacity={0.6} />
      ))}
    </G>
  );
}

export const YarnIntro = () => (
  <G>
    <Spotlight at={[200, 210]} radius={165} />
    <YarnBall at={[120, 270]} radius={58} color={P.cream} line={3} />
    <FuzzyBall at={[280, 264]} radius={60} color={P.yellow} />
    <YarnBall at={[200, 160]} radius={56} color={P.yellowDeep} line={5} />
  </G>
);

export const Yarn1 = () => (
  <G>
    <Spotlight at={[200, 210]} radius={165} />
    <Coaster at={[262, 286]} radius={74} />
    <YarnBall at={[150, 176]} radius={70} color={P.cream} line={3} tail={[[190, 220], [200, 250], [220, 270]]} />
  </G>
);

export const Yarn2 = () => (
  <G>
    <Spotlight at={[200, 210]} radius={165} />
    <StrandPts points={[[250, 270], [300, 320], [290, 380], [320, 420]]} width={14} />
    <FuzzyBall at={[196, 214]} radius={86} color={P.yellow} line={5} />
  </G>
);

export const Yarn3 = () => (
  <G>
    <Spotlight at={[200, 210]} radius={165} />
    <YarnBall at={[124, 266]} radius={56} color={P.cream} />
    <YarnBall at={[276, 266]} radius={56} color={P.yellowDeep} />
    <YarnBall at={[200, 170]} radius={60} color={P.yellow} />
    <YarnBall at={[200, 300]} radius={48} color={P.steel} />
  </G>
);

/** Strands from thin thread to chunky, side by side. */
export const Yarn4 = () => {
  const widths = [3, 6, 10, 15, 22];
  return (
    <G>
      <Spotlight at={[200, 210]} radius={165} />
      {widths.map((w, i) => {
        const x = 80 + i * 62;
        return <Strand key={w} d={`M ${x} 70 C ${x + 22} 140 ${x - 22} 220 ${x} 290 S ${x + 10} 350 ${x} 380`} color={P.yellow} width={w} edge={w < 6 ? 3 : 4} />;
      })}
    </G>
  );
};

export const Yarn5 = () => (
  <G>
    <Spotlight at={[200, 210]} radius={165} />
    <YarnBall at={[196, 222]} radius={98} color={P.cream} line={4} tail={[[120, 290], [80, 340], [40, 330]]} />
    <Tick at={[330, 92]} size={30} />
  </G>
);

export const YarnPickThread = () => (
  <G>
    <Spotlight at={[200, 210]} radius={165} />
    {/* a small spool of fine thread */}
    <Rect x={140} y={110} width={120} height={20} rx={8} fill={P.steelDark} stroke={P.navy} strokeWidth={OUTLINE} />
    <Rect x={150} y={130} width={100} height={150} rx={10} fill={P.cream} stroke={P.navy} strokeWidth={OUTLINE} />
    {Array.from({ length: 12 }, (_, i) => (
      <Path key={i} d={`M 156 ${142 + i * 12} L 244 ${138 + i * 12}`} stroke={P.navy} strokeWidth={2} opacity={0.5} />
    ))}
    <Rect x={140} y={280} width={120} height={20} rx={8} fill={P.steelDark} stroke={P.navy} strokeWidth={OUTLINE} />
    <Strand d="M 250 200 C 300 220 300 300 340 340" color={P.cream} width={3} edge={3} />
  </G>
);

export const YarnPickMedium = () => (
  <G>
    <Spotlight at={[200, 210]} radius={165} />
    <YarnBall at={[200, 210]} radius={92} color={P.cream} line={4} tail={[[130, 280], [90, 330], [60, 320]]} />
  </G>
);

export const YarnPickFuzzy = () => (
  <G>
    <Spotlight at={[200, 210]} radius={165} />
    <FuzzyBall at={[200, 210]} radius={88} color={P.slateDark} line={3} />
  </G>
);

export const YarnPickChunky = () => (
  <G>
    <Spotlight at={[200, 210]} radius={165} />
    <StrandPts points={[[140, 270], [100, 330], [50, 340]]} width={26} />
    <YarnBall at={[206, 206]} radius={110} color={P.yellow} line={10} />
  </G>
);

/* ---------------------------------------------------------------
 * Lesson 3: accessories
 * ------------------------------------------------------------- */

export const Tools1 = () => (
  <G>
    <Spotlight at={[200, 210]} radius={165} />
    <Scissors at={[236, 226]} angle={-20} open={28} scale={1.5} />
  </G>
);

export const Tools2 = () => {
  const at: Pt = [70, 320];
  const eye = needleEye(at, -40, 290);
  return (
    <G>
      <Spotlight at={[200, 210]} radius={165} />
      <Needle at={at} angle={-40} length={290} thick={15} />
      <FocusRing at={eye} radius={40} />
    </G>
  );
};

export const Tools3 = () => (
  <G>
    <Spotlight at={[200, 210]} radius={165} />
    <StitchMarker at={[120, 220]} angle={-14} color={P.yellowDeep} scale={1.3} />
    <StitchMarker at={[206, 200]} angle={6} color={P.cream} scale={1.3} />
    <StitchMarker at={[290, 224]} angle={18} color={P.steel} scale={1.3} />
  </G>
);

export const Tools4 = () => {
  const f = buildFabric({ x0: 85, y0: 340, rows: [{ kind: 'ch', from: 0, to: 5 }, { kind: 'sc', from: 0, to: 5 }, { kind: 'sc', from: 0, to: 5 }] });
  const first = f.top(2, 0);
  return (
    <G>
      <Spotlight at={[200, 210]} radius={165} />
      {f.back}
      {f.front}
      <StitchMarker at={[first[0] + 2, first[1] - 30]} angle={-6} color={P.yellowDeep} scale={1} />
    </G>
  );
};

/** A soft project bag with a hook, yarn and scissors peeking out. */
export const Tools5 = () => {
  const bag = 'M 92 196 L 308 196 L 330 356 Q 332 372 316 372 L 84 372 Q 68 372 70 356 Z';
  return (
    <G>
      <Spotlight at={[200, 210]} radius={165} />
      <Path d={ellipseArc(200, 196, 70, 70, 180, 360, 0, 16)} stroke={P.navy} strokeWidth={22} fill="none" strokeLinecap="round" />
      <Path d={ellipseArc(200, 196, 70, 70, 180, 360, 0, 16)} stroke={P.yellowDeep} strokeWidth={12} fill="none" strokeLinecap="round" />
      <YarnBall at={[248, 200]} radius={54} color={P.yellow} />
      <Hook at={[176, 96]} angle={74} size={13} length={140} handleLength={60} />
      <Scissors at={[140, 196]} angle={-108} open={22} scale={0.8} />
      <Path d={bag} fill={P.cream} stroke={P.navy} strokeWidth={OUTLINE} strokeLinejoin="round" />
      <Path d="M 96 230 L 304 230" stroke={P.navy} strokeWidth={3} strokeDasharray="12 8" opacity={0.5} />
    </G>
  );
};
