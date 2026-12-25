export type Pt = [number, number];

const rad = (deg: number) => (deg * Math.PI) / 180;

/** A rotated, translated local coordinate frame (used for the hook). */
export class Frame {
  constructor(
    public x: number,
    public y: number,
    public angle: number,
  ) {}

  /** Convert a local point to card coordinates. */
  g(lx: number, ly: number): Pt {
    const a = rad(this.angle);
    return [
      this.x + lx * Math.cos(a) - ly * Math.sin(a),
      this.y + lx * Math.sin(a) + ly * Math.cos(a),
    ];
  }

  get transform(): string {
    return `translate(${r(this.x)} ${r(this.y)}) rotate(${r(this.angle)})`;
  }
}

export const r = (n: number) => Math.round(n * 10) / 10;

export const pt = (p: Pt) => `${r(p[0])} ${r(p[1])}`;

/** Build a smooth path through points using Catmull-Rom splines. */
export function smooth(points: Pt[], closed = false): string {
  if (points.length < 2) return '';
  const pts = closed ? [points[points.length - 1], ...points, points[0], points[1]] : [points[0], ...points, points[points.length - 1]];
  let d = `M ${pt(pts[1])}`;
  for (let i = 1; i < pts.length - 2; i++) {
    const p0 = pts[i - 1];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2];
    const c1: Pt = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2: Pt = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C ${pt(c1)} ${pt(c2)} ${pt(p2)}`;
  }
  if (closed) d += ' Z';
  return d;
}

/** Point on an ellipse at angle t (degrees, SVG orientation: 90 = bottom). */
export function onEllipse(cx: number, cy: number, rx: number, ry: number, t: number, rot = 0): Pt {
  const a = rad(t);
  const x = rx * Math.cos(a);
  const y = ry * Math.sin(a);
  const ro = rad(rot);
  return [cx + x * Math.cos(ro) - y * Math.sin(ro), cy + x * Math.sin(ro) + y * Math.cos(ro)];
}

/** Sampled arc of an ellipse from t0 to t1 (degrees) as a smooth path. */
export function ellipseArc(cx: number, cy: number, rx: number, ry: number, t0: number, t1: number, rot = 0, steps = 10): string {
  const pts: Pt[] = [];
  for (let i = 0; i <= steps; i++) pts.push(onEllipse(cx, cy, rx, ry, t0 + ((t1 - t0) * i) / steps, rot));
  return smooth(pts);
}

export const lerp = (a: Pt, b: Pt, t: number): Pt => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
