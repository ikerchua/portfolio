"use client";

import { useEffect, useRef } from "react";

const CHARS = "0123456789ABCDEF<>/{}+×=··········";
const CELL = 22;
const RADIUS = 110;

/**
 * Background of letters, numbers and dots that take the accent colour where the pointer passes.
 * The quiet grid is rendered once to an offscreen canvas and only the "warm" cells are repainted,
 * and the animation loop stops as soon as the last one cools down: an idle page costs nothing.
 */
export function GlyphField() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const base = document.createElement("canvas");
    const baseCtx = base.getContext("2d")!;
    let cols = 0;
    let rows = 0;
    let width = 0;
    let height = 0;
    let glyphs: string[] = [];
    let accent = "";
    const heat = new Map<number, number>();
    let frame = 0;
    let visible = true;

    const pick = () => CHARS[Math.floor(Math.random() * CHARS.length)];

    const paintBase = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const styles = getComputedStyle(document.documentElement);
      accent = styles.getPropertyValue("--accent").trim();
      const font = `500 ${12 * dpr}px ${getComputedStyle(canvas).fontFamily}`;
      for (const c of [canvas, base]) {
        c.width = Math.round(width * dpr);
        c.height = Math.round(height * dpr);
      }
      baseCtx.font = ctx.font = font;
      baseCtx.textAlign = ctx.textAlign = "center";
      baseCtx.textBaseline = ctx.textBaseline = "middle";
      baseCtx.fillStyle = styles.getPropertyValue("--glyph").trim();
      glyphs.forEach((g, i) => baseCtx.fillText(g, ((i % cols) + 0.5) * CELL * dpr, (Math.floor(i / cols) + 0.5) * CELL * dpr));
      ctx.drawImage(base, 0, 0);
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width === width && rect.height === height) return;
      width = rect.width;
      height = rect.height;
      cols = Math.ceil(width / CELL);
      rows = Math.ceil(height / CELL);
      glyphs = Array.from({ length: cols * rows }, pick);
      heat.clear();
      paintBase();
    };

    const tick = () => {
      const dpr = canvas.width / (width || 1);
      const size = CELL * dpr;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(base, 0, 0);
      ctx.fillStyle = accent;
      heat.forEach((value, i) => {
        const x = (i % cols) * size;
        const y = Math.floor(i / cols) * size;
        ctx.clearRect(x, y, size, size);
        ctx.globalAlpha = Math.min(1, value);
        ctx.fillText(glyphs[i], x + size / 2, y + size / 2);
        ctx.globalAlpha = 1;
        const next = value - 0.018;
        if (next <= 0) {
          heat.delete(i);
          ctx.clearRect(x, y, size, size);
          ctx.drawImage(base, x, y, size, size, x, y, size, size);
        } else heat.set(i, next);
      });
      frame = heat.size && visible ? requestAnimationFrame(tick) : 0;
    };

    const warm = (event: PointerEvent) => {
      if (!visible) return;
      const rect = canvas.getBoundingClientRect();
      const px = event.clientX - rect.left;
      const py = event.clientY - rect.top;
      if (px < -RADIUS || py < -RADIUS || px > width + RADIUS || py > height + RADIUS) return;
      for (let r = Math.max(0, Math.floor((py - RADIUS) / CELL)); r <= Math.min(rows - 1, Math.floor((py + RADIUS) / CELL)); r++) {
        for (let c = Math.max(0, Math.floor((px - RADIUS) / CELL)); c <= Math.min(cols - 1, Math.floor((px + RADIUS) / CELL)); c++) {
          const strength = 1 - Math.hypot((c + 0.5) * CELL - px, (r + 0.5) * CELL - py) / RADIUS;
          if (strength <= 0) continue;
          const i = r * cols + c;
          if (!heat.has(i) && Math.random() < 0.25) glyphs[i] = pick();
          heat.set(i, Math.max(heat.get(i) ?? 0, strength * 1.25));
        }
      }
      if (!frame && heat.size) frame = requestAnimationFrame(tick);
    };

    resize();
    const resizer = new ResizeObserver(resize);
    resizer.observe(canvas);
    const themeWatcher = new MutationObserver(paintBase);
    themeWatcher.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    // The loop stops off screen; restart it on return so cells left warm still cool down.
    const viewWatcher = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !frame && heat.size) frame = requestAnimationFrame(tick);
    });
    viewWatcher.observe(canvas);
    window.addEventListener("pointermove", warm, { passive: true });
    window.addEventListener("pointerdown", warm, { passive: true });
    document.fonts?.ready.then(() => width && paintBase());

    return () => {
      cancelAnimationFrame(frame);
      resizer.disconnect();
      themeWatcher.disconnect();
      viewWatcher.disconnect();
      window.removeEventListener("pointermove", warm);
      window.removeEventListener("pointerdown", warm);
    };
  }, []);

  return <canvas ref={ref} className="glyph-field" aria-hidden="true" data-testid="glyph-field" />;
}
