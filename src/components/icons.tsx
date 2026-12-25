import React from 'react';
import Svg, { Circle, G, Path, Rect } from 'react-native-svg';

type I = { color: string; size?: number };

export const TrailIcon = ({ color, size = 28 }: I) => (
  <Svg width={size} height={size} viewBox="0 0 32 32">
    <Path d="M8 4 C 26 8, 4 16, 22 20 S 14 28, 24 29" stroke={color} strokeWidth={3} fill="none" strokeLinecap="round" />
    <Circle cx={8} cy={4.5} r={3} fill={color} />
    <Circle cx={22} cy={20} r={3} fill={color} />
  </Svg>
);

export const BlanketIcon = ({ color, size = 28 }: I) => (
  <Svg width={size} height={size} viewBox="0 0 32 32">
    <G stroke={color} strokeWidth={2.6} fill="none" strokeLinejoin="round">
      <Rect x={4} y={4} width={11} height={11} rx={2} />
      <Rect x={17} y={4} width={11} height={11} rx={2} />
      <Rect x={4} y={17} width={11} height={11} rx={2} />
      <Rect x={17} y={17} width={11} height={11} rx={2} fill={color} />
    </G>
  </Svg>
);

export const GuideIcon = ({ color, size = 28 }: I) => (
  <Svg width={size} height={size} viewBox="0 0 32 32">
    <Path d="M5 6 h9 a3 3 0 0 1 3 3 v18 a3 3 0 0 0 -3 -3 h-9 z M27 6 h-7 a3 3 0 0 0 -3 3" stroke={color} strokeWidth={2.6} fill="none" strokeLinejoin="round" />
    <Circle cx={23} cy={20} r={4.2} stroke={color} strokeWidth={2.6} fill="none" />
    <Path d="M26 23 l3.5 3.5" stroke={color} strokeWidth={2.8} strokeLinecap="round" />
  </Svg>
);

export const SettingsIcon = ({ color, size = 28 }: I) => (
  <Svg width={size} height={size} viewBox="0 0 32 32">
    <G stroke={color} strokeWidth={2.6} strokeLinecap="round" fill="none">
      <Path d="M5 9 h22 M5 16 h22 M5 23 h22" />
    </G>
    <Circle cx={12} cy={9} r={3.4} fill={color} />
    <Circle cx={21} cy={16} r={3.4} fill={color} />
    <Circle cx={10} cy={23} r={3.4} fill={color} />
  </Svg>
);

export const SpeakerIcon = ({ color, size = 24 }: I) => (
  <Svg width={size} height={size} viewBox="0 0 24 24">
    <Path d="M4 9 h4 l5 -4 v14 l-5 -4 h-4 z" fill={color} />
    <Path d="M16 8.5 a5 5 0 0 1 0 7 M18.5 6 a8.5 8.5 0 0 1 0 12" stroke={color} strokeWidth={2} fill="none" strokeLinecap="round" />
  </Svg>
);

export const GridIcon = ({ color, size = 24 }: I) => (
  <Svg width={size} height={size} viewBox="0 0 24 24">
    <G fill={color}>
      <Rect x={3} y={3} width={8} height={8} rx={2} />
      <Rect x={13} y={3} width={8} height={8} rx={2} />
      <Rect x={3} y={13} width={8} height={8} rx={2} />
      <Rect x={13} y={13} width={8} height={8} rx={2} />
    </G>
  </Svg>
);

export const CheckIcon = ({ color, size = 24 }: I) => (
  <Svg width={size} height={size} viewBox="0 0 24 24">
    <Path d="M5 12.5 l4.5 4.5 L19 7" stroke={color} strokeWidth={3} fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

export const CloseIcon = ({ color, size = 24 }: I) => (
  <Svg width={size} height={size} viewBox="0 0 24 24">
    <Path d="M6 6 L18 18 M18 6 L6 18" stroke={color} strokeWidth={3} strokeLinecap="round" />
  </Svg>
);
