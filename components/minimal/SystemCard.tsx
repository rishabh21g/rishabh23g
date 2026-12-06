"use client";

import { Fragment, useId, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRightIcon, CaretDownIcon } from "@phosphor-icons/react";

import type { EngineeringSystem } from "@/constants/ENGINEERING";
import { cn } from "@/lib/utils";
import { Spotlight } from "./fx/Spotlight";
import { TryzenDie } from "./TryzenDie";

const MARK_STYLE: Record<string, string> = {
  Scout: "bg-exa-sky text-exa-paper",
  GoDraw: "bg-exa-ink text-exa-paper",
};

/** Real product marks in public/logos (Tryzen uses its live die instead). Letter tile otherwise. */
const MARK_LOGO: Record<string, string> = {
  Scout: "/logos/enrich.png",
  GoDraw: "/logos/godraw.svg",
  Prospektor: "/logos/prospektor.svg",
  Extrakter: "/logos/extrakter.svg",
  Inboxkit: "/logos/tools/inboxkit.png",
};

/** Accordion timing from the "Motion tokens" comment in globals.css: 250ms on --ease-smooth-out. */
const EASE = [0.22, 1, 0.36, 1] as const;

export type SystemCardHeader = Pick<EngineeringSystem, "name" | "role" | "period" | "domain" | "href" | "pitch">;

export type SystemListItem = {
  system: SystemCardHeader;
  /** Server-rendered TechChips, so the brand icons stay out of the client bundle. */
  stack: React.ReactNode;
  /** Server-rendered case study. Always in the HTML (SEO), hidden and inert while closed. */
  details: React.ReactNode;
  /**
   * Optional architecture diagram (e.g. a <LazyFlow>) at the end of the details.
   * Kept `hidden` until the card is first opened, so a lazy diagram never sees
   * the viewport (and never loads) before then.
   */
  diagram?: React.ReactNode;
  /** Optional numbers strip, full width under both columns. */
  numbers?: React.ReactNode;
};

/**
 * The case-study grid. Collapsed cards sit two to a row with equal heights.
 * Opening one shows its details as a full-width row right after it; with
 * `grid-flow-dense` the card's right-hand neighbour still fills the row above,
 * so the details always land under the pair. One card is open at a time.
 */
export function SystemList({ items, label }: { items: SystemListItem[]; label: string }) {
  const [openName, setOpenName] = useState<string | null>(null);

  return (
    <ul aria-label={label} className="grid grid-cols-1 gap-2.5 md:grid-flow-row-dense md:grid-cols-2">
      {items.map((item) => (
        <SystemEntry
          key={item.system.name}
          item={item}
          open={openName === item.system.name}
          onToggle={() => setOpenName((cur) => (cur === item.system.name ? null : item.system.name))}
        />
      ))}
    </ul>
  );
}

function SystemEntry({ item, open, onToggle }: { item: SystemListItem; open: boolean; onToggle: () => void }) {
  const { system } = item;
  const reduce = useReducedMotion();
  const baseId = useId();
  const panelId = `${baseId}-panel`;
  const buttonId = `${baseId}-button`;
  const cardRef = useRef<HTMLLIElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  // `shown` keeps the row in the grid while it animates closed; `opened` latches the diagram on.
  const [shown, setShown] = useState(open);
  const [opened, setOpened] = useState(open);
  if (open && !shown) setShown(true);
  if (open && !opened) setOpened(true);

  /** After opening, bring the card and its details into view without hiding the card under the sticky tabs. */
  function reveal() {
    const card = cardRef.current;
    const panel = panelRef.current;
    if (!card || !panel) return;
    const behavior: ScrollBehavior = reduce ? "auto" : "smooth";
    const margin = parseFloat(getComputedStyle(card).scrollMarginTop) || 0;
    const top = card.getBoundingClientRect().top;
    const bottom = panel.getBoundingClientRect().bottom;
    if (top < margin || bottom - top > window.innerHeight - margin) {
      card.scrollIntoView({ block: "start", behavior });
    } else if (bottom > window.innerHeight) {
      panel.scrollIntoView({ block: "nearest", behavior });
    }
  }

  return (
    <Fragment>
      <li ref={cardRef} className="scroll-mt-20">
        <Spotlight
          className={cn(
            "h-full rounded-[4px] border bg-exa-paper transition-colors",
            open ? "border-exa-ink/25" : "border-exa-line hover:border-exa-ink/20"
          )}
        >
          <article className="tz-die-hover flex h-full gap-3 p-3 sm:p-4">
            {system.name === "Tryzen" ? (
              <span className="mt-0.5 grid size-6 shrink-0 place-items-center overflow-hidden rounded-[3px] border border-exa-line bg-white">
                <TryzenDie size={11} />
              </span>
            ) : MARK_LOGO[system.name] ? (
              <span className="mt-0.5 grid size-6 shrink-0 place-items-center overflow-hidden rounded-[3px] border border-exa-line bg-white">
                {/* eslint-disable-next-line @next/next/no-img-element -- tiny static mark, no optimisation needed */}
                <img src={MARK_LOGO[system.name]} alt="" width={24} height={24} className="size-full object-contain" />
              </span>
            ) : (
            <span
              aria-hidden
              className={cn(
                "mt-0.5 grid size-6 shrink-0 place-items-center rounded-[3px] font-mono text-[11px] font-semibold",
                MARK_STYLE[system.name] ?? "bg-exa-surface text-exa-ink"
              )}
            >
              {system.name.charAt(0)}
            </span>
            )}

            <div className="flex min-w-0 flex-1 flex-col">
              {/* The toggle's hit area covers this whole header via the button's ::after. */}
              <div className="group/head relative">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="min-w-0">
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={open}
                      aria-controls={panelId}
                      onClick={onToggle}
                      className="exa-cover flex cursor-pointer flex-wrap items-baseline gap-x-2 rounded-[2px] text-left after:absolute after:-inset-1 after:rounded-[3px] after:content-['']"
                    >
                      <span className="text-[15.5px] font-medium leading-snug tracking-[-0.01em] text-exa-ink">
                        {system.name}
                      </span>
                      <span className="text-[12.5px] text-exa-muted">{system.role}</span>
                    </button>
                  </h3>
                  <div className="pointer-events-none relative z-10 -my-1 flex shrink-0 items-center gap-0.5">
                    {system.href ? (
                      <a
                        href={system.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group/out pointer-events-auto rounded-[2px] p-1 text-exa-muted transition-colors hover:text-exa-sky"
                      >
                        <ArrowUpRightIcon
                          weight="light"
                          aria-hidden
                          className="size-4 transition-transform duration-200 ease-smooth-out group-hover/out:-translate-y-0.5 group-hover/out:translate-x-0.5 motion-reduce:transition-none"
                        />
                        <span className="sr-only">Visit {system.domain} (opens in a new tab)</span>
                      </a>
                    ) : null}
                    <CaretDownIcon
                      weight="regular"
                      aria-hidden
                      className={cn(
                        "m-1 size-3.5 text-exa-muted transition-[transform,color] duration-200 ease-smooth-out group-hover/head:text-exa-ink motion-reduce:transition-none",
                        open && "rotate-180 text-exa-ink"
                      )}
                    />
                  </div>
                </div>

                <p className="mt-0.5 flex flex-wrap gap-x-2 font-mono text-[11px]">
                  <span className="text-exa-sky">{system.domain}</span>
                  <span className="text-exa-muted">{system.period}</span>
                </p>
                {/* Two lines reserved so the stack starts on the same line in every card. */}
                <p className="mt-2 min-h-[2lh] text-pretty text-[13.5px] leading-snug text-exa-ink/85">{system.pitch}</p>
              </div>

              <ul aria-label="Stack" className="flex flex-wrap gap-1 pt-3">
                {item.stack}
              </ul>
            </div>
          </article>
        </Spotlight>
      </li>

      <li className="col-span-full min-w-0" hidden={!shown}>
        <motion.div
          ref={panelRef}
          id={panelId}
          role="region"
          aria-labelledby={buttonId}
          initial={false}
          animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
          transition={{ duration: reduce ? 0 : 0.25, ease: EASE }}
          onAnimationComplete={() => {
            if (open) reveal();
            else setShown(false);
          }}
          className="overflow-hidden"
          inert={!open}
        >
          <div className="min-w-0 rounded-[4px] border border-exa-ink/25 bg-exa-paper p-4 sm:p-5">
            {/* Same layout for every project: the write-up on the left, the architecture diagram on the right
                (stacked below it on narrow screens). The diagram is the only architecture description. */}
            <div className="grid min-w-0 gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,400px)] lg:gap-8">
              <div className="min-w-0">{item.details}</div>
              {item.diagram ? (
                <section hidden={!opened} className="flex min-w-0 flex-col gap-2.5 lg:self-start">
                  <h4 className="exa-label">Architecture</h4>
                  {item.diagram}
                </section>
              ) : null}
            </div>
            {item.numbers ? <div className="mt-6 border-t border-exa-line pt-5">{item.numbers}</div> : null}
          </div>
        </motion.div>
      </li>
    </Fragment>
  );
}
