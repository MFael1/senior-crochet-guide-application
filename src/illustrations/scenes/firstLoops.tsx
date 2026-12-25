import React from 'react';
import { G } from 'react-native-svg';
import { Pt } from '../geometry';
import { buildHook } from '../hook';
import { ChainLinks, chainAlong, chainFrom } from '../fabric';
import { P } from '../palette';
import { Arrow, FocusOval, FocusRing, Spotlight, StrandPts, YarnBall } from '../primitives';

/* ---------------------------------------------------------------
 * Lesson 5: slip knot and chain
 * ------------------------------------------------------------- */

// Slip knot, "twist" method: lay yarn on the hook, twist to make a loop, yarn over, pull through.
const HOOK_AT: Pt = [92, 196];
const HOOK_ANGLE = -18;

export function SlipKnot1() {
  const h = buildHook({ at: [96, 170], angle: -22 });
  return (
    <G>
      <Spotlight />
      {h.body}
      <YarnBall at={[255, 295]} radius={62} tail={[[205, 315], [150, 325], [100, 312], [70, 340]]} />
    </G>
  );
}

export function SlipKnot2() {
  // yarn lies across the hook: tail in front, ball yarn behind
  const h = buildHook({ at: HOOK_AT, angle: HOOK_ANGLE });
  const over = h.frame.g(95, -h.size - 6);
  return (
    <G>
      <Spotlight />
      <StrandPts points={[over, h.frame.g(108, 30), [210, 280], [235, 340], [250, 400]]} />
      {h.body}
      <StrandPts points={[over, h.frame.g(80, 30), [150, 270], [128, 330], [120, 372]]} />
      <Arrow from={[268, 250]} via={[300, 170]} to={[238, 112]} />
    </G>
  );
}

/** One loop around the hook whose two legs cross below it (tail leg in front). */
function twistedLoop(h: ReturnType<typeof buildHook>, opts: { knot?: boolean; ballUp?: boolean } = {}) {
  const loop = h.loopAt(0);
  const below: Pt = [loop[0] + 6, loop[1] + 62];
  const spread = opts.knot ? 0.55 : 1;
  const tailEnd: Pt[] = [[below[0] - 30 * spread, below[1] + 40], [below[0] - 60 * spread, below[1] + 90], [below[0] - 70 * spread, 380]];
  const ballEnd: Pt[] = opts.ballUp
    ? []
    : [[below[0] + 30 * spread, below[1] + 40], [below[0] + 56 * spread, below[1] + 90], [below[0] + 66 * spread, 400]];
  const lx = loopXNear(h);
  const legL = h.frame.g(lx - 12, h.size + 16);
  const legR = h.frame.g(lx + 12, h.size + 16);
  return {
    under: <StrandPts points={[legL, below, ...ballEnd]} />,
    over: (
      <G>
        <StrandPts points={[legR, below, ...tailEnd]} />
        {opts.knot ? <ChainLinks links={[{ at: [below[0], below[1] - 6], color: P.yellow, w: 40 }]} /> : null}
      </G>
    ),
    below,
    ballEnd,
  };
}
const loopXNear = (h: ReturnType<typeof buildHook>) => 4.9 * h.size + 22;

export function SlipKnot3() {
  const h = buildHook({ at: HOOK_AT, angle: HOOK_ANGLE, loops: 1 });
  const t = twistedLoop(h);
  return (
    <G>
      <Spotlight />
      {t.under}
      {h.back}
      {h.body}
      {h.front}
      {t.over}
      <FocusRing at={t.below} radius={30} />
    </G>
  );
}

function knotScene(opts: { yo?: boolean; arrow?: 'yo' | 'pull' | 'tighten'; knot?: boolean; focus?: boolean }) {
  // the ball yarn runs from the crossing up to the left hand; a yarn over catches it in the throat
  const pre = buildHook({ at: HOOK_AT, angle: HOOK_ANGLE, loops: 1 });
  const t = twistedLoop(pre, { knot: opts.knot, ballUp: opts.yo });
  const h = buildHook({
    at: HOOK_AT,
    angle: HOOK_ANGLE,
    loops: 1,
    yarnOver: opts.yo,
    yarnFrom: [24, 60],
    yarnTo: opts.yo ? [[t.below[0] - 22, t.below[1] - 26], t.below] : undefined,
  });
  return (
    <G>
      <Spotlight />
      {t.under}
      {h.back}
      {h.body}
      {h.front}
      {t.over}
      {opts.focus ? h.loopsFocus(1) : null}
      {opts.arrow === 'yo' ? h.yoArrow() : null}
      {opts.arrow === 'pull' ? h.pullArrow(1) : null}
      {opts.arrow === 'tighten' ? <Arrow from={[118, 296]} via={[100, 330]} to={[108, 372]} /> : null}
    </G>
  );
}

export const SlipKnot4 = () => knotScene({ yo: true, arrow: 'yo' });
export const SlipKnot5 = () => knotScene({ yo: true, arrow: 'pull', focus: true });
export const SlipKnot6 = () => knotScene({ knot: true, arrow: 'tighten' });

/** Hook holding one loop, with a short chain hanging below to the left. */
function chainScene(opts: { yo?: boolean; links: number; arrow?: 'pull' | 'yo'; focus?: 'loop' }) {
  const h = buildHook({ at: HOOK_AT, angle: HOOK_ANGLE, loops: 1, yarnOver: opts.yo, yarnFrom: [24, 60] });
  const loop = h.loopAt(0);
  const first: Pt = [loop[0] - 8, loop[1] + 66];
  const links = chainFrom(first, 128, opts.links, P.cream, 40);
  const last = links[links.length - 1].at;
  return (
    <G>
      <Spotlight />
      <StrandPts points={[[last[0] - 20, last[1] + 8], [last[0] - 34, last[1] + 60], [last[0] - 36, 390]]} color={P.cream} />
      <StrandPts points={[h.frame.g(loopXNear(h), h.size + 16), [loop[0] - 3, loop[1] + 46], first]} width={10} />
      <ChainLinks links={links} />
      {!opts.yo ? <StrandPts points={[h.frame.g(loopXNear(h) + 4, -h.size - 12), [loop[0] - 40, loop[1] - 80], [60, 110], [10, 112]]} /> : null}
      {h.back}
      {h.body}
      {h.front}
      {opts.focus === 'loop' ? h.loopsFocus(1) : null}
      {opts.arrow === 'yo' ? h.yoArrow() : null}
      {opts.arrow === 'pull' ? h.pullArrow(1) : null}
    </G>
  );
}

export const Chain1 = () => chainScene({ yo: true, links: 3, arrow: 'yo' });
export const Chain2 = () => chainScene({ yo: true, links: 3, arrow: 'pull', focus: 'loop' });

export function Chain3() {
  const h = buildHook({ at: [250, 150], angle: -16, loops: 1 });
  const loop = h.loopAt(0);
  const links = chainAlong([loop[0] - 30, loop[1] + 64], [60, loop[1] + 100], 7, P.cream);
  return (
    <G>
      <Spotlight at={[200, 230]} />
      <StrandPts points={[[links[6].at[0] - 18, links[6].at[1] + 8], [38, 330], [40, 390]]} color={P.cream} />
      <StrandPts points={[h.frame.g(loopXNear(h), h.size + 14), [loop[0] - 12, loop[1] + 46], links[0].at]} width={10} />
      <ChainLinks links={links} />
      <StrandPts points={[h.frame.g(loopXNear(h) + 4, -h.size - 10), [loop[0] - 30, 70], [190, 60], [150, 40]]} />
      {h.back}
      {h.body}
      {h.front}
      <FocusRing at={links[3].at} radius={34} />
    </G>
  );
}

