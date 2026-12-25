import React, { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { decodeLine } from '../lib/decode';
import { useTermText } from '../lib/useTerms';
import { ltr, useLang } from '../i18n';
import { P } from '../illustrations/palette';
import { C, RADIUS, SPACE } from '../theme';
import { Art } from './Art';
import { T } from './ui';

/** A written pattern line, split into tappable pieces. Tapping a piece shows what it means and a picture. */
export function PatternLine({ line, keep }: { line: string; keep?: boolean }) {
  const tt = useTermText();
  const { s, lang, rtl } = useLang();
  const pieces = decodeLine(line, lang);
  const [open, setOpen] = useState<number | null>(null);
  const picked = open !== null ? pieces[open] : null;
  return (
    <View style={styles.wrap}>
      <View style={[styles.line, { direction: 'ltr' }]} accessibilityLabel={s.patternA11y(tt(line, keep))}>
        {pieces.map((p, i) =>
          p.meaning ? (
            <Pressable
              key={i}
              onPress={() => setOpen(open === i ? null : i)}
              accessibilityRole="button"
              accessibilityLabel={s.partMeans(tt(p.text, keep), tt(p.meaning, keep))}
              style={[styles.chip, open === i && styles.chipOn]}
            >
              <T weight="800" color={open === i ? P.cream : C.text}>
                {tt(p.text, keep)}
              </T>
            </Pressable>
          ) : (
            <T key={i} weight="600" style={styles.plain}>
              {p.text}
            </T>
          ),
        )}
      </View>
      {picked ? (
        <View style={styles.meaning} accessibilityLiveRegion="polite">
          {picked.art ? (
            <View style={{ width: 84 }}>
              <Art id={picked.art} size={84} />
            </View>
          ) : null}
          <T style={{ flex: 1 }}>
            <T weight="800">{rtl ? ltr(tt(picked.text, keep)) : tt(picked.text, keep)}</T>
            {`${s.means}${tt(picked.meaning ?? '', keep)}.`}
          </T>
        </View>
      ) : (
        <T size="label" color={C.textSoft}>
          {s.tapAnyPart}
        </T>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: SPACE.s, backgroundColor: C.surface, borderRadius: RADIUS.m, padding: SPACE.m, borderWidth: 2, borderColor: P.navy },
  line: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 6 },
  chip: { minHeight: 44, minWidth: 44, paddingHorizontal: 10, borderRadius: 10, backgroundColor: P.cream, borderWidth: 2, borderColor: P.yellowDeep, alignItems: 'center', justifyContent: 'center' },
  chipOn: { backgroundColor: P.slate, borderColor: P.navy },
  plain: { paddingHorizontal: 2 },
  meaning: { flexDirection: 'row', gap: SPACE.m, alignItems: 'center', backgroundColor: C.hintBg, borderRadius: RADIUS.s, padding: SPACE.s },
});
