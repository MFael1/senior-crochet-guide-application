// Maps react-native-svg components to plain DOM SVG elements so illustrations
// can be rendered to static SVG files for visual review (scripts only).
import React from 'react';
const mk = (tag: string) => {
  const C = (props: any) => {
    const { accessibilityLabel, accessible, ...rest } = props;
    return React.createElement(tag, rest);
  };
  C.displayName = tag;
  return C;
};
const Svg = (props: any) => {
  const { accessibilityLabel, accessible, ...rest } = props;
  return React.createElement('svg', { xmlns: 'http://www.w3.org/2000/svg', ...rest });
};
export default Svg;
export { Svg };
export const G = mk('g');
export const Path = mk('path');
export const Circle = mk('circle');
export const Ellipse = mk('ellipse');
export const Rect = mk('rect');
export const Line = mk('line');
export const Polygon = mk('polygon');
export const Polyline = mk('polyline');
export const Text = mk('text');
export const TSpan = mk('tspan');
export const Defs = mk('defs');
export const ClipPath = mk('clipPath');
export const LinearGradient = mk('linearGradient');
export const Stop = mk('stop');
