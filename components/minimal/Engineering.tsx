import {
  ENGINEERING_PRINCIPLES,
  ENGINEERING_STATS,
  ENGINEERING_STATS_CAPTION,
  ENGINEERING_SYSTEMS,
  type EngineeringStat,
} from "@/constants/ENGINEERING";
import type { DiagramId } from "@/constants/DIAGRAMS";
import { cn } from "@/lib/utils";
import { LazyFlow } from "@/components/showcase/LazyFlow";
import { Section } from "./Section";
import { SubLabel } from "./SubLabel";
import { SystemCard } from "./SystemCard";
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

export function Engineering() {
  return (
    <Section
      title="Crawlers, search indexes and the infra under them"
      intro="Backend and infrastructure in Go, Python and TypeScript: crawlers, search, queues and the services around them."
    >
      <StatsStrip />

      <ul aria-label="Systems I've built" className="grid items-start gap-2.5 md:grid-cols-2">
        {ENGINEERING_SYSTEMS.map(({ stack, ...system }) => {
          const diagram = DIAGRAM_FOR[system.name];
          return (
            <SystemCard
              key={system.name}
              system={system}
              defaultOpen={false}
              diagram={diagram ? <LazyFlow id={diagram} /> : undefined}
              stack={stack.map((t) => (
                <li key={t}>
                  <TechChip name={t} />
                </li>
              ))}
            />
          );
        })}
      </ul>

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
