import React, { memo } from 'react';
import { View } from 'react-native';
import { IllustrationCard } from '../illustrations/Card';
import { ILLUSTRATIONS } from '../illustrations/registry';
import { useStore } from '../lib/store';

type Props = { id: string; number?: number; size?: number | string; label?: string; mirrored?: boolean };

/** Renders a registry illustration as a square card. Mirrors automatically in left-handed mode. */
function ArtInner({ id, number, size = '100%', label, mirrored }: Props) {
  const { settings } = useStore();
  const render = ILLUSTRATIONS[id];
  const mirror = mirrored ?? settings.leftHanded;
  return (
    <View style={{ width: typeof size === 'number' ? size : '100%', aspectRatio: 1 }} accessible={!!label} accessibilityRole="image" accessibilityLabel={label}>
      <IllustrationCard number={number} mirrored={mirror} uid={`${id}-${number ?? 'x'}`} size="100%">
        {render ? render() : null}
      </IllustrationCard>
    </View>
  );
}

export const Art = memo(ArtInner);
