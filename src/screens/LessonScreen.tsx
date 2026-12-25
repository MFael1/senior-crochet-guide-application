import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Animated, Modal, PanResponder, Pressable, ScrollView, StyleSheet, View, useWindowDimensions } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useKeepAwake } from 'expo-keep-awake';
import * as Speech from 'expo-speech';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Lesson } from '../data/types';
import { celebrate } from '../lib/feedback';
import { useReducedMotion } from '../lib/motion';
import { Section } from '../lib/state';
import { useStore } from '../lib/store';
import { useTermText } from '../lib/useTerms';
import { P } from '../illustrations/palette';
import { C, SPACE } from '../theme';
import { Art } from '../components/Art';
import { CloseIcon, GridIcon, SpeakerIcon } from '../components/icons';
import { Patch } from '../components/Patch';
import { PatternLine } from '../components/PatternLine';
import { Button, Panel, Row, T } from '../components/ui';
import { MatchGame } from '../games/MatchGame';
import { OrderGame } from '../games/OrderGame';
import { QuizGame } from '../games/QuizGame';
import { useLang } from '../i18n';

const SECTIONS_WITH_TRY: Section[] = ['intro', 'steps', 'try', 'game', 'reward'];
const SECTIONS_NO_TRY: Section[] = ['intro', 'steps', 'game', 'reward'];

export function sectionsFor(lesson: Lesson): Section[] {
  return lesson.tryIt ? SECTIONS_WITH_TRY : SECTIONS_NO_TRY;
}

export default function LessonScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { lessonById, s, dir } = useLang();
  const lesson = lessonById(String(id));
  const router = useRouter();
  const { ready } = useStore();
  // wait for saved progress so the lesson can reopen at the last step
  if (!ready) return null;
  if (!lesson) {
    return (
      <View style={[{ flex: 1, padding: SPACE.l, justifyContent: 'center', gap: SPACE.m }, dir]}>
        <T>{s.lessonNotFound}</T>
        <Button label={s.backToTrail} onPress={() => router.replace('/')} />
      </View>
    );
  }
  return <LessonFlow key={lesson.id} lesson={lesson} />;
}

function LessonFlow({ lesson }: { lesson: Lesson }) {
  useKeepAwake();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { width, height } = useWindowDimensions();
  const { progress, setPlace, complete, settings } = useStore();
  const tt = useTermText();
  const { s: S, rtl, dir, lang, lessons: LESSONS, lessonById } = useLang();
  const keep = lesson.keepTerms;
  const saved = progress.place[lesson.id];
  const [section, setSection] = useState<Section>(saved?.section ?? 'intro');
  const [step, setStep] = useState(Math.min(saved?.step ?? 0, lesson.steps.length - 1));
  const [showAll, setShowAll] = useState(false);
  const [showHelp, setShowHelp] = useState(false);
  // which caption is being read, as "section:step"; moving on makes it stale, so the button resets by itself
  const [speakingAt, setSpeakingAt] = useState<string | null>(null);
  const here = `${section}:${step}`;
  const speaking = speakingAt === here;
  const setSpeaking = (on: boolean) => setSpeakingAt(on ? here : null);
  const reduced = useReducedMotion();
  const [fade] = useState(() => new Animated.Value(1));
  const scroller = useRef<React.ComponentRef<typeof ScrollView>>(null);

  // remember where the learner is, so the lesson reopens at the same step
  useEffect(() => {
    if (section !== 'reward') setPlace(lesson.id, { section, step });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [section, step, lesson.id]);

  useEffect(() => {
    if (section === 'reward') {
      complete(lesson.id);
      celebrate(settings);
    }
    scroller.current?.scrollTo?.({ y: 0, animated: false });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [section]);

  useEffect(() => {
    Speech.stop().catch?.(() => {});
  }, [step, section]);
  useEffect(() => () => void Speech.stop(), []);

  const order = sectionsFor(lesson);
  const go = (s: Section) => setSection(s);
  const nextSection = () => go(order[Math.min(order.indexOf(section) + 1, order.length - 1)]);

  const animateTo = (n: number) => {
    if (n < 0 || n >= lesson.steps.length) return;
    setStep(n);
    if (!reduced) {
      fade.setValue(0.25);
      Animated.timing(fade, { toValue: 1, duration: 220, useNativeDriver: true }).start();
    }
  };
  // the swipe handler is created once per section, so it reads the current step from a ref
  const stepRef = useRef(step);
  useEffect(() => {
    stepRef.current = step;
  }, [step]);
  const nextStep = () => (stepRef.current < lesson.steps.length - 1 ? animateTo(stepRef.current + 1) : nextSection());
  const prevStep = () => (stepRef.current > 0 ? animateTo(stepRef.current - 1) : go('intro'));
  // The ref is only read inside gesture callbacks, never while rendering.
  /* eslint-disable react-hooks/refs */
  const swipe = useMemo(
    () =>
      PanResponder.create({
        onMoveShouldSetPanResponder: (_, g) => Math.abs(g.dx) > 24 && Math.abs(g.dx) > Math.abs(g.dy) * 1.5,
        onPanResponderRelease: (_, g) => {
          // swipe toward the start of the line to go forward: left in English, right in Arabic
          const forward = rtl ? g.dx > 60 : g.dx < -60;
          const backward = rtl ? g.dx < -60 : g.dx > 60;
          if (forward) nextStep();
          else if (backward) prevStep();
        },
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [lesson.id, section, rtl],
  );
  /* eslint-enable react-hooks/refs */

  const contentW = Math.min(width, 720) - SPACE.m * 2;
  // big square cards; on tablets they grow, but never push the buttons off screen
  const cardSize = Math.max(240, Math.min(contentW, width > 700 ? 600 : 520, height - 300));
  const s = lesson.steps[step];
  const caption = s ? tt(s.caption, keep) : '';
  // read Arabic captions with an Arabic voice when the phone has one
  const voice = lang === 'ar' ? 'ar' : undefined;

  const readAloud = async () => {
    if (speaking) {
      Speech.stop();
      setSpeaking(false);
      return;
    }
    setSpeaking(true);
    Speech.speak(caption, { language: voice, rate: 0.9, onDone: () => setSpeaking(false), onStopped: () => setSpeaking(false), onError: () => setSpeaking(false) });
  };

  const close = () => (router.canGoBack() ? router.back() : router.replace('/'));
  const nextLesson = LESSONS.find((l) => l.number === lesson.number + 1);
  const sectionLabel: Record<Section, string> = { intro: S.secIntro, steps: S.secStep(step + 1, lesson.steps.length), try: S.secTry, game: S.secGame, reward: S.secReward };

  /* ---------------------------- Sections ---------------------------- */

  let body: React.ReactNode = null;
  let bar: React.ReactNode = null;

  if (section === 'intro') {
    body = (
      <View style={{ gap: SPACE.m }}>
        <View style={{ width: cardSize, alignSelf: 'center' }}>
          <Art id={lesson.intro.art} label={S.finishedResult(tt(lesson.intro.sentence, keep))} />
        </View>
        <T size="title" weight="800" accessibilityRole="header">
          {tt(lesson.title, keep)}
        </T>
        <T>{tt(lesson.intro.sentence, keep)}</T>
        <T size="small" color={C.textSoft}>
          {S.lessonSummary(lesson.steps.length, !!lesson.tryIt)}
        </T>
        {lesson.needs?.length ? (
          <Panel style={{ gap: SPACE.s }}>
            <T weight="700">{S.helpfulFirst}</T>
            {lesson.needs.map((nid) => {
              const n = lessonById(nid);
              if (!n) return null;
              const isDone = !!progress.completed[nid];
              return (
                <Button
                  key={nid}
                  kind="secondary"
                  label={`${S.lessonNTitle(n.number, tt(n.title, n.keepTerms))}${isDone ? S.doneSuffix : ''}`}
                  onPress={() => router.push(`/lesson/${n.id}`)}
                />
              );
            })}
          </Panel>
        ) : null}
        {settings.terms === 'UK' && !keep ? (
          <T size="small" color={C.textSoft}>
            {S.showingUK}
          </T>
        ) : null}
      </View>
    );
    bar = <Button label={saved?.section === 'intro' || !saved ? S.startLesson : S.continue} onPress={() => go('steps')} />;
  }

  if (section === 'steps' && s) {
    body = (
      <View style={{ gap: SPACE.m }}>
        <Animated.View style={{ opacity: fade, gap: SPACE.m }} {...swipe.panHandlers}>
          <View style={{ width: cardSize, alignSelf: 'center' }}>
            <Art id={s.art} number={step + 1} label={S.stepNCaption(step + 1, caption)} />
          </View>
          {s.pattern ? <PatternLine line={s.pattern} keep={keep} /> : null}
          <T size="heading" weight="700" center accessibilityLiveRegion="polite">
            {caption}
          </T>
        </Animated.View>
        <Row style={{ justifyContent: 'center', flexWrap: 'wrap' }} gap={SPACE.s}>
          <Button kind="secondary" label={speaking ? S.stopReading : S.readAloud} icon={<SpeakerIcon color={C.text} />} onPress={readAloud} />
          <Button kind="secondary" label={S.allSteps} icon={<GridIcon color={C.text} />} onPress={() => setShowAll(true)} />
        </Row>
        <View style={styles.dots} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
          {lesson.steps.map((_, i) => (
            <View key={i} style={[styles.dot, i === step && styles.dotOn]} />
          ))}
        </View>
      </View>
    );
    bar = (
      <Row gap={SPACE.s}>
        <Button kind="secondary" label={S.back} onPress={prevStep} grow />
        <Button label={step < lesson.steps.length - 1 ? S.next : lesson.tryIt ? S.secTry : S.play} onPress={nextStep} grow />
      </Row>
    );
  }

  if (section === 'try' && lesson.tryIt) {
    body = (
      <View style={{ gap: SPACE.m }}>
        <T size="title" weight="800" accessibilityRole="header">
          {S.tryTitle}
        </T>
        <View style={{ width: Math.min(cardSize, 360), alignSelf: 'center' }}>
          <Art id={lesson.steps[lesson.steps.length - 1].art} label={tt(lesson.steps[lesson.steps.length - 1].caption, keep)} />
        </View>
        <T>{S.tryText}</T>
        <Button kind="secondary" label={S.lookAgain} onPress={() => go('steps')} />
        <Button kind="secondary" label={showHelp ? S.hideHelp : S.helpWrong} onPress={() => setShowHelp(!showHelp)} />
        {showHelp
          ? lesson.tryIt.mistakes.map((m, i) => (
              <Panel key={i} style={{ gap: SPACE.s, borderColor: P.yellowDeep, borderWidth: 2 }}>
                <T weight="800">{tt(m.title, keep)}</T>
                <T>{tt(m.fix, keep)}</T>
              </Panel>
            ))
          : null}
      </View>
    );
    bar = <Button label={S.iDidIt} onPress={() => go('game')} />;
  }

  if (section === 'game') {
    const g = lesson.game;
    const done = () => go('reward');
    body =
      g.type === 'order' ? (
        <OrderGame game={g} seed={lesson.id} onDone={done} />
      ) : g.type === 'quiz' ? (
        <QuizGame game={g} keep={keep} onDone={done} />
      ) : (
        <MatchGame game={g} seed={lesson.id} keep={keep} onDone={done} />
      );
    bar = <Button kind="quiet" label={S.skipGame} onPress={done} />;
  }

  if (section === 'reward') {
    body = <Reward lesson={lesson} reduced={reduced} />;
    bar = (
      <View style={{ gap: SPACE.s }}>
        {nextLesson ? <Button label={S.nextLesson(tt(nextLesson.title, nextLesson.keepTerms))} onPress={() => router.replace(`/lesson/${nextLesson.id}`)} /> : null}
        <Row gap={SPACE.s}>
          <Button kind="secondary" label={S.seeBlanket} onPress={() => router.replace('/blanket')} grow />
          <Button kind="secondary" label={S.tabTrail} onPress={() => router.replace('/')} grow />
        </Row>
      </View>
    );
  }

  return (
    <View style={[{ flex: 1, backgroundColor: C.bg, paddingTop: insets.top }, dir]}>
      <View style={styles.header}>
        <Pressable onPress={close} accessibilityRole="button" accessibilityLabel={S.closeLesson} hitSlop={8} style={styles.close}>
          <CloseIcon color={C.text} size={28} />
        </Pressable>
        <View style={{ flex: 1 }}>
          <T size="label" weight="700" color={C.textSoft} numberOfLines={1}>
            {S.headerLine(lesson.number, sectionLabel[section])}
          </T>
          <T weight="800" numberOfLines={1}>
            {tt(lesson.title, keep)}
          </T>
        </View>
      </View>
      <ScrollView ref={scroller} contentContainerStyle={{ alignItems: 'center', paddingVertical: SPACE.m }}>
        <View style={{ width: contentW }}>{body}</View>
      </ScrollView>
      <View style={[styles.bar, { paddingBottom: Math.max(insets.bottom, SPACE.m) }]}>
        <View style={{ width: contentW, alignSelf: 'center' }}>{bar}</View>
      </View>
      <Modal visible={showAll} animationType={reduced ? 'none' : 'slide'} onRequestClose={() => setShowAll(false)}>
        <View style={[{ flex: 1, backgroundColor: C.bg, paddingTop: insets.top }, dir]}>
          <View style={styles.header}>
            <Pressable onPress={() => setShowAll(false)} accessibilityRole="button" accessibilityLabel={S.closeAllSteps} hitSlop={8} style={styles.close}>
              <CloseIcon color={C.text} size={28} />
            </Pressable>
            <T size="heading" weight="800" style={{ flex: 1 }}>
              {S.allSteps}
            </T>
          </View>
          <ScrollView contentContainerStyle={{ padding: SPACE.m, paddingBottom: insets.bottom + SPACE.xl }}>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: SPACE.m, justifyContent: 'center' }}>
              {lesson.steps.map((st, i) => {
                const w = (Math.min(width, 900) - SPACE.m * 3) / 2;
                return (
                  <Pressable
                    key={i}
                    onPress={() => {
                      setStep(i);
                      setSection('steps');
                      setShowAll(false);
                    }}
                    accessibilityRole="button"
                    accessibilityLabel={S.goToStep(i + 1, tt(st.caption, keep))}
                    style={({ pressed }) => [{ width: w, gap: 6, opacity: pressed ? 0.8 : 1 }]}
                  >
                    <Art id={st.art} number={i + 1} size={w} />
                    <T size="small" weight={i === step ? '800' : '400'}>
                      {tt(st.caption, keep)}
                    </T>
                  </Pressable>
                );
              })}
            </View>
          </ScrollView>
        </View>
      </Modal>
    </View>
  );
}

function Reward({ lesson, reduced }: { lesson: Lesson; reduced: boolean }) {
  const tt = useTermText();
  const { s } = useLang();
  const [scale] = useState(() => new Animated.Value(reduced ? 1 : 0.6));
  useEffect(() => {
    if (!reduced) Animated.spring(scale, { toValue: 1, friction: 6, tension: 60, useNativeDriver: true }).start();
  }, [reduced, scale]);
  return (
    <View style={{ gap: SPACE.m, alignItems: 'center' }}>
      <T size="title" weight="800" center accessibilityRole="header">
        {s.earnedPatch}
      </T>
      <Animated.View style={{ transform: [{ scale }] }} accessible accessibilityLabel={s.patchForLesson(lesson.number)}>
        <Patch number={lesson.number} phase={lesson.phase} earned size={180} />
      </Animated.View>
      <T center>{s.sewnIn(tt(lesson.title, lesson.keepTerms))}</T>
    </View>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', alignItems: 'center', gap: SPACE.s, paddingHorizontal: SPACE.s, paddingVertical: SPACE.s, borderBottomWidth: 1, borderBottomColor: C.border },
  close: { width: 52, height: 52, alignItems: 'center', justifyContent: 'center', borderRadius: 26 },
  bar: { borderTopWidth: 1, borderTopColor: C.border, backgroundColor: C.surface, paddingTop: SPACE.m, paddingHorizontal: SPACE.m },
  dots: { flexDirection: 'row', justifyContent: 'center', gap: 6, flexWrap: 'wrap' },
  dot: { width: 10, height: 10, borderRadius: 5, backgroundColor: '#CFC6B4' },
  dotOn: { backgroundColor: P.navy, width: 22 },
});
