"use client";

import { useRef } from "react";
import { cn } from "@/lib/utils";

/**
 * Card wrapper with a soft radial highlight that follows the pointer.
 * Writes the pointer position to CSS variables (no React re-renders).
 */
export function Spotlight({
  children,
  className,
  color = "rgb(24 24 235 / 0.07)",
}: {
  children: React.ReactNode;
  className?: string;
  /** highlight color at the center of the glow */
  color?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el || e.pointerType === "touch") return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--spot-x", `${e.clientX - rect.left}px`);
    el.style.setProperty("--spot-y", `${e.clientY - rect.top}px`);
  };

  return (
    <div ref={ref} onPointerMove={onPointerMove} className={cn("group/spot relative isolate", className)}>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover/spot:opacity-100"
        style={{
          background: `radial-gradient(320px circle at var(--spot-x, 50%) var(--spot-y, 50%), ${color}, transparent 70%)`,
        }}
      />
      {children}
    </div>
  );
}
