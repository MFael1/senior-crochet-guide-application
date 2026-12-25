import React, { useMemo, useState } from 'react';
import { Pressable, StyleSheet, View, useWindowDimensions } from 'react-native';
import { Game } from '../data/types';
import { useStore } from '../lib/store';
import { tapGood, tapHint } from '../lib/feedback';
import { useTermText } from '../lib/useTerms';
import { P } from '../illustrations/palette';
import { C, RADIUS, SPACE } from '../theme';
import { Art } from '../components/Art';
import { Button, T } from '../components/ui';
import { Hint, Praise, shuffle } from './shared';
import { useLang } from '../i18n';

type Props = { game: Extract<Game, { type: 'match' }>; seed: string; keep?: boolean; onDone: () => void };

/** Tap an item on the left, then its partner on the right. */
export function MatchGame({ game, seed, keep, onDone }: Props) {
  const { settings } = useStore();
  const tt = useTermText();
  const { s } = useLang();
  const { width } = useWindowDimensions();
  const [sel, setSel] = useState<number | null>(null);
  const [matched, setMatched] = useState<number[]>([]);
  const [hint, setHint] = useState<string | null>(null);
  const right = useMemo(() => shuffle(game.pairs.map((_, i) => i), seed), [game, seed]);
  const done = matched.length === game.pairs.length;
  const colW = (Math.min(width, 720) - SPACE.m * 2 - SPACE.m) / 2;
  const artSize = Math.min(colW - 20, 120);

  const pickRight = (i: number) => {
    if (sel === null) {
      setHint(s.firstTapLeft);
      return;
    }
    if (matched.includes(i)) return;
    if (i === sel) {
      setMatched([...matched, i]);
      setSel(null);
      setHint(null);
      tapGood(settings);
    } else {
      tapHint(settings);
      setHint(s.notAMatch);
    }
  };

  const Item = ({ label, art, on, ok, onPress, side }: { label: string; art?: string; on: boolean; ok: boolean; onPress: () => void; side: string }) => (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${side}: ${label}${ok ? s.matched : on ? s.selected : ''}`}
      accessibilityState={{ selected: on, disabled: ok }}
      style={({ pressed }) => [
        styles.item,
        { borderColor: ok ? C.success : on ? C.coral : P.navy, backgroundColor: ok ? C.successBg : on ? C.hintBg : C.surface, opacity: pressed ? 0.85 : 1 },
      ]}
    >
      {art ? <Art id={art} size={artSize} /> : null}
      <T weight="800" center>
        {label}
      </T>
    </Pressable>
  );

  return (
    <View style={{ gap: SPACE.m }}>
      <T size="heading" weight="800">
        {game.title}
      </T>
      <T>{game.prompt}</T>
      <View style={{ flexDirection: 'row', gap: SPACE.m }}>
        <View style={{ flex: 1, gap: SPACE.s }}>
          {game.pairs.map((p, i) => (
            <Item
              key={i}
              side={s.sideLeft}
              label={tt(p.left, keep)}
              art={p.leftArt}
              on={sel === i}
              ok={matched.includes(i)}
              onPress={() => {
                if (matched.includes(i)) return;
                setSel(i);
                setHint(null);
              }}
            />
          ))}
        </View>
        <View style={{ flex: 1, gap: SPACE.s }}>
          {right.map((i) => (
            <Item key={i} side={s.sideRight} label={tt(game.pairs[i].right, keep)} art={game.pairs[i].rightArt} on={false} ok={matched.includes(i)} onPress={() => pickRight(i)} />
          ))}
        </View>
      </View>
      {hint ? <Hint text={hint} /> : null}
      {done ? (
        <View style={{ gap: SPACE.m }}>
          <Praise text={s.allMatched} />
          <Button label={s.finishGame} onPress={onDone} />
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  item: { borderWidth: 3, borderRadius: RADIUS.m, padding: SPACE.s, gap: 4, minHeight: 60, alignItems: 'center', justifyContent: 'center' },
});
