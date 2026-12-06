"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

const FRAMES = {
  /** braille spinner */
  dots: ["⠋", "⠙", "⠹", "⠸", "⠼", "⠴", "⠦", "⠧", "⠇", "⠏"],
  /** a block walking along a three-cell track */
  bar: ["[■□□]", "[□■□]", "[□□■]", "[□■□]"],
} as const;

const INTERVAL = { dots: 80, bar: 160 } as const;

/**
 * Small mono ASCII loader: a spinner glyph plus an optional label, e.g.
 * `⠹ loading post`. Frames are written straight to the DOM (no re-renders);
 * it holds a single still frame under reduced motion and while the tab is hidden.
 * Shared by LazyEmbed's skeleton and the showcase diagrams' loading state.
 */
export function AsciiLoader({
  label,
  variant = "dots",
  className,
}: {
  label?: string;
  variant?: keyof typeof FRAMES;
  className?: string;
}) {
  const glyph = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = glyph.current;
    if (!el) return;
    const frames = FRAMES[variant];
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let i = 0;
    let id: number | null = null;

    const stop = () => {
      if (id !== null) window.clearInterval(id);
      id = null;
    };
    const start = () => {
      stop();
      if (reduce.matches || document.hidden) return;
      id = window.setInterval(() => {
        i = (i + 1) % frames.length;
        el.textContent = frames[i];
      }, INTERVAL[variant]);
    };

    start();
    reduce.addEventListener("change", start);
    document.addEventListener("visibilitychange", start);
    return () => {
      stop();
      reduce.removeEventListener("change", start);
      document.removeEventListener("visibilitychange", start);
    };
  }, [variant]);

  return (
    <span role="status" className={cn("inline-flex items-center gap-2 font-mono text-[11px] text-exa-muted", className)}>
      <span ref={glyph} aria-hidden className="inline-block text-exa-sky tabular-nums">
        {FRAMES[variant][0]}
      </span>
      {label ? <span>{label}</span> : <span className="sr-only">Loading</span>}
    </span>
  );
}
