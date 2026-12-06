import Link from "next/link";
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  EnvelopeSimpleIcon,
  FileTextIcon,
  MagnifyingGlassIcon,
  MapPinIcon,
  NewspaperIcon,
  PencilLineIcon,
  StackIcon,
} from "@phosphor-icons/react/dist/ssr";
import type { Icon as PhosphorIcon } from "@phosphor-icons/react";
import { FaLinkedinIn, FaXTwitter } from "react-icons/fa6";

import { formatWritingDate, getWritingFeed, type FeedItem } from "@/lib/writing";
import { cn } from "@/lib/utils";
import { Section } from "./Section";
// Plain import: next/dynamic from a Server Component doesn't code-split (see Next's lazy-loading
// guide). LazyEmbed is tiny anyway; the iframe itself only mounts when the reader clicks.
import { LazyEmbed } from "./fx/LazyEmbed";

/**
 * Icons a post can name in its frontmatter `icon` field. Keys keep the names
 * posts already use (originally lucide's), mapped to their Phosphor equivalents.
 */
const POST_ICONS: Record<string, PhosphorIcon> = {
  FileText: FileTextIcon,
  Layers: StackIcon,
  Mail: EnvelopeSimpleIcon,
  MapPin: MapPinIcon,
  PenLine: PencilLineIcon,
  Search: MagnifyingGlassIcon,
};

const HOME_LIMIT = 6;

function KindIcon({ item }: { item: FeedItem }) {
  const base = "grid size-8 shrink-0 place-items-center rounded-[2px] border";
  if (item.kind === "linkedin") {
    return (
      <span aria-hidden className={cn(base, "border-exa-line bg-exa-paper text-[#0a66c2]")}>
        <FaLinkedinIn className="size-3.5" />
      </span>
    );
  }
  if (item.kind === "x") {
    return (
      <span aria-hidden className={cn(base, "border-exa-ink bg-exa-ink text-exa-paper")}>
        <FaXTwitter className="size-3.5" />
      </span>
    );
  }
  const Icon = item.kind === "post" ? (item.icon && POST_ICONS[item.icon]) || PencilLineIcon : NewspaperIcon;
  return (
    <span
      aria-hidden
      className={cn(
        base,
        item.kind === "post"
          ? "border-exa-sky/15 bg-exa-sky/[0.06] text-exa-sky"
          : "border-exa-line bg-exa-surface text-exa-ink",
      )}
    >
      <Icon weight="light" className="size-4" />
    </span>
  );
}

function WritingRow({ item, dense }: { item: FeedItem; dense?: boolean }) {
  const internal = item.kind === "post";
  const Arrow = internal ? ArrowRightIcon : ArrowUpRightIcon;
  const linkClass =
    "exa-cover after:absolute after:inset-0 after:rounded-[2px]";

  return (
    <li
      className={cn(
        "group relative -mx-3 flex gap-3.5 rounded-[2px] px-3 transition-colors hover:bg-exa-surface sm:gap-4",
        dense ? "py-3" : "py-4",
      )}
    >
      <KindIcon item={item} />

      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-pretty text-[16px] font-medium leading-snug tracking-[-0.01em] text-exa-ink transition-colors group-hover:text-exa-sky">
            {internal ? (
              <Link href={item.href} className={linkClass}>
                {item.title}
              </Link>
            ) : (
              <a href={item.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                {item.title}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            )}
          </h3>
          <Arrow
            weight="light"
            aria-hidden
            className={cn(
              "mt-0.5 size-4 shrink-0 text-exa-muted transition-[transform,color] duration-200 ease-smooth-out group-hover:text-exa-sky motion-reduce:transition-none",
              internal ? "group-hover:translate-x-0.5" : "group-hover:-translate-y-0.5 group-hover:translate-x-0.5",
            )}
          />
        </div>

        <p className="mt-1 font-mono text-[11px] uppercase leading-none tracking-[0.06em] text-exa-muted">
          <time dateTime={item.date}>{formatWritingDate(item.date)}</time>
          <span aria-hidden> · </span>
          <span className={internal ? "text-exa-sky" : undefined}>{item.domain}</span>
        </p>

        {item.summary ? (
          <p className="mt-2 line-clamp-2 text-[15px] leading-[1.5] text-exa-muted sm:line-clamp-1">{item.summary}</p>
        ) : null}

        {item.tags.length ? (
          <ul aria-label="Tags" className="mt-2.5 flex flex-wrap gap-1.5">
            {item.tags.map((tag) => (
              <li
                key={tag}
                className="rounded-[2px] bg-exa-surface px-1.5 py-1 font-mono text-[10px] uppercase leading-none tracking-[0.08em] text-exa-ink/70 transition-colors group-hover:bg-exa-paper"
              >
                {tag}
              </li>
            ))}
          </ul>
        ) : null}

        {(item.kind === "linkedin" || item.kind === "x") && item.embedUrl ? (
          <LazyEmbed src={item.embedUrl} title={item.title} provider={item.kind} className="mt-3" />
        ) : null}
      </div>
    </li>
  );
}

/** Feed rows in the Exa result style; shared by the home section and /writing. */
export function WritingRows({
  items,
  className,
  dense,
}: {
  items: FeedItem[];
  className?: string;
  /** Tighter rows for the home page tab. */
  dense?: boolean;
}) {
  return (
    <ul className={cn("divide-y divide-exa-line border-y border-exa-line", className)}>
      {items.map((item) => (
        <WritingRow key={`${item.kind}:${item.href}`} item={item} dense={dense} />
      ))}
    </ul>
  );
}

/**
 * Home page Writing tab: in-repo Fumadocs posts + constants/WRITING.ts,
 * newest first. Renders nothing when there is nothing to show (posts are kept
 * out of git, so a fresh clone has none).
 */
export function Writing() {
  const items = getWritingFeed();
  if (items.length === 0) return null;

  const shown = items.slice(0, HOME_LIMIT);
  const hasPosts = items.some((i) => i.kind === "post");

  return (
    <Section title="Notes on GTM & building" intro="Cold email infra, scraping and GTM engineering.">
      <WritingRows items={shown} dense />
      {hasPosts ? (
        <Link
          href="/writing"
          className="group inline-flex self-start items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.08em] text-exa-ink"
        >
          <span className="exa-link">
            {items.length > shown.length ? `All ${items.length} pieces` : "All writing"}
          </span>
          <ArrowRightIcon
            weight="regular"
            aria-hidden
            className="size-3.5 transition-transform duration-200 ease-smooth-out group-hover:translate-x-0.5 motion-reduce:transition-none"
          />
        </Link>
      ) : null}
    </Section>
  );
}
