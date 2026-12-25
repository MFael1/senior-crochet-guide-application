import React, { useMemo } from 'react';
import { StyleProp, View, ViewStyle } from 'react-native';
import { useStore } from '../lib/store';
import { contentFor } from './content';
import { Lang, deviceLang } from './lang';
import { ar, en, Strings } from './strings';

export { hasArabic, ltr } from './lang';
export type { Lang, Strings };

const STRINGS: Record<Lang, Strings> = { en, ar };
const DEVICE = deviceLang();

/** The language chosen in Settings, or the phone's language when none is chosen. */
export function useLang() {
  const { settings } = useStore();
  const lang: Lang = settings.language ?? DEVICE;
  return useMemo(() => {
    const rtl = lang === 'ar';
    const content = contentFor(lang);
    return {
      lang,
      rtl,
      s: STRINGS[lang],
      /** Layout direction for a screen or modal root. */
      dir: { direction: rtl ? 'rtl' : 'ltr' } as ViewStyle,
      lessons: content.lessons,
      phases: content.phases,
      guide: content.guide,
      lessonById: (id: string) => content.lessons.find((l) => l.id === id),
    };
  }, [lang]);
}

/**
 * Lays out its children right to left in Arabic.
 * The app turns off the system's own right-to-left switch (see app.json), so the direction always follows the app's language,
 * changes at once without a restart, and an Arabic phone can still use the app in English.
 */
export function DirView({ children, style }: { children: React.ReactNode; style?: StyleProp<ViewStyle> }) {
  const { dir } = useLang();
  return <View style={[{ flex: 1 }, dir, style]}>{children}</View>;
}
