"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { GLYPHS, PAD, layoutWord, NAME_WORDS } from "@/lib/glyphs";
import { bigNameLayout, foldRule, frameAsPoints, mixPoints, nudgeInside, scaleAbout, toPath, type Rect } from "@/lib/intro";

export const INTRO_SEEN_KEY = "intro-seen";
const SVG_NS = "http://www.w3.org/2000/svg";
const HIDDEN = 1.1;
const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

function readSeen() {
  try {
    return sessionStorage.getItem(INTRO_SEEN_KEY) === "1";
  } catch {
    return false;
  }
}

function markSeen() {
  try {
    sessionStorage.setItem(INTRO_SEEN_KEY, "1");
  } catch {
    /* private mode: the intro simply plays again next time */
  }
}

function path(parent: Element, d: string, className: string) {
  const el = document.createElementNS(SVG_NS, "path");
  el.setAttribute("d", d);
  el.setAttribute("pathLength", "1");
  el.setAttribute("class", className);
  parent.appendChild(el);
  return el;
}

/**
 * The opening sequence from the paper sketch:
 *  1. an IFB monogram is drafted in the centre,
 *  2. it stretches into the full name,
 *  3. the name shrinks aside while the rule above it folds into the portrait frame,
 *  4. everything settles into the hero and the rest of the page is drawn in.
 *
 * The server renders the finished hero; this only animates *towards* that layout (measure, offset,
 * tween back to zero), so it stays correct at any screen size and the page works without JavaScript.
 */
export function Intro({ skipLabel, replayLabel }: { skipLabel: string; replayLabel: string }) {
  const stage = useRef<SVGSVGElement>(null);
  const [run, setRun] = useState(0);
  const [playing, setPlaying] = useState(false);
  const timeline = useRef<gsap.core.Timeline | null>(null);

  const skip = useCallback(() => timeline.current?.progress(1), []);

  useIsoLayoutEffect(() => {
    const root = document.documentElement;
    const svg = stage.current;
    const hero = svg?.closest<HTMLElement>("[data-hero]");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // On first load, someone arriving at an anchor or already scrolled is heading elsewhere: don't play.
    if (!svg || !hero || reduced || (run === 0 && (readSeen() || window.location.hash || window.scrollY > 40))) {
      root.classList.remove("intro");
      return;
    }

    const words = [...hero.querySelectorAll<SVGSVGElement>("[data-word]")];
    const frameEl = hero.querySelector<HTMLElement>("[data-frame]")!;
    const strokes = [...hero.querySelectorAll<SVGPathElement>("[data-stroke]")];
    const late = [...hero.querySelectorAll<HTMLElement>("[data-late]")];
    const header = document.querySelector<HTMLElement>("[data-header]");

    const heroRect = hero.getBoundingClientRect();
    const local = (el: Element): Rect => {
      const r = el.getBoundingClientRect();
      return { left: r.left - heroRect.left, top: r.top - heroRect.top, width: r.width, height: r.height };
    };
    const viewW = hero.clientWidth;
    const viewH = Math.min(window.innerHeight, heroRect.height);
    const center = { x: viewW / 2, y: viewH / 2 };
    const wide = viewW >= 1024;
    const k = wide ? 1.12 : 1;

    const finals = words.map((word) => {
      const rect = local(word);
      const unit = rect.height / (100 + PAD * 2);
      return { rect, unit, x: rect.left + PAD * unit, y: rect.top + PAD * unit };
    });
    const widths = NAME_WORDS.map((w) => layoutWord(w).width);
    const big = bigNameLayout(viewW, viewH, widths);

    /** Transform (origin top left) that puts a word's glyph origin at (x, y) with the given unit size. */
    const moveTo = (i: number, x: number, y: number, unit: number) => ({
      x: x - finals[i].rect.left - PAD * unit,
      y: y - finals[i].rect.top - PAD * unit,
      scale: unit / finals[i].unit,
    });

    const frame = local(frameEl);
    const midOrigin = scaleAbout({ x: frame.left, y: frame.top }, center, k);
    // Enlarging about the centre pushes name and frame past the edges on smaller laptops; bring each back.
    const midLeft = midOrigin.x + nudgeInside(midOrigin.x, midOrigin.x + frame.width * k, viewW);
    const midFrame: Rect = { left: midLeft, top: midOrigin.y, width: frame.width * k, height: frame.height * k };
    const mids = finals.map((f) => scaleAbout({ x: f.x, y: f.y }, center, k));
    const nameShift = nudgeInside(Math.min(...mids.map((m) => m.x)), Math.max(...mids.map((m, i) => m.x + widths[i] * finals[i].unit * k)), viewW);

    const ruleLeft = Math.min(...big.map((p) => p.x));
    const ruleRight = Math.max(...big.map((p, i) => p.x + widths[i] * p.unit));
    const ruleY = Math.min(...big.map((p) => p.y)) - 26 * big[0].unit;
    const fold = (t: number) => toPath(foldRule(ruleLeft, ruleRight, ruleY, midFrame, t));
    const midPoints = frameAsPoints(midFrame);
    const endPoints = frameAsPoints(frame);

    svg.replaceChildren();
    svg.setAttribute("viewBox", `0 0 ${viewW} ${heroRect.height}`);

    // Monogram: the three initials sharing one vertical stem, plus construction lines.
    const monoUnit = Math.min(viewH * 0.34, viewW * 0.5) / 100;
    const stems = [22, 8, 8];
    const initials = NAME_WORDS.map((word, i) => {
      const group = document.createElementNS(SVG_NS, "g");
      group.setAttribute("class", "mono-letter");
      GLYPHS[word[0]].d.forEach((d) => path(group, d, "mono-stroke"));
      svg.appendChild(group);
      const from = { x: center.x - stems[i] * monoUnit, y: center.y - 50 * monoUnit, s: monoUnit };
      gsap.set(group, { attr: { transform: `translate(${from.x} ${from.y}) scale(${from.s})` } });
      return { group, from };
    });
    const stub = path(initials[1].group, "M8 48H-12", "mono-stroke mono-stub");

    const guides = document.createElementNS(SVG_NS, "g");
    svg.prepend(guides);
    const top = center.y - 50 * monoUnit;
    const bottom = center.y + 50 * monoUnit;
    const left = center.x - 22 * monoUnit;
    const right = center.x + 54 * monoUnit;
    [
      `M0 ${top}H${viewW}`,
      `M0 ${center.y}H${viewW}`,
      `M0 ${bottom}H${viewW}`,
      `M${center.x} 0V${viewH}`,
      `M${left} ${bottom + 28}H${right}M${left} ${bottom + 20}v16M${right} ${bottom + 20}v16`,
      `M${center.x - 70 * monoUnit} ${center.y}a${70 * monoUnit} ${70 * monoUnit} 0 1 0 ${140 * monoUnit} 0a${70 * monoUnit} ${70 * monoUnit} 0 1 0 ${-140 * monoUnit} 0`,
    ].forEach((d) => path(guides, d, "guide"));

    const rule = path(svg, fold(0), "rule");

    gsap.set(words, { transformOrigin: "0 0", opacity: 0 });
    words.forEach((word, i) => gsap.set(word, moveTo(i, big[i].x, big[i].y, big[i].unit)));
    const restPaths = words.flatMap((word) => [...word.querySelectorAll("[data-rest] path")]);
    gsap.set(restPaths, { strokeDasharray: `1 ${HIDDEN + 0.1}`, strokeDashoffset: HIDDEN });
    gsap.set(strokes, { strokeDasharray: `1 ${HIDDEN + 0.1}`, strokeDashoffset: HIDDEN });
    gsap.set(svg.querySelectorAll("path"), { strokeDasharray: `1 ${HIDDEN + 0.1}`, strokeDashoffset: HIDDEN });
    gsap.set(frameEl, { transformOrigin: "0 0", x: midFrame.left - frame.left, y: midFrame.top - frame.top, scale: k });
    gsap.set(frameEl, { "--frame-opacity": 0 });
    gsap.set([...late, header], { autoAlpha: 0, y: 10 });
    gsap.set(svg, { autoAlpha: 1 });
    root.classList.remove("intro");

    /** Hands every animated element back to the stylesheet. */
    const restore = () => {
      const animated = [...words, frameEl, ...strokes, ...restPaths, ...late, header, ...words.flatMap((w) => [...w.querySelectorAll("[data-initial]")])];
      gsap.set(animated.filter(Boolean), { clearProps: "all" });
    };

    const finish = () => {
      markSeen();
      restore();
      gsap.set(svg, { autoAlpha: 0 });
      svg.replaceChildren();
      timeline.current = null;
      setPlaying(false);
      detach();
    };

    const morph = { a: 0, b: 0 };
    const tl = gsap.timeline({ onComplete: finish, defaults: { ease: "power2.inOut" } });
    timeline.current = tl;
    tl.to(guides.querySelectorAll("path"), { strokeDashoffset: 0, duration: 0.7, stagger: 0.06 }, 0)
      .to(svg.querySelectorAll(".mono-stroke"), { strokeDashoffset: 0, duration: 0.55, stagger: 0.07 }, 0.25);

    // 2. stretch
    initials.forEach(({ group, from }, i) => {
      const p = { ...from };
      tl.to(p, {
        x: big[i].x,
        y: big[i].y,
        s: big[i].unit,
        duration: 0.9,
        ease: "expo.inOut",
        onUpdate: () => group.setAttribute("transform", `translate(${p.x} ${p.y}) scale(${p.s})`),
      }, 1.5);
    });
    // Until the overlay lands, the words show only their growing tails; the initials live in the overlay.
    const wordInitials = words.flatMap((w) => [...w.querySelectorAll("[data-initial]")]);
    gsap.set(wordInitials, { opacity: 0 });
    tl.to([stub, guides], { opacity: 0, duration: 0.4 }, 1.6)
      .set(words, { opacity: 1 }, 2.2)
      .to(restPaths, { strokeDashoffset: 0, duration: 0.45, stagger: 0.045 }, 2.2)
      .set(wordInitials, { opacity: 1 }, 2.4)
      .set(initials.map((i) => i.group), { opacity: 0 }, 2.4)
      .to(rule, { strokeDashoffset: 0, duration: 0.7 }, 2.4);

    // 3. name moves aside, rule folds into the frame
    // Same test as bigNameLayout: the starting shape of the name decides the route each word can take.
    const stacked = viewH > viewW;
    words.forEach((word, i) => {
      const { x, y, scale } = moveTo(i, mids[i].x + nameShift, mids[i].y, finals[i].unit * k);
      // No word may cross another. From one line, "Bravo." drops before sliding left. From a stack,
      // "Francia" slides clear of "Iker" before rising, and "Bravo." waits for it to leave that row.
      const dropFirst = !stacked && i === 2;
      const slideFirst = stacked && i === 1;
      const start = 3.35 + (stacked && i === 2 ? 0.55 : 0);
      tl.to(word, { x, duration: dropFirst ? 0.8 : 0.9, ease: "power3.inOut" }, start + (dropFirst ? 0.3 : 0))
        .to(word, { y, duration: dropFirst ? 0.6 : 0.9, ease: "power3.inOut" }, start + (slideFirst ? 0.3 : 0))
        .to(word, { scale, duration: 1, ease: "power3.inOut" }, start);
    });
    tl.to(morph, { a: 1, duration: 1, ease: "power3.inOut", onUpdate: () => rule.setAttribute("d", fold(morph.a)) }, 3.5)
      .to(strokes, { strokeDashoffset: 0, duration: 0.5, stagger: { amount: 1.4 }, ease: "power1.inOut" }, 4.25);

    // 4. settle
    tl.to(words, { x: 0, y: 0, scale: 1, duration: 0.9 }, 5.7)
      .to(frameEl, { x: 0, y: 0, scale: 1, duration: 0.9 }, 5.7)
      .to(morph, { b: 1, duration: 0.9, onUpdate: () => rule.setAttribute("d", mixPoints(midPoints, endPoints, morph.b)) }, 5.7)
      .to([header, ...late], { autoAlpha: 1, y: 0, duration: 0.55, stagger: 0.07, ease: "power2.out" }, 6)
      .to(frameEl, { "--frame-opacity": 1, duration: 0.3 }, 6.5);

    const events = ["pointerdown", "wheel", "touchmove", "keydown", "resize"] as const;
    // The intro's own button handles itself on click. Skipping on its pointerdown/keydown would turn it
    // into "replay" before the click arrived, and the intro would start again.
    const interrupt = (event: Event) => {
      if (!(event.target instanceof Element && event.target.closest(".intro-button"))) skip();
    };
    // Asking for less motion while it plays ends it too.
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const detach = () => {
      events.forEach((e) => window.removeEventListener(e, interrupt));
      motion.removeEventListener("change", interrupt);
    };
    events.forEach((e) => window.addEventListener(e, interrupt, { passive: true }));
    motion.addEventListener("change", interrupt);
    setPlaying(true);

    return () => {
      detach();
      tl.kill();
      timeline.current = null;
      restore();
      svg.replaceChildren();
    };
  }, [run, skip]);

  const replay = () => {
    window.scrollTo({ top: 0, behavior: "instant" });
    setRun((n) => n + 1);
  };

  return (
    <>
      <svg ref={stage} className="intro-stage" aria-hidden="true" focusable="false" />
      <button type="button" className="intro-button" onClick={playing ? skip : replay} data-testid="intro-button" data-playing={playing}>
        {playing ? skipLabel : replayLabel}
      </button>
    </>
  );
}
