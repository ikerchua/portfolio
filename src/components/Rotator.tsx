"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import gsap from "gsap";

const REDUCED = "(prefers-reduced-motion: reduce)";

function subscribeMotion(callback: () => void) {
  const media = window.matchMedia(REDUCED);
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
}

/**
 * "Soy un ___". Two writing styles were requested to be compared:
 * - "linear" (default): a pen rule sweeps across and reveals the word. Calmer, matches the drafting look,
 *   and never shows half-words.
 * - "typewriter": character by character. Try it with ?escritura=maquina
 * The words change on their own for as long as the page is open, so there is a pause button (WCAG 2.2.2).
 */
export function Rotator({ prefix, words, pauseLabel, resumeLabel }: { prefix: string; words: string[]; pauseLabel: string; resumeLabel: string }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduced = useSyncExternalStore(subscribeMotion, () => window.matchMedia(REDUCED).matches, () => false);
  const [typed, setTyped] = useState<number | null>(null);
  const wordRef = useRef<HTMLSpanElement>(null);
  const penRef = useRef<HTMLSpanElement>(null);

  const indexRef = useRef(0);

  useEffect(() => {
    if (reduced || paused) return;
    const word = wordRef.current;
    const pen = penRef.current;
    const typewriter = new URLSearchParams(window.location.search).get("escritura") === "maquina";
    let current = indexRef.current;
    let timer = 0;
    let tween: gsap.core.Timeline | undefined;

    const advance = () => {
      current = (current + 1) % words.length;
      indexRef.current = current;
      setIndex(current);
    };

    const linear = () => {
      if (!word || !pen) return;
      const paint = (p: number, from: "left" | "right") => {
        word.style.clipPath = from === "right" ? `inset(0 ${100 - p * 100}% 0 0)` : `inset(0 0 0 ${100 - p * 100}%)`;
        pen.style.left = `${(from === "right" ? p : 1 - p) * word.offsetWidth}px`;
      };
      const state = { p: 1 };
      tween = gsap
        .timeline({ onComplete: () => (timer = window.setTimeout(linear, 1900)) })
        .set(pen, { opacity: 1 })
        .to(state, { p: 0, duration: 0.45, ease: "power2.in", onUpdate: () => paint(state.p, "left") })
        .add(advance)
        .to(state, { p: 1, duration: 0.7, ease: "power2.out", delay: 0.05, onUpdate: () => paint(state.p, "right") })
        .to(pen, { opacity: 0, duration: 0.2 });
    };

    const type = (length: number, deleting: boolean) => {
      const full = words[current].length;
      setTyped(length);
      if (!deleting && length >= full) timer = window.setTimeout(() => type(full, true), 1700);
      else if (deleting && length <= 0) {
        advance();
        timer = window.setTimeout(() => type(0, false), 250);
      } else timer = window.setTimeout(() => type(length + (deleting ? -1 : 1), deleting), deleting ? 32 : 68);
    };

    timer = window.setTimeout(() => (typewriter ? type(words[current].length, true) : linear()), 2200);
    return () => {
      window.clearTimeout(timer);
      tween?.kill();
      // Pausing mid-sweep must leave a whole, readable word behind.
      setTyped(null);
      if (word) word.style.clipPath = "";
      if (pen) pen.style.opacity = "0";
    };
  }, [words, reduced, paused]);

  const word = words[index % words.length];
  return (
    <p className="rotator">
      <span className="sr-only">
        {prefix} {words.join(", ")}.
      </span>
      <span aria-hidden="true">{prefix}</span>
      <span className="rotator-box" aria-hidden="true">
        {/* Every word occupies the same grid cell, so the box keeps the widest width and nothing jumps. */}
        {words.map((w) => (
          <span key={w} className="rotator-sizer">
            {w}
          </span>
        ))}
        <span className="rotator-live">
          <span ref={wordRef} className="rotator-word" data-testid="rotator-word">
            {typed === null ? word : word.slice(0, typed)}
          </span>
          <span ref={penRef} className={typed === null ? "rotator-pen" : "rotator-caret"} />
        </span>
      </span>
      {!reduced && (
        <button type="button" className="rotator-toggle" onClick={() => setPaused(!paused)} aria-label={paused ? resumeLabel : pauseLabel} data-testid="rotator-toggle">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d={paused ? "M8 5L19 12L8 19Z" : "M9 5V19M15 5V19"} />
          </svg>
        </button>
      )}
    </p>
  );
}
