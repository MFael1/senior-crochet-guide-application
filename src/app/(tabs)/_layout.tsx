import React from 'react';
import { Tabs } from 'expo-router';
import { Text, useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { BlanketIcon, GuideIcon, SettingsIcon, TrailIcon } from '../../components/icons';
import { useFont } from '../../components/ui';
import { useLang } from '../../i18n';
import { C } from '../../theme';

export default function TabsLayout() {
  const insets = useSafeAreaInsets();
  const f = useFont();
  const { width } = useWindowDimensions();
  const { s, rtl, dir } = useLang();
  // Labels may wrap onto two lines on narrow phones or with large text, so they are never cut off.
  // Small enough that the longest single word ("Settings") fits a quarter of the screen.
  const size = Math.min(f(15), 18, Math.floor((width / 4 - 12) / 4.9));
  const twoLines = width / 4 < size * 6.4;
  const label = (text: string) =>
    function TabLabel({ color }: { color: unknown }) {
      return (
        <Text numberOfLines={2} maxFontSizeMultiplier={1.3} style={{ color: String(color), fontSize: size, lineHeight: size * (rtl ? 1.4 : 1.15), fontWeight: '700', textAlign: 'center' }}>
          {text}
        </Text>
      );
    };
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: C.primary,
        tabBarInactiveTintColor: '#5A6378',
        tabBarStyle: { ...dir, height: (twoLines ? 64 + size * 2.3 : 68) + Math.max(insets.bottom, 8), minHeight: 68 + insets.bottom, paddingTop: 6, paddingBottom: Math.max(insets.bottom, 8), backgroundColor: C.surface, borderTopColor: C.border },
        tabBarItemStyle: { minHeight: 56 },
        sceneStyle: { backgroundColor: C.bg },
      }}
    >
      <Tabs.Screen name="index" options={{ title: s.tabTrail, tabBarLabel: label(s.tabTrail), tabBarAccessibilityLabel: s.tabTrailA11y, tabBarIcon: ({ color }) => <TrailIcon color={String(color)} /> }} />
      <Tabs.Screen name="blanket" options={{ title: s.tabBlanket, tabBarLabel: label(s.tabBlanket), tabBarAccessibilityLabel: s.tabBlanketA11y, tabBarIcon: ({ color }) => <BlanketIcon color={String(color)} /> }} />
      <Tabs.Screen name="guide" options={{ title: s.tabGuide, tabBarLabel: label(s.tabGuide), tabBarAccessibilityLabel: s.tabGuide, tabBarIcon: ({ color }) => <GuideIcon color={String(color)} /> }} />
      <Tabs.Screen name="settings" options={{ title: s.tabSettings, tabBarLabel: label(s.tabSettings), tabBarIcon: ({ color }) => <SettingsIcon color={String(color)} /> }} />
    </Tabs>
  );
}
