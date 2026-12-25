import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View, useWindowDimensions } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useStore } from '../lib/store';
import { useTermText } from '../lib/useTerms';
import { useLang } from '../i18n';
import { Patch } from '../components/Patch';
import { Button, Panel, T } from '../components/ui';
import { C, RADIUS, SPACE } from '../theme';
import { P } from '../illustrations/palette';

export default function BlanketScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { width } = useWindowDimensions();
  const { progress } = useStore();
  const tt = useTermText();
  const { s, dir, lessons: LESSONS } = useLang();
  const [picked, setPicked] = useState<string | null>(null);
  const done = LESSONS.filter((l) => progress.completed[l.id]).length;
  const contentW = Math.min(width, 720) - SPACE.m * 2;
  const cols = contentW > 560 ? 6 : contentW > 380 ? 5 : 4;
  const gap = 6;
  // inner width = content minus blanket padding and its 4px border; each patch also has a 3px selection border
  const patch = Math.floor((contentW - SPACE.m * 2 - 8 - gap * (cols - 1)) / cols) - 6;
  const pickedLesson = LESSONS.find((l) => l.id === picked);

  return (
    <ScrollView style={[{ flex: 1, backgroundColor: C.bg }, dir]} contentContainerStyle={{ paddingTop: insets.top + SPACE.m, paddingBottom: SPACE.xl, alignItems: 'center' }}>
      <View style={{ width: contentW, gap: SPACE.m }}>
        <T size="title" weight="800" accessibilityRole="header">
          {s.yourBlanket}
        </T>
        <T color={C.textSoft}>
          {done === LESSONS.length
            ? s.blanketComplete
            : done === 0
              ? s.blanketEmpty
              : s.blanketSome(done, LESSONS.length)}
        </T>
        <View style={styles.progressTrack} accessibilityRole="progressbar" accessibilityValue={{ min: 0, max: LESSONS.length, now: done }}>
          <View style={[styles.progressFill, { width: `${(done / LESSONS.length) * 100}%` }]} />
        </View>
        <View style={styles.blanket}>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap }}>
            {LESSONS.map((l) => {
              const earned = !!progress.completed[l.id];
              return (
                <Pressable
                  key={l.id}
                  onPress={() => setPicked(l.id)}
                  accessibilityRole="button"
                  accessibilityLabel={s.patchA11y(l.number, tt(l.title, l.keepTerms), earned)}
                  style={({ pressed }) => [{ opacity: pressed ? 0.75 : 1, borderRadius: 12, borderWidth: 3, borderColor: picked === l.id ? C.coral : 'transparent' }]}
                >
                  <Patch number={l.number} phase={l.phase} size={patch} earned={earned} />
                </Pressable>
              );
            })}
          </View>
        </View>
        {pickedLesson ? (
          <Panel style={{ gap: SPACE.s }}>
            <T size="heading" weight="800">
              {s.lessonNTitle(pickedLesson.number, tt(pickedLesson.title, pickedLesson.keepTerms))}
            </T>
            <T color={C.textSoft}>{progress.completed[pickedLesson.id] ? s.patchSewn : s.patchToEarn}</T>
            <Button label={progress.completed[pickedLesson.id] ? s.repeatLesson : s.openLesson} onPress={() => router.push(`/lesson/${pickedLesson.id}`)} />
          </Panel>
        ) : null}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  progressTrack: { height: 18, borderRadius: 9, backgroundColor: '#E6DFD0', overflow: 'hidden', borderWidth: 2, borderColor: P.navy },
  progressFill: { height: '100%', backgroundColor: P.yellow },
  blanket: { backgroundColor: P.slate, borderRadius: RADIUS.l, padding: SPACE.m, borderWidth: 4, borderColor: P.navy },
});
