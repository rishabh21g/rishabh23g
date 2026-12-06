"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/<>_-+*#=:";

type Trigger = "hover" | "focus";

/**
 * Mono text that decodes through ASCII glyphs, settling left to right.
 *
 * - `on`: what starts it. "hover" is pointer-only (`pointerenter` from a mouse
 *   or pen, never touch); "focus" is `focusin`. Picked up from the closest
 *   ancestor marked `data-scramble` (so a whole card can trigger it), falling
 *   back to the text itself.
 * - `replayKey`: when this changes to a non-null value after mount, it plays
 *   once (e.g. a tab label decoding as the tab becomes active).
 *
 * Off entirely under reduced motion.
 */
export function Scramble({
  text,
  className,
  duration = 420,
  on = ["hover", "focus"],
  replayKey = null,
}: {
  text: string;
  className?: string;
  /** total settle time in ms */
  duration?: number;
  on?: Trigger[];
  replayKey?: string | number | null;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const frame = useRef<number | null>(null);
  const runRef = useRef<() => void>(() => {});
  const lastKey = useRef(replayKey);
  const [display, setDisplay] = useState(text);
  const reduced = useReducedMotion();
  const hover = on.includes("hover");
  const focus = on.includes("focus");

  useEffect(() => {
    const el = ref.current;
    if (!el || reduced) return;
    const trigger = (el.closest("[data-scramble]") as HTMLElement | null) ?? el;

    const run = () => {
      if (frame.current !== null) cancelAnimationFrame(frame.current);
      const start = performance.now();
      const tick = (now: number) => {
        const progress = Math.min((now - start) / duration, 1);
        const settled = Math.floor(progress * text.length);
        let next = text.slice(0, settled);
        for (let i = settled; i < text.length; i++) {
          const ch = text[i];
          next += ch === " " || ch === "." || ch === "/" ? ch : GLYPHS[(Math.random() * GLYPHS.length) | 0];
        }
        setDisplay(next);
        frame.current = progress < 1 ? requestAnimationFrame(tick) : null;
      };
      frame.current = requestAnimationFrame(tick);
    };
    runRef.current = run;

    const onPointer = (e: PointerEvent) => {
      if (e.pointerType !== "touch") run();
    };
    if (hover) trigger.addEventListener("pointerenter", onPointer);
    if (focus) trigger.addEventListener("focusin", run);
    return () => {
      trigger.removeEventListener("pointerenter", onPointer);
      trigger.removeEventListener("focusin", run);
      if (frame.current !== null) cancelAnimationFrame(frame.current);
      frame.current = null;
      runRef.current = () => {};
    };
  }, [text, duration, reduced, hover, focus]);

  useEffect(() => {
    if (replayKey === lastKey.current) return;
    lastKey.current = replayKey;
    if (replayKey !== null) runRef.current();
  }, [replayKey]);

  return (
    <span ref={ref} className={cn("font-mono", className)}>
      <span className="sr-only">{text}</span>
      <span aria-hidden>{reduced ? text : display}</span>
    </span>
  );
}
