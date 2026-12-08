import portrait from "@/data/portrait.json";

/** The traced portrait inside a drafting frame. Strokes are ordered the way a person would draw them. */
export function Portrait({ alt, figure }: { alt: string; figure: string }) {
  const [x, y, w, h] = portrait.viewBox;
  return (
    <figure className="portrait" data-portrait>
      <div className="portrait-frame" data-frame>
        <svg viewBox={`${x} ${y} ${w} ${h}`} role="img" aria-label={alt}>
          {portrait.strokes.map((stroke, i) => (
            <path key={i} d={stroke.d} strokeWidth={stroke.w} pathLength={1} data-stroke />
          ))}
        </svg>
        <span className="tick tick-tl" />
        <span className="tick tick-tr" />
        <span className="tick tick-bl" />
        <span className="tick tick-br" />
      </div>
      <figcaption data-intro data-late>
        {figure}
      </figcaption>
    </figure>
  );
}
