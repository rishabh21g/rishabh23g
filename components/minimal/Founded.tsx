import { ArrowUpRightIcon } from "@phosphor-icons/react/dist/ssr";
import Image from "next/image";
import { RESUME, type ResumeProject } from "@/constants/RESUME";
import { domainOf } from "@/lib/utils";
import { Num } from "@/components/showcase/Num";
import { Scramble } from "./fx/Scramble";
import { Spotlight } from "./fx/Spotlight";
import { TryzenDie } from "./TryzenDie";

/**
 * Product marks in public/logos. `inset` marks (no background of their own) sit
 * inside a hairline tile; full-bleed marks fill it.
 */
const LOGOS: Record<string, { src: string; inset?: boolean }> = {
  GoDraw: { src: "/logos/godraw.svg" },
  LaunchXd: { src: "/logos/launchxd.svg", inset: true },
};

/** Live logos rendered as components (Tryzen's die tumbles when the card is hovered). */
const LIVE_MARKS: Record<string, React.ReactNode> = {
  Tryzen: <TryzenDie size={13} />,
};

function ResultRow({ project }: { project: ResumeProject }) {
  const live = project.links.find((l) => l.key === "live") ?? project.links[0];
  const domain = live ? domainOf(live.href) : null;
  const logo = LOGOS[project.name];
  const liveMark = LIVE_MARKS[project.name];

  return (
    <Spotlight className="rounded-[4px] border border-exa-line bg-exa-paper transition-colors hover:border-exa-sky">
      <article data-scramble className="tz-die-hover group relative flex gap-3 p-3 sm:p-4">
        {liveMark ? (
          <span className="mt-0.5 grid size-7 shrink-0 place-items-center overflow-hidden rounded-[4px] border border-exa-line bg-white">
            {liveMark}
          </span>
        ) : logo ? (
          <span
            className={`mt-0.5 grid size-7 shrink-0 place-items-center overflow-hidden rounded-[4px] border border-exa-line bg-white ${logo.inset ? "p-[3px]" : ""}`}
          >
            <Image
              src={logo.src}
              alt={`${project.name} logo`}
              width={28}
              height={28}
              className="size-full object-contain"
            />
          </span>
        ) : (
          <span
            aria-hidden
            className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-[4px] bg-exa-surface font-mono text-[11px] font-semibold text-exa-ink"
          >
            {project.name.charAt(0)}
          </span>
        )}

        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-3">
            <h3 className="text-[15.5px] font-medium leading-snug tracking-[-0.01em] text-exa-ink transition-colors group-hover:text-exa-sky">
              {live ? (
                <a
                  href={live.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="exa-cover rounded-[2px] after:absolute after:inset-0 after:rounded-[4px]"
                >
                  {project.name}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              ) : (
                project.name
              )}
            </h3>
            <ArrowUpRightIcon
              weight="light"
              aria-hidden
              className="mt-0.5 size-4 shrink-0 text-exa-muted transition-[transform,color] duration-200 ease-smooth-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-exa-sky motion-reduce:transition-none"
            />
          </div>

          <p className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-[12px] text-exa-muted">
            {domain ? <Scramble text={domain} className="text-exa-sky" /> : null}
            {project.subtitle ? (
              <>
                <span aria-hidden className="h-3 w-px bg-exa-line" />
                <span className="font-mono">{project.subtitle}</span>
              </>
            ) : null}
          </p>

          {project.highlights[0] ? (
            <p className="mt-2 text-pretty text-[13.5px] leading-snug text-exa-muted">{project.highlights[0]}</p>
          ) : null}

          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5">
            <span className="inline-flex items-center gap-1.5 rounded-[2px] bg-exa-surface px-2 py-1 font-mono text-[10.5px] uppercase leading-none tracking-[0.08em] text-exa-ink/70">
              <span aria-hidden className="size-1.5 rounded-full bg-exa-sky" />
              {project.progress}
            </span>
            {project.metrics?.map((m) => (
              <Num
                key={m}
                value={m}
                onceKey={`count:${m}`}
                className="text-[12.5px]"
                numberClassName="font-mono font-semibold text-exa-ink"
                labelClassName="text-exa-muted"
              />
            ))}
          </div>
        </div>
      </article>
    </Spotlight>
  );
}

/** Tryzen and GoDraw as result rows; shown on the Overview tab. */
export function Founded() {
  return (
    <div>
      <h2 className="exa-label mb-3">Founded</h2>
      <div className="flex flex-col gap-2">
        {RESUME.projects.map((project) => (
          <ResultRow key={project.name} project={project} />
        ))}
      </div>
    </div>
  );
}
