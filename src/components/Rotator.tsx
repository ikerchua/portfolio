"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

/**
 * "Soy un ___". Two writing styles were requested to be compared:
 * - "linear" (default): a pen rule sweeps across and reveals the word. Calmer, matches the drafting look,
 *   and never shows half-words.
 * - "typewriter": character by character. Try it with ?escritura=maquina
 */
export function Rotator({ prefix, words }: { prefix: string; words: string[] }) {
  const [index, setIndex] = useState(0);
  const [typed, setTyped] = useState<number | null>(null);
  const wordRef = useRef<HTMLSpanElement>(null);
  const penRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const typewriter = new URLSearchParams(window.location.search).get("escritura") === "maquina";
    let current = 0;
    let timer = 0;
    let tween: gsap.core.Timeline | undefined;

    const linear = () => {
      const word = wordRef.current;
      const pen = penRef.current;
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
        .add(() => {
          current = (current + 1) % words.length;
          setIndex(current);
        })
        .to(state, { p: 1, duration: 0.7, ease: "power2.out", delay: 0.05, onUpdate: () => paint(state.p, "right") })
        .to(pen, { opacity: 0, duration: 0.2 });
    };

    const type = (length: number, deleting: boolean) => {
      const full = words[current].length;
      setTyped(length);
      if (!deleting && length >= full) timer = window.setTimeout(() => type(full, true), 1700);
      else if (deleting && length <= 0) {
        current = (current + 1) % words.length;
        setIndex(current);
        timer = window.setTimeout(() => type(0, false), 250);
      } else timer = window.setTimeout(() => type(length + (deleting ? -1 : 1), deleting), deleting ? 32 : 68);
    };

    timer = window.setTimeout(() => (typewriter ? type(words[0].length, true) : linear()), 2200);
    return () => {
      window.clearTimeout(timer);
      tween?.kill();
    };
  }, [words]);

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
    </p>
  );
}
