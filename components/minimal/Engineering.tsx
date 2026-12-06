import { ArrowUpRightIcon } from "@phosphor-icons/react/dist/ssr";

import {
  ENGINEERING_PRINCIPLES,
  ENGINEERING_STATS,
  ENGINEERING_STATS_CAPTION,
  ENGINEERING_SYSTEMS,
  type EngineeringStat,
  type EngineeringSystem,
} from "@/constants/ENGINEERING";
import type { DiagramId } from "@/constants/DIAGRAMS";
import { cn } from "@/lib/utils";
import { LazyFlow } from "@/components/showcase/LazyFlow";
import { Section } from "./Section";
import { SubLabel } from "./SubLabel";
import { SystemList } from "./SystemCard";
import { TechChip } from "./TechChip";
import { Num } from "@/components/showcase/Num";

/** Systems with an architecture diagram in constants/DIAGRAMS.ts, shown when the card is opened. */
const DIAGRAM_FOR: Partial<Record<string, DiagramId>> = { Scout: "scout", Tryzen: "tryzen" };

/** "~" + "2" + "×" → "about 2×", "100" + " req/s" → "100 req/s". */
function statSrText(s: EngineeringStat): string {
  const prefix = s.prefix === "~" ? "about " : (s.prefix ?? "");
  return `${prefix}${s.value}${s.suffix ?? ""}`;
}

/** Scout's numbers as one compact row. */
function StatsStrip() {
  return (
    <figure>
      <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-[4px] border border-exa-line bg-exa-line sm:grid-cols-4">
        {ENGINEERING_STATS.map((s) => (
          <div key={s.label} className="flex flex-col gap-1.5 bg-exa-paper px-3 py-2.5 sm:px-4 sm:py-3">
            <dt className="order-2 text-[12px] leading-snug text-exa-muted">{s.label}</dt>
            <dd className="exa-serif order-1 flex items-baseline text-[30px] leading-none text-exa-ink">
              {s.prefix ? <span aria-hidden className="text-exa-muted">{s.prefix}</span> : null}
              {/* The visual prefix/suffix are aria-hidden; screen readers get one phrase, e.g. "about 2×". */}
              <Num value={s.value} srText={statSrText(s)} onceKey={`count:${s.value}`} />
              {s.suffix ? (
                <span
                  aria-hidden
                  className={cn(s.suffix.startsWith(" ") ? "ml-1 font-mono text-[11px] text-exa-sky" : "text-exa-muted")}
                >
                  {s.suffix.trim()}
                </span>
              ) : null}
            </dd>
          </div>
        ))}
      </dl>
      <figcaption className="mt-2 text-[12.5px] leading-relaxed text-exa-muted">{ENGINEERING_STATS_CAPTION}</figcaption>
    </figure>
  );
}

/** Mono heading for one block of a case study. */
function DetailHeading({ children }: { children: React.ReactNode }) {
  return <h4 className="exa-label">{children}</h4>;
}

/** One block: heading, then content, with the same rhythm everywhere. */
function DetailBlock({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="flex min-w-0 flex-col gap-2.5">
      <DetailHeading>{title}</DetailHeading>
      {children}
    </section>
  );
}

const ITEM = "flex gap-2.5 text-[13.5px] leading-relaxed text-exa-muted";
const TICK = <span aria-hidden className="mt-[0.75em] h-px w-2 shrink-0 bg-exa-sky/70" />;

/** The expanded case study. Server-rendered, shown by SystemCard when its card opens. */
function SystemDetails({ system }: { system: EngineeringSystem }) {
  // Name, role, dates and the live link are already in the card header above, so only the source link is new here.
  const links = [system.repo ? { label: "Source", href: system.repo, sr: "Source code" } : null].filter(
    (l): l is { label: string; href: string; sr: string } => l !== null,
  );
  const hasPair = system.architecture.length > 0 || system.decisions.length > 0;
  const hasLower = system.hardProblems.length > 0 || system.timeline.length > 0;

  return (
    <div className="flex min-w-0 flex-col gap-6">
      <header className="flex flex-col gap-2 border-b border-exa-line pb-4">
        <p className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <span className="exa-label">The problem</span>
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group/dl inline-flex items-center gap-0.5 rounded-[2px] text-exa-sky transition-colors hover:text-exa-ink"
            >
              <span className="sr-only">{l.sr}: </span>
              {l.label}
              <ArrowUpRightIcon
                weight="light"
                aria-hidden
                className="size-3 transition-transform duration-200 ease-smooth-out group-hover/dl:-translate-y-px group-hover/dl:translate-x-px motion-reduce:transition-none"
              />
            </a>
          ))}
        </p>
        <p className="max-w-[68ch] text-pretty text-[14px] leading-relaxed text-exa-ink/85">{system.problem}</p>
      </header>

      {system.results.length > 0 ? (
        <DetailBlock title="Results">
          <ul className="flex flex-wrap gap-1.5">
            {system.results.map((r) => (
              <li
                key={r.label}
                className="inline-flex items-baseline gap-1.5 rounded-[2px] border border-exa-line bg-exa-surface/60 px-2 py-1 text-[12px] leading-snug"
              >
                <span className="font-mono text-exa-ink">{r.value}</span>
                <span className="text-exa-muted">{r.label}</span>
              </li>
            ))}
          </ul>
        </DetailBlock>
      ) : null}

      {hasPair ? (
        <div className="grid items-start gap-6 lg:grid-cols-2 lg:gap-x-8">
          {system.architecture.length > 0 ? (
            <DetailBlock title="Architecture">
              <ul className="flex flex-col gap-2">
                {system.architecture.map((line) => (
                  <li key={line} className={ITEM}>
                    {TICK}
                    <span className="min-w-0">{line}</span>
                  </li>
                ))}
              </ul>
            </DetailBlock>
          ) : null}
          {system.decisions.length > 0 ? (
            <DetailBlock title="Key decisions">
              <ul className="flex flex-col gap-2">
                {system.decisions.map((d) => (
                  <li key={d.decision} className={ITEM}>
                    {TICK}
                    <span className="min-w-0">
                      <span className="font-medium text-exa-ink">{d.decision}</span> {d.why}
                    </span>
                  </li>
                ))}
              </ul>
            </DetailBlock>
          ) : null}
        </div>
      ) : null}

      {hasLower ? (
        <div className="grid items-start gap-6 lg:grid-cols-2 lg:gap-x-8">
          {system.hardProblems.length > 0 ? (
            <DetailBlock title="Hard problems">
              <ul className="flex flex-col gap-3">
                {system.hardProblems.map((p) => (
                  <li key={p.problem} className="flex flex-col gap-1 border-l border-exa-line pl-3 text-[13.5px] leading-relaxed">
                    <span className="text-exa-ink">{p.problem}</span>
                    <span className="text-exa-muted">{p.solution}</span>
                  </li>
                ))}
              </ul>
            </DetailBlock>
          ) : null}
          {system.timeline.length > 0 ? (
            <DetailBlock title="Timeline">
              <ol className="flex flex-col gap-2">
                {system.timeline.map((m) => (
                  <li key={m.date + m.label} className="grid grid-cols-[6.75rem_minmax(0,1fr)] items-baseline gap-3">
                    <span className="font-mono text-[11px] tabular-nums text-exa-muted">{m.date}</span>
                    <span className="text-[13.5px] leading-relaxed text-exa-ink/85">{m.label}</span>
                  </li>
                ))}
              </ol>
            </DetailBlock>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}

export function Engineering() {
  return (
    <Section
      title="Crawlers, search indexes and the infra under them"
      intro="Backend and infrastructure in Go, Python and TypeScript: crawlers, search, queues and the services around them."
    >
      <StatsStrip />

      <SystemList
        label="Systems I've built"
        items={ENGINEERING_SYSTEMS.map((system) => {
          const diagram = DIAGRAM_FOR[system.name];
          return {
            system: {
              name: system.name,
              role: system.role,
              period: system.period,
              domain: system.domain,
              href: system.href,
              pitch: system.pitch,
            },
            details: <SystemDetails system={system} />,
            diagram: diagram ? <LazyFlow id={diagram} /> : undefined,
            stack: system.stack.map((t) => (
              <li key={t}>
                <TechChip name={t} />
              </li>
            )),
          };
        })}
      />

      <div>
        <SubLabel>How I work</SubLabel>
        <dl className="grid gap-x-6 border-t border-exa-line sm:grid-cols-2">
          {ENGINEERING_PRINCIPLES.map((p) => (
            <div key={p.title} className="flex flex-wrap items-baseline gap-x-2 border-b border-exa-line py-2.5">
              <dt className="text-[13.5px] font-medium leading-snug text-exa-ink">{p.title}</dt>
              <dd className="text-[13px] leading-snug text-exa-muted">{p.detail}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  );
}
