import { Terms } from './terms';

export type Lang = 'en' | 'ar';

export type Section = 'intro' | 'steps' | 'try' | 'game' | 'reward';

export type Settings = {
  terms: Terms;
  leftHanded: boolean;
  /** Extra text size on top of the phone's own setting. */
  textScale: 1 | 1.15 | 1.3;
  sound: boolean;
  vibration: boolean;
  /** App language. Not set = follow the phone's language. */
  language?: Lang;
};

export const DEFAULT_SETTINGS: Settings = { terms: 'US', leftHanded: false, textScale: 1, sound: false, vibration: true };

export type LessonPlace = { section: Section; step: number };

export type Progress = {
  /** lesson id -> time completed (ms) */
  completed: Record<string, number>;
  /** lesson id -> where the learner left off */
  place: Record<string, LessonPlace>;
  /** Most recently opened lesson. */
  lastLesson?: string;
};

export const EMPTY_PROGRESS: Progress = { completed: {}, place: {} };

export function completeLesson(p: Progress, id: string, now = Date.now()): Progress {
  const place = { ...p.place };
  delete place[id];
  return { ...p, completed: { ...p.completed, [id]: p.completed[id] ?? now }, place, lastLesson: id };
}

export function savePlace(p: Progress, id: string, place: LessonPlace): Progress {
  return { ...p, place: { ...p.place, [id]: place }, lastLesson: id };
}

export function resetProgress(): Progress {
  return { completed: {}, place: {} };
}

/** First lesson (in order) that has not been completed: the trail's "Start here". */
export function suggestedLesson(order: string[], p: Progress): string | undefined {
  return order.find((id) => !p.completed[id]);
}

/** Safely reads stored JSON, falling back to defaults for anything missing or broken. */
export function parseProgress(raw: string | null): Progress {
  if (!raw) return { ...EMPTY_PROGRESS };
  try {
    const v = JSON.parse(raw);
    return {
      completed: v && typeof v.completed === 'object' && v.completed ? v.completed : {},
      place: v && typeof v.place === 'object' && v.place ? v.place : {},
      lastLesson: typeof v?.lastLesson === 'string' ? v.lastLesson : undefined,
    };
  } catch {
    return { ...EMPTY_PROGRESS };
  }
}

export function parseSettings(raw: string | null): Settings {
  if (!raw) return { ...DEFAULT_SETTINGS };
  try {
    const v = JSON.parse(raw) ?? {};
    return {
      terms: v.terms === 'UK' ? 'UK' : 'US',
      leftHanded: !!v.leftHanded,
      textScale: v.textScale === 1.15 || v.textScale === 1.3 ? v.textScale : 1,
      sound: !!v.sound,
      vibration: v.vibration === undefined ? true : !!v.vibration,
      language: v.language === 'ar' || v.language === 'en' ? v.language : undefined,
    };
  } catch {
    return { ...DEFAULT_SETTINGS };
  }
}
