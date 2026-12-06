/**
 * Data for the interactive diagrams in components/showcase/FlowDiagram.tsx.
 *
 * Facts only:
 * - gtm:    the cold email post (content/writing/cold-email-8-percent-reply-rate.mdx)
 * - scout:  constants/RESUME.ts and constants/ENGINEERING.ts
 * - tryzen: the Tryzen README's architecture section (public parts only)
 * - godraw:     GoDraw's platform doc (docs/PLATFORM.md), its collab capacity audit and
 *               canvas performance notes, the backend's MCP and integration modules
 * - prospektor: the Prospektor README and its high-level design (docs/03-architecture/hld.md)
 * - extrakter:  the Extrakter design doc (design/extrakter.md)
 * - inboxkit:   constants/RESUME.ts only (no repo), so it stays at a high level
 *
 * Positions are grid cells, not pixels: [column, row] (plus optional spans).
 * FlowDiagram turns them into pixels and picks which side of each node an
 * edge leaves from, so a layout is just a small table per breakpoint.
 */

export type DiagramId = "gtm" | "scout" | "tryzen" | "godraw" | "prospektor" | "extrakter" | "inboxkit";

/**
 * step     a stage in a process (plain chip)
 * service  a running process (plain chip)
 * store    a database or event log (tinted chip)
 * external something outside the system, or its edge (dashed chip)
 * band     spans several cells; something that covers everything it sits next to
 */
export type DiagramNodeKind = "step" | "service" | "store" | "external" | "band";

export type DiagramNode = {
  id: string;
  label: string;
  /** Second line inside the chip. */
  sub?: string;
  /** One sentence, shown in the tooltip on hover, focus or tap. */
  detail: string;
  kind?: DiagramNodeKind;
};

/**
 * flow      normal direction of travel (animated dashes)
 * feedback  results flowing back to an earlier stage (longer dashes, labelled)
 */
export type DiagramEdgeKind = "flow" | "feedback";

export type Side = "t" | "r" | "b" | "l";

export type DiagramEdge = {
  from: string;
  to: string;
  label?: string;
  kind?: DiagramEdgeKind;
  /** Force the sides the edge leaves/enters from, per layout. Default: picked from the grid. */
  sides?: Partial<Record<LayoutName, [source: Side, target: Side]>>;
};

export type LayoutName = "wide" | "narrow";

/** [column, row] or [column, row, columnSpan, rowSpan] */
export type GridCell = [number, number] | [number, number, number, number];

export type DiagramLayout = {
  /** Distance between neighbouring cell centres, in px (before fitView scaling). */
  cell: { x: number; y: number };
  /** Chip width in px. */
  chip: number;
  at: Record<string, GridCell>;
};

export type Diagram = {
  id: DiagramId;
  /** Accessible name for the figure. */
  title: string;
  /** Short line under the diagram. */
  caption?: string;
  nodes: DiagramNode[];
  edges: DiagramEdge[];
  layouts: Record<LayoutName, DiagramLayout>;
};

/**
 * Canvas heights in px. Kept apart from the diagrams so the lazy wrapper can
 * size its skeleton without pulling in layouts. `narrow` while the diagram's
 * container is under 520px wide (phones, half-width cards), `wide` from 520px.
 */
export const DIAGRAM_HEIGHTS: Record<DiagramId, Record<LayoutName, number>> = {
  gtm: { narrow: 360, wide: 240 },
  scout: { narrow: 400, wide: 220 },
  tryzen: { narrow: 500, wide: 340 },
  godraw: { narrow: 300, wide: 260 },
  prospektor: { narrow: 440, wide: 280 },
  extrakter: { narrow: 440, wide: 280 },
  inboxkit: { narrow: 390, wide: 180 },
};

/* ------------------------------------------------------------------ */
/* a. GTM / cold email pipeline                                         */
/* ------------------------------------------------------------------ */

const GTM: Diagram = {
  id: "gtm",
  title: "Cold email pipeline, from market research to optimization",
  caption: "Optimization feeds back into the ICP.",
  nodes: [
    {
      id: "research",
      label: "Market research",
      detail: "Market size, competitors, common pain points, buying triggers and intent signals.",
    },
    {
      id: "icp",
      label: "ICP",
      detail: "Industry, company size, geography, decision-maker titles, tech they use, problems you solve.",
    },
    {
      id: "discovery",
      label: "Lead discovery",
      detail: "Companies that match the ICP, then the right decision-makers at each.",
    },
    {
      id: "enrichment",
      label: "Enrichment",
      detail: "Name, title, website, verified business email, LinkedIn profile and buying signals.",
    },
    {
      id: "domains",
      label: "Domain setup",
      detail: "Secondary domains for outbound, never the primary business domain.",
    },
    {
      id: "deliverability",
      label: "Deliverability",
      detail: "SPF, DKIM and DMARC on every domain, 3 mailboxes per domain, warm-up, ~30 emails per mailbox a day.",
    },
    {
      id: "personalization",
      label: "Personalization",
      detail: "A research-based opening line, one specific pain point, a simple CTA.",
    },
    {
      id: "campaigns",
      label: "Campaigns",
      detail: "Sequences with follow-ups that add context or try a different angle.",
    },
    {
      id: "optimization",
      label: "Optimization",
      detail: "Bounce, reply, positive reply, spam complaints and meetings booked, per ICP segment.",
    },
  ].map((n) => ({ ...n, kind: "step" as const })),
  edges: [
    { from: "research", to: "icp" },
    { from: "icp", to: "discovery" },
    { from: "discovery", to: "enrichment" },
    { from: "enrichment", to: "domains" },
    { from: "domains", to: "deliverability" },
    { from: "deliverability", to: "personalization" },
    { from: "personalization", to: "campaigns" },
    { from: "campaigns", to: "optimization" },
    { from: "optimization", to: "icp", kind: "feedback", label: "feedback" },
  ],
  layouts: {
    // A U-turn: five steps out along the top, four back along the bottom,
    // so Optimization lands right under the ICP it feeds.
    wide: {
      cell: { x: 152, y: 96 },
      chip: 132,
      at: {
        research: [0, 0],
        icp: [1, 0],
        discovery: [2, 0],
        enrichment: [3, 0],
        domains: [4, 0],
        deliverability: [4, 1],
        personalization: [3, 1],
        campaigns: [2, 1],
        optimization: [1, 1],
      },
    },
    // The same U turned on its side: down the left, up the right.
    narrow: {
      cell: { x: 196, y: 68 },
      chip: 128,
      at: {
        research: [0, 0],
        icp: [0, 1],
        discovery: [0, 2],
        enrichment: [0, 3],
        domains: [0, 4],
        deliverability: [1, 4],
        personalization: [1, 3],
        campaigns: [1, 2],
        optimization: [1, 1],
      },
    },
  },
};

/* ------------------------------------------------------------------ */
/* b. Scout (Enrich Labs)                                               */
/* ------------------------------------------------------------------ */

const SCOUT: Diagram = {
  id: "scout",
  title: "Scout: crawler, index, hybrid retrieval and a search API for LLMs and agents",
  caption: "13 services · 6 VPS · 100 rps",
  nodes: [
    {
      id: "crawler",
      label: "Crawler",
      sub: "built in-house",
      kind: "service",
      detail: "Scout's own crawler, the first stage of a search stack built end to end.",
    },
    {
      id: "parse",
      label: "Fetch + parse",
      sub: "pages to text",
      kind: "service",
      detail: "Fetched pages are turned into text and metadata the index can use.",
    },
    {
      id: "index",
      label: "Index",
      sub: "keyword + vector",
      kind: "store",
      detail: "One corpus, indexed for both keyword and vector search.",
    },
    {
      id: "retrieval",
      label: "Hybrid retrieval",
      sub: "both, in one query",
      kind: "service",
      detail: "Keyword and vector results in one query. Search latency nearly halved on the same hardware.",
    },
    {
      id: "api",
      label: "Search API",
      sub: "for LLMs and agents",
      kind: "external",
      detail: "Fresh web results through an API, built for LLMs and agents rather than a results page.",
    },
    {
      id: "monitoring",
      label: "Monitoring",
      sub: "the whole fleet",
      kind: "band",
      detail: "13 microservices on 6 VPS, run solo, serving 100 requests per second.",
    },
  ],
  edges: [
    { from: "crawler", to: "parse" },
    { from: "parse", to: "index" },
    { from: "index", to: "retrieval" },
    { from: "retrieval", to: "api" },
  ],
  layouts: {
    wide: {
      cell: { x: 150, y: 92 },
      chip: 124,
      at: {
        crawler: [0, 0],
        parse: [1, 0],
        index: [2, 0],
        retrieval: [3, 0],
        api: [4, 0],
        monitoring: [0, 1, 5, 1],
      },
    },
    narrow: {
      cell: { x: 132, y: 76 },
      chip: 150,
      at: {
        crawler: [0, 0],
        parse: [0, 1],
        index: [0, 2],
        retrieval: [0, 3],
        api: [0, 4],
        monitoring: [1, 0, 1, 5],
      },
    },
  },
};

/* ------------------------------------------------------------------ */
/* c. Tryzen                                                            */
/* ------------------------------------------------------------------ */

const TRYZEN: Diagram = {
  id: "tryzen",
  title: "Tryzen: API, Temporal workflows and workers above, transactional outbox into Redpanda below",
  caption: "Temporal for commands, Redpanda for facts.",
  nodes: [
    {
      id: "integrations",
      label: "Integrations",
      sub: "n8n · Zapier · Make · HubSpot · MCP",
      kind: "external",
      detail: "A REST API, webhooks, a hosted MCP server, and apps for n8n, Zapier, Make and HubSpot.",
    },
    {
      id: "api",
      label: "API",
      sub: "Fastify",
      kind: "service",
      detail: "Saves data and its event in one transaction, then starts or signals workflows.",
    },
    {
      id: "temporal",
      label: "Temporal",
      sub: "orchestrator workflows",
      kind: "service",
      detail: "One serial workflow per LinkedIn account, so quotas hold across campaigns and timers survive restarts.",
    },
    {
      id: "workers",
      label: "Workers",
      sub: "driver · browser · integrations",
      kind: "service",
      detail: "Workflow code stays deterministic. All the I/O runs in these workers.",
    },
    {
      id: "linkedin",
      label: "LinkedIn client",
      sub: "TLS impersonation · Patchright fallback",
      kind: "external",
      detail: "HTTP with Chrome's TLS and HTTP/2 fingerprint, and a pinned Chrome via Patchright when HTTP can't. Always through the sender's proxy.",
    },
    {
      id: "mongo",
      label: "MongoDB",
      sub: "data + outbox",
      kind: "store",
      detail: "The change and its event are written in the same transaction, so one is never saved without the other.",
    },
    {
      id: "relay",
      label: "outbox-relay",
      sub: "change stream",
      kind: "service",
      detail: "Tails MongoDB's change stream and publishes each outbox event to Redpanda.",
    },
    {
      id: "redpanda",
      label: "Redpanda",
      sub: "events",
      kind: "store",
      detail: "Things that already happened fan out to independent readers, delivered at least once.",
    },
    {
      id: "consumers",
      label: "Consumers",
      sub: "stats · webhooks · CRM sync",
      kind: "service",
      detail: "Idempotent readers for stats, lead signals, notifications, webhooks and CRM sync.",
    },
    {
      id: "realtime",
      label: "Realtime",
      sub: "Socket.IO",
      kind: "service",
      detail: "Pushes live updates to the app.",
    },
  ],
  edges: [
    { from: "integrations", to: "api" },
    // Out of the API's right side, then up to commands / down to facts: a fork.
    { from: "api", to: "temporal", sides: { wide: ["r", "b"] } },
    { from: "temporal", to: "workers" },
    { from: "workers", to: "linkedin" },
    { from: "api", to: "mongo", label: "same txn", sides: { wide: ["r", "t"] } },
    { from: "mongo", to: "relay" },
    { from: "relay", to: "redpanda" },
    { from: "redpanda", to: "consumers" },
    { from: "consumers", to: "realtime" },
  ],
  layouts: {
    // API on the left forks into two lanes: commands above, facts below.
    wide: {
      cell: { x: 158, y: 104 },
      chip: 136,
      at: {
        integrations: [0, 0],
        api: [0, 1],
        temporal: [1, 0],
        workers: [2, 0],
        linkedin: [3, 0],
        mongo: [1, 2],
        relay: [2, 2],
        redpanda: [3, 2],
        consumers: [4, 2],
        realtime: [4, 1],
      },
    },
    narrow: {
      cell: { x: 164, y: 80 },
      chip: 144,
      at: {
        integrations: [0, 0],
        api: [0, 1],
        temporal: [1, 1],
        workers: [1, 2],
        linkedin: [1, 3],
        mongo: [0, 2],
        relay: [0, 3],
        redpanda: [0, 4],
        consumers: [0, 5],
        realtime: [1, 5],
      },
    },
  },
};

/* ------------------------------------------------------------------ */
/* d. GoDraw                                                            */
/* ------------------------------------------------------------------ */

const GODRAW: Diagram = {
  id: "godraw",
  title: "GoDraw: the canvas app and AI agents share one backend that relays edits live and saves boards",
  caption: "One backend for REST and realtime.",
  nodes: [
    {
      id: "app",
      label: "Canvas app",
      sub: "web + desktop",
      kind: "service",
      detail: "A React app that draws on layered canvases. It keeps a copy of the board in the browser, so it works offline.",
    },
    {
      id: "agents",
      label: "AI agents",
      sub: "Claude · Cursor",
      kind: "external",
      detail: "MCP clients sign in with OAuth, then read boards and draw on them.",
    },
    {
      id: "api",
      label: "API + live relay",
      sub: "Fastify",
      kind: "service",
      detail: "One service serves the REST API and the realtime relay. The relay keeps a live copy of every room.",
    },
    {
      id: "mongo",
      label: "MongoDB",
      sub: "boards · users",
      kind: "store",
      detail: "Boards are saved as small updates next to a snapshot. A background job folds them together.",
    },
    {
      id: "ai",
      label: "Gemini",
      sub: "copilot · diagrams",
      kind: "external",
      detail: "The copilot, diagram generation and handwriting recognition, streamed back to the app.",
    },
    {
      id: "apps",
      label: "Connected apps",
      sub: "Drive · Notion · GitHub",
      kind: "external",
      detail: "Boards go out to Google Drive, Notion and GitHub, and come in from Miro and FigJam.",
    },
  ],
  edges: [
    { from: "app", to: "api", label: "edits" },
    { from: "agents", to: "api", label: "MCP" },
    { from: "api", to: "mongo" },
    { from: "api", to: "ai" },
    { from: "api", to: "apps" },
  ],
  layouts: {
    // Who edits on the left, the backend in the middle, what it talks to on the right.
    wide: {
      cell: { x: 210, y: 76 },
      chip: 140,
      at: {
        app: [0, 0],
        agents: [0, 2],
        api: [1, 1],
        mongo: [2, 0],
        ai: [2, 1],
        apps: [2, 2],
      },
    },
    // A spine down the left (app, backend, agents) that fans out to the right.
    narrow: {
      cell: { x: 188, y: 92 },
      chip: 148,
      at: {
        app: [0, 0],
        api: [0, 1],
        agents: [0, 2],
        mongo: [1, 0],
        ai: [1, 1],
        apps: [1, 2],
      },
    },
  },
};

/* ------------------------------------------------------------------ */
/* e. Prospektor                                                        */
/* ------------------------------------------------------------------ */

const PROSPEKTOR: Diagram = {
  id: "prospektor",
  title: "Prospektor: an API queues searches for workers that read a places lake and crawl business sites into Postgres",
  caption: "Every value keeps where it came from.",
  nodes: [
    {
      id: "clients",
      label: "Clients",
      sub: "dashboard · CLI · MCP",
      kind: "external",
      detail: "The dashboard, the CLI and the MCP server all run the same search.",
    },
    {
      id: "api",
      label: "API",
      sub: "FastAPI",
      kind: "service",
      detail: "Checks the request, records it and queues the work. It never does the work itself.",
    },
    {
      id: "workers",
      label: "Workers",
      sub: "search · crawl · enrich",
      kind: "service",
      detail: "One Python image runs every role, fed by a queue on Redis. A restart resumes a search, it never fails it.",
    },
    {
      id: "lake",
      label: "Places lake",
      sub: "Overture · DuckDB",
      kind: "store",
      detail: "Open place data as Parquet files. DuckDB reads only the part inside the search area.",
    },
    {
      id: "sites",
      label: "Business sites",
      sub: "polite crawl",
      kind: "external",
      detail: "Each business's own website, read with robots.txt respected and one request at a time per site.",
    },
    {
      id: "pg",
      label: "Postgres",
      sub: "searches · leads",
      kind: "store",
      detail: "The truth for every search and lead. Each organisation sees only its own rows.",
    },
    {
      id: "leads",
      label: "Leads",
      sub: "map · CSV · HubSpot",
      kind: "external",
      detail: "A deduplicated list with website, phone and email, and the page each value came from.",
    },
  ],
  edges: [
    { from: "clients", to: "api" },
    { from: "api", to: "workers", label: "queue" },
    { from: "workers", to: "lake", label: "places" },
    { from: "workers", to: "sites", label: "crawl" },
    { from: "workers", to: "pg" },
    { from: "pg", to: "leads" },
  ],
  layouts: {
    // The request runs left to right. Workers reach up to the lake and down to the web.
    wide: {
      cell: { x: 176, y: 88 },
      chip: 132,
      at: {
        clients: [0, 1],
        api: [1, 1],
        workers: [2, 1],
        lake: [2, 0],
        sites: [2, 2],
        pg: [3, 1],
        leads: [4, 1],
      },
    },
    // The same run top to bottom. Workers fan out to the right.
    narrow: {
      cell: { x: 200, y: 80 },
      chip: 148,
      at: {
        clients: [0, 0],
        api: [0, 1],
        workers: [0, 2],
        lake: [1, 1],
        sites: [1, 3],
        pg: [0, 3],
        leads: [0, 4],
      },
    },
  },
};

/* ------------------------------------------------------------------ */
/* f. Extrakter                                                         */
/* ------------------------------------------------------------------ */

const EXTRAKTER: Diagram = {
  id: "extrakter",
  title: "Extrakter: a collector reads the tab, the side panel turns the snapshot into files, all in the browser",
  caption: "Everything runs in your browser.",
  nodes: [
    {
      id: "tab",
      label: "Your tab",
      sub: "the live page",
      kind: "external",
      detail: "Any page you have open, including pages behind a login.",
    },
    {
      id: "collector",
      label: "Collector",
      sub: "reads the DOM",
      kind: "service",
      detail: "Runs in the page's isolated world and returns a plain snapshot. It has no network access of its own.",
    },
    {
      id: "panel",
      label: "Side panel",
      sub: "React",
      kind: "service",
      detail: "Asks for site access on first use, fetches the stylesheets the page cannot read, and runs the downloads.",
    },
    {
      id: "core",
      label: "Core",
      sub: "pure functions",
      kind: "service",
      detail: "Turns the snapshot into an extraction and the extraction into files. Unit tested against fixtures.",
    },
    {
      id: "files",
      label: "Downloads",
      sub: "PDF · DESIGN.md · ZIP",
      kind: "store",
      detail: "19 formats, from a PDF brand report to a Tailwind theme and design tokens.",
    },
    {
      id: "crawl",
      label: "Site crawl",
      sub: "background tabs",
      kind: "service",
      detail: "Reads the sitemap and the page's navigation, then reads each route with the same collector, three at a time.",
    },
    {
      id: "lookups",
      label: "Public lookups",
      sub: "DNS · Wikidata",
      kind: "external",
      detail: "Email checks over DNS and company facts from Wikidata. Only when you ask.",
    },
  ],
  edges: [
    { from: "tab", to: "collector" },
    { from: "collector", to: "panel", label: "snapshot" },
    { from: "panel", to: "core" },
    { from: "core", to: "files" },
    { from: "panel", to: "crawl", sides: { wide: ["t", "r"] } },
    { from: "crawl", to: "collector" },
    { from: "panel", to: "lookups" },
  ],
  layouts: {
    // Tab to file along the middle. The crawl loops back above, lookups hang below.
    wide: {
      cell: { x: 190, y: 88 },
      chip: 132,
      at: {
        tab: [0, 1],
        collector: [1, 1],
        panel: [2, 1],
        core: [3, 1],
        files: [4, 1],
        crawl: [1, 0],
        lookups: [2, 2],
      },
    },
    // Tab to file down the left. The panel reaches right, up to the crawl and down to lookups.
    narrow: {
      cell: { x: 200, y: 80 },
      chip: 148,
      at: {
        tab: [0, 0],
        collector: [0, 1],
        panel: [0, 2],
        core: [0, 3],
        files: [0, 4],
        crawl: [1, 1],
        lookups: [1, 3],
      },
    },
  },
};

/* ------------------------------------------------------------------ */
/* g. Inboxkit                                                          */
/* ------------------------------------------------------------------ */

const INBOXKIT: Diagram = {
  id: "inboxkit",
  title: "Inboxkit: a dashboard and an API set up domains, DNS records and mailboxes for cold email",
  caption: "Domain, DNS and mailbox setup, done by API.",
  nodes: [
    {
      id: "dashboard",
      label: "Dashboard",
      sub: "React",
      kind: "service",
      detail: "Set up mailboxes in bulk instead of one at a time.",
    },
    {
      id: "api",
      label: "API",
      sub: "REST + webhooks",
      kind: "service",
      detail: "The whole setup runs over REST APIs and webhooks, not by hand.",
    },
    {
      id: "domains",
      label: "Domains",
      sub: "for cold email",
      kind: "step",
      detail: "Each sending domain is set up automatically.",
    },
    {
      id: "dns",
      label: "DNS records",
      sub: "SPF · DKIM · DMARC",
      kind: "step",
      detail: "The records that tell inboxes a domain's mail can be trusted.",
    },
    {
      id: "mailboxes",
      label: "Mailboxes",
      sub: "in bulk",
      kind: "store",
      detail: "Mailboxes on each domain, ready for cold email.",
    },
  ],
  edges: [
    { from: "dashboard", to: "api" },
    { from: "api", to: "domains" },
    { from: "domains", to: "dns" },
    { from: "dns", to: "mailboxes" },
  ],
  layouts: {
    wide: {
      cell: { x: 156, y: 80 },
      chip: 132,
      at: {
        dashboard: [0, 0],
        api: [1, 0],
        domains: [2, 0],
        dns: [3, 0],
        mailboxes: [4, 0],
      },
    },
    narrow: {
      cell: { x: 180, y: 70 },
      chip: 176,
      at: {
        dashboard: [0, 0],
        api: [0, 1],
        domains: [0, 2],
        dns: [0, 3],
        mailboxes: [0, 4],
      },
    },
  },
};

export const DIAGRAMS: Record<DiagramId, Diagram> = {
  gtm: GTM,
  scout: SCOUT,
  tryzen: TRYZEN,
  godraw: GODRAW,
  prospektor: PROSPEKTOR,
  extrakter: EXTRAKTER,
  inboxkit: INBOXKIT,
};
