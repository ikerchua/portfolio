/**
 * Single-stroke lettering for the name, in the spirit of technical-drawing stencils.
 * Drawn by hand instead of using a webfont because the intro has to *draw* each letter:
 * outline fonts would trace the contour of a glyph, not the way a pen writes it.
 * Units: cap height 100, x-height from 34 to 100.
 */
export type Glyph = { w: number; d: string[] };

export const GLYPHS: Record<string, Glyph> = {
  I: { w: 44, d: ["M0 0H44", "M22 0V100", "M0 100H44"] },
  F: { w: 52, d: ["M8 0V100", "M0 0H52", "M8 48H42", "M0 100H18"] },
  B: { w: 62, d: ["M8 0V100", "M0 0H34C50 0 56 10 56 23C56 38 46 47 32 47H8", "M32 47C52 47 62 58 62 73C62 90 50 100 32 100H0"] },
  k: { w: 46, d: ["M4 0V100", "M44 34L4 70", "M18 57L46 100"] },
  e: { w: 56, d: ["M2 67H54C54 46 44 34 28 34C12 34 2 48 2 67C2 86 12 100 29 100C40 100 48 96 52 89"] },
  r: { w: 34, d: ["M4 34V100", "M4 53C8 40 18 33 34 34"] },
  a: { w: 52, d: ["M8 41C14 36 20 34 28 34C42 34 48 42 48 54V100", "M48 64H24C10 64 2 72 2 82C2 93 10 100 22 100C36 100 48 91 48 80"] },
  n: { w: 50, d: ["M4 34V100", "M4 52C8 40 17 34 27 34C40 34 46 43 46 56V100"] },
  c: { w: 50, d: ["M48 43C43 37 37 34 29 34C13 34 2 48 2 67C2 86 13 100 29 100C37 100 44 97 48 91"] },
  i: { w: 8, d: ["M4 34V100", "M4 10V19"] },
  v: { w: 52, d: ["M0 34L26 100L52 34"] },
  o: { w: 58, d: ["M29 34C13 34 2 48 2 67C2 86 13 100 29 100C45 100 56 86 56 67C56 48 45 34 29 34"] },
  ".": { w: 10, d: ["M2 95H9"] },
};

export const CAP = 100;
export const TRACKING = 13;
/** Margin around a word's box so thick strokes are not clipped. */
export const PAD = 7;

export const NAME_WORDS = ["Iker", "Francia", "Bravo."] as const;

export function layoutWord(word: string) {
  let x = 0;
  const letters = [...word].map((char) => {
    const glyph = GLYPHS[char];
    if (!glyph) throw new Error(`No glyph for "${char}"`);
    const letter = { char, x, glyph };
    x += glyph.w + TRACKING;
    return letter;
  });
  return { letters, width: x - TRACKING };
}
