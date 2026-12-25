import React from 'react';
import { Alert, Platform, Pressable, ScrollView, StyleSheet, Switch, View, useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useStore } from '../lib/store';
import { Settings } from '../lib/state';
import { Art } from '../components/Art';
import { Button, Panel, T } from '../components/ui';
import { C, RADIUS, SPACE } from '../theme';
import { P } from '../illustrations/palette';
import { toTerms } from '../lib/terms';

function Segmented<V extends string | number>({ label, value, options, onChange }: { label: string; value: V; options: { value: V; label: string }[]; onChange: (v: V) => void }) {
  return (
    <View style={{ gap: SPACE.s }}>
      <T weight="700">{label}</T>
      <View style={styles.segment} accessibilityRole="radiogroup" accessibilityLabel={label}>
        {options.map((o) => {
          const on = o.value === value;
          return (
            <Pressable
              key={String(o.value)}
              onPress={() => onChange(o.value)}
              accessibilityRole="radio"
              accessibilityState={{ checked: on }}
              accessibilityLabel={`${label}: ${o.label}`}
              style={[styles.segItem, on && { backgroundColor: P.navy }]}
            >
              <T weight="700" color={on ? P.cream : C.text} center>
                {o.label}
              </T>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

function Toggle({ label, help, value, onChange }: { label: string; help: string; value: boolean; onChange: (v: boolean) => void }) {
  return (
    <Pressable onPress={() => onChange(!value)} accessibilityRole="switch" accessibilityState={{ checked: value }} accessibilityLabel={label} accessibilityHint={help} style={styles.toggleRow}>
      <View style={{ flex: 1, gap: 2 }}>
        <T weight="700">{label}</T>
        <T size="small" color={C.textSoft}>
          {help}
        </T>
      </View>
      <Switch
        value={value}
        onValueChange={onChange}
        trackColor={{ false: '#B9BFCB', true: P.slate }}
        thumbColor={Platform.OS === 'android' ? (value ? P.yellow : '#F4F4F4') : undefined}
        importantForAccessibility="no"
        accessibilityElementsHidden
        style={{ transform: [{ scale: 1.2 }] }}
      />
    </Pressable>
  );
}

export default function SettingsScreen() {
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const { settings, setSetting, reset } = useStore();
  const w = Math.min(width, 640) - SPACE.m * 2;
  const set = <K extends keyof Settings>(k: K) => (v: Settings[K]) => setSetting(k, v);

  const confirmReset = () => {
    const doIt = () => reset();
    if (Platform.OS === 'web') {
      // eslint-disable-next-line no-alert
      if (typeof window !== 'undefined' && window.confirm('Start over? All patches will be removed.')) doIt();
      return;
    }
    Alert.alert('Start over?', 'All your patches and saved places will be removed. Your settings stay the same.', [
      { text: 'Keep my progress', style: 'cancel' },
      { text: 'Start over', style: 'destructive', onPress: doIt },
    ]);
  };

  return (
    <ScrollView style={{ flex: 1, backgroundColor: C.bg }} contentContainerStyle={{ paddingTop: insets.top + SPACE.m, paddingBottom: SPACE.xl, alignItems: 'center' }}>
      <View style={{ width: w, gap: SPACE.m }}>
        <T size="title" weight="800" accessibilityRole="header">
          Settings
        </T>
        <Panel style={{ gap: SPACE.l }}>
          <Segmented
            label="Crochet terms"
            value={settings.terms}
            options={[
              { value: 'US', label: 'US terms' },
              { value: 'UK', label: 'UK terms' },
            ]}
            onChange={set('terms')}
          />
          <T size="small" color={C.textSoft}>
            {`Example: ${toTerms('single crochet (sc)', settings.terms)}`}
          </T>
          <Segmented
            label="Text size"
            value={settings.textScale}
            options={[
              { value: 1, label: 'Normal' },
              { value: 1.15, label: 'Large' },
              { value: 1.3, label: 'Larger' },
            ]}
            onChange={set('textScale')}
          />
          <T size="small" color={C.textSoft}>
            Your phone's own text size is used too.
          </T>
        </Panel>
        <Panel style={{ gap: SPACE.s }}>
          <Toggle label="Left-handed mode" help="Mirror the drawings so the hook is in your left hand." value={settings.leftHanded} onChange={set('leftHanded')} />
          <View style={{ flexDirection: 'row', gap: SPACE.m, alignItems: 'center' }}>
            <View style={{ width: 120 }}>
              <Art id="sc-4" number={4} size={120} label={settings.leftHanded ? 'Preview: mirrored drawing for left hands' : 'Preview: drawing for right hands'} />
            </View>
            <T size="small" color={C.textSoft} style={{ flex: 1 }}>
              {settings.leftHanded ? 'Drawings are mirrored. Step numbers stay the same.' : 'Drawings show the hook in the right hand.'}
            </T>
          </View>
        </Panel>
        <Panel style={{ gap: SPACE.s }}>
          <Toggle label="Sound" help="A soft chime when you finish. Off by default." value={settings.sound} onChange={set('sound')} />
          <View style={styles.divider} />
          <Toggle label="Vibration" help="A light buzz when you finish a step or game." value={settings.vibration} onChange={set('vibration')} />
        </Panel>
        <Panel style={{ gap: SPACE.m }}>
          <T weight="700">About</T>
          <T size="small" color={C.textSoft}>
            Crochet Guide works fully offline. Your progress is saved only on this device. No sign-up, no ads and no tracking.
          </T>
          <Button label="Start over" kind="secondary" onPress={confirmReset} />
        </Panel>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  segment: { flexDirection: 'row', borderWidth: 2, borderColor: P.navy, borderRadius: RADIUS.m, overflow: 'hidden' },
  segItem: { flex: 1, minHeight: 56, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 6 },
  toggleRow: { flexDirection: 'row', alignItems: 'center', gap: SPACE.m, minHeight: 64 },
  divider: { height: 1, backgroundColor: C.border },
});
