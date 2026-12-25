import React from 'react';
import { ActivityIndicator, Pressable, PressableProps, StyleProp, StyleSheet, Text, TextProps, TextStyle, View, ViewStyle } from 'react-native';
import { useStore } from '../lib/store';
import { hasArabic, useLang } from '../i18n';
import { C, RADIUS, SPACE, TOUCH, TYPE } from '../theme';

/** Font size multiplied by the app's text-size setting. The phone's own font scale is applied by React Native on top. */
export function useFont() {
  const { settings } = useStore();
  return (size: number) => Math.round(size * settings.textScale);
}

type TProps = TextProps & { size?: keyof typeof TYPE; weight?: '400' | '600' | '700' | '800'; color?: string; center?: boolean };

/** Right-to-left mark: starts a line in Arabic reading order even when it opens with a code such as "sc". */
const RLM = '\u200F';

export function T({ size = 'body', weight = '400', color = C.text, center, style, children, ...rest }: TProps) {
  const f = useFont();
  const { rtl } = useLang();
  const fs = f(TYPE[size]);
  let content = children;
  let dir: TextStyle = {};
  if (rtl) {
    if (typeof children === 'string' && !hasArabic(children)) {
      // a code or pattern piece on its own, such as "3 dc, ch 2, 3 dc": keep its left-to-right order
      dir = { writingDirection: 'ltr', textAlign: center ? 'center' : 'right' };
    } else {
      if (typeof children === 'string' && !children.startsWith(RLM)) content = RLM + children;
      dir = { writingDirection: 'rtl', textAlign: center ? 'center' : 'right' };
    }
  }
  // Arabic letters are taller, so lines get a little more room
  const lh = Math.round(fs * (rtl ? 1.55 : 1.35));
  return (
    <Text
      maxFontSizeMultiplier={2}
      style={[{ fontSize: fs, lineHeight: lh, fontWeight: weight, color, textAlign: center ? 'center' : undefined }, dir, style as StyleProp<TextStyle>]}
      {...rest}
    >
      {content}
    </Text>
  );
}

type BtnProps = Omit<PressableProps, 'style' | 'children'> & {
  label: string;
  kind?: 'primary' | 'secondary' | 'quiet' | 'yellow';
  icon?: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  busy?: boolean;
  grow?: boolean;
};

export function Button({ label, kind = 'primary', icon, style, busy, grow, disabled, ...rest }: BtnProps) {
  const bg = kind === 'primary' ? C.primary : kind === 'yellow' ? C.yellow : kind === 'secondary' ? C.surface : 'transparent';
  const fg = kind === 'primary' ? C.onPrimary : C.text;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled: !!disabled }}
      disabled={disabled}
      hitSlop={6}
      style={({ pressed }) => [
        styles.btn,
        { backgroundColor: bg, borderColor: kind === 'quiet' ? 'transparent' : C.primary, opacity: disabled ? 0.45 : pressed ? 0.8 : 1 },
        grow && { flex: 1 },
        style,
      ]}
      {...rest}
    >
      {busy ? <ActivityIndicator color={fg} /> : icon}
      <T size="button" weight="700" color={fg} center style={{ flexShrink: 1 }}>
        {label}
      </T>
    </Pressable>
  );
}

export function Row({ children, style, gap = SPACE.m }: { children: React.ReactNode; style?: StyleProp<ViewStyle>; gap?: number }) {
  return <View style={[{ flexDirection: 'row', alignItems: 'center', gap }, style]}>{children}</View>;
}

export function Panel({ children, style }: { children: React.ReactNode; style?: StyleProp<ViewStyle> }) {
  return <View style={[styles.panel, style]}>{children}</View>;
}

const styles = StyleSheet.create({
  btn: {
    minHeight: TOUCH,
    paddingHorizontal: SPACE.l,
    paddingVertical: SPACE.s,
    borderRadius: RADIUS.m,
    borderWidth: 2,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: SPACE.s,
  },
  panel: {
    backgroundColor: C.surface,
    borderRadius: RADIUS.l,
    padding: SPACE.m,
    borderWidth: 1,
    borderColor: C.border,
  },
});
