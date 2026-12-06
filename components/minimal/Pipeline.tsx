"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { useInView, useReducedMotion } from "framer-motion";

import { cn } from "@/lib/utils";
import { markPlayed, noopSubscribe, playedBefore } from "./fx/once";

type StepState = "done" | "active" | "upcoming";

/**
 * Default steps: the cold email pipeline. Kept here rather than in constants/GTM
 * so posts that use <Pipeline> don't pull GTM.ts (and its icons) into their bundle.
 */
const PIPELINE_STEPS = [
  "Market Research",
  "ICP",
  "Lead Discovery",
  "Enrichment",
  "Domain Setup",
  "Deliverability",
  "Personalization",
  "Campaigns",
  "Optimization",
];

const STEP_MS = 260;
const COLS = 3;

/**
 * Cold email pipeline as a grid of mono chips (3 per row on sm+, 2 on phones).
 * The first time it comes into view in a session the chips light up one by one
 * (active = orange, done = ink), then all settle lit. Connectors sit in the
 * column gap and are left out at row ends, so no arrow points at nothing.
 * Self-contained so MDX posts can import it as well.
 */
export function Pipeline({
  steps = PIPELINE_STEPS,
  label = "Pipeline",
  className,
}: {
  steps?: string[];
  /** Accessible name for the list, e.g. "Cold email pipeline". */
  label?: string;
  className?: string;
}) {
  const ref = useRef<HTMLOListElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const reduce = useReducedMotion();
  const total = steps.length;
  const key = `pipeline:${steps.join("|")}`;
  // false on the server and during hydration; true if it already ran this session.
  const played = useSyncExternalStore(noopSubscribe, () => playedBefore(key), () => false);
  const [tick, setTick] = useState(-1);

  useEffect(() => {
    if (!inView || reduce || played) return;
    markPlayed(key);
    let i = -1;
    const id = window.setInterval(() => {
      i += 1;
      setTick(i);
      if (i >= total) window.clearInterval(id);
    }, STEP_MS);
    return () => window.clearInterval(id);
  }, [inView, reduce, played, total, key]);

  // Reduced motion or already played: every step lit, no sequence.
  const progress = reduce || played ? total : tick;
  const stateOf = (i: number): StepState =>
    i < progress ? "done" : i === progress ? "active" : "upcoming";

  return (
    <ol
      ref={ref}
      aria-label={label}
      className={cn("grid [grid-template-columns:repeat(2,minmax(0,1fr))] gap-x-6 gap-y-2.5 font-mono sm:[grid-template-columns:repeat(3,minmax(0,1fr))]", className)}
    >
      {steps.map((step, i) => {
        const state = stateOf(i);
        const connector = i < total - 1 && (i + 1) % COLS !== 0;
        return (
          <li key={step} className="relative flex min-w-0">
            <span
              className={cn(
                "inline-flex min-w-0 flex-1 items-center gap-2 rounded-[2px] border px-2.5 py-1.5 text-[11px] uppercase leading-none tracking-[0.06em] whitespace-nowrap transition-colors duration-200",
                state === "done" && "border-exa-ink/70 bg-exa-paper text-exa-ink",
                state === "active" && "border-exa-fire bg-exa-fire/5 text-exa-ink",
                state === "upcoming" && "border-exa-line bg-exa-paper text-exa-muted"
              )}
            >
              <span aria-hidden className="relative flex size-1.5 shrink-0">
                {state === "active" ? (
                  <span className="absolute inline-flex size-full rounded-full bg-exa-fire opacity-60 motion-safe:animate-ping" />
                ) : null}
                <span
                  className={cn(
                    "relative inline-flex size-1.5 rounded-full transition-colors duration-200",
                    state === "done" && "bg-exa-ink",
                    state === "active" && "bg-exa-fire",
                    state === "upcoming" && "bg-exa-line"
                  )}
                />
              </span>
              <span className="tabular-nums text-exa-muted/80">{String(i + 1).padStart(2, "0")}</span>
              <span className="truncate">{step}</span>
            </span>
            {connector ? (
              <span
                aria-hidden
                className="absolute left-full top-1/2 hidden w-6 -translate-y-1/2 items-center justify-center sm:flex"
              >
                <span
                  className={cn(
                    "h-px w-3 transition-colors duration-200",
                    state === "done" ? "bg-exa-ink/70" : "bg-exa-line"
                  )}
                />
                <svg
                  viewBox="0 0 6 8"
                  className={cn(
                    "h-2 w-1.5 transition-colors duration-200",
                    state === "done" ? "text-exa-ink/70" : "text-exa-line"
                  )}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1"
                >
                  <path d="M1 1l3.5 3L1 7" />
                </svg>
              </span>
            ) : null}
          </li>
        );
      })}
    </ol>
  );
}
