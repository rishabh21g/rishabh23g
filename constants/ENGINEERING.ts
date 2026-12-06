/**
 * Engineering case studies for the minimal home page.
 *
 * Every line comes from the project's own repo (git history, README, ADRs,
 * design docs, load-test notes) or from constants/RESUME.ts. No invented
 * metrics, no client names, nothing from PRIVATE.md. Only work from
 * Rishabh's own commits is claimed. Copy rules: short plain sentences, no em
 * dashes and no semicolons in visible text.
 */

/** A decision and the reason for it. */
export type EngineeringDecision = { decision: string; why: string };

/** A hard problem and how it was solved. */
export type EngineeringProblem = { problem: string; solution: string };

/** One thing the product does, e.g. an API route: a name, its route and one line. */
export type EngineeringFeature = { name: string; route?: string; detail: string };

/** A fact with a number, shown as a small stat chip ("13" + "services"). */
export type EngineeringResult = { value: string; label: string };

export type EngineeringSystem = {
  name: string;
  /** Role or context, e.g. "Co-founder, CTO". */
  role: string;
  /** When I worked on it, e.g. "Nov 2025 to now". */
  period: string;
  /** Mono line under the name, like a search result's domain. */
  domain: string;
  /** Live site. */
  href?: string;
  /** Source code. Empty until the repo is open-sourced. */
  repo?: string;
  /** One line: what it is. */
  pitch: string;
  /** The problem it solves. */
  problem: string;
  /** What it does, shown first as small cards (e.g. Scout's APIs). */
  features?: EngineeringFeature[];
  /** Components and how they connect. */
  architecture: string[];
  decisions: EngineeringDecision[];
  hardProblems: EngineeringProblem[];
  results: EngineeringResult[];
  /** Tool names, rendered as TechChips. */
  stack: string[];
};

export const ENGINEERING_SYSTEMS: EngineeringSystem[] = [
  {
    name: "Scout",
    role: "Enrich Labs, built solo",
    period: "Jul–Sep 2026",
    domain: "enrich.so",
    href: "https://enrich.so",
    repo: "",
    pitch: "A web search and knowledge API for LLMs and agents, served from its own index.",
    problem:
      "Agents need fresh web results they can check, through an API. Proxying another engine's results means your answers change when theirs do. Pages that block bots come back empty.",
    features: [
      {
        name: "Search API",
        route: "/v1/search",
        detail: "Ranked web results from our own index. Keyword and vector search fused and reranked, with an instant tier and live crawl for fresh pages.",
      },
      {
        name: "Content API",
        route: "/v1/extract",
        detail: "Any URL to clean markdown, including pages that block bots. Batch many URLs in one call.",
      },
      {
        name: "Extract API",
        route: "/v1/extract",
        detail: "Summaries, highlights and fields that match a JSON schema, pulled from the page.",
      },
      {
        name: "Screenshot API",
        route: "/v1/screenshot",
        detail: "Full-page screenshots of any site, cached so a repeat comes back in milliseconds.",
      },
      {
        name: "Brand API",
        route: "/v1/company",
        detail: "A domain's logo, colours, fonts, socials and industry as one profile.",
      },
      {
        name: "Crawl API",
        route: "/v1/site/crawl",
        detail: "Crawl a whole site as a job, map its URLs, and read or generate its llms.txt.",
      },
    ],
    // The shape lives in the diagram (constants/DIAGRAMS.ts), not in prose.
    architecture: [],
    decisions: [
      {
        decision: "Serve only from our own index.",
        why: "Other engines can suggest URLs to crawl but never show up in a response, so results stay ours.",
      },
      {
        decision: "Inline and batch calls must agree.",
        why: "A batch job returns exactly what the inline call would.",
      },
    ],
    hardProblems: [
      {
        problem:
          "Reranking cut search throughput about 15×, from 30 to 2\u00a0req/s, while no box went above 20% CPU.",
        solution:
          "Load tests traced it to a 4-slot queue in front of the reranker. More cores, more ONNX threads and a cap on live-crawl documents fixed it.",
      },
      {
        problem: "The extract cache was written on every call and never read, so every repeat fetched the page again.",
        solution:
          "A 24-hour default freshness and a 5-minute search cache. Extract went from 688 ms to 3 to 5 ms in production.",
      },
    ],
    results: [
      { value: "6", label: "public APIs" },
      { value: "100 req/s", label: "in production" },
      { value: "86 ms", label: "p95 instant search at 30 req/s" },
      { value: "1.2 s → 12 ms", label: "repeat search" },
      { value: "688 → 3 ms", label: "cached extract" },
      { value: "26 ms", label: "cached screenshot" },
      { value: "271 ms", label: "to map a 570-page site" },
      { value: "13", label: "services on 6 VPS" },
    ],
    stack: ["Go", "Python", "PostgreSQL", "Redis", "OpenSearch", "Qdrant", "ONNX", "Common Crawl", "Docker", "Dokploy"],
  },
  {
    name: "GoDraw",
    role: "Founder",
    period: "Nov 2025 to now",
    domain: "godraw.online",
    href: "https://www.godraw.online/",
    repo: "",
    pitch: "Your AI-native visual workspace: an infinite, collaborative canvas with AI built in.",
    problem:
      "Teams think in diagrams, notes and sketches, and AI agents should be able to work in the same space. The workspace has to be fast, work offline and let people and agents edit the same canvas live.",
    features: [
      {
        name: "Infinite canvas",
        detail: "Shapes, sketches, sticky notes, tables and mind maps on one canvas. It works offline, on the web and on desktop.",
      },
      {
        name: "Live collaboration",
        detail: "Edit together with live cursors, comments, chat and voice. Changes sync the moment you reconnect.",
      },
      {
        name: "AI diagrams",
        detail: "Describe a diagram and it gets drawn. A copilot and handwriting recognition sit next to it.",
      },
      {
        name: "MCP server",
        route: "/mcp",
        detail: "Claude, Cursor and other clients sign in with OAuth, then read boards and draw on them live.",
      },
      {
        name: "Imports and exports",
        detail: "Open boards from Excalidraw, draw.io, tldraw, Visio, Miro and FigJam. Export PNG, SVG, PDF and PPTX.",
      },
      {
        name: "Publish and connect",
        route: "/p/<slug>",
        detail: "Publish a board as a web page with its own preview card. Send boards to Google Drive, Notion and GitHub.",
      },
    ],
    // The shape lives in the diagram (constants/DIAGRAMS.ts), not in prose.
    architecture: [],
    decisions: [
      {
        decision: "A stateful relay, not a byte forwarder.",
        why: "The relay keeps a live copy of every room. Late joiners sync from the server instead of waiting on a throttled background tab.",
      },
      {
        decision: "Agents write through the CRDT.",
        why: "MCP, AI diagrams and imports all write to the shared document, so anyone with the board open sees the change appear live.",
      },
    ],
    hardProblems: [
      {
        problem:
          "Presence traffic grows with the square of room size. At 150 peers the relay sent 134k messages a second.",
        solution:
          "Above 10 people the relay merges cursor and presence updates and sends them every 16 ms. That is 13k messages a second at 150 peers.",
      },
      {
        problem: "Boards with many bound arrows lagged after every edit. Each lookup scanned every object.",
        solution: "A memoized map from id to object. The first frame after an edit at 5,000 objects went from 15.8 s to 288 ms.",
      },
    ],
    results: [
      { value: "200+", label: "active users" },
      { value: "3k", label: "weekly visits" },
      { value: "400", label: "peers in one room at 8 ms p95, local test" },
      { value: "134k → 13k", label: "relay messages a second at 150 peers" },
      { value: "15.8 s → 288 ms", label: "first frame after an edit at 5,000 objects" },
      { value: "21", label: "MCP tools" },
      { value: "6", label: "import formats, from Excalidraw to FigJam" },
      { value: "850+", label: "commits across the app, API, site and admin" },
    ],
    stack: ["React", "Vite", "Canvas API", "Yjs", "y-websocket", "Fastify", "MongoDB", "LiveKit", "MCP", "Electron", "Next.js", "Vercel"],
  },
  {
    name: "Tryzen",
    role: "Co-founder, CTO",
    period: "Nov 2026 to now",
    domain: "tryzen.co",
    href: "https://tryzen.co",
    repo: "",
    pitch: "LinkedIn outreach across many accounts, with every reply in one inbox.",
    problem: "Teams run outreach from many LinkedIn accounts and lose track of replies across them.",
    // Only what tryzen.co says the product does. Internals are kept private on purpose.
    features: [
      {
        name: "Sender rotation",
        detail: "Put many LinkedIn accounts on one campaign. New leads rotate between them, each inside its own daily limits.",
      },
      {
        name: "Sequence builder",
        detail: "A branching sequence of invites, messages and profile views. It stops the moment a lead replies.",
      },
      {
        name: "Unified inbox",
        detail: "Every reply from every account in one place. Answers go out from the account that owns the thread.",
      },
      {
        name: "Lead import",
        detail: "Import a CSV or paste a LinkedIn search URL. A blacklist applies across every campaign.",
      },
      {
        name: "Outreach API",
        detail: "Send invites and messages with one call. Signed webhooks report accepts and replies.",
      },
      {
        name: "MCP and integrations",
        detail: "Claude, ChatGPT and Cursor run campaigns through the MCP server or the CLI. Leads sync to HubSpot and alerts go to Slack.",
      },
    ],
    architecture: [],
    decisions: [],
    hardProblems: [],
    results: [],
    stack: [
      "TypeScript",
      "Next.js",
      "Fastify",
      "MongoDB",
      "Temporal",
      "Redpanda",
      "Socket.IO",
      "Bun",
      "MCP",
      "HubSpot",
      "Zapier",
      "Make",
      "n8n",
      "Dokploy",
    ],
  },
  {
    name: "Prospektor",
    role: "Data engineering",
    period: "Oct 2026",
    domain: "local-business discovery",
    repo: "",
    pitch: "A region and a category in, a deduplicated local-business list out.",
    problem:
      "B2B databases miss local businesses. Their own websites list emails and phone numbers, but each value needs proof of where it came from.",
    features: [
      {
        name: "Lead search",
        route: "prospektor search",
        detail: "A category and a region in. A deduplicated list of local businesses out, as CSV or JSON.",
      },
      {
        name: "Website enrichment",
        detail: "Crawls each business's own site for the emails and phones it publishes. Every value keeps the page it came from.",
      },
      {
        name: "Email checks",
        route: "--verify",
        detail: "A free check that each email's domain takes mail. Optional mailbox verification, remembered for 30 days.",
      },
      {
        name: "Suppression list",
        route: "prospektor suppress",
        detail: "Opt-outs by address or domain, stored only as hashes and applied to every interface.",
      },
      {
        name: "Dashboard and API",
        detail: "Results on a map, saved lists, exports and HubSpot sync. API keys and webhooks for your own code.",
      },
      {
        name: "MCP server",
        detail: "Claude can size a search, run it and enrich a single site, on the same cache as the CLI.",
      },
    ],
    // The shape lives in the diagram (constants/DIAGRAMS.ts), not in prose.
    architecture: [],
    decisions: [
      {
        decision: "Keep bulk places in a lake, not Postgres.",
        why: "Parquet sorted by a spatial key lets DuckDB skip row groups outside the search area.",
      },
      {
        decision: "Releases are immutable.",
        why: "A search records which release it read, so a refresh mid-search or a resume after a restart sees the same data.",
      },
    ],
    hardProblems: [
      {
        problem: "Chains list every branch's address on one site, so leads picked up the wrong address.",
        solution: "With more than three branches, only the address matching the business's own postcode, phone or suburb is kept.",
      },
      {
        problem: "Crawls of hundreds of sites get interrupted.",
        solution: "Results are saved per site as they finish, so running the same command again resumes where it stopped.",
      },
    ],
    results: [
      { value: "1,860", label: "tests" },
      { value: "20", label: "decision records" },
      { value: "35", label: "commits in a week" },
      { value: "3", label: "open place datasets" },
      { value: "3", label: "MCP tools" },
      { value: "30 days", label: "crawl and verify results reused" },
    ],
    stack: ["Python", "FastAPI", "DuckDB", "PostgreSQL", "Redis", "Overture Maps", "Playwright", "Next.js", "MCP"],
  },
  {
    name: "Extrakter",
    role: "Side project",
    period: "Oct 2026",
    domain: "chrome extension",
    repo: "",
    pitch: "A site's brand from the tab you are on: colours, fonts, tokens, logos and the page as markdown.",
    problem:
      "Pulling a site's design system by hand takes an afternoon. A server cannot see pages behind a login, but the browser tab already has them.",
    features: [
      {
        name: "Brand extraction",
        detail: "Colours, fonts, design tokens and logos from the live page, including pages behind a login.",
      },
      {
        name: "Page to markdown",
        detail: "The page content as clean markdown, plus every link and image.",
      },
      {
        name: "Downloads",
        detail: "A PDF report, DESIGN.md for coding agents, CSS variables, a Tailwind theme, design tokens and a ZIP of it all.",
      },
      {
        name: "Site crawl",
        detail: "Reads every route the sitemap and the nav name, with one deduplicated list of shared fonts, colours and assets.",
      },
      {
        name: "Email checks",
        detail: "Grades a domain's SPF, DKIM, DMARC and mail servers, and checks them against blocklists.",
      },
      {
        name: "Company facts",
        detail: "Founding date, headquarters and industry from Wikidata, with the source under each value.",
      },
    ],
    // The shape lives in the diagram (constants/DIAGRAMS.ts), not in prose.
    architecture: [],
    decisions: [
      {
        decision: "No backend and no telemetry.",
        why: "Everything runs in the browser. Network calls happen only when the user asks for them.",
      },
      {
        decision: "Ask for site access on first use, not at install.",
        why: "The install prompt stays quiet. If access is declined, coverage is marked partial.",
      },
    ],
    hardProblems: [
      {
        problem: "Stylesheets from other origins cannot be read from the page.",
        solution: "The extension fetches them with host access and reports coverage honestly when it cannot.",
      },
      {
        problem: "Most routes of a site share one stylesheet, one font stack and one palette. A crawl stored them all again per page.",
        solution: "Each asset, font, colour and token is kept once, with the routes that use it. A page keeps only what is its own.",
      },
    ],
    results: [
      { value: "504", label: "unit tests" },
      { value: "19", label: "download formats" },
      { value: "3", label: "routes read at once in a site crawl" },
      { value: "40", label: "viewports max in one full-page screenshot" },
      { value: "~1,200", label: "tokens in the brand brief for an LLM" },
      { value: "23", label: "commits in 13 days" },
    ],
    stack: ["TypeScript", "React", "Vite", "Bun", "Puppeteer", "Next.js"],
  },
  {
    name: "Inboxkit",
    role: "Enrich Labs",
    period: "May–Nov 2026",
    domain: "cold email infrastructure",
    pitch: "Automated domain, DNS and mailbox setup for cold email.",
    problem: "Cold email needs many domains and mailboxes, each one configured correctly before it sends.",
    features: [
      {
        name: "Domain setup",
        detail: "Domains for cold email set up by API, not by hand.",
      },
      {
        name: "DNS records",
        detail: "SPF, DKIM and DMARC set up for every domain.",
      },
      {
        name: "Bulk mailboxes",
        detail: "A React dashboard for setting up mailboxes in bulk.",
      },
      {
        name: "API and webhooks",
        detail: "The setup runs over REST APIs and webhooks.",
      },
    ],
    // The shape lives in the diagram (constants/DIAGRAMS.ts), not in prose.
    architecture: [],
    decisions: [],
    hardProblems: [],
    results: [{ value: "3", label: "email auth records automated: SPF, DKIM, DMARC" }],
    stack: ["React", "DNS", "Webhooks"],
  },
];

/** Short working principles. */
export const ENGINEERING_PRINCIPLES: { title: string; detail: string }[] = [
  { title: "Own it end to end", detail: "From the crawler to the API to the deploy." },
  { title: "Measure before optimizing", detail: "Profile first, then change one thing." },
  { title: "Boring infrastructure", detail: "VPS, Docker, queues and databases I can reason about at 3am." },
  { title: "Durable by default", detail: "Outboxes, idempotent consumers and workflows that survive restarts." },
];
