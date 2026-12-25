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
import { useLang } from '../i18n';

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
  const { s, lang, dir } = useLang();
  const w = Math.min(width, 640) - SPACE.m * 2;
  const set = <K extends keyof Settings>(k: K) => (v: Settings[K]) => setSetting(k, v);

  const confirmReset = () => {
    const doIt = () => reset();
    if (Platform.OS === 'web') {
       
      if (typeof window !== 'undefined' && window.confirm(s.startOverWeb)) doIt();
      return;
    }
    Alert.alert(s.startOverTitle, s.startOverText, [
      { text: s.keepProgress, style: 'cancel' },
      { text: s.startOver, style: 'destructive', onPress: doIt },
    ]);
  };

  return (
    <ScrollView style={[{ flex: 1, backgroundColor: C.bg }, dir]} contentContainerStyle={{ paddingTop: insets.top + SPACE.m, paddingBottom: SPACE.xl, alignItems: 'center' }}>
      <View style={{ width: w, gap: SPACE.m }}>
        <T size="title" weight="800" accessibilityRole="header">
          {s.tabSettings}
        </T>
        <Panel style={{ gap: SPACE.l }}>
          {/* each language is named in its own script, so it can be found whichever language is showing */}
          <Segmented
            label={lang === 'ar' ? 'اللغة · Language' : 'Language · اللغة'}
            value={lang}
            options={[
              { value: 'en', label: 'English' },
              { value: 'ar', label: 'العربية' },
            ]}
            onChange={(v) => setSetting('language', v)}
          />
          <Segmented
            label={s.crochetTerms}
            value={settings.terms}
            options={[
              { value: 'US', label: s.usTerms },
              { value: 'UK', label: s.ukTerms },
            ]}
            onChange={set('terms')}
          />
          <T size="small" color={C.textSoft}>
            {lang === 'ar' ? s.termsExample(toTerms('sc', settings.terms)) : s.termsExample(toTerms('single crochet (sc)', settings.terms))}
          </T>
          {s.termsNote ? (
            <T size="small" color={C.textSoft}>
              {s.termsNote}
            </T>
          ) : null}
          <Segmented
            label={s.textSize}
            value={settings.textScale}
            options={[
              { value: 1, label: s.sizeNormal },
              { value: 1.15, label: s.sizeLarge },
              { value: 1.3, label: s.sizeLarger },
            ]}
            onChange={set('textScale')}
          />
          <T size="small" color={C.textSoft}>
            {s.phoneTextSize}
          </T>
        </Panel>
        <Panel style={{ gap: SPACE.s }}>
          <Toggle label={s.leftHanded} help={s.leftHandedHelp} value={settings.leftHanded} onChange={set('leftHanded')} />
          <View style={{ flexDirection: 'row', gap: SPACE.m, alignItems: 'center' }}>
            <View style={{ width: 120 }}>
              <Art id="sc-4" number={4} size={120} label={settings.leftHanded ? s.previewLeft : s.previewRight} />
            </View>
            <T size="small" color={C.textSoft} style={{ flex: 1 }}>
              {settings.leftHanded ? s.mirroredNote : s.rightNote}
            </T>
          </View>
        </Panel>
        <Panel style={{ gap: SPACE.s }}>
          <Toggle label={s.sound} help={s.soundHelp} value={settings.sound} onChange={set('sound')} />
          <View style={styles.divider} />
          <Toggle label={s.vibration} help={s.vibrationHelp} value={settings.vibration} onChange={set('vibration')} />
        </Panel>
        <Panel style={{ gap: SPACE.m }}>
          <T weight="700">{s.about}</T>
          <T size="small" color={C.textSoft}>
            {s.aboutText}
          </T>
          <Button label={s.startOver} kind="secondary" onPress={confirmReset} />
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
