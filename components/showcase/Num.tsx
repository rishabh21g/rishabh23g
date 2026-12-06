"use client";

import { useEffect, useRef, useState } from "react";
import NumberFlow, { useCanAnimate, type NumberFlowProps } from "@number-flow/react";
import { cn } from "@/lib/utils";
import { markPlayed, playedBefore } from "@/components/minimal/fx/once";

type Parsed = { value: number; prefix: string; suffix: string; label: string };

/**
 * "200+ active users" → 200, suffix "+", label "active users"
 * "3k weekly visits"  → 3, suffix "k"
 * "~2×"               → 2, prefix "~", suffix "×"
 * "1,234"             → 1234
 */
function parse(input: string): Parsed | null {
  const m = input.trim().match(/^([~≈<>]?)\s*(\d[\d,]*(?:\.\d+)?)\s*([kKmMbB]?)(\+?)(×|x|%)?\s*(.*)$/);
  if (!m) return null;
  const value = Number(m[2].replace(/,/g, ""));
  if (!Number.isFinite(value)) return null;
  const suffix = `${m[3]}${m[4]}${m[5] ?? ""}`;
  return { value, prefix: m[1], suffix, label: m[6] };
}

export type NumProps = {
  /** A number, or a metric string like "200+ active users" / "3k" / "~2×". */
  value: number | string;
  /** Shown before the number (added to any prefix parsed from `value`). */
  prefix?: string;
  /** Shown after the number (added to any suffix parsed from `value`). */
  suffix?: string;
  /** Intl number format, e.g. `{ notation: "compact" }`. Default: grouped integers. */
  format?: NumberFlowProps["format"];
  locales?: Intl.LocalesArgument;
  /** Where the count starts the first time it is seen. Default 0. */
  from?: number;
  className?: string;
  numberClassName?: string;
  labelClassName?: string;
  /** What screen readers hear instead of the figure, e.g. "about 2 times". */
  srText?: string;
  /**
   * Roll up only once per browser session under this key (components/minimal/fx/once):
   * later page loads in the session show the settled figure. Omit to roll on every mount.
   */
  onceKey?: string;
};

type Phase = "static" | "armed" | "run";

/**
 * An animated number. Rolls up from `from` the first time it scrolls into
 * view, then animates between values when `value` changes (live counters).
 *
 * - The server HTML (and no-JS, and reduced motion) shows the final figure.
 * - Reduced motion: no roll, values just change.
 * - Takes metric strings like "200+ active users": the trailing label is
 *   rendered in `labelClassName`. Pass `onceKey` to roll once per session.
 */
export function Num({
  value,
  prefix = "",
  suffix = "",
  format,
  locales = "en-US",
  from = 0,
  className,
  numberClassName,
  labelClassName,
  srText,
  onceKey,
}: NumProps) {
  const parsed = typeof value === "number" ? null : parse(value);
  const target = typeof value === "number" ? value : parsed?.value ?? null;
  const ref = useRef<HTMLSpanElement>(null);
  const canAnimate = useCanAnimate();
  const [phase, setPhase] = useState<Phase>("static");

  useEffect(() => {
    const el = ref.current;
    if (!el || !canAnimate || target === null) return;
    if (onceKey && playedBefore(onceKey)) return;
    let raf = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          // Show `from` for a frame, then roll to the value.
          setPhase((p) => (p === "static" ? "armed" : p));
          raf = requestAnimationFrame(() => {
            raf = requestAnimationFrame(() => setPhase("run"));
          });
          if (onceKey) markPlayed(onceKey);
          io.disconnect();
        } else {
          // Off screen: wait at `from` until it is seen.
          setPhase((p) => (p === "static" ? "armed" : p));
        }
      },
      { rootMargin: "0px 0px -40px 0px" },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
    // Only on mount / when animation becomes possible; later value changes animate in place.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [canAnimate]);

  if (target === null) return <span className={className}>{String(value)}</span>;

  const pre = `${parsed?.prefix ?? ""}${prefix}`;
  const post = `${parsed?.suffix ?? ""}${suffix}`;
  const label = parsed?.label ?? "";
  const shown = phase === "armed" ? from : target;
  const spoken =
    srText ?? `${pre}${target.toLocaleString(locales)}${post}${label ? ` ${label}` : ""}`;

  return (
    <span ref={ref} className={cn("inline-flex items-baseline gap-1.5", className)}>
      <span className="sr-only">{spoken}</span>
      <NumberFlow
        aria-hidden
        value={shown}
        prefix={pre || undefined}
        suffix={post || undefined}
        format={format}
        locales={locales}
        animated={phase === "run"}
        willChange
        className={cn("tabular-nums", numberClassName)}
      />
      {label ? (
        <span aria-hidden className={labelClassName}>
          {label}
        </span>
      ) : null}
    </span>
  );
}

export default Num;
