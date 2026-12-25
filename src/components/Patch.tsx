import React from 'react';
import Svg, { Circle, G, Path, Rect } from 'react-native-svg';
import { P } from '../illustrations/palette';

/** Colors for each phase's patches. */
const PHASE_COLORS: Record<number, [string, string]> = {
  1: [P.cream, P.yellow],
  2: [P.yellow, P.cream],
  3: ['#8FB0C9', P.cream],
  4: [P.cream, '#8FB0C9'],
  5: [P.yellow, '#E9896B'],
};

type Props = { number: number; phase: number; size?: number; earned: boolean };

/** A crocheted-looking blanket patch. Each lesson gets its own pattern. Unearned patches show an empty, dashed spot. */
export function Patch({ number, phase, size = 80, earned }: Props) {
  const [a, b] = PHASE_COLORS[phase] ?? PHASE_COLORS[1];
  if (!earned) {
    return (
      <Svg width={size} height={size} viewBox="0 0 100 100">
        <Rect x={6} y={6} width={88} height={88} rx={12} fill="#EFE8DA" stroke="#9AA3B3" strokeWidth={4} strokeDasharray="8 7" />
      </Svg>
    );
  }
  const style = number % 5;
  let motif: React.ReactNode;
  if (style === 0) {
    // granny square rings
    motif = (
      <G>
        <Rect x={22} y={22} width={56} height={56} rx={6} fill={b} stroke={P.navy} strokeWidth={4} />
        <Rect x={36} y={36} width={28} height={28} rx={4} fill={a} stroke={P.navy} strokeWidth={4} />
        <Circle cx={50} cy={50} r={6} fill={P.navy} />
      </G>
    );
  } else if (style === 1) {
    // rows of V stitches
    motif = (
      <G stroke={P.navy} strokeWidth={4} fill="none" strokeLinecap="round" strokeLinejoin="round">
        {[28, 46, 64].map((y) => (
          <Path key={y} d={`M18 ${y} l8 10 l8 -10 l8 10 l8 -10 l8 10 l8 -10 l8 10 l8 -10`} stroke={b} strokeWidth={9} />
        ))}
        {[28, 46, 64].map((y) => (
          <Path key={`o${y}`} d={`M18 ${y} l8 10 l8 -10 l8 10 l8 -10 l8 10 l8 -10 l8 10 l8 -10`} strokeWidth={2.5} />
        ))}
      </G>
    );
  } else if (style === 2) {
    // stripes
    motif = (
      <G>
        {[20, 40, 60].map((y, i) => (
          <Rect key={y} x={14} y={y} width={72} height={14} rx={7} fill={i % 2 ? a : b} stroke={P.navy} strokeWidth={3.5} />
        ))}
      </G>
    );
  } else if (style === 3) {
    // flat circle
    motif = (
      <G>
        <Circle cx={50} cy={50} r={30} fill={b} stroke={P.navy} strokeWidth={4} />
        <Circle cx={50} cy={50} r={18} fill={a} stroke={P.navy} strokeWidth={4} />
        <Circle cx={50} cy={50} r={7} fill={b} stroke={P.navy} strokeWidth={3} />
      </G>
    );
  } else {
    // diamond
    motif = (
      <G>
        <Path d="M50 16 L84 50 L50 84 L16 50 Z" fill={b} stroke={P.navy} strokeWidth={4} strokeLinejoin="round" />
        <Path d="M50 34 L66 50 L50 66 L34 50 Z" fill={a} stroke={P.navy} strokeWidth={4} strokeLinejoin="round" />
      </G>
    );
  }
  return (
    <Svg width={size} height={size} viewBox="0 0 100 100">
      <Rect x={4} y={4} width={92} height={92} rx={12} fill={a} stroke={P.navy} strokeWidth={5} />
      <Rect x={11} y={11} width={78} height={78} rx={8} fill="none" stroke={P.navy} strokeWidth={2} strokeDasharray="5 5" opacity={0.6} />
      {motif}
    </Svg>
  );
}
