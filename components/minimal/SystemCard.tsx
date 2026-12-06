"use client";

import { useId, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRightIcon, CaretDownIcon } from "@phosphor-icons/react";

import type { EngineeringSystem } from "@/constants/ENGINEERING";
import { cn } from "@/lib/utils";
import { Spotlight } from "./fx/Spotlight";

const MARK_STYLE: Record<string, string> = {
  Scout: "bg-exa-sky text-exa-paper",
  GoDraw: "bg-exa-ink text-exa-paper",
};

/**
 * One expandable case study. The toggle's hit area covers the whole card header
 * (name, domain, pitch) via a ::after overlay; the outbound link sits above it.
 */
export function SystemCard({
  system,
  defaultOpen,
  stack,
  diagram,
}: {
  system: Omit<EngineeringSystem, "stack">;
  defaultOpen: boolean;
  /** Server-rendered TechChips, so the brand icons stay out of the client bundle. */
  stack: React.ReactNode;
  /**
   * Optional architecture diagram (e.g. a <LazyFlow>) at the end of the details.
   * Kept `hidden` until the card is first opened, so a lazy diagram never sees
   * the viewport (and never loads) while its card is collapsed.
   */
  diagram?: React.ReactNode;
}) {
  const [open, setOpen] = useState(defaultOpen);
  const [opened, setOpened] = useState(defaultOpen);
  const reduce = useReducedMotion();
  const panelId = useId();

  return (
    <li>
      <Spotlight
        className={cn(
          "rounded-[4px] border bg-exa-paper transition-colors",
          open ? "border-exa-ink/25" : "border-exa-line hover:border-exa-ink/20"
        )}
      >
        <article className="flex gap-3 p-3 sm:p-4">
          <span
            aria-hidden
            className={cn(
              "mt-0.5 grid size-6 shrink-0 place-items-center rounded-[3px] font-mono text-[11px] font-semibold",
              MARK_STYLE[system.name] ?? "bg-exa-surface text-exa-ink"
            )}
          >
            {system.name.charAt(0)}
          </span>

          <div className="min-w-0 flex-1">
            <div className="relative">
              <div className="flex items-start justify-between gap-3">
                <h3 className="min-w-0">
                  <button
                    type="button"
                    aria-expanded={open}
                    aria-controls={panelId}
                    onClick={() => {
                      setOpen((v) => !v);
                      setOpened(true);
                    }}
                    className="group/btn flex cursor-pointer flex-wrap items-baseline gap-x-2 rounded-[2px] text-left after:absolute after:inset-0 after:content-['']"
                  >
                    <span className="text-[15.5px] font-medium leading-snug tracking-[-0.01em] text-exa-ink">
                      {system.name}
                    </span>
                    <span className="text-[12.5px] text-exa-muted">{system.role}</span>
                    <CaretDownIcon
                      weight="regular"
                      aria-hidden
                      className={cn(
                        "size-3.5 shrink-0 self-center text-exa-muted transition-[transform,color] duration-200 ease-smooth-out group-hover/btn:text-exa-ink motion-reduce:transition-none",
                        open && "rotate-180 text-exa-ink"
                      )}
                    />
                  </button>
                </h3>
                {system.href ? (
                  <a
                    href={system.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/out relative z-10 -m-1 shrink-0 rounded-[2px] p-1 text-exa-muted transition-colors hover:text-exa-sky"
                  >
                    <ArrowUpRightIcon
                      weight="light"
                      aria-hidden
                      className="size-4 transition-transform duration-200 ease-smooth-out group-hover/out:-translate-y-0.5 group-hover/out:translate-x-0.5 motion-reduce:transition-none"
                    />
                    <span className="sr-only">Visit {system.domain} (opens in a new tab)</span>
                  </a>
                ) : null}
              </div>

              <p className="mt-0.5 font-mono text-[11px] text-exa-sky">{system.domain}</p>
              <p className="mt-2 text-pretty text-[13.5px] leading-snug text-exa-ink/85">{system.pitch}</p>
            </div>

            <motion.div
              id={panelId}
              initial={false}
              animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
              transition={{ duration: reduce ? 0 : 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
              inert={!open}
            >
              <div className="mt-3 space-y-2 border-t border-dashed border-exa-line pt-3">
                <p className="exa-label">Problem</p>
                <p className="text-[13.5px] leading-relaxed text-exa-muted">{system.problem}</p>
                <p className="exa-label pt-1">What I built</p>
                <ul className="space-y-1">
                  {system.built.map((line) => (
                    <li key={line} className="flex gap-2.5 text-[13.5px] leading-relaxed text-exa-muted">
                      <span aria-hidden className="mt-[0.75em] h-px w-2 shrink-0 bg-exa-sky/70" />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
                {diagram ? (
                  <div hidden={!opened} className="pt-1">
                    <p className="exa-label pb-2 pt-1">Architecture</p>
                    {diagram}
                  </div>
                ) : null}
              </div>
            </motion.div>

            <ul aria-label="Stack" className="mt-3 flex flex-wrap gap-1">
              {stack}
            </ul>
          </div>
        </article>
      </Spotlight>
    </li>
  );
}
