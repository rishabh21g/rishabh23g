import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr";

import { ENGINEERING_SYSTEMS } from "@/constants/ENGINEERING";
import { GTM_PROJECTS } from "@/constants/GTM";
import { RESUME } from "@/constants/RESUME";
import { ENGINEERING_STACK, GTM_STACK } from "@/constants/STACK";
import { getWritingFeed } from "@/lib/writing";
import { Num } from "@/components/showcase/Num";

type ExploreCard = {
  eyebrow: string;
  count: number;
  title: string;
  line: string;
  href: string;
};

/** Counts the tools actually shown in the Stack section (engineering + GTM). */
function stackCount() {
  const names = [...ENGINEERING_STACK, ...GTM_STACK].flatMap((g) => g.items.map((i) => i.name));
  return new Set(names).size;
}

function cards(): ExploreCard[] {
  const writing = getWritingFeed().length;
  const list: (ExploreCard | null)[] = [
    {
      eyebrow: "Engineering",
      count: ENGINEERING_SYSTEMS.length,
      title: "Case studies",
      line: "Crawlers, search, real-time sync and durable workflows.",
      href: "#engineering",
    },
    {
      eyebrow: "Experience",
      count: RESUME.experience.length,
      title: "Roles",
      line: "From freelance builds to CTO.",
      href: "#experience",
    },
    {
      eyebrow: "GTM",
      count: GTM_PROJECTS.length,
      title: "Outbound tools",
      line: "Lead discovery, AI SDRs and LinkedIn prospecting.",
      href: "#gtm",
    },
    writing > 0
      ? {
          eyebrow: "Writing",
          count: writing,
          title: writing === 1 ? "Post" : "Posts",
          line: "Cold email infra, scraping and GTM engineering.",
          href: "#writing",
        }
      : null,
    {
      eyebrow: "Stack",
      count: stackCount(),
      title: "Technologies",
      line: "Languages, frameworks, data and infra I ship with.",
      href: "#stack",
    },
    {
      eyebrow: "About",
      count: RESUME.achievements.length,
      title: RESUME.achievements.length === 1 ? "Award" : "Awards",
      line: "Bio, education and recognition.",
      href: "#about",
    },
  ];
  return list.filter((c): c is ExploreCard => c !== null);
}

/** Hub of counts on the Overview tab; each card switches to its tab (Tabs listens for hash links). */
export function Explore() {
  return (
    <div>
      <h2 className="exa-label mb-3">Explore</h2>
      <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3">
        {cards().map((c) => (
          <li key={c.eyebrow}>
            <a
              href={c.href}
              className="group flex h-full flex-col rounded-[4px] border border-exa-line bg-exa-paper p-3 transition-colors hover:border-exa-sky"
            >
              <span className="flex items-center justify-between gap-2">
                <span className="exa-label">{c.eyebrow}</span>
                <ArrowRightIcon
                  weight="regular"
                  aria-hidden
                  className="size-3 text-exa-muted transition-[transform,color] duration-200 ease-smooth-out group-hover:translate-x-0.5 group-hover:text-exa-sky motion-reduce:transition-none"
                />
              </span>
              <span className="mt-3 flex items-baseline gap-1.5">
                <Num
                  value={c.count}
                  onceKey={`count:${c.count}`}
                  numberClassName="exa-serif text-[30px] leading-none text-exa-ink"
                />
                <span className="text-[13px] font-medium leading-snug text-exa-ink transition-colors group-hover:text-exa-sky">{c.title}</span>
              </span>
              <span className="mt-1.5 text-[12px] leading-snug text-exa-muted">{c.line}</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
