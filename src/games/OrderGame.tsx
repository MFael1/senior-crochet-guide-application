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
import { Hint, PRAISE, Praise, captionFor, shuffle } from './shared';

type Props = { game: Extract<Game, { type: 'order' }>; seed: string; onDone: () => void };

/** Tap the picture cards in the right order. No timer, no penalty: a wrong tap just shows a hint. */
export function OrderGame({ game, seed, onDone }: Props) {
  const { settings } = useStore();
  const tt = useTermText();
  const { width } = useWindowDimensions();
  const [round, setRound] = useState(0);
  const [placed, setPlaced] = useState<string[]>([]);
  const [hint, setHint] = useState<string | null>(null);
  const r = game.rounds[round];
  const cards = useMemo(() => shuffle(r.arts, `${seed}-${round}`), [r, seed, round]);
  const done = placed.length === r.arts.length;
  const cols = width > 700 ? 3 : 2;
  const cardW = Math.min((Math.min(width, 720) - SPACE.m * 2 - SPACE.s * (cols - 1)) / cols, 260);

  const tap = (art: string) => {
    if (placed.includes(art) || done) return;
    const expected = r.arts[placed.length];
    if (art === expected) {
      setPlaced([...placed, art]);
      setHint(null);
      tapGood(settings);
    } else {
      tapHint(settings);
      setHint(placed.length === 0 ? 'Not quite. Which step happens first of all?' : `Not yet. What comes right after step ${placed.length}?`);
    }
  };

  return (
    <View style={{ gap: SPACE.m }}>
      <T size="heading" weight="800">
        {game.title}
      </T>
      <T>{r.prompt}</T>
      {game.rounds.length > 1 ? (
        <T size="label" color={C.textSoft}>
          {`Round ${round + 1} of ${game.rounds.length}`}
        </T>
      ) : null}
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: SPACE.s, justifyContent: 'center' }}>
        {cards.map((art) => {
          const pos = placed.indexOf(art);
          const cap = tt(captionFor(art));
          return (
            <Pressable
              key={art}
              onPress={() => tap(art)}
              accessibilityRole="button"
              accessibilityLabel={pos >= 0 ? `Placed as step ${pos + 1}: ${cap}` : `Step picture: ${cap}`}
              accessibilityState={{ disabled: pos >= 0 }}
              style={({ pressed }) => [styles.card, { width: cardW, opacity: pressed ? 0.85 : 1, borderColor: pos >= 0 ? C.success : P.navy }]}
            >
              <Art id={art} size={cardW - 12} />
              <View style={[styles.badge, { backgroundColor: pos >= 0 ? P.yellow : C.surface }]}>
                <T size="heading" weight="800">
                  {pos >= 0 ? String(pos + 1) : '?'}
                </T>
              </View>
            </Pressable>
          );
        })}
      </View>
      {hint ? <Hint text={hint} /> : null}
      {done ? (
        <View style={{ gap: SPACE.m }}>
          <Praise text={PRAISE[round % PRAISE.length]} />
          {round < game.rounds.length - 1 ? (
            <Button
              label="Next round"
              onPress={() => {
                setRound(round + 1);
                setPlaced([]);
              }}
            />
          ) : (
            <Button label="Finish the game" onPress={onDone} />
          )}
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  card: { borderWidth: 3, borderRadius: RADIUS.m, padding: 4, backgroundColor: C.surface, alignItems: 'center' },
  badge: { position: 'absolute', right: 8, bottom: 8, width: 48, height: 48, borderRadius: 24, borderWidth: 3, borderColor: P.navy, alignItems: 'center', justifyContent: 'center' },
});
