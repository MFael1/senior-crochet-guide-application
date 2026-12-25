import React from 'react';
import { StyleSheet, View } from 'react-native';
import { captionIn } from '../i18n/content';
import { useLang } from '../i18n';
import type { Lang } from '../lib/state';
import { P } from '../illustrations/palette';
import { C, RADIUS, SPACE } from '../theme';
import { T } from '../components/ui';

/** Caption for an illustration id, for screen readers and labels. */
export function captionFor(art: string, lang: Lang = 'en'): string {
  return captionIn(art, lang);
}

/** Deterministic shuffle so a game looks the same each time it renders, but never starts solved. */
export function shuffle<T>(items: T[], seed: string): T[] {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) h = Math.imul(h ^ seed.charCodeAt(i), 16777619);
  const rand = () => {
    h = Math.imul(h ^ (h >>> 15), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    return ((h ^= h >>> 16) >>> 0) / 4294967296;
  };
  const out = items.slice();
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  if (out.length > 1 && out.every((x, i) => x === items[i])) out.push(out.shift() as T);
  return out;
}

export function Hint({ text }: { text: string }) {
  const { s } = useLang();
  return (
    <View style={[styles.box, { backgroundColor: C.hintBg, borderColor: P.yellowDeep }]} accessibilityLiveRegion="polite" accessible accessibilityLabel={s.hint(text)}>
      <T weight="700">{text}</T>
    </View>
  );
}

export function Praise({ text }: { text: string }) {
  return (
    <View style={[styles.box, { backgroundColor: C.successBg, borderColor: C.success }]} accessibilityLiveRegion="polite" accessible accessibilityLabel={text}>
      <T weight="800" color={C.success}>
        {text}
      </T>
    </View>
  );
}


const styles = StyleSheet.create({
  box: { borderRadius: RADIUS.m, borderWidth: 2, padding: SPACE.m },
});
