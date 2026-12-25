import React from 'react';
import { Text } from 'react-native';
import { act, render, screen, waitFor } from '@testing-library/react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { completeLesson, parseProgress, parseSettings, savePlace, suggestedLesson, EMPTY_PROGRESS, DEFAULT_SETTINGS } from '../src/lib/state';
import { KEYS, StoreProvider, useStore } from '../src/lib/store';

describe('progress helpers', () => {
  test('completing a lesson records it and clears its saved place', () => {
    let p = savePlace(EMPTY_PROGRESS, 'sc', { section: 'steps', step: 4 });
    expect(p.place.sc).toEqual({ section: 'steps', step: 4 });
    p = completeLesson(p, 'sc', 1000);
    expect(p.completed.sc).toBe(1000);
    expect(p.place.sc).toBeUndefined();
    expect(completeLesson(p, 'sc', 2000).completed.sc).toBe(1000);
  });

  test('suggested lesson is the first one not done', () => {
    const order = ['a', 'b', 'c'];
    expect(suggestedLesson(order, EMPTY_PROGRESS)).toBe('a');
    expect(suggestedLesson(order, { ...EMPTY_PROGRESS, completed: { a: 1, c: 1 } })).toBe('b');
    expect(suggestedLesson(order, { ...EMPTY_PROGRESS, completed: { a: 1, b: 1, c: 1 } })).toBeUndefined();
  });

  test('broken or missing saved data falls back to safe defaults', () => {
    expect(parseProgress(null)).toEqual(EMPTY_PROGRESS);
    expect(parseProgress('not json')).toEqual(EMPTY_PROGRESS);
    expect(parseSettings('{"terms":"XX","textScale":9}')).toEqual(DEFAULT_SETTINGS);
    expect(parseSettings('{"terms":"UK","leftHanded":true,"textScale":1.3,"sound":true,"vibration":false}')).toEqual({ terms: 'UK', leftHanded: true, textScale: 1.3, sound: true, vibration: false });
  });

  test('sound is off and vibration on by default', () => {
    expect(DEFAULT_SETTINGS.sound).toBe(false);
    expect(DEFAULT_SETTINGS.vibration).toBe(true);
  });
});

describe('store saves to the device', () => {
  beforeEach(() => AsyncStorage.clear());

  function Probe({ onReady }: { onReady: (s: ReturnType<typeof useStore>) => void }) {
    const s = useStore();
    onReady(s);
    return <Text>{s.ready ? 'ready' : 'loading'}</Text>;
  }

  test('progress and settings survive a restart', async () => {
    let store!: ReturnType<typeof useStore>;
    const first = await render(
      <StoreProvider>
        <Probe onReady={(s) => (store = s)} />
      </StoreProvider>,
    );
    await waitFor(() => expect(screen.getByText('ready')).toBeTruthy());
    await act(async () => {
      store.complete('chain');
      store.setPlace('sc', { section: 'steps', step: 3 });
      store.setSetting('leftHanded', true);
      store.setSetting('terms', 'UK');
    });
    await waitFor(async () => expect(await AsyncStorage.getItem(KEYS.progress)).toContain('chain'));
    await first.unmount();

    const second = await render(
      <StoreProvider>
        <Probe onReady={(s) => (store = s)} />
      </StoreProvider>,
    );
    await waitFor(() => expect(screen.getByText('ready')).toBeTruthy());
    expect(store.progress.completed.chain).toBeDefined();
    expect(store.progress.place.sc).toEqual({ section: 'steps', step: 3 });
    expect(store.settings.leftHanded).toBe(true);
    expect(store.settings.terms).toBe('UK');
  });
});
