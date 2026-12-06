import { ArrowUpRightIcon } from "@phosphor-icons/react/dist/ssr";

import {
  ENGINEERING_PRINCIPLES,
  ENGINEERING_SYSTEMS,
  type EngineeringSystem,
} from "@/constants/ENGINEERING";
import type { DiagramId } from "@/constants/DIAGRAMS";
import { LazyFlow } from "@/components/showcase/LazyFlow";
import { Marquee } from "@/components/ui/marquee";
import { Section } from "./Section";
import { SubLabel } from "./SubLabel";
import { SystemList } from "./SystemCard";
import { TechChip } from "./TechChip";

/** Systems with an architecture diagram in constants/DIAGRAMS.ts, shown when the card is opened. */
const DIAGRAM_FOR: Partial<Record<string, DiagramId>> = {
  Scout: "scout",
  GoDraw: "godraw",
  Tryzen: "tryzen",
  Prospektor: "prospektor",
  Extrakter: "extrakter",
  Inboxkit: "inboxkit",
};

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

/** One number: the value on top, what it measures below. */
const STAT =
  "flex shrink-0 flex-col gap-0.5 whitespace-nowrap rounded-[3px] border border-exa-line bg-exa-surface/60 px-3 py-2 leading-snug";

/** The expanded case study. Server-rendered, shown by SystemCard when its card opens. */
function SystemDetails({ system }: { system: EngineeringSystem }) {
  // Name, role, dates and the live link are already in the card header above, so only the source link is new here.
  const links = [system.repo ? { label: "Source", href: system.repo, sr: "Source code" } : null].filter(
    (l): l is { label: string; href: string; sr: string } => l !== null,
  );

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

      {system.features && system.features.length > 0 ? (
        <DetailBlock title="What it does">
          <ul className="grid gap-px overflow-hidden rounded-[3px] border border-exa-line bg-exa-line sm:grid-cols-2">
            {system.features.map((f) => (
              <li key={f.name} className="flex min-w-0 flex-col gap-1 bg-exa-paper p-3">
                <span className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                  <span className="text-[13.5px] font-medium leading-snug text-exa-ink">{f.name}</span>
                  {f.route ? <span className="font-mono text-[10.5px] text-exa-sky">{f.route}</span> : null}
                </span>
                <span className="text-[12.5px] leading-relaxed text-exa-muted">{f.detail}</span>
              </li>
            ))}
          </ul>
        </DetailBlock>
      ) : null}


    </div>
  );
}

/** The numbers as one marquee strip, full width along the bottom of the open panel. */
function SystemNumbers({ system }: { system: EngineeringSystem }) {
  return (
    <DetailBlock title="Numbers">
      {/* One plain list for screen readers (and, with reduced motion, the visible one). */}
      <ul className="sr-only motion-reduce:not-sr-only motion-reduce:flex motion-reduce:flex-wrap motion-reduce:gap-1.5">
        {system.results.map((r) => (
          <li key={r.label} className={STAT}>
            <span className="font-mono text-[13px] text-exa-ink">{r.value}</span>
            <span className="text-[11.5px] text-exa-muted">{r.label}</span>
          </li>
        ))}
      </ul>
      <Marquee
        aria-hidden
        pauseOnHover
        repeat={3}
        className="-mx-1 p-1 [--duration:45s] [--gap:0.375rem] [mask-image:linear-gradient(to_right,transparent,#000_6%,#000_94%,transparent)] motion-reduce:hidden"
      >
        {system.results.map((r) => (
          <span key={r.label} className={STAT}>
            <span className="font-mono text-[13px] text-exa-ink">{r.value}</span>
            <span className="text-[11.5px] text-exa-muted">{r.label}</span>
          </span>
        ))}
      </Marquee>
    </DetailBlock>
  );
}

export function Engineering() {
  return (
    <Section
      title="Crawlers, search indexes and the infra under them"
      intro="Backend and infrastructure in Go, Python and TypeScript: crawlers, search, queues and the services around them."
    >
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
            numbers: system.results.length > 0 ? <SystemNumbers system={system} /> : undefined,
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
