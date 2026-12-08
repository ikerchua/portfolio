import type { Dictionary } from "@/content/dictionary";
import { NAME_WORDS } from "@/lib/glyphs";
import { profile } from "@/content/profile";
import { GlyphField } from "./GlyphField";
import { Intro } from "./Intro";
import { Word } from "./Lettering";
import { Portrait } from "./Portrait";
import { Rotator } from "./Rotator";

export function Hero({ t }: { t: Dictionary["hero"] }) {
  return (
    <section className="hero" data-hero aria-labelledby="hero-name">
      <GlyphField />
      <div className="hero-grid shell">
        <div className="hero-name">
          <h1 id="hero-name">
            <span className="sr-only">{profile.name}</span>
            <span className="name-line">
              <Word word={NAME_WORDS[0]} />
              <Word word={NAME_WORDS[1]} />
            </span>
            <span className="name-line">
              <Word word={NAME_WORDS[2]} />
            </span>
          </h1>
        </div>
        <Portrait alt={t.portraitAlt} figure={t.figure} />
        <div className="hero-text">
          <div data-intro data-late>
            {/* Keyed by language: Next keeps client state across /es and /ca, and a half-typed word must not survive. */}
            <Rotator key={t.prefix} prefix={t.prefix} words={t.roles} pauseLabel={t.pauseWords} resumeLabel={t.resumeWords} />
          </div>
          <p className="slogan" data-intro data-late>
            {t.slogan}
          </p>
          <p className="lead" data-intro data-late>
            {t.description}
          </p>
          <div className="actions" data-intro data-late>
            <a className="button button-solid" href="#projects">
              {t.ctaProjects}
            </a>
            <a className="button" href="#contact">
              {t.ctaContact}
            </a>
          </div>
        </div>
      </div>
      <a className="scroll-cue" href="#about" aria-label={t.scroll} data-intro data-late>
        <svg viewBox="0 0 24 44" aria-hidden="true">
          <path d="M12 2V40M3 31L12 41L21 31" />
        </svg>
      </a>
      <Intro skipLabel={t.skipIntro} replayLabel={t.replay} />
    </section>
  );
}
