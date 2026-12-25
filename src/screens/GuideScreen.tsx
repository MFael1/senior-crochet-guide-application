import React, { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, TextInput, View, useWindowDimensions } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { GUIDE, GuideGroup } from '../data/guide';
import { useStore } from '../lib/store';
import { toTerms } from '../lib/terms';
import { Art } from '../components/Art';
import { T, useFont } from '../components/ui';
import { C, RADIUS, SPACE } from '../theme';
import { P } from '../illustrations/palette';

const GROUPS: GuideGroup[] = ['Stitches', 'Abbreviations', 'Chart symbols'];

export function searchGuide(query: string, terms: 'US' | 'UK') {
  const q = query.trim().toLowerCase();
  if (!q) return GUIDE;
  return GUIDE.filter((e) => {
    const hay = [e.title, e.abbr ?? '', e.text, toTerms(e.title, 'UK'), toTerms(e.abbr ?? '', 'UK'), toTerms(e.title, terms)].join(' ').toLowerCase();
    return hay.includes(q);
  });
}

export default function GuideScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { width } = useWindowDimensions();
  const { settings } = useStore();
  const f = useFont();
  const [q, setQ] = useState('');
  const results = useMemo(() => searchGuide(q, settings.terms), [q, settings.terms]);
  const w = Math.min(width, 720) - SPACE.m * 2;
  const thumb = width > 600 ? 96 : 76;
  const tt = (s: string, keep?: boolean) => (keep ? s : toTerms(s, settings.terms));

  return (
    <View style={{ flex: 1, backgroundColor: C.bg, paddingTop: insets.top }}>
      <View style={{ paddingHorizontal: SPACE.m, paddingTop: SPACE.m, gap: SPACE.s, alignItems: 'center' }}>
        <View style={{ width: w, gap: SPACE.s }}>
          <T size="title" weight="800" accessibilityRole="header">
            Stitch Guide
          </T>
          <TextInput
            value={q}
            onChangeText={setQ}
            placeholder="Search stitches, codes and symbols"
            placeholderTextColor="#6B7385"
            accessibilityLabel="Search the stitch guide"
            style={[styles.search, { fontSize: f(18) }]}
            returnKeyType="search"
            autoCorrect={false}
            autoCapitalize="none"
            clearButtonMode="while-editing"
          />
        </View>
      </View>
      <ScrollView contentContainerStyle={{ alignItems: 'center', paddingBottom: SPACE.xl }} keyboardShouldPersistTaps="handled">
        <View style={{ width: w, gap: SPACE.m, paddingTop: SPACE.s }}>
          {results.length === 0 ? (
            <T color={C.textSoft}>{`Nothing found for "${q}". Try "chain" or "dc".`}</T>
          ) : (
            GROUPS.map((g) => {
              const list = results.filter((e) => e.group === g);
              if (!list.length) return null;
              return (
                <View key={g} style={{ gap: SPACE.s }}>
                  <T size="heading" weight="800" accessibilityRole="header">
                    {g}
                  </T>
                  {list.map((e) => (
                    <Pressable
                      key={e.id}
                      onPress={() => router.push(`/guide/${e.id}`)}
                      accessibilityRole="button"
                      accessibilityLabel={`${tt(e.title, e.keepTerms)}${e.abbr ? ', ' + tt(e.abbr, e.keepTerms) : ''}`}
                      style={({ pressed }) => [styles.row, pressed && { opacity: 0.8 }]}
                    >
                      <View style={{ width: thumb }}>
                        <Art id={e.art} size={thumb} />
                      </View>
                      <View style={{ flex: 1, gap: 2 }}>
                        <T weight="800">{tt(e.title, e.keepTerms)}</T>
                        {e.abbr ? (
                          <T size="small" weight="700" color={P.slate}>
                            {tt(e.abbr, e.keepTerms)}
                          </T>
                        ) : null}
                        <T size="label" color={C.textSoft} numberOfLines={2}>
                          {tt(e.text, e.keepTerms)}
                        </T>
                      </View>
                    </Pressable>
                  ))}
                </View>
              );
            })
          )}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  search: { minHeight: 56, borderWidth: 2, borderColor: P.navy, borderRadius: RADIUS.m, paddingHorizontal: SPACE.m, backgroundColor: C.surface, color: C.text },
  row: { flexDirection: 'row', gap: SPACE.m, alignItems: 'center', backgroundColor: C.surface, borderRadius: RADIUS.m, padding: SPACE.s, borderWidth: 1, borderColor: C.border },
});
