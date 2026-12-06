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
    architecture: [
      "A Go gateway handles API keys, quotas and rate limits. Every route returns the same envelope, and batched routes answer inline or as a job.",
      "The ingest side crawls, fetches, parses, embeds and indexes. It is seeded from Common Crawl and from search engines, which only ever supply URLs to crawl.",
      "The query side runs keyword search in OpenSearch and vector search in Qdrant, fuses the two lists with RRF and reranks with ONNX models on CPU.",
      "Fetching climbs five tiers, cheapest first: plain HTTP, TLS impersonation, residential proxy, headless browser, then headful Chrome.",
      "Answers cite their sources per claim. Other services build brand profiles, find entities from a prompt and take screenshots.",
      "13 services in Docker Compose on Dokploy, over Postgres, Redis, R2, OpenSearch and Qdrant, on six boxes.",
    ],
    decisions: [
      {
        decision: "Serve only from our own index.",
        why: "A search engine can suggest URLs to crawl but never shows up in a response, so results stay ours.",
      },
      {
        decision: "Go for network services, Python for models and fetching.",
        why: "TLS impersonation with curl_cffi has no Go equivalent, and the model tooling lives in Python.",
      },
      {
        decision: "One batch engine for every batched route.",
        why: "Postgres holds the truth and Redis Streams only wakes workers up. Claims are compare-and-set updates, so recovery is a few Postgres sweeps.",
      },
      {
        decision: "Store Common Crawl coordinates, not pages.",
        why: "A row is about 250 bytes instead of 360 KB of HTML. A million documents is 250 MB, and re-parsing is one range read.",
      },
      {
        decision: "Inline and batch calls must agree.",
        why: "One resolver builds the options for both paths, so a batch job returns exactly what the inline call would.",
      },
    ],
    hardProblems: [
      {
        problem:
          "Reranking cut search throughput about 15×, from 30 to 2\u00a0req/s. Heavy live-crawl queries made normal searches 3.4× slower while no box went above 20% CPU.",
        solution:
          "Load tests traced it to queueing in a 4-slot rerank semaphore. I gave the reranker 8 cores and 4 ONNX threads and capped how many documents a live-crawl query can send it.",
      },
      {
        problem:
          "A burst of company lookups wedged the fetch worker. Extract returned 503 for about 20 minutes and the worker did not recover on its own.",
        solution:
          "The worker now sheds excess requests at the door with 429. Not 503, because the gateway retries 503 twice and would have tripled the load.",
      },
      {
        problem: "The extract cache was written on every call and never read, so every repeat fetched the page again.",
        solution:
          "A 24-hour default freshness plus a 5-minute search response cache. In production, extract went from 688 ms to 3 to 5 ms and a repeated search from about 1.2 s to 12 ms.",
      },
    ],
    results: [
      { value: "13", label: "services" },
      { value: "6", label: "VPS, 16 cores each" },
      { value: "100 req/s", label: "in production" },
      { value: "86 ms", label: "p95 instant search at 30 req/s" },
      { value: "~68", label: "design chapters" },
      { value: "21", label: "decision records" },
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
    architecture: [
      "A React and Vite app draws on layered HTML5 canvases. Each layer redraws only when marked dirty, with no constant animation loop.",
      "Canvas content is a Yjs document. It syncs over WebSockets and is cached in IndexedDB, so it works offline and catches up on reconnect.",
      "One Fastify and TypeScript backend serves the REST API and the Yjs relay on the same host. The relay keeps a live document per room and saves it to MongoDB.",
      "AI runs on Gemini: a copilot, diagram generation and ink recognition. An MCP server with OAuth 2.1 lets Claude or Cursor read boards and draw on them.",
      "Connected apps share one OAuth grant vault with sealed tokens. Boards go out to Google Drive, Notion and GitHub and come in from Miro and FigJam.",
      "A Next.js site and dashboard, an Electron desktop app and self-hosted LiveKit voice. The app runs on Vercel and the API on Dokploy behind Cloudflare.",
    ],
    decisions: [
      {
        decision: "A stateful relay, not a byte forwarder.",
        why: "Browsers throttle background tabs, so late joiners sync from the server instead of waiting on the author's tab.",
      },
      {
        decision: "One backend for REST and realtime.",
        why: "In Jun 2026 I replaced the earlier Go backend with Fastify. Auth, plans and the relay now share one service.",
      },
      {
        decision: "Agents write through the CRDT.",
        why: "MCP, AI diagrams and imports all write Yjs, so anyone with the board open sees the change appear live.",
      },
      {
        decision: "Features switch on from the server.",
        why: "A feature is on only when its keys are configured. Otherwise its routes are not registered and the UI hides it. Integrations and payments work this way.",
      },
      {
        decision: "Imports convert in the browser.",
        why: "The backend's converters are bundled into the app, so Excalidraw, draw.io, tldraw and Visio files open offline.",
      },
    ],
    hardProblems: [
      {
        problem:
          "Presence traffic grows with the square of room size. In a load test with 150 peers the relay sent 134k messages a second.",
        solution:
          "Above 10 people the relay merges cursor and presence updates and sends them every 16 ms. That is 13k messages a second at 150 peers, and the relay held 400 locally with an 8 ms p95. Live since Oct 2026.",
      },
      {
        problem: "Saving a big board rewrote the whole document on the shared event loop and stalled everyone's sessions.",
        solution:
          "Saves now append a small update to a log next to a snapshot. A background compactor folds them together. Yjs updates converge in any order, so rows need no sequence number.",
      },
      {
        problem: "Diagrams with many bound arrows lagged after every edit because each lookup scanned every object.",
        solution:
          "A memoized id-to-object map. The first frame after an edit at 5,000 objects went from 15.8 s to 288 ms, 55× faster.",
      },
      {
        problem:
          "Every published board unfurled as the GoDraw homepage. The app is one static shell with site-wide preview tags.",
        solution:
          "Vercel edge middleware rewrites each published page's head with the board's title and a 1200×630 image the app renders on publish. It also made the no-index toggle work, which had been ignored.",
      },
    ],
    results: [
      { value: "200+", label: "active users" },
      { value: "3k", label: "weekly visits" },
      { value: "400", label: "peers in one room, local test" },
      { value: "~10×", label: "fewer relay messages at 150 peers" },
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
    // Details kept private on purpose. The diagram (constants/DIAGRAMS.ts) shows the shape.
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
    architecture: [
      "Discovery reads Overture Maps places from GeoParquet files in object storage, queried with DuckDB. OpenStreetMap turns a region name into coordinates.",
      "A crawler reads each business's own site, respecting robots.txt and one request at a time per site. It records the page every value came from.",
      "One Python image runs as the FastAPI API, search, crawl and enrich workers and a scheduler, with Taskiq on Redis streams.",
      "Postgres 16 holds accounts, credits and results behind row-level security. A Next.js dashboard shows results on a MapLibre map.",
      "The CLI and an MCP server run the same pipeline locally, with no account.",
    ],
    decisions: [
      {
        decision: "Keep bulk places in a lake, not Postgres.",
        why: "Parquet sorted by a spatial key lets DuckDB skip row groups outside the search area.",
      },
      {
        decision: "Releases are immutable.",
        why: "A search records which release it read, so a refresh mid-search or a resume after a restart sees the same data.",
      },
      {
        decision: "Only Taskiq's stream broker, acknowledged after the task returns.",
        why: "The list and pub/sub brokers lose a message when a worker is killed.",
      },
      {
        decision: "One connector framework with a planner.",
        why: "Free bulk sources run first. Paid customer-key sources run only when a search names them and sets a budget.",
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
      {
        problem: "Opt-outs must hold everywhere without storing the addresses.",
        solution: "A suppression list stored only as SHA-256 hashes, applied to every interface.",
      },
    ],
    results: [
      { value: "~1,300", label: "tests" },
      { value: "20", label: "decision records" },
      { value: "35", label: "commits in a week" },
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
    architecture: [
      "A small collector runs in the page's isolated world. It reads the DOM and returns a plain snapshot, with no network access of its own.",
      "Pure functions in the side panel turn the snapshot into an extraction and the extraction into files.",
      "The panel fetches cross-origin stylesheets the page cannot read, and handles permissions and downloads.",
      "Exports: PDF, markdown, a DESIGN.md for coding agents, JSON, CSS variables, a Tailwind theme, design tokens, CSV and a ZIP.",
    ],
    decisions: [
      {
        decision: "No backend and no telemetry.",
        why: "Everything runs in the browser. Network calls happen only when the user asks for them.",
      },
      {
        decision: "Ask for site access on first use, not at install.",
        why: "The install prompt stays quiet. If access is declined, coverage is marked partial.",
      },
      {
        decision: "Port Scout's brand rules to TypeScript.",
        why: "Its rules came with their test cases, and the live DOM adds computed styles and loaded fonts.",
      },
    ],
    hardProblems: [
      {
        problem: "Stylesheets from other origins cannot be read from the page.",
        solution: "The extension fetches them with host access and reports coverage honestly when it cannot.",
      },
      {
        problem: "Full-page screenshots of long pages.",
        solution: "Scroll and stitch the captures into one image.",
      },
    ],
    results: [
      { value: "420", label: "unit tests" },
      { value: "9", label: "export formats" },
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
    architecture: ["Automates the domain, DNS and mailbox setup that is usually done by hand."],
    decisions: [],
    hardProblems: [],
    results: [],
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
