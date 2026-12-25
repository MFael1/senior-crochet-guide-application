import { P } from '../illustrations/palette';

export const C = {
  bg: '#FBF6EC',
  surface: '#FFFFFF',
  text: P.navy,
  textSoft: '#3D4A63',
  primary: P.navy,
  onPrimary: P.cream,
  slate: P.slate,
  cream: P.cream,
  yellow: P.yellow,
  coral: P.coral,
  border: '#D9D2C3',
  success: '#2F6B4F',
  successBg: '#E3F1E8',
  hintBg: '#FFF1CC',
};

export const SPACE = { xs: 4, s: 8, m: 16, l: 24, xl: 32 };
export const RADIUS = { s: 10, m: 16, l: 24 };

/** Base type sizes (before the app text-size setting and the phone's own font scale). */
export const TYPE = { body: 18, small: 17, label: 15, title: 26, heading: 22, big: 32, button: 19 };

/** Minimum touch target height. */
export const TOUCH = 56;
