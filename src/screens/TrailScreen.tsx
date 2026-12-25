import React, { useMemo, useRef } from 'react';
import { Pressable, ScrollView, StyleSheet, View, useWindowDimensions } from 'react-native';
import Svg, { Circle, Path } from 'react-native-svg';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Lesson, Phase } from '../data/types';
import { P } from '../illustrations/palette';
import { suggestedLesson } from '../lib/state';
import { useStore } from '../lib/store';
import { useTermText } from '../lib/useTerms';
import { useLang } from '../i18n';
import { C, RADIUS, SPACE } from '../theme';
import { T } from '../components/ui';
import { CheckIcon } from '../components/icons';

type Item = { kind: 'phase'; phase: Phase } | { kind: 'lesson'; lesson: Lesson; side: 'left' | 'right' };

const MAX_W = 640;

/** One strand of yarn winding through every stop: drawn per row so it scrolls with the content. */
function YarnSegment({ width, height, x, prevX, nextX }: { width: number; height: number; x: number; prevX?: number; nextX?: number }) {
  const parts: string[] = [];
  const mid = height / 2;
  if (prevX !== undefined) {
    const xm = (prevX + x) / 2;
    const dx = x - prevX;
    parts.push(`M ${xm} 0 C ${xm + dx / 4} 12 ${x} ${mid - 34} ${x} ${mid}`);
  }
  if (nextX !== undefined) {
    const xm = (x + nextX) / 2;
    const dx = nextX - x;
    parts.push(`M ${x} ${mid} C ${x} ${mid + 34} ${xm - dx / 4} ${height - 12} ${xm} ${height}`);
  }
  const d = parts.join(' ');
  return (
    <Svg width={width} height={height} style={StyleSheet.absoluteFill} pointerEvents="none">
      <Path d={d} stroke={P.navy} strokeWidth={17} fill="none" strokeLinecap="round" />
      <Path d={d} stroke={P.yellow} strokeWidth={10} fill="none" strokeLinecap="round" />
    </Svg>
  );
}

export default function TrailScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { width: winW, fontScale } = useWindowDimensions();
  const { progress, settings } = useStore();
  const tt = useTermText();
  const { s, rtl, dir, lessons: LESSONS, phases: PHASES } = useLang();
  const chipScroller = useRef<React.ComponentRef<typeof ScrollView>>(null);
  const scroller = useRef<React.ComponentRef<typeof ScrollView>>(null);
  const width = Math.min(winW, MAX_W);
  const scale = Math.min(1.8, Math.max(1, settings.textScale * fontScale));
  const lessonH = Math.round(132 * scale);
  const phaseH = Math.round(150 * scale);

  const items: Item[] = useMemo(() => {
    const out: Item[] = [];
    let i = 0;
    for (const ph of PHASES) {
      out.push({ kind: 'phase', phase: ph });
      for (const l of LESSONS.filter((x) => x.phase === ph.id)) {
        // the first stop sits on the reading side: left in English, right in Arabic
        const first = i++ % 2 === 0;
        out.push({ kind: 'lesson', lesson: l, side: first !== rtl ? 'left' : 'right' });
      }
    }
    return out;
  }, [LESSONS, PHASES, rtl]);

  const xOf = (it: Item) => (it.kind === 'phase' ? width / 2 : it.side === 'left' ? width * 0.24 : width * 0.76);
  const hOf = (it: Item) => (it.kind === 'phase' ? phaseH : lessonH);
  const phaseOffsets = useMemo(() => {
    const m: Record<number, number> = {};
    let y = 0;
    for (const it of items) {
      if (it.kind === 'phase') m[it.phase.id] = y;
      y += hOf(it);
    }
    return m;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [items, lessonH, phaseH]);

  const next = suggestedLesson(
    LESSONS.map((l) => l.id),
    progress,
  );
  const doneCount = Object.keys(progress.completed).filter((id) => LESSONS.some((l) => l.id === id)).length;

  return (
    <View style={[{ flex: 1, backgroundColor: C.bg, paddingTop: insets.top }, dir]}>
      <View style={styles.header}>
        <T size="title" weight="800" accessibilityRole="header">
          {s.appName}
        </T>
        <T size="small" color={C.textSoft}>
          {doneCount === 0 ? s.trailIntro : s.lessonsDone(doneCount, LESSONS.length)}
        </T>
        <ScrollView
          ref={chipScroller}
          horizontal
          showsHorizontalScrollIndicator={false}
          style={{ direction: 'ltr' }}
          contentContainerStyle={rtl ? styles.chipsRtl : styles.chips}
          onContentSizeChange={() => rtl && chipScroller.current?.scrollToEnd({ animated: false })}
          accessibilityLabel={s.jumpToPhase}
        >
          {(rtl ? [...PHASES].reverse() : PHASES).map((ph) => (
            <Pressable
              key={ph.id}
              accessibilityRole="button"
              accessibilityLabel={s.jumpToPhaseN(ph.id, ph.title)}
              onPress={() => scroller.current?.scrollTo({ y: phaseOffsets[ph.id] ?? 0, animated: true })}
              style={({ pressed }) => [styles.chip, dir, pressed && { opacity: 0.7 }]}
            >
              <T size="label" weight="800" color={C.onPrimary}>
                {ph.id}
              </T>
              <T size="label" weight="700" color={C.onPrimary}>
                {ph.title}
              </T>
            </Pressable>
          ))}
        </ScrollView>
      </View>
      <ScrollView ref={scroller} contentContainerStyle={{ alignItems: 'center', paddingBottom: SPACE.xl }}>
        <View style={{ width }}>
          {items.map((it, idx) => {
            const h = hOf(it);
            const x = xOf(it);
            const prev = items[idx - 1];
            const nxt = items[idx + 1];
            const seg = <YarnSegment width={width} height={h} x={x} prevX={prev ? xOf(prev) : undefined} nextX={nxt ? xOf(nxt) : undefined} />;
            if (it.kind === 'phase') {
              return (
                <View key={`p${it.phase.id}`} style={{ height: h, justifyContent: 'center', alignItems: 'center' }}>
                  {seg}
                  <View style={styles.phaseCard} accessible accessibilityRole="header" accessibilityLabel={s.phaseA11y(it.phase.id, it.phase.title, it.phase.blurb)}>
                    <T size="label" weight="800" color={C.slate}>
                      {s.phaseN(it.phase.id)}
                    </T>
                    <T size="heading" weight="800" center>
                      {it.phase.title}
                    </T>
                    <T size="small" color={C.textSoft} center>
                      {it.phase.blurb}
                    </T>
                  </View>
                </View>
              );
            }
            const l = it.lesson;
            const done = !!progress.completed[l.id];
            const isNext = next === l.id;
            const inProgress = !done && !!progress.place[l.id];
            const status = done ? s.done : isNext ? s.startHere : inProgress ? s.inProgress : '';
            const title = tt(l.title, l.keepTerms);
            const stop = 76;
            const labelLeft = it.side === 'left';
            return (
              <Pressable
                key={l.id}
                onPress={() => router.push(`/lesson/${l.id}`)}
                accessibilityRole="button"
                accessibilityLabel={`${s.lessonNTitle(l.number, title)}.${status ? ' ' + status + '.' : ''}`}
                style={({ pressed }) => [{ height: h, opacity: pressed ? 0.85 : 1 }]}
              >
                {seg}
                <View style={[styles.stop, { width: stop, height: stop, left: x - stop / 2, top: h / 2 - stop / 2, backgroundColor: done ? P.yellow : C.surface, borderColor: isNext ? C.coral : P.navy }]}>
                  {done ? (
                    <CheckIcon color={P.navy} size={36} />
                  ) : (
                    <T size="heading" weight="800">
                      {String(l.number)}
                    </T>
                  )}
                </View>
                <View
                  style={[
                    styles.label,
                    { top: 0, bottom: 0, width: width / 2 - SPACE.l },
                    labelLeft ? { right: SPACE.m, alignItems: rtl ? 'flex-end' : 'flex-start' } : { left: SPACE.m, alignItems: rtl ? 'flex-start' : 'flex-end' },
                  ]}
                >
                  {isNext ? (
                    <View style={styles.startHere}>
                      <T size="label" weight="800">
                        {s.startHere}
                      </T>
                    </View>
                  ) : null}
                  <T size="body" weight="700" style={{ textAlign: labelLeft ? 'left' : 'right' }}>
                    {title}
                  </T>
                  <T size="label" color={C.textSoft} style={{ textAlign: labelLeft ? 'left' : 'right' }}>
                    {`${s.lessonN(l.number)}${l.abbr ? ' · ' + tt(l.abbr, l.keepTerms) : ''}${done ? ' · ' + s.done : inProgress ? ' · ' + s.inProgress : ''}`}
                  </T>
                </View>
              </Pressable>
            );
          })}
          <View style={{ alignItems: 'center', paddingTop: SPACE.m }}>
            <Svg width={80} height={80} viewBox="0 0 100 100">
              <Circle cx={50} cy={50} r={40} fill={P.yellow} stroke={P.navy} strokeWidth={6} />
              <Path d="M22 40 Q50 25 78 40 M18 58 Q50 45 82 60 M30 78 Q50 68 72 80" stroke={P.navy} strokeWidth={4} fill="none" opacity={0.5} />
            </Svg>
            <T size="small" color={C.textSoft} center>
              {s.trailEnd}
            </T>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  header: { paddingHorizontal: SPACE.m, paddingTop: SPACE.s, paddingBottom: SPACE.s, borderBottomWidth: 1, borderBottomColor: C.border, backgroundColor: C.bg },
  chips: { gap: SPACE.s, paddingTop: SPACE.s, paddingRight: SPACE.m },
  chipsRtl: { gap: SPACE.s, paddingTop: SPACE.s, paddingLeft: SPACE.m },
  chip: { flexDirection: 'row', gap: 6, alignItems: 'center', backgroundColor: C.slate, borderRadius: 999, paddingHorizontal: 16, minHeight: 48 },
  phaseCard: {
    backgroundColor: C.surface,
    borderRadius: RADIUS.l,
    borderWidth: 3,
    borderColor: P.navy,
    paddingHorizontal: SPACE.l,
    paddingVertical: SPACE.m,
    alignItems: 'center',
    maxWidth: '86%',
  },
  stop: { position: 'absolute', borderRadius: 999, borderWidth: 5, alignItems: 'center', justifyContent: 'center' },
  label: { position: 'absolute', justifyContent: 'center' },
  startHere: { backgroundColor: P.yellow, borderRadius: 999, paddingHorizontal: 12, paddingVertical: 2, marginBottom: 4, borderWidth: 2, borderColor: P.navy },
});
