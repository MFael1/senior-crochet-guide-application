import React from 'react';
import { Tabs } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { BlanketIcon, GuideIcon, SettingsIcon, TrailIcon } from '../../components/icons';
import { useFont } from '../../components/ui';
import { C } from '../../theme';

export default function TabsLayout() {
  const insets = useSafeAreaInsets();
  const f = useFont();
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: C.primary,
        tabBarInactiveTintColor: '#5A6378',
        tabBarLabelStyle: { fontSize: f(15), fontWeight: '700' },
        tabBarStyle: { minHeight: 68 + insets.bottom, paddingTop: 6, paddingBottom: Math.max(insets.bottom, 8), backgroundColor: C.surface, borderTopColor: C.border },
        tabBarItemStyle: { minHeight: 56 },
        sceneStyle: { backgroundColor: C.bg },
      }}
    >
      <Tabs.Screen name="index" options={{ title: 'Trail', tabBarAccessibilityLabel: 'Trail, the lesson map', tabBarIcon: ({ color }) => <TrailIcon color={String(color)} /> }} />
      <Tabs.Screen name="blanket" options={{ title: 'Blanket', tabBarAccessibilityLabel: 'Blanket, your progress', tabBarIcon: ({ color }) => <BlanketIcon color={String(color)} /> }} />
      <Tabs.Screen name="guide" options={{ title: 'Stitch Guide', tabBarAccessibilityLabel: 'Stitch Guide', tabBarIcon: ({ color }) => <GuideIcon color={String(color)} /> }} />
      <Tabs.Screen name="settings" options={{ title: 'Settings', tabBarIcon: ({ color }) => <SettingsIcon color={String(color)} /> }} />
    </Tabs>
  );
}
