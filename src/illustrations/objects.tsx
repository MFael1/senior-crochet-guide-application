import React from 'react';
import { Circle, Ellipse, G, Path, Rect } from 'react-native-svg';
import { Frame, Pt, r } from './geometry';
import { OUTLINE, P } from './palette';

/** Small scissors. `at` is the pivot; `angle` points the blades (0 = blades to the left). `open` in degrees. */
export function Scissors({ at, angle = 0, open = 22, scale = 1 }: { at: Pt; angle?: number; open?: number; scale?: number }) {
  const f = new Frame(at[0], at[1], angle);
  const blade = (sign: number) => (
    <G transform={`rotate(${sign * open * 0.5})`}>
      <Path
        d={`M 0 ${-7 * sign} L -112 ${-2 * sign} Q -122 0 -112 ${3 * sign} L 0 ${9 * sign} Z`}
        fill={P.steel}
        stroke={P.navy}
        strokeWidth={OUTLINE}
        strokeLinejoin="round"
      />
      <Path d={`M 8 ${4 * sign} L 34 ${18 * sign}`} stroke={P.navy} strokeWidth={14} strokeLinecap="round" />
      <Path d={`M 8 ${4 * sign} L 34 ${18 * sign}`} stroke={P.yellowDeep} strokeWidth={8} strokeLinecap="round" />
      <Ellipse cx={58} cy={30 * sign} rx={26} ry={18} fill="none" stroke={P.navy} strokeWidth={18} />
      <Ellipse cx={58} cy={30 * sign} rx={26} ry={18} fill="none" stroke={P.yellowDeep} strokeWidth={9} />
    </G>
  );
  return (
    <G transform={`${f.transform} scale(${scale})`}>
      {blade(1)}
      {blade(-1)}
      <Circle cx={0} cy={0} r={7} fill={P.steelDark} stroke={P.navy} strokeWidth={4} />
    </G>
  );
}

/** A blunt tapestry needle. `at` is the tip; the needle runs along `angle` (0 = eye to the right). */
export function Needle({ at, angle = 0, length = 230, thick = 9 }: { at: Pt; angle?: number; length?: number; thick?: number }) {
  const f = new Frame(at[0], at[1], angle);
  const L = length;
  const t = thick;
  const body = `M 0 0 Q 4 ${-t * 0.8} 24 ${-t} L ${L - 14} ${-t * 1.15} Q ${L + 4} ${-t * 1.2} ${L + 4} 0 Q ${L + 4} ${t * 1.2} ${L - 14} ${t * 1.15} L 24 ${t} Q 4 ${t * 0.8} 0 0 Z`;
  return (
    <G transform={f.transform}>
      <Path d={body} fill={P.steel} stroke={P.navy} strokeWidth={OUTLINE} strokeLinejoin="round" />
      <Rect x={L - 46} y={-t * 0.42} width={38} height={t * 0.84} rx={t * 0.42} fill={P.slateDark} stroke={P.navy} strokeWidth={3} />
      <Path d={`M 30 ${-t * 0.4} L ${L - 58} ${-t * 0.5}`} stroke={P.white} strokeWidth={3} strokeLinecap="round" opacity={0.75} />
    </G>
  );
}

/** Where a strand passes through the needle's eye (card coordinates). */
export function needleEye(at: Pt, angle = 0, length = 230): Pt {
  return new Frame(at[0], at[1], angle).g(length - 27, 0);
}

/** A locking stitch marker: a narrow wire loop with a coil at the bottom and a clasp at the top, like a small safety pin. */
export function StitchMarker({ at, angle = 0, color = P.yellowDeep, scale = 1 }: { at: Pt; angle?: number; color?: string; scale?: number }) {
  const wire = 'M -4 -40 L -22 28 Q -24 44 -7 46 M 7 46 Q 24 44 22 28 L 6 -34';
  return (
    <G transform={`translate(${r(at[0])} ${r(at[1])}) rotate(${angle}) scale(${scale})`}>
      <Path d={wire} fill="none" stroke={P.navy} strokeWidth={15} strokeLinecap="round" strokeLinejoin="round" />
      <Path d={wire} fill="none" stroke={color} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />
      <Circle cx={0} cy={46} r={9} fill="none" stroke={P.navy} strokeWidth={14} />
      <Circle cx={0} cy={46} r={9} fill="none" stroke={color} strokeWidth={6} />
      <Path d="M -14 -54 Q 0 -62 14 -54 L 12 -30 Q 0 -24 -12 -30 Z" fill={color} stroke={P.navy} strokeWidth={5} strokeLinejoin="round" />
    </G>
  );
}
