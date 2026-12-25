import React from 'react';
import { ScrollView, View, useWindowDimensions } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { GUIDE } from '../data/guide';
import { lessonById } from '../data/lessons';
import { useStore } from '../lib/store';
import { STITCH_NAMES, StitchKey, toTerms } from '../lib/terms';
import { Art } from '../components/Art';
import { Button, Panel, T } from '../components/ui';
import { C, SPACE } from '../theme';

export default function GuideDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const { settings } = useStore();
  const e = GUIDE.find((g) => g.id === id);
  const w = Math.min(width, 640) - SPACE.m * 2;
  const tt = (s: string) => (e?.keepTerms ? s : toTerms(s, settings.terms));
  if (!e) {
    return (
      <View style={{ flex: 1, padding: SPACE.l, paddingTop: insets.top + SPACE.l, gap: SPACE.m }}>
        <T>That entry was not found.</T>
        <Button label="Back" onPress={() => router.back()} />
      </View>
    );
  }
  const lesson = e.lesson ? lessonById(e.lesson) : undefined;
  const stitchKey = (['ch', 'slst', 'sc', 'hdc', 'dc'] as StitchKey[]).find((k) => k === e.id || `s-${k}` === e.id);
  return (
    <ScrollView style={{ flex: 1, backgroundColor: C.bg }} contentContainerStyle={{ alignItems: 'center', paddingTop: insets.top + SPACE.m, paddingBottom: insets.bottom + SPACE.xl }}>
      <View style={{ width: w, gap: SPACE.m }}>
        <Button label="Back to Stitch Guide" kind="quiet" onPress={() => router.back()} style={{ alignSelf: 'flex-start', paddingHorizontal: 0 }} />
        <T size="title" weight="800" accessibilityRole="header">
          {tt(e.title)}
        </T>
        {e.abbr ? (
          <T size="heading" weight="700" color={C.slate}>
            {tt(e.abbr)}
          </T>
        ) : null}
        <Art id={e.art} label={tt(`${e.title}: ${e.text}`)} />
        <T>{tt(e.text)}</T>
        {stitchKey ? (
          <Panel style={{ gap: 4 }}>
            <T weight="700">US and UK names</T>
            <T>{`US: ${STITCH_NAMES[stitchKey].US[0]} (${STITCH_NAMES[stitchKey].US[1]})`}</T>
            <T>{`UK: ${STITCH_NAMES[stitchKey].UK[0]} (${STITCH_NAMES[stitchKey].UK[1]})`}</T>
          </Panel>
        ) : null}
        {e.how ? (
          <Panel style={{ gap: SPACE.s }}>
            <T weight="700">How to</T>
            {e.how.map((h, i) => (
              <T key={i}>{`${i + 1}. ${tt(h)}`}</T>
            ))}
          </Panel>
        ) : null}
        {lesson ? <Button label={`Open lesson ${lesson.number}: ${toTerms(lesson.title, lesson.keepTerms ? 'US' : settings.terms)}`} onPress={() => router.push(`/lesson/${lesson.id}`)} /> : null}
      </View>
    </ScrollView>
  );
}
