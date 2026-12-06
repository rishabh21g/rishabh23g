import { ArrowUpRightIcon } from "@phosphor-icons/react/dist/ssr";

import { GTM_INTRO, GTM_PROJECTS, GTM_THEMES, type GtmProject } from "@/constants/GTM";
import { cn } from "@/lib/utils";
import { LazyFlow } from "@/components/showcase/LazyFlow";
import { Section } from "./Section";
import { SubLabel } from "./SubLabel";
import { TechChip } from "./TechChip";

function ProjectRow({ project }: { project: GtmProject }) {
  const Icon = project.icon;
  const external = Boolean(project.href);

  return (
    <li
      className={cn(
        "group relative flex gap-3 rounded-[2px] border border-exa-line bg-exa-paper p-3 sm:p-4",
        external && "transition-colors hover:border-exa-sky",
      )}
    >
      <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-[2px] bg-exa-surface text-exa-ink">
        <Icon aria-hidden weight="light" className="size-4" />
      </span>

      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="flex flex-wrap items-baseline gap-x-2 text-[14.5px] leading-snug text-exa-ink">
              {project.href ? (
                <a
                  href={project.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="exa-cover font-medium transition-colors after:absolute after:inset-0 after:rounded-[2px] group-hover:text-exa-sky"
                >
                  {project.name}
                </a>
              ) : (
                <span className="font-medium">{project.name}</span>
              )}
              {project.meta ? <span className="text-[13px] text-exa-muted">{project.meta}</span> : null}
            </p>
            <p className="mt-0.5 flex flex-wrap items-center gap-x-2 font-mono text-[11px] text-exa-sky">
              <span>{project.domain}</span>
              {project.links?.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="exa-link relative z-10 text-exa-muted transition-colors hover:text-exa-ink"
                >
                  {l.label}
                </a>
              ))}
            </p>
          </div>
          {external ? (
            <ArrowUpRightIcon
              weight="light"
              aria-hidden
              className="mt-0.5 size-4 shrink-0 text-exa-muted transition-[transform,color] duration-200 ease-smooth-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-exa-sky motion-reduce:transition-none"
            />
          ) : null}
        </div>

        <p className="mt-1.5 text-pretty text-[13.5px] leading-snug text-exa-ink/80">{project.pitch}</p>
        <div className="relative z-10 mt-2 flex flex-wrap gap-1">
          {project.tags.map((t) => (
            <TechChip key={t} name={t} />
          ))}
        </div>
      </div>
    </li>
  );
}

export function Gtm() {
  return (
    <Section title="GTM machines that earn replies" intro={GTM_INTRO}>
      <ul aria-label="What I build" className="grid gap-2.5 sm:grid-cols-2">
        {GTM_THEMES.map((theme) => {
          const Icon = theme.icon;
          return (
            <li
              key={theme.title}
              className="flex flex-col rounded-[2px] border border-exa-line bg-exa-paper p-3 sm:p-4"
            >
              <div className="flex items-center gap-2.5">
                <span className="flex size-6 items-center justify-center rounded-[2px] bg-exa-surface text-exa-ink">
                  <Icon aria-hidden weight="regular" className="size-3.5" />
                </span>
                <h3 className="text-[14px] font-medium leading-snug text-exa-ink">{theme.title}</h3>
              </div>
              <p className="mt-2 line-clamp-2 flex-1 text-[13px] leading-snug text-exa-muted">{theme.description}</p>
              <div className="mt-2.5 flex flex-wrap gap-1">
                {theme.tags.map((t) => (
                  <TechChip key={t} name={t} />
                ))}
              </div>
            </li>
          );
        })}
      </ul>

      <div>
        <SubLabel>Tools</SubLabel>
        <ul className="grid gap-2.5 sm:grid-cols-2">
          {GTM_PROJECTS.map((p) => (
            <ProjectRow key={p.name} project={p} />
          ))}
        </ul>
      </div>

      <div>
        <SubLabel>The pipeline</SubLabel>
        {/* React Flow loads only when this comes into view; the steps are in the HTML as text. */}
        <LazyFlow id="gtm" />
      </div>
    </Section>
  );
}
