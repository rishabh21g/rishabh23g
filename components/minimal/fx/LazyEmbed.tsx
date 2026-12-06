"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

import { cn } from "@/lib/utils";
import { AsciiLoader } from "./AsciiLoader";

const HEIGHTS = { linkedin: 560, x: 520 } as const;
const PROVIDER_NAME = { linkedin: "LinkedIn", x: "X" } as const;

/**
 * Click-to-load embed for a LinkedIn or X post. Nothing from the third party
 * (iframe, scripts, cookies) is requested until the reader asks for it, so the
 * home page stays light however many posts are listed. Once opened, a skeleton
 * (with an ASCII loader) holds the fixed height until the iframe reports `load`.
 * Under reduced motion the panel opens and closes without animating.
 */
export function LazyEmbed({
  src,
  title,
  provider,
  height = HEIGHTS[provider],
  className,
}: {
  src: string;
  title: string;
  provider: "linkedin" | "x";
  height?: number;
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const panelId = useId();
  const reduce = useReducedMotion();

  return (
    <div className={cn("relative z-10", className)}>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={open ? panelId : undefined}
        onClick={() => setOpen((v) => !v)}
        className="exa-label inline-flex items-center gap-1.5 rounded-[2px] border border-exa-line bg-exa-paper px-2 py-1.5 text-exa-ink transition-colors hover:border-exa-sky/50 hover:text-exa-sky"
      >
        <span
          aria-hidden
          className={cn(
            "inline-block transition-transform duration-200 ease-smooth-out motion-reduce:transition-none",
            open && "rotate-45",
          )}
        >
          +
        </span>
        {open ? "Hide post" : `Show post from ${PROVIDER_NAME[provider]}`}
      </button>

      <AnimatePresence initial={false}>
        {open ? (
          <motion.div
            id={panelId}
            key="embed"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: height + 12, opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div
              className="relative mt-3 max-w-[504px] overflow-hidden rounded-[2px] border border-exa-line bg-exa-paper"
              style={{ height }}
            >
              {!loaded ? <EmbedSkeleton provider={PROVIDER_NAME[provider]} /> : null}
              <iframe
                src={src}
                title={`${title} (${PROVIDER_NAME[provider]} post)`}
                loading="lazy"
                height={height}
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
                onLoad={() => setLoaded(true)}
                className={cn(
                  "absolute inset-0 h-full w-full border-0 transition-opacity duration-300 motion-reduce:transition-none",
                  loaded ? "opacity-100" : "opacity-0",
                )}
              />
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

function EmbedSkeleton({ provider }: { provider: string }) {
  return (
    <div className="absolute inset-0 p-4">
      <AsciiLoader label={`loading post from ${provider}`} className="absolute right-4 top-4" />
      <div aria-hidden className="motion-safe:animate-pulse">
        <div className="flex items-center gap-3">
          <div className="size-10 rounded-full bg-exa-surface" />
          <div className="flex-1 space-y-2">
            <div className="h-2.5 w-1/3 rounded-[2px] bg-exa-surface" />
            <div className="h-2 w-1/4 rounded-[2px] bg-exa-surface" />
          </div>
        </div>
        <div className="mt-5 space-y-2.5">
          <div className="h-2.5 w-full rounded-[2px] bg-exa-surface" />
          <div className="h-2.5 w-11/12 rounded-[2px] bg-exa-surface" />
          <div className="h-2.5 w-4/5 rounded-[2px] bg-exa-surface" />
          <div className="h-2.5 w-2/3 rounded-[2px] bg-exa-surface" />
        </div>
        <div className="mt-6 h-48 rounded-[2px] bg-exa-surface" />
      </div>
    </div>
  );
}
