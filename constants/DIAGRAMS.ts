/**
 * Data for the interactive diagrams in components/showcase/FlowDiagram.tsx.
 *
 * Facts only:
 * - gtm:    the cold email post (content/writing/cold-email-8-percent-reply-rate.mdx)
 * - scout:  constants/RESUME.ts and constants/ENGINEERING.ts
 * - tryzen: the Tryzen README's architecture section (public parts only)
 *
 * Positions are grid cells, not pixels: [column, row] (plus optional spans).
 * FlowDiagram turns them into pixels and picks which side of each node an
 * edge leaves from, so a layout is just a small table per breakpoint.
 */

export type DiagramId = "gtm" | "scout" | "tryzen";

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
      detail: "Workflow code stays deterministic; every bit of I/O runs in these workers.",
    },
    {
      id: "linkedin",
      label: "LinkedIn client",
      sub: "TLS impersonation · Patchright fallback",
      kind: "external",
      detail: "HTTP with Chrome's TLS and HTTP/2 fingerprint; a pinned Chrome via Patchright when HTTP can't. Always through the sender's proxy.",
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

export const DIAGRAMS: Record<DiagramId, Diagram> = {
  gtm: GTM,
  scout: SCOUT,
  tryzen: TRYZEN,
};
