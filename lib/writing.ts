import { WRITING, type WritingKind } from "@/constants/WRITING";
import { getPosts, postSlug } from "@/lib/source";
import { domainOf } from "@/lib/utils";

export type FeedKind = "post" | WritingKind;

/** One row in the Writing feed: an in-repo post or an item from constants/WRITING.ts. */
export type FeedItem = {
  kind: FeedKind;
  title: string;
  date: string;
  summary: string;
  href: string;
  domain: string;
  tags: string[];
  embedUrl?: string;
  /** in-repo posts only: icon name from frontmatter (see POST_ICONS in components/minimal/Writing.tsx) */
  icon?: string;
};

const SITE_DOMAIN = "rishabh.business";

function feedDomain(kind: FeedKind, href: string): string {
  if (kind === "post") return SITE_DOMAIN;
  if (kind === "linkedin") return "linkedin.com";
  if (kind === "x") return "x.com";
  return domainOf(href);
}

/** In-repo posts + external items, newest first. Empty-safe. */
export function getWritingFeed(): FeedItem[] {
  const posts: FeedItem[] = getPosts().map((page) => ({
    kind: "post",
    title: page.data.title,
    date: page.data.date,
    summary: page.data.description,
    href: `/writing/${postSlug(page)}`,
    domain: SITE_DOMAIN,
    tags: page.data.tags,
    icon: page.data.icon,
  }));

  const external: FeedItem[] = WRITING.map((item) => ({
    kind: item.kind,
    title: item.title,
    date: item.date,
    summary: item.summary,
    href: item.href,
    domain: feedDomain(item.kind, item.href),
    tags: item.tags ?? [],
    embedUrl: item.embedUrl,
  }));

  return [...posts, ...external].sort((a, b) => b.date.localeCompare(a.date));
}

const dateFormat = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});

/** "2026-12-04" → "Dec 4, 2026" (UTC, so the day never shifts). */
export function formatWritingDate(iso: string): string {
  const d = new Date(`${iso}T00:00:00Z`);
  return Number.isNaN(d.getTime()) ? iso : dateFormat.format(d);
}
