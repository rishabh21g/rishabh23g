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

/** One dated step. `date` is short and mono, e.g. "Nov 2025" or "15 Nov 2026". */
export type EngineeringMilestone = { date: string; label: string };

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
  timeline: EngineeringMilestone[];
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
    timeline: [
      { date: "May 2026", label: "Joined Enrich Labs." },
      { date: "26 Jul 2026", label: "First decision record: Go and Python, datastores added in phases." },
      { date: "7 Aug 2026", label: "One batch engine for every batched route." },
      { date: "28 Aug 2026", label: "Common Crawl ingestion, ranked by domain authority." },
      { date: "3–7 Sep 2026", label: "Production load tests and a latency audit on the fleet." },
      { date: "26 Sep 2026", label: "Moved into one monorepo: 1,011 files, about 153k lines." },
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
    timeline: [
      { date: "Nov–Dec 2025", label: "First commit, then realtime collaboration on Yjs." },
      { date: "Jun 2026", label: "Fastify backend and Yjs relay, then AI diagram generation." },
      { date: "Jul–Aug 2026", label: "Electron desktop app, LiveKit voice and the MCP endpoint." },
      { date: "17 Sep 2026", label: "Google Drive, Notion and GitHub. Published boards get real preview cards." },
      { date: "1 Oct 2026", label: "Voting sessions, cursor chat, reactions and image crop." },
      { date: "13 Oct 2026", label: "Import from Excalidraw, draw.io, tldraw, Visio, Miro and FigJam." },
      { date: "16 Oct 2026", label: "Native mind maps. Billing moved to Dodo Payments." },
      { date: "6 Dec 2026", label: "Moved to godraw.online. Miro and FigJam import announced as live." },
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
    problem:
      "A LinkedIn account must never do two things at once and must stay inside its limits across every campaign it is in. Every action has to look like that person's own browser.",
    architecture: [
      "A Next.js app talks to a Fastify API. The API writes data and its event in one MongoDB transaction, then starts or signals Temporal workflows.",
      "Temporal runs one serial workflow per sender, plus workflows per lead, campaign and import. Workers do all the I/O.",
      "An outbox relay tails MongoDB's change stream into Redpanda. Consumers build stats, send webhooks, sync CRMs and push live updates over Socket.IO.",
      "Our own LinkedIn client sends over HTTP with Chrome's TLS fingerprint. A pinned Chrome driven by Patchright covers UI-only actions and fallbacks, always through the sender's proxy.",
      "A hosted MCP server gives Claude.ai, ChatGPT and Cursor 68 tools over the public API. It signs in with OAuth 2.1 or an API key.",
      "One connector SDK runs HubSpot, Attio, Breakcold and cold email tools. Zapier, Make and n8n apps sit on the same public API.",
    ],
    decisions: [
      {
        decision: "One Temporal workflow per LinkedIn account.",
        why: "It acts like a single-threaded actor, so quotas hold across campaigns and a one-day wait survives a restart.",
      },
      {
        decision: "Temporal for commands, Redpanda for facts.",
        why: "Things that must happen once run as workflows. Things that already happened fan out to many readers.",
      },
      {
        decision: "Never retry a write blindly.",
        why: "If an invite's outcome is unknown, a read must prove it did not land. Then up to 3 HTTP tries and 3 in the browser.",
      },
      {
        decision: "Stateless MCP replicas.",
        why: "An MCP session would pin a client to one replica. Without it, scaling means adding replicas and a dying one loses nothing.",
      },
      {
        decision: "Our own login first, a shared session as the fallback.",
        why: "In a live test, a session copied from the owner's browser was signed out on our first call. Our own login with the authenticator code stayed connected next to it.",
      },
    ],
    hardProblems: [
      {
        problem:
          "The HTTP client copied Chrome 151, but the browser path ran Chrome 157, so one account showed two different fingerprints.",
        solution:
          "Each sender now uses one pinned Chrome for Testing major for both paths, behind one lock. A re-measure through a real proxy matched JA4.",
      },
      {
        problem: "There is no public API for LinkedIn messaging and invites.",
        solution:
          "I captured HAR files from my own account, built the HTTP driver offline against them, then sent the first live invite, message and reply on 17\u00a0Nov.",
      },
      {
        problem:
          "A user connected through the extension and was signed out of LinkedIn and Tryzen at once. We carried 5 cookies and dropped the ones LinkedIn set between calls, so we looked like a new device.",
        solution:
          "The extension now captures the whole LinkedIn cookie jar. It is encrypted at rest and kept across calls in Chrome's order.",
      },
      {
        problem:
          "Temporal defaults to 4 history shards and a store can never change that count. It capped how many workflows update at once, whatever servers we added.",
        solution:
          "I moved production to a fresh store with 512 shards. Every sender workflow was exported with its state and restarted with the same waits.",
      },
    ],
    results: [
      { value: "1,172", label: "commits in 3 weeks" },
      { value: "23", label: "apps in each release" },
      { value: "68", label: "MCP tools" },
      { value: "0", label: "errors in 1,500 MCP load-test calls" },
      { value: "512", label: "Temporal history shards" },
      { value: "48", label: "partitions on the busiest topics" },
    ],
    timeline: [
      { date: "15 Nov 2026", label: "Monorepo, outbox relay, event catalog and sender workflow." },
      { date: "17 Nov 2026", label: "First live invite, message and reply over our HTTP client." },
      { date: "18 Nov 2026", label: "Public API keys, signed webhooks, white-label and the docs site." },
      { date: "20 Nov 2026", label: "Streamed LinkedIn sign-in, deployed to production." },
      { date: "1 Dec 2026", label: "Temporal on 512 shards. Company search imports live." },
      { date: "2 Dec 2026", label: "tryzen.co live. Hosted MCP server and HubSpot sync released." },
      { date: "3 Dec 2026", label: "Full LinkedIn cookie jar released to all 23 apps." },
      { date: "4 Dec 2026", label: "Sales Navigator lead search import." },
    ],
    stack: [
      "TypeScript",
      "Next.js",
      "Fastify",
      "MongoDB",
      "Temporal",
      "Redpanda",
      "Socket.IO",
      "impit",
      "Patchright",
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
    timeline: [
      { date: "3 Oct 2026", label: "v1: CLI, HTTP API and web app, deployed." },
      { date: "4 Oct 2026", label: "v2: Postgres, Taskiq workers, accounts, credits and the places lake." },
      { date: "8 Oct 2026", label: "HubSpot push and place suggestions. v1 API removed." },
      { date: "9 Oct 2026", label: "Lake ingest hardened for production." },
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
    timeline: [
      { date: "3 Oct 2026", label: "Core, side panel, landing page and email checks." },
      { date: "12 Oct 2026", label: "Full-page screenshots." },
      { date: "15 Oct 2026", label: "DESIGN.md export for AI coding agents." },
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
    timeline: [],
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
