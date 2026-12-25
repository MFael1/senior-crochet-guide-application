import React from 'react';
import { fireEvent, render, screen, waitFor } from '@testing-library/react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { LESSONS, PHASES } from '../src/data/lessons';
import { DECODE, GUIDE } from '../src/data/guide';
import { Lesson } from '../src/data/types';
import { AR_LESSONS, AR_PHASES } from '../src/i18n/ar/lessons';
import { AR_DECODE, AR_GUIDE } from '../src/i18n/ar/guide';
import { contentFor, localizeLesson } from '../src/i18n/content';
import { hasArabic } from '../src/i18n/lang';
import { ar, en } from '../src/i18n/strings';
import { decodeLine } from '../src/lib/decode';
import { parseSettings } from '../src/lib/state';
import { KEYS, StoreProvider } from '../src/lib/store';
import { toTerms } from '../src/lib/terms';
import { captionFor } from '../src/games/shared';
import { searchGuide } from '../src/screens/GuideScreen';
import LessonScreen from '../src/screens/LessonScreen';
import SettingsScreen from '../src/screens/SettingsScreen';
import TrailScreen from '../src/screens/TrailScreen';

const mockId = { current: 'chain' };
const mockRouter = { push: jest.fn(), replace: jest.fn(), back: jest.fn(), canGoBack: () => true };
jest.mock('expo-router', () => ({ useRouter: () => mockRouter, useLocalSearchParams: () => ({ id: mockId.current }) }));
jest.setTimeout(60000);

const words = (s: string) => s.trim().split(/\s+/).length;
const AR = contentFor('ar');

describe('Arabic content', () => {
  test('every lesson, phase and Stitch Guide entry has Arabic text', () => {
    expect(Object.keys(AR_LESSONS).sort()).toEqual(LESSONS.map((l) => l.id).sort());
    PHASES.forEach((p) => expect(hasArabic(AR_PHASES[p.id].title) && hasArabic(AR_PHASES[p.id].blurb)).toBe(true));
    GUIDE.forEach((e) => {
      expect(AR_GUIDE[e.id]).toBeDefined();
      expect(hasArabic(AR_GUIDE[e.id].title) && hasArabic(AR_GUIDE[e.id].text)).toBe(true);
      expect(AR_GUIDE[e.id].how?.length ?? 0).toBe(e.how?.length ?? 0);
    });
    Object.keys(DECODE).forEach((k) => expect(hasArabic(AR_DECODE[k] ?? '')).toBe(true));
  });

  test.each(LESSONS.map((l) => [l.number, l.id, l] as const))('lesson %i (%s) matches the English lesson piece for piece', (_n, id, l) => {
    const t = AR_LESSONS[id];
    const a = localizeLesson(l, 'ar');
    expect(t.captions).toHaveLength(l.steps.length);
    expect(hasArabic(a.title) && hasArabic(a.intro.sentence)).toBe(true);
    a.steps.forEach((s, i) => {
      expect(hasArabic(s.caption)).toBe(true);
      expect(words(s.caption)).toBeLessThanOrEqual(12);
      // pictures, pattern lines and order never change
      expect(s.art).toBe(l.steps[i].art);
      expect(s.pattern).toBe(l.steps[i].pattern);
    });
    expect(t.mistakes?.length ?? 0).toBe(l.tryIt?.mistakes.length ?? 0);
    a.tryIt?.mistakes.forEach((m) => expect(hasArabic(m.title) && hasArabic(m.fix)).toBe(true));
    const g = l.game;
    const ga = a.game;
    expect(ga.type).toBe(g.type);
    expect(hasArabic(ga.title)).toBe(true);
    if (g.type === 'order' && ga.type === 'order') {
      expect('prompts' in t.game && t.game.prompts.length).toBe(g.rounds.length);
      ga.rounds.forEach((r, i) => {
        expect(hasArabic(r.prompt)).toBe(true);
        expect(r.arts).toEqual(g.rounds[i].arts);
      });
    }
    if (g.type === 'quiz' && ga.type === 'quiz') {
      expect('rounds' in t.game && t.game.rounds.length).toBe(g.rounds.length);
      ga.rounds.forEach((r, i) => {
        expect(hasArabic(r.prompt)).toBe(true);
        expect(r.options).toHaveLength(g.rounds[i].options.length);
        expect('rounds' in t.game && t.game.rounds[i].options.length).toBe(g.rounds[i].options.length);
        r.options.forEach((o, j) => {
          expect(o.correct).toBe(g.rounds[i].options[j].correct);
          expect(o.art).toBe(g.rounds[i].options[j].art);
          if (!o.correct) expect(hasArabic(o.hint ?? '')).toBe(true);
        });
      });
    }
    if (g.type === 'match' && ga.type === 'match') {
      expect(hasArabic(ga.prompt)).toBe(true);
      expect('pairs' in t.game && t.game.pairs.length).toBe(g.pairs.length);
      ga.pairs.forEach((p, i) => expect(p.rightArt).toBe(g.pairs[i].rightArt));
    }
  });

  test('every interface string has an Arabic version', () => {
    for (const key of Object.keys(en) as (keyof typeof en)[]) {
      const v = ar[key];
      if (key === 'termsNote' || key === 'partMeans') continue; // no words of their own
      if (typeof v === 'string') expect([key, hasArabic(v)]).toEqual([key, true]);
      else if (typeof v === 'function') expect([key, hasArabic((v as (...a: unknown[]) => string)(1, 2, 3))]).toEqual([key, true]);
    }
    expect(ar.praise).toHaveLength(en.praise.length);
  });

  test('UK terms convert the codes inside Arabic text', () => {
    expect(toTerms('غرزة مفردة (sc)', 'UK')).toBe('غرزة مفردة (dc)');
    expect(toTerms('نصف عمود (hdc)', 'UK')).toBe('نصف عمود (htr)');
    expect(toTerms('sc تعني غرزة مفردة.', 'UK')).toBe('dc تعني غرزة مفردة.');
  });

  test('pattern lines stay in English but are explained in Arabic', () => {
    const pieces = decodeLine('Rnd 1: 6 sc in magic ring (6)', 'ar');
    expect(pieces.map((p) => p.text)).toEqual(decodeLine('Rnd 1: 6 sc in magic ring (6)').map((p) => p.text));
    expect(pieces.find((p) => p.text === 'sc')?.meaning).toBe('غرزة مفردة');
    expect(pieces.find((p) => p.text === '(6)')?.meaning).toContain('6');
    pieces.filter((p) => p.meaning).forEach((p) => expect(hasArabic(p.meaning!)).toBe(true));
  });

  test('Arabic search is forgiving and also finds English names and codes', () => {
    const ids = (q: string) => searchGuide(q, 'US', 'ar').map((e) => e.id);
    expect(ids('سلسلة')).toContain('chain');
    expect(ids('سلسله')).toContain('chain'); // ta marbuta typed as ha
    expect(ids('الاختصارات').length).toBeGreaterThanOrEqual(0);
    expect(ids('chain')).toContain('chain');
    expect(ids('hdc')).toContain('hdc');
    expect(searchGuide('', 'US', 'ar')[0].title).toBe(AR_GUIDE[GUIDE[0].id].title);
  });

  test('the language setting is saved and read safely', () => {
    expect(parseSettings(JSON.stringify({ language: 'ar' })).language).toBe('ar');
    expect(parseSettings(JSON.stringify({ language: 'en' })).language).toBe('en');
    expect(parseSettings(JSON.stringify({ language: 'fr' })).language).toBeUndefined();
    expect(parseSettings(null).language).toBeUndefined();
  });
});

/* ---------------------------- screens in Arabic ---------------------------- */

const RLM = '\u200F';
/** Arabic lines are drawn starting with a right-to-left mark. */
const shown = (t: string) => (hasArabic(t) ? RLM + t : t);
const press = async (name: string) => fireEvent.press(screen.getByRole('button', { name }));
const wrap = (el: React.ReactElement) => (
  <SafeAreaProvider initialMetrics={{ frame: { x: 0, y: 0, width: 390, height: 844 }, insets: { top: 0, left: 0, right: 0, bottom: 0 } }}>
    <StoreProvider>{el}</StoreProvider>
  </SafeAreaProvider>
);

async function playGame(l: Lesson) {
  const g = l.game;
  if (g.type === 'order') {
    for (const [ri, r] of g.rounds.entries()) {
      for (const a of r.arts) await press(ar.stepPicture(captionFor(a, 'ar')));
      await press(ri < g.rounds.length - 1 ? ar.nextRound : ar.finishGame);
    }
  } else if (g.type === 'quiz') {
    for (const [ri, r] of g.rounds.entries()) {
      const wrong = r.options.findIndex((o) => !o.correct);
      await press(r.options[wrong].label!);
      expect(screen.getByLabelText(/^تلميح: /)).toBeTruthy();
      await press(r.options.find((o) => o.correct)!.label!);
      await press(ri < g.rounds.length - 1 ? ar.nextQuestion : ar.finishGame);
    }
  } else {
    for (const p of g.pairs) {
      await press(`${ar.sideLeft}: ${p.left}`);
      await press(`${ar.sideRight}: ${p.right}`);
    }
    await press(ar.finishGame);
  }
}

describe('the app in Arabic', () => {
  beforeEach(async () => {
    await AsyncStorage.clear();
    await AsyncStorage.setItem(KEYS.settings, JSON.stringify({ language: 'ar' }));
  });

  test.each(AR.lessons.map((l) => [l.number, l.id, l] as const))('lesson %i (%s) can be finished in Arabic', async (_n, id, l) => {
    mockId.current = id;
    const r = await render(wrap(<LessonScreen />));
    await waitFor(() => expect(screen.getByLabelText(ar.closeLesson)).toBeTruthy(), { timeout: 5000 });
    await press(ar.startLesson);
    for (let i = 0; i < l.steps.length; i++) {
      expect(screen.getByText(shown(ar.headerLine(l.number, ar.secStep(i + 1, l.steps.length))))).toBeTruthy();
      expect(screen.getByLabelText(ar.stepNCaption(i + 1, l.steps[i].caption))).toBeTruthy();
      if (i < l.steps.length - 1) await press(ar.next);
    }
    if (l.tryIt) {
      await press(ar.secTry);
      await press(ar.helpWrong);
      expect(screen.getByText(shown(l.tryIt.mistakes[0].title))).toBeTruthy();
      await press(ar.iDidIt);
    } else {
      await press(ar.play);
    }
    await playGame(l);
    expect(screen.getByText(shown(ar.earnedPatch))).toBeTruthy();
    await waitFor(async () => expect(JSON.parse((await AsyncStorage.getItem(KEYS.progress)) ?? '{}').completed?.[id]).toBeDefined());
    await r.unmount();
  });

  test('the trail shows Arabic titles and the first stop is marked "Start here"', async () => {
    await render(wrap(<TrailScreen />));
    await waitFor(() => expect(screen.getByText(shown(ar.appName))).toBeTruthy());
    expect(screen.getByRole('button', { name: `${ar.lessonNTitle(1, AR.lessons[0].title)}. ${ar.startHere}.` })).toBeTruthy();
    expect(screen.getAllByText(shown(AR.phases[0].title)).length).toBeGreaterThan(0);
  });

  test('switching the language in Settings changes the app at once', async () => {
    await render(wrap(<SettingsScreen />));
    await waitFor(() => expect(screen.getByText(shown(ar.tabSettings))).toBeTruthy());
    await fireEvent.press(screen.getByRole('radio', { name: 'اللغة · Language: English' }));
    await waitFor(() => expect(screen.getByText(en.tabSettings)).toBeTruthy());
    await waitFor(async () => expect(JSON.parse((await AsyncStorage.getItem(KEYS.settings)) ?? '{}').language).toBe('en'));
    await fireEvent.press(screen.getByRole('radio', { name: 'Language · اللغة: العربية' }));
    await waitFor(() => expect(screen.getByText(shown(ar.tabSettings))).toBeTruthy());
  });
});
