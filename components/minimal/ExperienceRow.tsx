"use client";

import { useId, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { CaretDownIcon } from "@phosphor-icons/react";

import { cn } from "@/lib/utils";
import { Marked } from "./Marked";

/** Plain, serializable slice of a ResumeExperience (no icon components). */
export type ExperienceRowData = {
  role: string;
  company: string;
  location: string;
  start: string;
  end: string;
  highlights: string[];
  links: { label: string; href: string }[];
};

function LiveDot() {
  return (
    <span className="relative flex size-2" aria-label="Current role" role="img">
      <span className="absolute inline-flex size-full rounded-full bg-exa-live opacity-70 motion-safe:animate-ping" />
      <span className="relative inline-flex size-2 rounded-full bg-exa-live ring-1 ring-[#2fbf3a]/40" />
    </span>
  );
}

/**
 * One role; the highlights expand on click/tap only (hover just nudges the chevron).
 * The toggle covers the whole row header via a ::after overlay; job links sit above it.
 */
export function ExperienceRow({ job, current }: { job: ExperienceRowData; current: boolean }) {
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();
  const panelId = useId();

  return (
    <li className="py-3">
      <div className="relative flex items-baseline justify-between gap-4">
        <div className="flex min-w-0 flex-wrap items-baseline gap-x-3 gap-y-1">
          <button
            type="button"
            aria-expanded={open}
            aria-controls={panelId}
            onClick={() => setOpen((v) => !v)}
            className="group flex cursor-pointer items-center gap-2 rounded-[2px] text-left text-[14.5px] leading-snug text-exa-ink after:absolute after:-inset-y-1 after:inset-x-0 after:content-['']"
          >
            {current ? <LiveDot /> : null}
            <span>
              <span className="font-medium">{job.role}</span>
              <span className="text-exa-muted"> at </span>
              <span>{job.company}</span>
            </span>
            <CaretDownIcon
              weight="regular"
              aria-hidden
              className={cn(
                "size-3.5 shrink-0 text-exa-muted transition-[transform,color] duration-200 ease-smooth-out group-hover:translate-y-px group-hover:text-exa-ink motion-reduce:transition-none",
                open && "rotate-180 text-exa-ink"
              )}
            />
          </button>
          <span className="flex items-baseline gap-x-2 text-[12.5px] text-exa-muted">
            <span>{job.location}</span>
            {job.links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                className="exa-link relative z-10 font-mono text-[11px] text-exa-sky"
              >
                {l.label}
              </a>
            ))}
          </span>
        </div>
        <p className="shrink-0 text-right font-mono text-[11px] leading-snug text-exa-muted tabular-nums">
          {job.start}
          <span aria-hidden> – </span>
          <span className="sr-only"> to </span>
          {job.end}
        </p>
      </div>

      <motion.div
        id={panelId}
        initial={false}
        animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
        transition={{ duration: reduce ? 0 : 0.25, ease: [0.22, 1, 0.36, 1] }}
        className="overflow-hidden"
        inert={!open}
      >
        <ul className="max-w-[720px] space-y-1 pt-2.5">
          {job.highlights.map((h) => (
            <li key={h} className="flex gap-2.5 text-[13.5px] leading-relaxed text-exa-muted">
              <span aria-hidden className="mt-[0.75em] h-px w-2 shrink-0 bg-exa-muted/60" />
              <span>
                <Marked text={h} />
              </span>
            </li>
          ))}
        </ul>
      </motion.div>
    </li>
  );
}
