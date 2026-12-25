/** Shared illustration palette. Every drawing in the app uses only these colors. */
export const P = {
  cream: '#FFF4DC',
  yellow: '#F5C24B',
  yellowDeep: '#E0A82E',
  slate: '#4F6B85',
  slateLight: '#5E7B96',
  slateDark: '#405A72',
  navy: '#1E2B45',
  coral: '#E4572E',
  steel: '#E3E9EF',
  steelDark: '#B4C3D1',
  skin: '#E9C3A0',
  skinShade: '#D9AB85',
  white: '#FFFFFF',
} as const;

/** Outline width (in the 400 x 400 card coordinate space). */
export const OUTLINE = 6;
/** Default yarn thickness (inner color, without outline). */
export const YARN = 10;
/** Outline added on each side of a yarn strand. */
export const YARN_EDGE = 4;
