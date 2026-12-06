"use client";

import { useEffect, useMemo, useRef, useState, type PointerEvent } from "react";
import { ArrowUpRightIcon } from "@phosphor-icons/react";
import { useGithub } from "@/hooks/useGithub";
import type { ContributionCalendar } from "@/types/github";
import { cn } from "@/lib/utils";
import { Num } from "./Num";

/** Share of --exa-sky mixed into --exa-surface for levels 0–4. */
const LEVEL_MIX = [0, 28, 52, 76, 100];
/** Weeks shown below the `sm` breakpoint (the rest are hidden, newest kept). */
const NARROW_WEEKS = 26;

const dayFormat = new Intl.DateTimeFormat("en-GB", {
  weekday: "short",
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

function levelColor(level: number) {
  return level === 0
    ? "var(--exa-surface)"
    : `color-mix(in oklab, var(--exa-sky) ${LEVEL_MIX[level]}%, var(--exa-surface))`;
}

/** GitHub's query here returns counts only, so levels are quartiles of the non-zero days. */
function levelsFor(calendar: ContributionCalendar) {
  const counts = calendar.weeks
    .flatMap((w) => w.contributionDays.map((d) => d.contributionCount))
    .filter((c) => c > 0)
    .sort((a, b) => a - b);
  const q = (p: number) => counts[Math.min(counts.length - 1, Math.floor(p * counts.length))] ?? 0;
  const cuts = [q(0.25), q(0.5), q(0.75)];
  return (count: number) => (count === 0 ? 0 : count <= cuts[0] ? 1 : count <= cuts[1] ? 2 : count <= cuts[2] ? 3 : 4);
}

function plural(n: number) {
  return `${n.toLocaleString("en-US")} contribution${n === 1 ? "" : "s"}`;
}

function Calendar({ username }: { username: string }) {
  const { calendar, loading, error } = useGithub(username);
  const [hover, setHover] = useState<{ date: string; count: number } | null>(null);

  const model = useMemo(() => {
    if (!calendar) return null;
    const level = levelsFor(calendar);
    const weeks = calendar.weeks.map((w) => {
      const byDay: ({ date: string; count: number; level: number } | null)[] = Array(7).fill(null);
      for (const d of w.contributionDays) {
        byDay[d.weekday] = { date: d.date, count: d.contributionCount, level: level(d.contributionCount) };
      }
      return { firstDay: w.firstDay, days: byDay };
    });
    // Label a week column with the month that starts in it.
    const labels = new Map<number, string>();
    for (const m of calendar.months) {
      const i = weeks.findIndex((w) => w.firstDay >= m.firstDay);
      // Skip the last two columns: the label would overflow the grid.
      if (i >= 0 && i < weeks.length - 2 && !labels.has(i)) labels.set(i, m.name);
    }
    return { weeks, labels, total: calendar.totalContributions };
  }, [calendar]);

  if (error) {
    return <p className="font-mono text-[12px] text-exa-muted">GitHub activity is unavailable right now.</p>;
  }

  const weeks = model?.weeks ?? Array.from({ length: 53 }, () => ({ firstDay: "", days: Array(7).fill(null) }));
  const firstNarrow = weeks.length - NARROW_WEEKS;

  const onPointerOver = (e: PointerEvent<HTMLDivElement>) => {
    const el = (e.target as HTMLElement).closest<HTMLElement>("[data-date]");
    if (el) setHover({ date: el.dataset.date!, count: Number(el.dataset.count) });
  };

  return (
    <div aria-busy={loading}>
      {/* month labels, one slot per week column */}
      <div aria-hidden className="mb-1.5 flex gap-[3px]">
        {weeks.map((_, i) => (
          <div key={i} className={cn("relative h-3 min-w-0 flex-1", i < firstNarrow && "hidden sm:block")}>
            {model?.labels.get(i) ? (
              <span className="absolute left-0 top-0 whitespace-nowrap font-mono text-[10px] leading-none text-exa-muted">
                {model.labels.get(i)}
              </span>
            ) : null}
          </div>
        ))}
      </div>

      <div
        role="img"
        aria-label={
          model ? `${plural(model.total)} on GitHub in the last year` : "Loading GitHub contributions"
        }
        className="flex gap-[3px]"
        onPointerOver={onPointerOver}
        onPointerLeave={() => setHover(null)}
      >
        {weeks.map((w, i) => (
          <div key={i} className={cn("flex min-w-0 flex-1 flex-col gap-[3px]", i < firstNarrow && "hidden sm:flex")}>
            {w.days.map((d, j) => (
              <span
                key={j}
                data-date={d?.date}
                data-count={d?.count}
                className={cn(
                  "aspect-square w-full rounded-[2px]",
                  d && "hover:outline hover:outline-1 hover:outline-offset-0 hover:outline-exa-ink",
                  !model && "bg-exa-surface",
                )}
                style={d ? { background: levelColor(d.level) } : model ? { background: "transparent" } : undefined}
              />
            ))}
          </div>
        ))}
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 font-mono text-[11px] text-exa-muted">
        <span aria-live="polite" className="min-h-[1lh]">
          {hover ? (
            <>
              <span className="text-exa-ink">{plural(hover.count)}</span> on{" "}
              {dayFormat.format(new Date(`${hover.date}T00:00:00Z`))}
            </>
          ) : model ? (
            <>
              <Num value={model.total} numberClassName="text-exa-ink" /> contributions in the last year
            </>
          ) : (
            "Loading contributions…"
          )}
        </span>
        <span aria-hidden className="flex items-center gap-1">
          less
          {LEVEL_MIX.map((_, l) => (
            <span key={l} className="size-2.5 rounded-[2px]" style={{ background: levelColor(l) }} />
          ))}
          more
        </span>
      </div>
    </div>
  );
}

/**
 * Last year of GitHub contributions as a hairline heatmap in the exa tokens.
 * Data: the existing /api/github route via hooks/useGithub (cached 24h in
 * localStorage). Fetches only once the block is on screen, so it costs
 * nothing in a hidden tab. Below 640px it shows the latest 26 weeks.
 * No chart library: ~370 spans and CSS.
 */
export function GithubActivity({
  username = "rishabh21g",
  showLink = true,
  className,
}: {
  username?: string;
  /** Show the "github.com/<user>" link under the grid. */
  showLink?: boolean;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setSeen(true);
          io.disconnect();
        }
      },
      { rootMargin: "200px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className={className}>
      {seen ? (
        <Calendar username={username} />
      ) : (
        <div aria-hidden className="flex gap-[3px] pt-[18px]">
          {Array.from({ length: 53 }, (_, i) => (
            <div
              key={i}
              className={cn("flex min-w-0 flex-1 flex-col gap-[3px]", i < 53 - NARROW_WEEKS && "hidden sm:flex")}
            >
              {Array.from({ length: 7 }, (_, j) => (
                <span key={j} className="aspect-square w-full rounded-[2px] bg-exa-surface" />
              ))}
            </div>
          ))}
        </div>
      )}
      {!seen ? <div aria-hidden className="mt-3 h-[17px]" /> : null}
      {showLink ? (
        <a
          href={`https://github.com/${username}`}
          target="_blank"
          rel="noopener noreferrer"
          className="exa-link mt-3 inline-flex items-center gap-1 font-mono text-[11px] text-exa-muted hover:text-exa-ink"
        >
          github.com/{username}
          <ArrowUpRightIcon weight="regular" aria-hidden className="size-3" />
        </a>
      ) : null}
    </div>
  );
}

export default GithubActivity;
