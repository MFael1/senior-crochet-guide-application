import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  DEFAULT_SETTINGS,
  EMPTY_PROGRESS,
  LessonPlace,
  Progress,
  Settings,
  completeLesson,
  parseProgress,
  parseSettings,
  resetProgress,
  savePlace,
} from './state';

export const KEYS = { progress: 'crochet-guide/progress/v1', settings: 'crochet-guide/settings/v1' };

type Store = {
  ready: boolean;
  settings: Settings;
  progress: Progress;
  setSetting: <K extends keyof Settings>(key: K, value: Settings[K]) => void;
  complete: (id: string) => void;
  setPlace: (id: string, place: LessonPlace) => void;
  reset: () => void;
};

const Ctx = createContext<Store | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [ready, setReady] = useState(false);
  const [settings, setSettings] = useState<Settings>(DEFAULT_SETTINGS);
  const [progress, setProgress] = useState<Progress>(EMPTY_PROGRESS);
  const loaded = useRef(false);

  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const [p, s] = await Promise.all([AsyncStorage.getItem(KEYS.progress), AsyncStorage.getItem(KEYS.settings)]);
        if (!alive) return;
        setProgress(parseProgress(p));
        setSettings(parseSettings(s));
      } finally {
        loaded.current = true;
        if (alive) setReady(true);
      }
    })();
    return () => {
      alive = false;
    };
  }, []);

  useEffect(() => {
    if (loaded.current) AsyncStorage.setItem(KEYS.progress, JSON.stringify(progress)).catch(() => {});
  }, [progress]);
  useEffect(() => {
    if (loaded.current) AsyncStorage.setItem(KEYS.settings, JSON.stringify(settings)).catch(() => {});
  }, [settings]);

  const setSetting = useCallback(<K extends keyof Settings>(key: K, value: Settings[K]) => setSettings((s) => ({ ...s, [key]: value })), []);
  const complete = useCallback((id: string) => setProgress((p) => completeLesson(p, id)), []);
  const setPlace = useCallback((id: string, place: LessonPlace) => setProgress((p) => savePlace(p, id, place)), []);
  const reset = useCallback(() => setProgress(resetProgress()), []);

  const value = useMemo(() => ({ ready, settings, progress, setSetting, complete, setPlace, reset }), [ready, settings, progress, setSetting, complete, setPlace, reset]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useStore() {
  const v = useContext(Ctx);
  if (!v) throw new Error('useStore must be used inside StoreProvider');
  return v;
}
