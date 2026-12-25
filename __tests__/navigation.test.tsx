import React from 'react';
import { fireEvent, render, screen, waitFor, act } from '@testing-library/react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { LESSONS } from '../src/data/lessons';
import { Lesson } from '../src/data/types';
import { captionFor } from '../src/games/shared';
import { KEYS, StoreProvider } from '../src/lib/store';
import LessonScreen from '../src/screens/LessonScreen';
import { SafeAreaProvider } from 'react-native-safe-area-context';

const mockId = { current: 'chain' };
const mockRouter = { push: jest.fn(), replace: jest.fn(), back: jest.fn(), canGoBack: () => true };
jest.mock('expo-router', () => ({ useRouter: () => mockRouter, useLocalSearchParams: () => ({ id: mockId.current }) }));

jest.setTimeout(60000);

const press = async (name: string) => {
  await fireEvent.press(screen.getByRole('button', { name }));
};

async function playGame(l: Lesson) {
  const g = l.game;
  if (g.type === 'order') {
    for (const [ri, r] of g.rounds.entries()) {
      for (const a of r.arts) await press(`Step picture: ${captionFor(a)}`);
      await press(ri < g.rounds.length - 1 ? 'Next round' : 'Finish the game');
    }
  } else if (g.type === 'quiz') {
    for (const [ri, r] of g.rounds.entries()) {
      const wrong = r.options.findIndex((o) => !o.correct);
      // a wrong answer shows a hint and allows another try
      await press(r.options[wrong].label ?? `Option ${wrong + 1}`);
      expect(screen.getByLabelText(/^Hint:/)).toBeTruthy();
      const right = r.options.findIndex((o) => o.correct);
      await press(r.options[right].label ?? `Option ${right + 1}`);
      await press(ri < g.rounds.length - 1 ? 'Next question' : 'Finish the game');
    }
  } else {
    for (const p of g.pairs) {
      await press(`Left: ${p.left}`);
      await press(`Right: ${p.right}`);
    }
    await press('Finish the game');
  }
}

async function open(id: string) {
  mockId.current = id;
  const r = await render(
    <SafeAreaProvider initialMetrics={{ frame: { x: 0, y: 0, width: 390, height: 844 }, insets: { top: 0, left: 0, right: 0, bottom: 0 } }}>
      <StoreProvider>
        <LessonScreen />
      </StoreProvider>
    </SafeAreaProvider>,
  );
  try {
    await waitFor(() => expect(screen.getByLabelText('Close lesson')).toBeTruthy(), { timeout: 5000 });
  } catch (e) {
    console.log('DEBUG', JSON.stringify(screen.toJSON()).slice(0, 300));
    throw e;
  }
  return r;
}

describe('moving through every lesson', () => {
  beforeEach(() => AsyncStorage.clear());

  test.each(LESSONS.map((l) => [l.number, l.id, l] as const))('lesson %i (%s): intro, every step, try it, game, reward', async (_n, id, l) => {
    const r = await open(id);
    await press('Start the lesson');
    for (let i = 0; i < l.steps.length; i++) {
      expect(screen.getByText(`Lesson ${l.number} · Step ${i + 1} of ${l.steps.length}`)).toBeTruthy();
      expect(screen.getByLabelText(`Step ${i + 1}: ${l.steps[i].caption}`)).toBeTruthy();
      if (i < l.steps.length - 1) await press('Next');
    }
    if (l.tryIt) {
      await press('Try it');
      expect(screen.getByText('Now you try with your yarn')).toBeTruthy();
      await press('Help, it looks wrong');
      expect(screen.getByText(l.tryIt.mistakes[0].title)).toBeTruthy();
      await press('I did it');
    } else {
      await press('Play');
    }
    await playGame(l);
    expect(screen.getByText('You earned a patch!')).toBeTruthy();
    await waitFor(async () => expect(JSON.parse((await AsyncStorage.getItem(KEYS.progress)) ?? '{}').completed?.[id]).toBeDefined());
    await r.unmount();
  });

  test('a lesson reopens at the last step', async () => {
    const first = await open('sc');
    await press('Start the lesson');
    await press('Next');
    await press('Next');
    await press('Next');
    expect(screen.getByText('Lesson 7 · Step 4 of 10')).toBeTruthy();
    await waitFor(async () => expect(await AsyncStorage.getItem(KEYS.progress)).toContain('"step":3'));
    await first.unmount();
    await open('sc');
    expect(screen.getByText('Lesson 7 · Step 4 of 10')).toBeTruthy();
  });

  test('back button walks backwards through steps and to the intro', async () => {
    await open('chain');
    await press('Start the lesson');
    await press('Next');
    await press('Back');
    expect(screen.getByText('Lesson 5 · Step 1 of 9')).toBeTruthy();
    await press('Back');
    expect(screen.getByText('Lesson 5 · Intro')).toBeTruthy();
  });

  test('UK terms change captions in stitch lessons', async () => {
    await AsyncStorage.setItem(KEYS.settings, JSON.stringify({ terms: 'UK' }));
    await open('sc');
    await act(async () => {});
    await press('Start the lesson');
    await press('Next');
    await press('Next');
    await press('Next');
    await press('Next');
    await press('Next');
    await press('Next');
    expect(screen.getByText('One double crochet made! Work the next chain the same way.')).toBeTruthy();
  });
});
