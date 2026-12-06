import type { Icon } from "@phosphor-icons/react";
import {
  ChatsIcon,
  CrosshairIcon,
  EnvelopeSimpleOpenIcon,
  EyedropperIcon,
  FlowArrowIcon,
  MagnifyingGlassIcon,
  RobotIcon,
  SparkleIcon,
} from "@phosphor-icons/react/dist/ssr";

/**
 * GTM engineering content for the minimal home page (and MDX posts).
 * Written from what the code actually does. No invented metrics, no client
 * names, and only projects that are public may be named here.
 */

export type GtmTheme = {
  title: string;
  description: string;
  icon: Icon;
  tags: string[];
};

export type GtmLink = { label: string; href: string };

export type GtmProject = {
  name: string;
  /** Short role or context shown next to the name, e.g. "Co-founder". */
  meta?: string;
  /** Mono line under the title, like a search result's domain. */
  domain: string;
  pitch: string;
  tags: string[];
  icon: Icon;
  href?: string;
  /** Extra links shown on the row (e.g. docs). */
  links?: GtmLink[];
};

export const GTM_INTRO =
  "I like pointing crawlers and infrastructure at go-to-market: lead lists pulled from the open web, sending that lands in the inbox, and AI agents that draft but wait for a human before anything goes out.";

export const GTM_THEMES: GtmTheme[] = [
  {
    title: "Scraping & enrichment",
    description:
      "Businesses found on open map data, then each one's own site crawled for emails and phones, MX-checked, verified and scored against the ICP.",
    icon: CrosshairIcon,
    tags: ["Overture / OSM", "Provenance", "MX + verify", "ICP scoring"],
  },
  {
    title: "LinkedIn automation",
    description:
      "Several sender accounts rotating inside one campaign, branching sequences and one shared reply inbox, all at a human pace with safety limits.",
    icon: ChatsIcon,
    tags: ["Multi-sender", "Sequences", "Shared inbox"],
  },
  {
    title: "Mailbox infra & deliverability",
    description:
      "Secondary domains with SPF, DKIM and DMARC, three mailboxes per domain, warm-up, and about 30 emails per mailbox a day.",
    icon: EnvelopeSimpleOpenIcon,
    tags: ["SPF / DKIM / DMARC", "Warm-up", "~30 / day"],
  },
  {
    title: "AI SDR agents",
    description:
      "Agents that research a prospect, draft the message, wait for human approval, send, and handle the replies.",
    icon: RobotIcon,
    tags: ["Claude", "Human approval", "Reply handling"],
  },
];

export const GTM_PROJECTS: GtmProject[] = [
  {
    name: "Prospektor",
    domain: "lead discovery",
    pitch: "A region and a category in, a deduplicated local-business lead list out, pushed to HubSpot.",
    tags: ["Overture", "HubSpot", "MCP"],
    icon: MagnifyingGlassIcon,
  },
  {
    name: "Harvey",
    meta: "Open source by Ethan+, MIT · a tool I use",
    domain: "autonomous sales agent",
    pitch: "An open-source agent I use for local-business outbound: finds and scores businesses, writes 3-email sequences, and sends only after approval, on a Claude Code or Codex subscription.",
    tags: ["Open source", "Claude Code", "Codex"],
    icon: SparkleIcon,
  },
  {
    name: "Extrakter",
    meta: "Chrome extension",
    domain: "brand extraction",
    pitch: "Pulls a website's colors, fonts, tokens and logos into PDF, JSON, CSS or a Tailwind theme.",
    tags: ["Chrome", "Design tokens", "Tailwind"],
    icon: EyedropperIcon,
  },
  {
    name: "LinkedIn SDR",
    domain: "local prospecting",
    pitch: "Claude drafts each note. Nothing goes out without my approval, and it stays within daily safety limits.",
    tags: ["LinkedIn", "Claude", "Human approval"],
    icon: FlowArrowIcon,
  },
];
