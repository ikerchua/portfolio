import { CAP, PAD, layoutWord } from "@/lib/glyphs";

/** One word of the name, drawn stroke by stroke. `pathLength=1` lets the intro animate any path alike. */
export function Word({ word, className }: { word: string; className?: string }) {
  const { letters, width } = layoutWord(word);
  return (
    <svg
      className={`word ${className ?? ""}`}
      data-word
      data-intro
      viewBox={`${-PAD} ${-PAD} ${width + PAD * 2} ${CAP + PAD * 2}`}
      style={{ aspectRatio: `${width + PAD * 2} / ${CAP + PAD * 2}` }}
      aria-hidden="true"
      focusable="false"
    >
      {letters.map(({ char, x, glyph }, i) => (
        <g key={i} transform={`translate(${x} 0)`} data-initial={i === 0 || undefined} data-rest={i > 0 || undefined} className={char === "." ? "dot" : undefined}>
          {glyph.d.map((d) => (
            <path key={d} d={d} pathLength={1} />
          ))}
        </g>
      ))}
    </svg>
  );
}
