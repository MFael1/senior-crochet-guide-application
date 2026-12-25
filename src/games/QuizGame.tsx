import React, { useState } from 'react';
import { Pressable, StyleSheet, View, useWindowDimensions } from 'react-native';
import { Game } from '../data/types';
import { useStore } from '../lib/store';
import { tapGood, tapHint } from '../lib/feedback';
import { useTermText } from '../lib/useTerms';
import { P } from '../illustrations/palette';
import { C, RADIUS, SPACE } from '../theme';
import { Art } from '../components/Art';
import { Button, T } from '../components/ui';
import { Hint, Praise } from './shared';
import { useLang } from '../i18n';

type Props = { game: Extract<Game, { type: 'quiz' }>; keep?: boolean; onDone: () => void };

/** Name the stitch, spot the mistake, choose the next step. Wrong answers get a friendly hint and another try. */
export function QuizGame({ game, keep, onDone }: Props) {
  const { settings } = useStore();
  const tt = useTermText();
  const { s } = useLang();
  const { width } = useWindowDimensions();
  const [round, setRound] = useState(0);
  const [tried, setTried] = useState<number[]>([]);
  const [right, setRight] = useState(false);
  const [hint, setHint] = useState<string | null>(null);
  const r = game.rounds[round];
  const pictureOptions = r.options.some((o) => o.art);
  const maxW = Math.min(width, 720) - SPACE.m * 2;
  const cols = pictureOptions ? (r.options.length > 2 && width > 600 ? 3 : 2) : 1;
  const optW = pictureOptions ? Math.min((maxW - SPACE.s * (cols - 1)) / cols, 280) : maxW;

  const choose = (i: number) => {
    if (right) return;
    const o = r.options[i];
    if (o.correct) {
      setRight(true);
      setHint(null);
      tapGood(settings);
    } else {
      setTried([...tried, i]);
      setHint(tt(o.hint ?? s.quizDefaultHint, keep));
      tapHint(settings);
    }
  };

  const next = () => {
    if (round < game.rounds.length - 1) {
      setRound(round + 1);
      setTried([]);
      setRight(false);
      setHint(null);
    } else onDone();
  };

  return (
    <View style={{ gap: SPACE.m }}>
      <T size="heading" weight="800">
        {game.title}
      </T>
      <T size="label" color={C.textSoft}>
        {s.questionN(round + 1, game.rounds.length)}
      </T>
      <T weight="700">{tt(r.prompt, keep)}</T>
      {r.art ? (
        <View style={{ width: Math.min(maxW, 360), alignSelf: 'center' }}>
          <Art id={r.art} label={s.questionPicture} />
        </View>
      ) : null}
      <View style={{ flexDirection: pictureOptions ? 'row' : 'column', flexWrap: 'wrap', gap: SPACE.s, justifyContent: 'center' }}>
        {r.options.map((o, i) => {
          const wasTried = tried.includes(i);
          const isRight = right && o.correct;
          const label = tt(o.label ?? s.optionN(i + 1), keep);
          return (
            <Pressable
              key={i}
              onPress={() => choose(i)}
              accessibilityRole="button"
              accessibilityLabel={`${label}${isRight ? s.correct : wasTried ? s.notThisOne : ''}`}
              style={({ pressed }) => [
                styles.opt,
                { width: optW, opacity: pressed ? 0.85 : wasTried ? 0.55 : 1, borderColor: isRight ? C.success : P.navy, backgroundColor: isRight ? C.successBg : C.surface },
              ]}
            >
              {o.art ? <Art id={o.art} size={optW - 16} /> : null}
              <T weight="800" center>
                {label}
              </T>
            </Pressable>
          );
        })}
      </View>
      {hint ? <Hint text={hint} /> : null}
      {right ? (
        <View style={{ gap: SPACE.m }}>
          <Praise text={s.praise[round % s.praise.length]} />
          <Button label={round < game.rounds.length - 1 ? s.nextQuestion : s.finishGame} onPress={next} />
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  opt: { borderWidth: 3, borderRadius: RADIUS.m, padding: SPACE.s, gap: SPACE.s, minHeight: 60, alignItems: 'center', justifyContent: 'center' },
});
