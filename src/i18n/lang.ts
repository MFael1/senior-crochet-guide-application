import { getLocales } from 'expo-localization';
import { Lang } from '../lib/state';

export type { Lang };

/** The phone's language, if the app has it; otherwise English. */
export function deviceLang(): Lang {
  try {
    return getLocales()[0]?.languageCode === 'ar' ? 'ar' : 'en';
  } catch {
    return 'en';
  }
}

const ARABIC = /[\u0600-\u06FF\u0750-\u077F\uFB50-\uFDFF\uFE70-\uFEFF]/;

/** True if the text contains Arabic letters. */
export const hasArabic = (s: string) => ARABIC.test(s);

/** Keeps a left-to-right fragment (a pattern line or code) in order inside Arabic text. */
export const ltr = (s: string) => `\u2066${s}\u2069`;

/** Makes Arabic search forgiving: no vowel marks, one form of alef, ya and ta marbuta. */
export function normalizeArabic(s: string): string {
  return s
    .replace(/[\u064B-\u065F\u0670\u0640]/g, '')
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .replace(/ؤ/g, 'و')
    .replace(/ئ/g, 'ي');
}
