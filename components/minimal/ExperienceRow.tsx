"use client";

import { useId, useState, type ReactNode } from "react";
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
  summary?: string;
  highlights: string[];
  metrics: string[];
  projects: { name: string; description: string }[];
  links: { label: string; href: string }[];
};

/** "100 req/s in production" → figure "100", label "req/s in production". Static: no count-up inside an accordion. */
function Metric({ text }: { text: string }) {
  const m = /^([~≈]?\d[\d,.]*\+?)\s+(.*)$/.exec(text);
  if (!m) return <span className="text-exa-muted">{text}</span>;
  return (
    <>
      <span className="font-mono font-semibold tabular-nums text-exa-ink">{m[1]}</span>{" "}
      <span className="text-exa-muted">{m[2]}</span>
    </>
  );
}

function LiveDot() {
  return (
    <span className="relative flex size-2" aria-label="Current role" role="img">
      <span className="absolute inline-flex size-full rounded-full bg-exa-live opacity-70 motion-safe:animate-ping" />
      <span className="relative inline-flex size-2 rounded-full bg-exa-live ring-1 ring-[#2fbf3a]/40" />
    </span>
  );
}

/**
 * One role; the details expand on click/tap only (hover just nudges the chevron).
 * The toggle covers the whole row header via a ::after overlay; job links sit above it.
 * Expanded: summary, numbers, highlights, projects, then `stack` (TechChips rendered
 * by the server component and passed in as a slot). Every block but highlights is optional.
 */
export function ExperienceRow({
  job,
  current,
  stack,
}: {
  job: ExperienceRowData;
  current: boolean;
  stack?: ReactNode;
}) {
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
        <div className="max-w-[720px] pt-2.5 pb-1">
          {job.summary ? (
            <p className="text-pretty text-[14px] leading-relaxed text-exa-ink/85">{job.summary}</p>
          ) : null}

          {job.metrics.length ? (
            <ul
              aria-label="Numbers"
              className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 border-y border-exa-line py-2.5"
            >
              {job.metrics.map((m) => (
                <li key={m} className="text-[12.5px] leading-snug">
                  <Metric text={m} />
                </li>
              ))}
            </ul>
          ) : null}

          <ul className={cn("space-y-1", (job.summary || job.metrics.length > 0) && "mt-3")}>
            {job.highlights.map((h) => (
              <li key={h} className="flex gap-2.5 text-[13.5px] leading-relaxed text-exa-muted">
                <span aria-hidden className="mt-[0.75em] h-px w-2 shrink-0 bg-exa-muted/60" />
                <span>
                  <Marked text={h} />
                </span>
              </li>
            ))}
          </ul>

          {job.projects.length ? (
            <div className="mt-4">
              <p className="exa-label mb-2">Projects</p>
              <ul className="divide-y divide-exa-line border-y border-exa-line">
                {job.projects.map((p) => (
                  <li key={p.name} className="grid gap-x-4 gap-y-0.5 py-2 sm:grid-cols-[132px_1fr]">
                    <span className="text-[13px] leading-relaxed text-exa-ink">{p.name}</span>
                    <span className="text-[13px] leading-relaxed text-exa-muted">{p.description}</span>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          {stack ? (
            <div className="mt-4">
              <p className="exa-label mb-2">Stack</p>
              {stack}
            </div>
          ) : null}
        </div>
      </motion.div>
    </li>
  );
}
