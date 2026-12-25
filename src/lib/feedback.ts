import * as Haptics from 'expo-haptics';
import { createAudioPlayer, AudioPlayer } from 'expo-audio';
import { Platform } from 'react-native';
import { Settings } from './state';

let chime: AudioPlayer | null = null;
let soft: AudioPlayer | null = null;

function player(kind: 'chime' | 'soft'): AudioPlayer | null {
  try {
    if (kind === 'chime') {
      if (!chime) chime = createAudioPlayer(require('../../assets/sounds/chime.wav'));
      return chime;
    }
    if (!soft) soft = createAudioPlayer(require('../../assets/sounds/soft.wav'));
    return soft;
  } catch {
    return null;
  }
}

function play(kind: 'chime' | 'soft') {
  const p = player(kind);
  if (!p) return;
  try {
    p.seekTo(0).catch(() => {});
    p.play();
  } catch {
    // sound is optional; ignore failures
  }
}

/** A short, gentle celebration: light vibration and (only if switched on) a soft chime. */
export function celebrate(settings: Settings) {
  if (settings.vibration && Platform.OS !== 'web') Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
  if (settings.sound) play('chime');
}

/** A tiny tap for a correct answer. */
export function tapGood(settings: Settings) {
  if (settings.vibration && Platform.OS !== 'web') Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
  if (settings.sound) play('soft');
}

/** Wrong answers get no buzz or error sound: just a friendly hint on screen. */
export function tapHint(settings: Settings) {
  if (settings.vibration && Platform.OS !== 'web') Haptics.selectionAsync().catch(() => {});
}
