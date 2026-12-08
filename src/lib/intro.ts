/** Pure geometry for the intro, kept apart from the DOM so it can be unit tested. */
export type Place = { x: number; y: number; unit: number };
export type Rect = { left: number; top: number; width: number; height: number };
export type Point = { x: number; y: number };

export const WORD_SPACE = 44;

/**
 * Where each word sits while the name fills the screen: one line on landscape screens,
 * stacked on portrait ones, where a single line would be too small to read.
 */
export function bigNameLayout(viewW: number, viewH: number, widths: number[]): Place[] {
  if (viewW >= viewH) {
    const total = widths.reduce((sum, w) => sum + w, 0) + WORD_SPACE * (widths.length - 1);
    const unit = Math.min((viewW * 0.86) / total, (viewH * 0.24) / 100);
    let x = (viewW - total * unit) / 2;
    return widths.map((w) => {
      const place = { x, y: viewH / 2 - 50 * unit, unit };
      x += (w + WORD_SPACE) * unit;
      return place;
    });
  }
  const unit = Math.min((viewW * 0.82) / Math.max(...widths), (viewH * 0.11) / 100);
  const line = 138 * unit;
  const top = viewH / 2 - (line * (widths.length - 1) + 100 * unit) / 2;
  return widths.map((w, i) => ({ x: (viewW - w * unit) / 2, y: top + line * i, unit }));
}

export function scaleAbout(point: Point, center: Point, k: number): Point {
  return { x: center.x + (point.x - center.x) * k, y: center.y + (point.y - center.y) * k };
}

/** Shift that brings the span [start, end] back inside a screen of the given size. */
export function nudgeInside(start: number, end: number, size: number, margin = 16): number {
  if (start < margin) return margin - start;
  if (end > size - margin) return Math.max(margin - start, size - margin - end);
  return 0;
}

/**
 * The straight rule above the name folding into the portrait frame like a carpenter's ruler:
 * each of the four segments turns a bit more than the previous one (0°, 90°, 180°, 270° at t=1),
 * which keeps the line from ever crossing itself on the way.
 */
export function foldRule(x1: number, x2: number, y: number, frame: Rect, t: number): Point[] {
  const sides = [frame.width, frame.height, frame.width, frame.height];
  const perimeter = sides.reduce((a, b) => a + b, 0);
  let current = { x: x1 + (frame.left - x1) * t, y: y + (frame.top - y) * t };
  const points = [current];
  sides.forEach((side, i) => {
    const flat = ((x2 - x1) * side) / perimeter;
    const length = flat + (side - flat) * t;
    const angle = (i * Math.PI * t) / 2;
    current = { x: current.x + Math.cos(angle) * length, y: current.y + Math.sin(angle) * length };
    points.push(current);
  });
  return points;
}

export function frameAsPoints({ left, top, width, height }: Rect): Point[] {
  return [
    { x: left, y: top },
    { x: left + width, y: top },
    { x: left + width, y: top + height },
    { x: left, y: top + height },
    { x: left, y: top },
  ];
}

export const toPath = (points: Point[]) => points.map((p, i) => `${i ? "L" : "M"}${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join("");

export function mixPoints(a: Point[], b: Point[], t: number): string {
  return toPath(a.map((p, i) => ({ x: p.x + (b[i].x - p.x) * t, y: p.y + (b[i].y - p.y) * t })));
}
