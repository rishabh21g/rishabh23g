import { RiOpenaiFill } from "react-icons/ri";
import type { Icon as PhosphorIcon } from "@phosphor-icons/react";
import {
  AddressBookIcon,
  AtIcon,
  BankIcon,
  BezierCurveIcon,
  BuildingsIcon,
  CrosshairIcon,
  DatabaseIcon,
  EnvelopeSimpleOpenIcon,
  EyeIcon,
  GhostIcon,
  GlobeIcon,
  GraphIcon,
  HardDrivesIcon,
  LightningIcon,
  MapPinAreaIcon,
  MaskHappyIcon,
  MicrophoneIcon,
  NetworkIcon,
  PaperPlaneTiltIcon,
  PhoneIcon,
  PlanetIcon,
  PulseIcon,
  RocketIcon,
  ScanIcon,
  ShieldCheckIcon,
  StackIcon as LayersIcon,
  TableIcon,
  TargetIcon,
  TrayIcon,
  UserFocusIcon,
  VideoCameraIcon,
  WebhooksLogoIcon,
} from "@phosphor-icons/react/dist/ssr";
import type { IconType } from "react-icons";
import { FaAws, FaLinkedin, FaSalesforce } from "react-icons/fa";
import {
  SiAnthropic,
  SiApachekafka,
  SiBun,
  SiClaude,
  SiCloudflare,
  SiCurl,
  SiDocker,
  SiDuckdb,
  SiElectron,
  SiExpo,
  SiFastapi,
  SiFastify,
  SiFramer,
  SiGin,
  SiGmail,
  SiGo,
  SiGooglechrome,
  SiCaldotcom,
  SiCalendly,
  SiG2,
  SiGooglecalendar,
  SiGooglesheets,
  SiHubspot,
  SiJavascript,
  SiK6,
  SiLivekit,
  SiMake,
  SiMinio,
  SiModelcontextprotocol,
  SiMongodb,
  SiN8N,
  SiNextdotjs,
  SiNginx,
  SiNodedotjs,
  SiOpensearch,
  SiOpenstreetmap,
  SiPostgresql,
  SiPuppeteer,
  SiPython,
  SiReact,
  SiRedis,
  SiResend,
  SiShadcnui,
  SiSocketdotio,
  SiSqlite,
  SiTailwindcss,
  SiTemporal,
  SiTypescript,
  SiUbuntu,
  SiVercel,
  SiVite,
  SiWireguard,
  SiZapier,
} from "react-icons/si";

/**
 * The tools on the minimal home page's Stack section, built from what the
 * projects actually run (RESUME skills, Tryzen, Prospektor, Harvey).
 *
 * Icons are Simple Icons brand marks (react-icons/si) where one exists.
 * LinkedIn and AWS are no longer in Simple Icons, so they use the Font
 * Awesome brand marks; brands with no mark in either set fall back to a
 * neutral Phosphor icon and have no `color`.
 */

export type StackIcon = IconType | PhosphorIcon;

export type StackItem = {
  name: string;
  icon: StackIcon;
  /** Official brand mark in public/logos/tools/ (site icon), shown instead of `icon` when set. */
  logo?: string;
  /** Brand hex shown on hover. Omitted for generic fallback icons. */
  color?: string;
};

export type StackGroup = { label: string; items: StackItem[] };

export const ENGINEERING_STACK: StackGroup[] = [
  {
    label: "Languages",
    items: [
      { name: "Go", icon: SiGo, color: "#00ADD8" },
      { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
      { name: "Python", icon: SiPython, color: "#3776AB" },
      { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
      { name: "SQL", icon: DatabaseIcon },
    ],
  },
  {
    label: "Backend & data",
    items: [
      { name: "Node.js", icon: SiNodedotjs, color: "#5FA04E" },
      { name: "Bun", icon: SiBun, color: "#000000" },
      { name: "FastAPI", icon: SiFastapi, color: "#009688" },
      { name: "Gin", icon: SiGin, color: "#008ECF" },
      { name: "Fastify", icon: SiFastify, color: "#000000" },
      { name: "gRPC", logo: "/logos/tools/grpc.png", icon: NetworkIcon },
      { name: "Temporal", icon: SiTemporal, color: "#000000" },
      { name: "Kafka / Redpanda", icon: SiApachekafka, color: "#231F20" },
      { name: "WebSockets", icon: SiSocketdotio, color: "#010101" },
      { name: "PostgreSQL", icon: SiPostgresql, color: "#4169E1" },
      { name: "Redis", icon: SiRedis, color: "#FF4438" },
      { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
      // DuckDB's brand yellow (#FFF000) disappears on white, so its black ink is used.
      { name: "DuckDB", icon: SiDuckdb, color: "#000000" },
      { name: "SQLite", icon: SiSqlite, color: "#003B57" },
      { name: "Qdrant", logo: "/logos/tools/qdrant.png", icon: GraphIcon },
      { name: "OpenSearch", icon: SiOpensearch, color: "#005EB8" },
      { name: "MinIO", icon: SiMinio, color: "#C72E49" },
      { name: "Cloudflare R2", icon: SiCloudflare, color: "#F38020" },
      { name: "AWS S3", icon: FaAws, color: "#FF9900" },
    ],
  },
  {
    label: "Infra & ops",
    items: [
      { name: "Docker", icon: SiDocker, color: "#2496ED" },
      { name: "Dokploy", logo: "/logos/tools/dokploy.png", icon: RocketIcon },
      { name: "Nginx", icon: SiNginx, color: "#009639" },
      { name: "Cloudflare", icon: SiCloudflare, color: "#F38020" },
      { name: "WireGuard", icon: SiWireguard, color: "#88171A" },
      { name: "Ubuntu", icon: SiUbuntu, color: "#E95420" },
      { name: "k6", icon: SiK6, color: "#7D64FF" },
      { name: "Beszel", logo: "/logos/tools/beszel.png", icon: PulseIcon },
      { name: "Vercel", icon: SiVercel, color: "#000000" },
    ],
  },
  {
    label: "Frontend",
    items: [
      { name: "Next.js", icon: SiNextdotjs, color: "#000000" },
      { name: "React", icon: SiReact, color: "#61DAFB" },
      { name: "React Native", icon: SiReact, color: "#61DAFB" },
      { name: "Expo", icon: SiExpo, color: "#000020" },
      { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4" },
      { name: "shadcn/ui", icon: SiShadcnui, color: "#000000" },
      { name: "Framer Motion", icon: SiFramer, color: "#0055FF" },
      { name: "Yjs (CRDTs)", logo: "/logos/tools/yjs.png", icon: BezierCurveIcon },
    ],
  },
  {
    label: "AI & agents",
    items: [
      { name: "Claude API", icon: SiAnthropic, color: "#191919" },
      { name: "Claude Code", icon: SiClaude, color: "#D97757" },
      { name: "MCP", icon: SiModelcontextprotocol, color: "#000000" },
      { name: "OpenAI / Codex", icon: RiOpenaiFill, color: "#0A0A0A" },
    ],
  },
  {
    label: "Scraping & crawling",
    items: [
      { name: "Playwright", logo: "/logos/tools/playwright.png", icon: MaskHappyIcon },
      { name: "Patchright", icon: ShieldCheckIcon },
      { name: "Puppeteer", icon: SiPuppeteer, color: "#40B5A4" },
      { name: "Cloak Browser", icon: GhostIcon },
      { name: "curl-cffi", icon: SiCurl, color: "#073551" },
      { name: "Common Crawl", logo: "/logos/tools/commoncrawl.png", icon: GlobeIcon },
    ],
  },
];

// GTM tools Rishabh builds with and integrates (enrichment waterfalls, signals,
// sending infra, CRMs, meetings). Tools without a Simple Icons mark use a neutral
// icon; colours are only set for real brand marks.
export const GTM_STACK: StackGroup[] = [
  {
    label: "Data & enrichment",
    items: [
      { name: "Clay", logo: "/logos/tools/clay.png", icon: TableIcon },
      { name: "Prospeo", logo: "/logos/tools/prospeo.png", icon: UserFocusIcon },
      { name: "Apollo", logo: "/logos/tools/apollo.png", icon: PlanetIcon },
      { name: "Lusha", logo: "/logos/tools/lusha.png", icon: AddressBookIcon },
      { name: "Findymail", logo: "/logos/tools/findymail.png", icon: AtIcon },
      { name: "Coresignal", logo: "/logos/tools/coresignal.png", icon: BuildingsIcon },
      { name: "Apify", logo: "/logos/tools/apify.png", icon: ScanIcon },
      { name: "Overture Maps", logo: "/logos/tools/overture.png", icon: MapPinAreaIcon },
      { name: "OpenStreetMap", icon: SiOpenstreetmap, color: "#7EBC6F" },
    ],
  },
  {
    label: "Verification",
    items: [
      { name: "MillionVerifier", logo: "/logos/tools/millionverifier.png", icon: EnvelopeSimpleOpenIcon },
      { name: "BounceBan", logo: "/logos/tools/bounceban.png", icon: ShieldCheckIcon },
    ],
  },
  {
    label: "Signals & intent",
    items: [
      { name: "TheirStack", logo: "/logos/tools/theirstack.png", icon: LayersIcon },
      { name: "RB2B", logo: "/logos/tools/rb2b.png", icon: CrosshairIcon },
      { name: "Leadfeeder", logo: "/logos/tools/leadfeeder.png", icon: EyeIcon },
      { name: "G2", icon: SiG2, color: "#FF492C" },
      { name: "Public filings & news", icon: BankIcon },
    ],
  },
  {
    label: "Outbound & sending",
    items: [
      { name: "PlusVibe", logo: "/logos/tools/plusvibe.png", icon: PaperPlaneTiltIcon },
      { name: "Instantly", logo: "/logos/tools/instantly.png", icon: LightningIcon },
      { name: "Smartlead", logo: "/logos/tools/smartlead.png", icon: TrayIcon },
      { name: "Inboxkit", logo: "/logos/tools/inboxkit.png", icon: HardDrivesIcon },
      { name: "LinkedIn", icon: FaLinkedin, color: "#0A66C2" },
      { name: "Gmail", icon: SiGmail, color: "#EA4335" },
      { name: "Resend", icon: SiResend, color: "#000000" },
    ],
  },
  {
    label: "CRM",
    items: [
      { name: "HubSpot", icon: SiHubspot, color: "#FF7A59" },
      { name: "Salesforce", icon: FaSalesforce, color: "#00A1E0" },
      { name: "Pipedrive", logo: "/logos/tools/pipedrive.png", icon: TargetIcon },
      { name: "Attio", logo: "/logos/tools/attio.png", icon: AddressBookIcon },
    ],
  },
  {
    label: "Meetings & calls",
    items: [
      { name: "Calendly", icon: SiCalendly, color: "#006BFF" },
      { name: "Cal.com", icon: SiCaldotcom, color: "#292929" },
      { name: "Google Calendar", icon: SiGooglecalendar, color: "#4285F4" },
      { name: "Fathom", logo: "/logos/tools/fathom.png", icon: VideoCameraIcon },
      { name: "Fireflies", logo: "/logos/tools/fireflies.png", icon: MicrophoneIcon },
      { name: "Aircall", logo: "/logos/tools/aircall.png", icon: PhoneIcon },
    ],
  },
  {
    label: "Automation",
    items: [
      { name: "n8n", icon: SiN8N, color: "#EA4B71" },
      { name: "Zapier", icon: SiZapier, color: "#FF4F00" },
      { name: "Make", icon: SiMake, color: "#6D00CC" },
      { name: "Google Sheets", icon: SiGooglesheets, color: "#34A853" },
      { name: "Webhooks", icon: WebhooksLogoIcon },
    ],
  },
];

/**
 * Tools named in case studies and tags that aren't on the Stack grid, so
 * techIcon() can still give them a mark.
 */
const EXTRA_ICONS: StackItem[] = [
  { name: "Vite", icon: SiVite, color: "#646CFF" },
  { name: "Electron", icon: SiElectron, color: "#47848F" },
  { name: "LiveKit", icon: SiLivekit },
  { name: "Chrome", icon: SiGooglechrome, color: "#4285F4" },
];

/** Other spellings of a tool → the canonical `name` above (all lowercase). */
const TECH_ALIASES: Record<string, string> = {
  golang: "go",
  ts: "typescript",
  js: "javascript",
  node: "node.js",
  nodejs: "node.js",
  next: "next.js",
  nextjs: "next.js",
  "next 16": "next.js",
  postgres: "postgresql",
  kafka: "kafka / redpanda",
  redpanda: "kafka / redpanda",
  websocket: "websockets",
  "socket.io": "websockets",
  "y-websocket": "yjs (crdts)",
  yjs: "yjs (crdts)",
  crdts: "yjs (crdts)",
  r2: "cloudflare r2",
  s3: "aws s3",
  tailwind: "tailwind css",
  tailwindcss: "tailwind css",
  shadcn: "shadcn/ui",
  framer: "framer motion",
  motion: "framer motion",
  claude: "claude api",
  anthropic: "claude api",
  openai: "openai / codex",
  codex: "openai / codex",
  "model context protocol": "mcp",
  overture: "overture maps",
  "overture / osm": "overture maps",
  osm: "openstreetmap",
  "google chrome": "chrome",
};

const normalize = (name: string) => name.trim().toLowerCase().replace(/\s+/g, " ");

const TECH_INDEX = new Map<string, StackItem>(
  [...ENGINEERING_STACK, ...GTM_STACK]
    .flatMap((g) => g.items)
    .concat(EXTRA_ICONS)
    .map((item) => [normalize(item.name), item] as const),
);

/**
 * Brand mark for a technology name, matched case-insensitively and through
 * TECH_ALIASES ("Postgres" → PostgreSQL, "Redpanda" → Kafka / Redpanda).
 * Returns undefined for concepts that aren't tools ("Hybrid retrieval", "DNS").
 */
export function techIcon(name: string): { icon: StackIcon; color?: string; logo?: string } | undefined {
  const key = normalize(name);
  const item = TECH_INDEX.get(key) ?? TECH_INDEX.get(TECH_ALIASES[key] ?? "");
  return item ? { icon: item.icon, color: item.color, logo: item.logo } : undefined;
}
