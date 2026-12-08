import { describe, expect, it } from "vitest";
import { NAME_WORDS, layoutWord } from "@/lib/glyphs";
import { bigNameLayout, foldRule, frameAsPoints, mixPoints, nudgeInside, scaleAbout } from "@/lib/intro";

const widths = NAME_WORDS.map((w) => layoutWord(w).width);

describe("lettering", () => {
  it("has a glyph for every character of the name", () => {
    expect(NAME_WORDS.join(" ")).toBe("Iker Francia Bravo.");
    for (const word of NAME_WORDS) expect(layoutWord(word).letters).toHaveLength(word.length);
  });

  it("fails loudly on a character that cannot be drawn", () => {
    expect(() => layoutWord("Z")).toThrow(/No glyph/);
  });
});

describe("keeping the enlarged layout on screen", () => {
  it("leaves a span that already fits where it is", () => expect(nudgeInside(40, 900, 1280)).toBe(0));
  it("pushes an overflow on either side back to the margin", () => {
    expect(nudgeInside(-32, 600, 1280)).toBe(48);
    expect(nudgeInside(900, 1310, 1280)).toBe(-46);
  });
  it("pins the start when the span cannot fit at all", () => expect(nudgeInside(20, 500, 400)).toBe(-4));
});

describe("big name layout", () => {
  it.each([
    [1440, 900],
    [390, 844],
    [844, 390],
    [320, 568],
  ])("keeps the whole name inside a %ix%i screen", (width, height) => {
    bigNameLayout(width, height, widths).forEach((place, i) => {
      expect(place.x).toBeGreaterThanOrEqual(0);
      expect(place.x + widths[i] * place.unit).toBeLessThanOrEqual(width);
      expect(place.y).toBeGreaterThanOrEqual(0);
      expect(place.y + 100 * place.unit).toBeLessThanOrEqual(height);
    });
  });

  it("uses one line on landscape and three on portrait", () => {
    expect(new Set(bigNameLayout(1440, 900, widths).map((p) => p.y)).size).toBe(1);
    expect(new Set(bigNameLayout(390, 844, widths).map((p) => p.y)).size).toBe(3);
  });
});

describe("rule folding into the frame", () => {
  const frame = { left: 800, top: 100, width: 300, height: 420 };

  it("starts as a straight horizontal line between the given ends", () => {
    const points = foldRule(100, 1300, 250, frame, 0);
    expect(points[0]).toEqual({ x: 100, y: 250 });
    expect(points.at(-1)!.x).toBeCloseTo(1300);
    for (const point of points) expect(point.y).toBeCloseTo(250);
  });

  it("ends exactly as the closed portrait frame", () => {
    const folded = foldRule(100, 1300, 250, frame, 1);
    frameAsPoints(frame).forEach((corner, i) => {
      expect(folded[i].x).toBeCloseTo(corner.x);
      expect(folded[i].y).toBeCloseTo(corner.y);
    });
  });

  it("interpolates and scales", () => {
    expect(mixPoints([{ x: 0, y: 0 }], [{ x: 10, y: 20 }], 0.5)).toBe("M5.0 10.0");
    expect(scaleAbout({ x: 20, y: 10 }, { x: 10, y: 10 }, 2)).toEqual({ x: 30, y: 10 });
  });
});
