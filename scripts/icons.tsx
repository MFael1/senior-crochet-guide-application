// Draws the app icon, adaptive icon layers, splash image and favicon from the shared illustration components.
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import * as fs from 'fs';
import * as path from 'path';
import Svg, { Circle, G, Rect } from 'react-native-svg';
import { P } from '../src/illustrations/palette';
import { Hook } from '../src/illustrations/hook';
import { StrandPts, YarnBall } from '../src/illustrations/primitives';

const out = process.argv[2] || 'icons';
fs.mkdirSync(out, { recursive: true });

function Motif({ mono }: { mono?: boolean }) {
  // yarn ball with a hook resting across it, holding one loop: the app's illustration style
  const ball = mono ? '#FFFFFF' : P.yellow;
  return (
    <G>
      <YarnBall at={[215, 190]} radius={118} color={ball} line={mono ? 0 : 8} />
      <StrandPts points={[[150, 300], [126, 330], [112, 316]]} color={mono ? '#FFFFFF' : P.yellow} width={16} edge={mono ? 0 : 6} />
      <Hook at={[58, 338]} angle={-42} size={17} length={290} short loops={1} loopColors={[mono ? '#FFFFFF' : P.cream]} color={mono ? '#FFFFFF' : P.steel} />
    </G>
  );
}

const svg = (el: React.ReactElement, size: number) =>
  renderToStaticMarkup(
    <Svg width={size} height={size} viewBox="0 0 400 400">
      {el}
    </Svg>,
  );

// full icon (iOS + legacy): slate square background
fs.writeFileSync(
  path.join(out, 'icon.svg'),
  svg(
    <G>
      <Rect x={0} y={0} width={400} height={400} fill={P.slate} />
      <Circle cx={200} cy={205} r={170} fill={P.slateLight} />
      <G transform="translate(30 30) scale(0.85)">
        <Motif />
      </G>
    </G>,
    1024,
  ),
);
// adaptive foreground: motif inside the safe zone, transparent background
fs.writeFileSync(path.join(out, 'android-icon-foreground.svg'), svg(<G transform="translate(62 62) scale(0.69)"><Motif /></G>, 1024));
fs.writeFileSync(path.join(out, 'android-icon-monochrome.svg'), svg(<G transform="translate(62 62) scale(0.69)"><Motif mono /></G>, 1024));
fs.writeFileSync(path.join(out, 'splash-icon.svg'), svg(<G transform="translate(20 20) scale(0.9)"><Motif /></G>, 1024));
fs.writeFileSync(
  path.join(out, 'favicon.svg'),
  svg(
    <G>
      <Rect x={0} y={0} width={400} height={400} rx={80} fill={P.slate} />
      <G transform="translate(30 30) scale(0.85)">
        <Motif />
      </G>
    </G>,
    48,
  ),
);
console.log('icons written');
