import React from 'react';
import Svg, { ClipPath, Circle, Defs, G, Rect, Text } from 'react-native-svg';
import { P } from './palette';

export const CARD = 400;

type Props = {
  /** Drawing content in the 400 x 400 card space. */
  children: React.ReactNode;
  /** Step number shown top-left. Omit for pictures without a number. */
  number?: number;
  /** Mirror the drawing for left-handed learners (the number is never mirrored). */
  mirrored?: boolean;
  size?: number | string;
  /** Unique id so clip paths do not clash when many cards are on screen. */
  uid?: string;
  accessibilityLabel?: string;
};

/** A square illustration card: slate blue background, rounded corners, big step number. */
export function IllustrationCard({ children, number, mirrored, size = '100%', uid = 'c', accessibilityLabel }: Props) {
  const clipId = `clip-${uid}`;
  return (
    <Svg
      width={size}
      height={size}
      viewBox={`0 0 ${CARD} ${CARD}`}
      accessibilityLabel={accessibilityLabel}
      accessible={!!accessibilityLabel}
    >
      <Defs>
        <ClipPath id={clipId}>
          <Rect x={0} y={0} width={CARD} height={CARD} rx={36} />
        </ClipPath>
      </Defs>
      <G clipPath={`url(#${clipId})`}>
        <Rect x={0} y={0} width={CARD} height={CARD} fill={P.slate} />
        <G transform={mirrored ? `translate(${CARD} 0) scale(-1 1)` : undefined}>{children}</G>
      </G>
      <Rect x={3} y={3} width={CARD - 6} height={CARD - 6} rx={34} fill="none" stroke={P.navy} strokeWidth={6} />
      {number !== undefined ? (
        <G>
          <Circle cx={50} cy={50} r={31} fill={P.cream} stroke={P.navy} strokeWidth={5} />
          <Text x={50} y={64} fontSize={38} fontWeight="bold" fill={P.navy} textAnchor="middle" fontFamily="sans-serif">
            {String(number)}
          </Text>
        </G>
      ) : null}
    </Svg>
  );
}
