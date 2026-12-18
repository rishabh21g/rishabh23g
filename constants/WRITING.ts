/**
 * Writing that lives outside this repo: articles on other sites, LinkedIn posts
 * and X posts. In-repo posts come from content/writing/*.mdx (Fumadocs) and are
 * merged with this list by date on the home page and /writing.
 *
 * This file is committed (the repo is public), so only add links that are
 * already public.
 */
export type WritingKind = "external" | "linkedin" | "x";

export type WritingItem = {
  kind: WritingKind;
  title: string;
  /** ISO day, e.g. "2026-12-04". Used for sorting and display. */
  date: string;
  /** One line shown under the title. */
  summary: string;
  /** Where the row links to (opens in a new tab). */
  href: string;
  /**
   * linkedin / x only: iframe URL, mounted when the reader clicks "Show post".
   * - LinkedIn: https://www.linkedin.com/embed/feed/update/urn:li:share:<id>
   *   (or urn:li:activity:<id>; LinkedIn's "Embed this post" menu gives the exact URL)
   * - X: https://platform.twitter.com/embed/Tweet.html?id=<status id>
   */
  embedUrl?: string;
  tags?: string[];
};

export const WRITING: WritingItem[] = [
  {
    kind: "x",
    title: "A 30 second launch trailer for Jellykit",
    date: "2026-12-18",
    summary: "Made with LaunchXd, my open source motion design kit for coding agents. Five agents built it in parallel.",
    href: "https://x.com/rishabh21g/status/2133903329713627438",
    embedUrl: "https://platform.twitter.com/embed/Tweet.html?id=2133903329713627438",
    tags: ["launchxd", "motion design"],
  },
  // {
  //   kind: "external",
  //   title: "How we crawl 10M pages a day",
  //   date: "2026-10-02",
  //   summary: "Notes on fetch infrastructure, proxy rotation and politeness.",
  //   href: "https://example.com/blog/crawling-at-scale",
  //   tags: ["scraping", "infra"],
  // },
  // {
  //   kind: "linkedin",
  //   title: "Cold email is a system, not a template",
  //   date: "2026-11-20",
  //   summary: "The full setup behind an 8%+ reply rate.",
  //   href: "https://www.linkedin.com/feed/update/urn:li:share:<id>/",
  //   embedUrl: "https://www.linkedin.com/embed/feed/update/urn:li:share:<id>",
  //   tags: ["cold email"],
  // },
  // {
  //   kind: "x",
  //   title: "Thread: open source GTM stack",
  //   date: "2026-11-10",
  //   summary: "GitHub projects worth exploring for your own GTM stack.",
  //   href: "https://x.com/rishabh21g/status/<id>",
  //   embedUrl: "https://platform.twitter.com/embed/Tweet.html?id=<id>",
  //   tags: ["gtm"],
  // },
];
