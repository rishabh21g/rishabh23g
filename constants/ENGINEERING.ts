/**
 * Engineering case studies for the minimal home page.
 * Every line comes from the project's own README / manifests or from
 * constants/RESUME.ts. No invented metrics, no client names.
 */

export type EngineeringStat = {
  /** Number that counts up. */
  value: string;
  /** Shown before the number, e.g. "~". */
  prefix?: string;
  /** Shown right after the number, e.g. "×" or " req/s". */
  suffix?: string;
  label: string;
};

export type EngineeringSystem = {
  name: string;
  /** Role or context, e.g. "Co-founder, CTO". */
  role: string;
  /** Mono line under the name, like a search result's domain. */
  domain: string;
  href?: string;
  /** One line: what it is. */
  pitch: string;
  /** The problem it solves. */
  problem: string;
  /** What I built, one point per line. */
  built: string[];
  stack: string[];
};

/** Scout at Enrich Labs, from RESUME.experience. */
export const ENGINEERING_STATS: EngineeringStat[] = [
  { value: "13", label: "microservices" },
  { value: "6", label: "VPS in the fleet" },
  { value: "100", suffix: " req/s", label: "served in production" },
  { value: "2", prefix: "~", suffix: "×", label: "faster search, same hardware" },
];

export const ENGINEERING_STATS_CAPTION =
  "Scout at Enrich Labs, which I built and ran solo. Search latency nearly halved without new machines.";

export const ENGINEERING_SYSTEMS: EngineeringSystem[] = [
  {
    name: "Scout",
    role: "Enrich Labs, built solo",
    domain: "enrich.so",
    href: "https://enrich.so",
    pitch: "An AI-native web search and knowledge API for LLMs and agents.",
    problem: "Agents need fresh web results through an API, not a results page built for people.",
    built: [
      "Its own crawler, index and hybrid retrieval, end to end.",
      "Ran the production fleet: 13 microservices on 6 VPS serving 100 requests per second.",
      "Cut search latency nearly in half on the same hardware.",
    ],
    stack: ["Crawler", "Search index", "Hybrid retrieval", "Microservices", "VPS fleet"],
  },
  {
    name: "GoDraw",
    role: "Founder",
    domain: "godraw.online",
    href: "https://www.godraw.online/",
    pitch: "A free, infinite, collaborative whiteboard with AI built in. 200+ active users.",
    problem: "A whiteboard that is free, fast, works offline and can be drawn on by AI agents.",
    built: [
      "The canvas engine on the HTML5 Canvas API: infinite pan and zoom, shapes, freehand, text and media.",
      "Real-time collaboration on Yjs CRDTs over WebSockets, cached offline in IndexedDB, with LiveKit voice.",
      "An HTTP-native MCP server, so Claude or Cursor can read boards and draw laid-out diagrams.",
      "Imports from Excalidraw, draw.io, tldraw and Visio, converted in the browser. Web and an Electron desktop app.",
    ],
    stack: ["React", "Vite", "Canvas API", "Yjs", "y-websocket", "LiveKit", "Fastify", "MCP", "Electron"],
  },
  {
    name: "Tryzen",
    role: "Co-founder, CTO",
    domain: "tryzen.co",
    href: "https://tryzen.co",
    pitch: "LinkedIn outreach across many accounts, with every reply in one inbox.",
    problem:
      "Each LinkedIn account must never do two things at once and must respect its limits across every campaign it is in.",
    built: [
      "One durable Temporal workflow per account, so quotas hold across campaigns and timers survive restarts.",
      "A transactional outbox: events saved in the same MongoDB transaction as the data, relayed to Redpanda for stats, realtime, webhooks and CRM sync.",
      "Our own LinkedIn client that copies Chrome's TLS and HTTP/2 fingerprint, with a Patchright-driven Chrome fallback, both through each sender's proxy.",
      "A REST API, webhooks, an MCP server, and apps for n8n, Zapier, Make and HubSpot.",
    ],
    stack: ["TypeScript", "Fastify", "Next.js", "MongoDB", "Temporal", "Redpanda", "impit", "Patchright", "MCP"],
  },
  {
    name: "Prospektor",
    role: "Data engineering",
    domain: "local-business discovery",
    pitch: "A region and a category in, a deduplicated local-business list out.",
    problem: "Local businesses that B2B databases miss, with proof of where each value came from.",
    built: [
      "Discovery from Overture Maps Places, with OpenStreetMap turning a region name into coordinates.",
      "A robots.txt-aware crawl of each business's own site, one request at a time per site, recording the source of every value.",
      "Resumable runs, MX checks and cached mailbox verification.",
      "DuckDB, taskiq workers on Redis, a FastAPI service and an MCP server.",
    ],
    stack: ["Python", "DuckDB", "FastAPI", "taskiq", "Redis", "httpx", "Playwright", "MCP"],
  },
  {
    name: "Inboxkit",
    role: "Enrich Labs",
    domain: "cold email infrastructure",
    pitch: "Automated domain, DNS and mailbox setup for cold email.",
    problem: "Cold email needs many domains and mailboxes, each one configured correctly before it sends.",
    built: ["Automated the domain, DNS and mailbox setup that is usually done by hand."],
    stack: ["Domains", "DNS", "Mailboxes"],
  },
];

/** Short working principles. */
export const ENGINEERING_PRINCIPLES: { title: string; detail: string }[] = [
  { title: "Own it end to end", detail: "From the crawler to the API to the deploy." },
  { title: "Measure before optimizing", detail: "Profile first, then change one thing." },
  { title: "Boring infrastructure", detail: "VPS, Docker, queues and databases I can reason about at 3am." },
  { title: "Durable by default", detail: "Outboxes, idempotent consumers and workflows that survive restarts." },
];
