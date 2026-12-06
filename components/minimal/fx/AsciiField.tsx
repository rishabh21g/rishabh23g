"use client";

import { useEffect, useRef } from "react";

/** Sparse → dense; the first cell is blank so most of the sky stays empty. */
const RAMP = " .·:-=+*#";
const FPS = 12;
const FONT_PX = 12;
const LINE_PX = 15;

// --- value noise -----------------------------------------------------------

function hash(x: number, y: number, z: number): number {
  let h = (x * 374761393 + y * 668265263 + z * 2147483647) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967295;
}

const smooth = (t: number) => t * t * (3 - 2 * t);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/** Trilinear value noise in [0, 1]. */
function noise(x: number, y: number, z: number): number {
  const xi = Math.floor(x);
  const yi = Math.floor(y);
  const zi = Math.floor(z);
  const u = smooth(x - xi);
  const v = smooth(y - yi);
  const w = smooth(z - zi);
  const c = (dx: number, dy: number, dz: number) => hash(xi + dx, yi + dy, zi + dz);
  return lerp(
    lerp(lerp(c(0, 0, 0), c(1, 0, 0), u), lerp(c(0, 1, 0), c(1, 1, 0), u), v),
    lerp(lerp(c(0, 0, 1), c(1, 0, 1), u), lerp(c(0, 1, 1), c(1, 1, 1), u), v),
    w,
  );
}

/** Two octaves: broad cloud banks plus a little texture. */
const cloud = (x: number, y: number, z: number) => noise(x, y, z) * 0.7 + noise(x * 2.3, y * 2.3, z * 1.7) * 0.3;

/**
 * Faint drifting "cloud" field of ASCII glyphs behind the hero.
 *
 * Canvas, ~12 fps, devicePixelRatio-aware (capped at 2). Stops while scrolled
 * off-screen or the tab is hidden, and paints one still frame under reduced
 * motion. Strength comes from --exa-ascii-opacity (globals.css); the mask keeps
 * it on the edges and nearly gone behind the hero copy. Absolutely positioned
 * in a reserved layer, so it never shifts layout.
 */
export function AsciiField() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const family = getComputedStyle(canvas).fontFamily || "ui-monospace, monospace";
    let cols = 0;
    let rows = 0;
    let cellW = 7.2;
    let raf: number | null = null;
    let last = 0;
    let onScreen = true;
    const t0 = performance.now();

    const resize = () => {
      const { width, height } = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.font = `${FONT_PX}px ${family}`;
      ctx.textBaseline = "top";
      ctx.fillStyle = "#fff";
      cellW = ctx.measureText("M").width || 7.2;
      cols = Math.ceil(width / cellW);
      rows = Math.ceil(height / LINE_PX);
    };

    const draw = (time: number) => {
      const t = (time - t0) / 1000;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const drift = t * 0.35; // clouds slide slowly to the right
      const z = t * 0.06;
      const top = RAMP.length - 1;
      for (let r = 0; r < rows; r++) {
        const ny = r * 0.16;
        for (let c = 0; c < cols; c++) {
          const v = cloud(c * 0.07 - drift * 0.07, ny, z);
          const k = Math.min(1, Math.max(0, (v - 0.42) * 2.4));
          const i = Math.round(k * top);
          if (i === 0) continue;
          ctx.globalAlpha = 0.35 + 0.65 * k;
          ctx.fillText(RAMP[i], c * cellW, r * LINE_PX);
        }
      }
      ctx.globalAlpha = 1;
    };

    const loop = (time: number) => {
      raf = requestAnimationFrame(loop);
      if (time - last < 1000 / FPS) return;
      last = time;
      draw(time);
    };

    const stop = () => {
      if (raf !== null) cancelAnimationFrame(raf);
      raf = null;
    };
    const sync = () => {
      stop();
      if (reduce.matches) {
        draw(t0);
        return;
      }
      if (onScreen && !document.hidden) raf = requestAnimationFrame(loop);
    };

    resize();
    draw(performance.now());
    canvas.dataset.ready = "";

    const ro = new ResizeObserver(() => {
      resize();
      draw(reduce.matches ? t0 : performance.now());
    });
    ro.observe(canvas);
    const io = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      sync();
    });
    io.observe(canvas);
    document.addEventListener("visibilitychange", sync);
    reduce.addEventListener("change", sync);
    sync();

    return () => {
      stop();
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", sync);
      reduce.removeEventListener("change", sync);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden
      className="absolute inset-0 size-full font-mono opacity-0 transition-opacity duration-700 ease-smooth-out data-ready:opacity-(--exa-ascii-opacity) motion-reduce:transition-none [mask-image:radial-gradient(ellipse_48%_62%_at_50%_52%,rgb(0_0_0/0.12)_0%,rgb(0_0_0/0.3)_55%,#000_100%)]"
    />
  );
}
