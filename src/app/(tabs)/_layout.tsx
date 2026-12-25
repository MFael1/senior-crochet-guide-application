import React from 'react';
import { Tabs } from 'expo-router';
import { Text, useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { BlanketIcon, GuideIcon, SettingsIcon, TrailIcon } from '../../components/icons';
import { useFont } from '../../components/ui';
import { C } from '../../theme';

export default function TabsLayout() {
  const insets = useSafeAreaInsets();
  const f = useFont();
  const { width } = useWindowDimensions();
  // Labels may wrap onto two lines on narrow phones or with large text, so they are never cut off.
  // Small enough that the longest single word ("Settings") fits a quarter of the screen.
  const size = Math.min(f(15), 18, Math.floor((width / 4 - 12) / 4.9));
  const twoLines = width / 4 < size * 6.4;
  const label = (text: string) =>
    function TabLabel({ color }: { color: unknown }) {
      return (
        <Text numberOfLines={2} maxFontSizeMultiplier={1.3} style={{ color: String(color), fontSize: size, lineHeight: size * 1.15, fontWeight: '700', textAlign: 'center' }}>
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
        tabBarStyle: { height: (twoLines ? 64 + size * 2.3 : 68) + Math.max(insets.bottom, 8), minHeight: 68 + insets.bottom, paddingTop: 6, paddingBottom: Math.max(insets.bottom, 8), backgroundColor: C.surface, borderTopColor: C.border },
        tabBarItemStyle: { minHeight: 56 },
        sceneStyle: { backgroundColor: C.bg },
      }}
    >
      <Tabs.Screen name="index" options={{ title: 'Trail', tabBarLabel: label('Trail'), tabBarAccessibilityLabel: 'Trail, the lesson map', tabBarIcon: ({ color }) => <TrailIcon color={String(color)} /> }} />
      <Tabs.Screen name="blanket" options={{ title: 'Blanket', tabBarLabel: label('Blanket'), tabBarAccessibilityLabel: 'Blanket, your progress', tabBarIcon: ({ color }) => <BlanketIcon color={String(color)} /> }} />
      <Tabs.Screen name="guide" options={{ title: 'Stitch Guide', tabBarLabel: label('Stitch Guide'), tabBarAccessibilityLabel: 'Stitch Guide', tabBarIcon: ({ color }) => <GuideIcon color={String(color)} /> }} />
      <Tabs.Screen name="settings" options={{ title: 'Settings', tabBarLabel: label('Settings'), tabBarIcon: ({ color }) => <SettingsIcon color={String(color)} /> }} />
    </Tabs>
  );
}
