import type { IconType } from "react-icons";
import { BiWindows, BiNetworkChart } from "react-icons/bi";
import { FaSlack } from "react-icons/fa";
import { BsTypescript } from "react-icons/bs";

import {
  FaGithub, FaLinkedin, FaInstagram, FaSpotify, FaJs, FaPython, FaHtml5, FaCss3Alt, FaNodeJs, FaDocker, FaGitAlt, FaNpm
} from "react-icons/fa";
import { FaEarthAsia, FaXTwitter } from "react-icons/fa6";
import { FiMail, FiGlobe } from "react-icons/fi";
import {
  SiExpress, SiGoland, SiLinux, SiNextdotjs, SiRedux, SiShadcnui, SiSupabase, SiTailwindcss, SiVercel
} from "react-icons/si";
import { VscCode } from "react-icons/vsc";
import {
  FaReact, FaDatabase, FaAws
} from "react-icons/fa";
import { FaGolang } from "react-icons/fa6";
import {
  SiNginx, SiPostgresql, SiRedis, SiFirebase, SiSocketdotio, SiExpo,
  SiOpensearch, SiMinio, SiK6, SiCloudflare, SiAnthropic,
  SiMongodb, SiFastify, SiRazorpay, SiWireguard, SiPuppeteer, SiDuckdb, SiLivekit, SiResend, SiTemporal, SiApachekafka, SiFramer
} from "react-icons/si";
import { TbApi, TbVector, TbWebhook, TbRocket, TbActivityHeartbeat, TbDatabaseSearch, TbBrowser, TbGhost, TbPlugConnected, TbTopologyStar, TbBrush } from "react-icons/tb";

export type ResumeLinkKey =
  | "portfolio"
  | "linkedin"
  | "github"
  | "mail"
  | "twitter"
  | "instagram"
  | "spotify"
  | "live"
  | "repo";

export type SkillWithIcon = {
  name: string;
  icon: IconType;
};
export type ResumeLink = {
  key: ResumeLinkKey;
  label: string;
  href: string;
  icon: IconType;
};
export type ResumeSystemItem = {
  name: string;
  meta?: string;
};

export type ResumeSystemsSection = {
  title: string;
  items: ResumeSystemItem[];
};

export type ResumeBasics = {
  name: string;
  headline: string; // short role line
  location: string;
  email: string;
  handle: string;
  age?: number;
  avatarSrc?: string,
  links: ResumeLink[];
};

/** Something shipped inside a job (Experience tab, expanded row). */
export type ResumeExperienceProject = {
  name: string;
  description: string; // one line
};

export type ResumeExperience = {
  company: string;
  role: string;
  start: string; // "Jul 2025"
  end: string;   // "Present"
  location: string; // "Remote"
  highlights: string[];
  techTags?: string[];
  links?: ResumeLink[];
  /** One line on the role, shown first when the row is expanded. */
  summary?: string;
  /** Number first, like ResumeProject.metrics ("100 req/s in production"): it counts up. */
  metrics?: string[];
  projects?: ResumeExperienceProject[];
};

export type ResumeProject = {
  name: string;
  subtitle?: string;
  progress: string;
  metrics?: string[];
  links: ResumeLink[];
  highlights: string[];
  stack?: SkillWithIcon[];
};

export type ResumeEducation = {
  degree: string;
  school: string;
  location?: string;
  start?: string;
  end?: string;
};

export type ResumeAchievement = {
  date: string; // "June 2025"
  title: string;
  org?: string;
  highlights: string[];
  links?: ResumeLink[];
};

export type ResumeSkills = {
  languages: SkillWithIcon[];
  librariesFrameworks: SkillWithIcon[];
  database: SkillWithIcon[];
  toolsOS: SkillWithIcon[];
  theoretical: string[];
};

export type ResumeData = {
  basics: ResumeBasics;
  summary: string
  experience: ResumeExperience[];
  skills: ResumeSkills;
  projects: ResumeProject[];
  client_projects?: ResumeProject[];
  education: ResumeEducation[];
  achievements: ResumeAchievement[];
  systems: ResumeSystemsSection[]
};

// Contact details come from env vars so they aren't hard-coded in the public repo.
// Set them in .env.local (git-ignored) and in the Vercel project settings.
const CONTACT_EMAIL = process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "";
const SPOTIFY_PROFILE_URL = process.env.NEXT_PUBLIC_SPOTIFY_PROFILE_URL ?? "";

export const RESUME: ResumeData = {
  basics: {
    name: "Rishabh Gupta",
    headline: "CTO at a Stealth Startup",
    location: "Saket, New Delhi",
    email: CONTACT_EMAIL,
    handle: "rishabh21g",
    avatarSrc: "/dp.jpeg",
    links: ([
      { key: "portfolio", label: "Portfolio", href: "https://www.rishabh.business/", icon: FiGlobe },
      { key: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/in/rishabh19g/", icon: FaLinkedin },
      { key: "github", label: "GitHub", href: "https://github.com/rishabh21g", icon: FaGithub },
      { key: "mail", label: "Mail", href: `mailto:${CONTACT_EMAIL}`, icon: FiMail },
      { key: "twitter", label: "Twitter", href: "https://x.com/rishabh21g", icon: FaXTwitter },
      { key: "instagram", label: "Instagram", href: "https://www.instagram.com/rishabh_share", icon: FaInstagram },
      { key: "spotify", label: "Spotify", href: SPOTIFY_PROFILE_URL, icon: FaSpotify },
    ] as ResumeLink[]).filter((l) => l.href && l.href !== "mailto:"), // hide links whose env var is unset
  },

  summary: "CTO at a stealth startup, building AI for B2B outbound and inbound that earns replies, not spam. Co-founder of Tryzen and founder of GoDraw. Backend and infrastructure engineer in Go, Python and TypeScript.",

  experience: [
    {
      company: "Stealth Startup",
      role: "CTO",
      start: "Nov 2026",
      end: "Present",
      location: "Remote",
      highlights: [
        "Building **AI for B2B outbound and inbound** that earns replies, not spam.",
      ],
    },
    {
      company: "Enrich Labs / Inboxkit",
      role: "Fullstack Engineer",
      start: "May 2026",
      end: "Nov 2026",
      location: "Onsite - Gurgaon",
      links: [
        { key: "live", label: "enrich.so", href: "https://enrich.so", icon: FaEarthAsia },
      ],
      summary: "Built Scout on my own, a web search API for LLMs and agents, and ran it in production. Also worked on Inboxkit, the cold email side.",
      metrics: [
        "100 req/s in production",
        "13 Go and Python services",
        "6 VPS, 31 containers",
        "700 ms search p50, was 1,288 ms",
        "5 s screenshot p95, was 25 s",
      ],
      highlights: [
        "Built **Scout** solo: an **AI native web search and knowledge API** for LLMs and agents, with its own crawler, index and hybrid retrieval.",
        "Ran its production fleet: **13 Go and Python microservices** on **6 VPS** serving **100 requests per second**. The boxes are split by role and joined over a **WireGuard mesh**, with one Cloudflare fronted box taking public traffic.",
        "Cut **search p50 from 1,288 ms to 700 ms** and **screenshot p95 from 25 s to 5 s** on the same hardware. Load tests showed the limits were container CPU quotas and a semaphore permit leak, not the machines.",
        "Built our own corpus instead of renting an index. **Common Crawl** shards come from public S3 and go through **DuckDB**, are deduped in Redis, then land in **OpenSearch** for keywords and **Qdrant** for vectors. A reranker sorts the merged results.",
        "Wrote a **5 tier fetch chain** for sites that block bots: plain HTTP, TLS fingerprint impersonation, a proxy pool, headless Chromium, then Puppeteer. It sits on a Postgres crawl frontier with Redis priority queues and circuit breakers.",
        "Wrote the **batch engine** every async endpoint runs on. Redis Streams wakes the workers and Postgres holds the truth. Jobs use compare and set instead of locks, and a reaper picks up stuck ones.",
        "Deploys run on **Dokploy**, with contract tests after each one and **Beszel** alerts going to Slack. I **debugged two production outages alone**: a 24 hour indexing stall and a crawl fleet wedge.",
        "On **Inboxkit**, automated domain and DNS setup (**SPF, DKIM, DMARC**) over REST APIs and webhooks, plus a React dashboard for setting up mailboxes in bulk.",
      ],
      projects: [
        { name: "Scout", description: "Search with live crawl, page extract, site maps and crawls, llms.txt, screenshots and company data, behind one API." },
        { name: "Inboxkit", description: "Domain, DNS and mailbox setup for cold email, done by API." },
      ],
      techTags: ["Go", "Python", "gRPC", "Protobuf", "PostgreSQL", "Redis", "OpenSearch", "Qdrant", "DuckDB", "Common Crawl", "curl-cffi", "Puppeteer", "Docker", "Dokploy", "WireGuard", "Cloudflare", "k6", "Beszel", "React"],
    },
    {
      company: "Logicknots",
      role: "Software Development Engineer I",
      start: "Jul 2025",
      end: "Jan 2026",
      location: "Remote",
      summary: "Joined as an intern and was promoted to SDE I. Led a canvas draw editor and a cross platform LMS app, and wrote the Go APIs behind them.",
      highlights: [
        "Promoted from Intern to **SDE I** for leading a **canvas based draw editor** and a **cross platform LMS app**.",
        "Wrote the editor's **Canvas rendering core** and its ruler, rectangle and guide tools, with the UI and editor state kept in sync in real time.",
        "Built the LMS app in **React Native and Expo** from one shared codebase.",
        "Shipped an **Expo interview app** for candidates. Questions play as audio, each spoken answer is recorded and uploaded, and candidates can reschedule and see results.",
        "Built **Go APIs** with request validation, **rate limiting** and one place for error handling.",
        "Managed app state with **TanStack Query**, Context and custom hooks, which kept data in sync and cut extra re-renders.",
        "**Containerized the services with Docker**, so every environment deploys the same way.",
      ],
      projects: [
        { name: "Draw editor", description: "Canvas based editor in React with ruler, rectangle and guide tools." },
        { name: "LMS app", description: "Cross platform learning app in React Native and Expo." },
        { name: "Interview app", description: "Expo app for audio interviews: sign in, camera and mic checks, recorded answers, rescheduling." },
      ],
      techTags: ["React", "TypeScript", "Canvas API", "React Native", "Expo", "TanStack Query", "Go", "PostgreSQL", "Docker"],
    },
    {
      company: "SocialZone",
      role: "Freelance Developer",
      start: "Feb 2025",
      end: "May 2025",
      location: "Remote",
      summary: "Freelance build of the company's website.",
      highlights: [
        "Built the company's **official website** in **React**, with **Tailwind CSS** and **Framer Motion** for the animation.",
        "Kept pages fast with **lazy loading** and optimized assets.",
        "Set up a small **design system** so new pages stay consistent.",
      ],
      techTags: ["React", "Tailwind CSS", "Framer Motion"],
    },
  ],

  skills: {
    languages: [
      { name: "JavaScript", icon: FaJs },
      { name: "TypeScript", icon: BsTypescript },
      { name: "Golang", icon: FaGolang },
      { name: "SQL", icon: FaDatabase },
      { name: "Python", icon: FaPython },
      { name: "HTML", icon: FaHtml5 },
      { name: "CSS", icon: FaCss3Alt },],
    librariesFrameworks: [
      { name: "React.js", icon: FaReact },
      { name: "Next.js", icon: SiNextdotjs },
      { name: "React Native", icon: FaReact },
      { name: "Expo", icon: SiExpo },
      { name: "Node.js", icon: FaNodeJs },
      { name: "Express.js", icon: SiExpress },
      { name: "Go-Gin", icon: SiGoland },
      { name: "Shadcn", icon: SiShadcnui },
      { name: "Tailwind CSS", icon: SiTailwindcss },
      { name: "Zustand", icon: SiRedux },
      { name: "Fastify", icon: SiFastify },
      { name: "gRPC", icon: TbApi },
      { name: "REST APIs", icon: TbApi },
      { name: "Temporal", icon: SiTemporal },
      { name: "Redpanda / Kafka", icon: SiApachekafka },
      { name: "Yjs (CRDTs)", icon: TbTopologyStar },
      { name: "Canvas API", icon: TbBrush },
      { name: "Framer Motion", icon: SiFramer },
      { name: "Protobuf", icon: BiNetworkChart },
      { name: "WebSockets", icon: SiSocketdotio },
      { name: "Webhooks", icon: TbWebhook },
      { name: "Puppeteer", icon: SiPuppeteer },
      { name: "Playwright", icon: TbBrowser },
      { name: "Patchright", icon: TbBrowser },
      { name: "Cloak Browser", icon: TbGhost },
      { name: "LiveKit", icon: SiLivekit },
      { name: "MCP Servers", icon: TbPlugConnected },
      { name: "Resend", icon: SiResend },
      { name: "LLM APIs (Claude/OpenAI)", icon: SiAnthropic },
      { name: "RAG / Vector Search", icon: TbDatabaseSearch },
    ],
    database: [
      { name: "Redis", icon: SiRedis },
      { name: "PostgresSQL", icon: SiPostgresql },
      { name: "Supabase", icon: SiSupabase },
      { name: "Firebase", icon: SiFirebase },
      { name: "MongoDB", icon: SiMongodb },
      { name: "DuckDB", icon: SiDuckdb },
      { name: "Common Crawl", icon: TbDatabaseSearch },
      { name: "Qdrant (Vector DB)", icon: TbVector },
      { name: "OpenSearch", icon: SiOpensearch },
      { name: "MinIO", icon: SiMinio },
      { name: "Cloudflare R2", icon: SiCloudflare },
      { name: "AWS S3", icon: FaAws },
    ],
    toolsOS: [
      { name: "Windows", icon: BiWindows },
      { name: "Linux (Ubuntu)", icon: SiLinux },
      { name: "Github", icon: FaGithub },
      { name: "Docker", icon: FaDocker },
      { name: "Git", icon: FaGitAlt },
      { name: "NPM", icon: FaNpm },
      { name: "VSCode", icon: VscCode },
      { name: "Vercel", icon: SiVercel },
      { name: "Dokploy", icon: TbRocket },
      { name: "k6 (Load Testing)", icon: SiK6 },
      { name: "Beszel (Monitoring)", icon: TbActivityHeartbeat },
      { name: "Slack", icon: FaSlack },
      { name: "WireGuard", icon: SiWireguard },
      { name: "Nginx", icon: SiNginx },
      { name: "Cloudflare", icon: SiCloudflare },
      { name: "Razorpay", icon: SiRazorpay },
    ],
    theoretical: ["Operating System",
      "Computer Networks",
      "Object Oriented Programming",
      "Database Management System",
      "Computational Thinking",
      "Theory of Computation",
      "AI-Based Engineering (LLM apps, RAG, agentic workflows)",
      "System Design & Observability",
    ],
  },

  projects: [
    {
      name: "Tryzen",
      subtitle: "CTO & Co-founder",
      progress: "In progress",
      links: [
        { key: "live", label: "Live", href: "https://tryzen.co", icon: FaEarthAsia },
      ],
      highlights: [
        "LinkedIn outreach across many accounts, with every reply in one inbox.",
      ],
    },
    {
      name: "GoDraw",
      subtitle: "Founder",
      progress: "In progress",
      metrics: ["200+ active users", "3k weekly visits"],
      links: [
        { key: "live", label: "Live", href: "https://www.godraw.online/", icon: FaEarthAsia },
      ],
      highlights: [
        "Your AI-native visual workspace: an infinite, collaborative canvas with AI built in.",
      ],
    },
    {
      name: "LaunchXd",
      subtitle: "Creator, open source",
      progress: "In progress",
      links: [
        { key: "live", label: "Live", href: "https://rishabh21g.github.io/launchxd/", icon: FaEarthAsia },
        { key: "repo", label: "GitHub", href: "https://github.com/rishabh21g/launchxd", icon: FaGithub },
      ],
      highlights: [
        "Motion design for coding agents. Give your agent a brief, get back a finished launch film and the code to change it.",
      ],
    },
  ],

  education: [
    {
      degree: "Bachelor in Data Science with AI and ML",
      school: "Indian Institute of Technology Madras, Chennai",
      start: "2025",
      end: "Present",
    },
    {
      degree: "Bachelor of Technology in Computer Science (B.Tech)",
      school: "Dr. A.P.J. Abdul Kalam Technical University, Greater Noida",
      start: "2022",
      end: "Jun 2026",
    },
  ],

  achievements: [
    {
      date: "Jun 2026",
      title: "1st Place, Hustlerprenaurs by Escape Room",
      org: "IIT Madras with Kyptronix LLP",
      highlights: [
        "Won **1st place** among all participating teams as **founder of GoDraw**, the AI powered collaborative whiteboard, and came away with **startup growth support and mentorship**.",
      ],
      links: [
        {
          key: "linkedin",
          label: "LinkedIn",
          href: "https://www.linkedin.com/in/rishabh19g/overlay/Honor/864312520/treasury/?profileId=ACoAACeah5MBb3_fAXbbmo6Mox4FofqS0m3U18c",
          icon: FaLinkedin,
        },
        {
          key: "live",
          label: "Photo",
          href: "https://hustlepreneur.kyptronix.com/hero3.jpg",
          icon: FaEarthAsia,
        },
      ],
    },
    {
      date: "June 2025",
      title: "Finalist, CompassionateThon",
      org: "IIT Madras",
      highlights: [
        "Top 15 out of 7,000+ applicants (250 teams) for the ideathon. Built the product and pitched it.",
      ],
    },
    {
      date: "June 2025",
      title: "3rd Place, Chess Tournament, Paradox’25",
      org: "IIT Madras",
      highlights: ["Secured third position in an inter-college chess competition."],
    },
  ],
  systems: [
    {
      title: "HARDWARE",
      items: [
        { name: "MacBook Air M5", meta: "24GB · primary machine" },
        { name: 'Mac Display', meta: "Liquid Retina XDR" },
        { name: "Evofox Katana X2 TKL", meta: "Mechanical White" },
        { name: "Truke BGT Ultra", meta: "for music" },
      ],
    },
    {
      title: "EDITOR",
      items: [
        { name: "VS Code", meta: "daily driver" },
        { name: "Dark Modern", meta: "theme" },
      ],
    },
    {
      title: "TERMINAL",
      items: [
        { name: "Ghostty", meta: "GPU-accelerated" },
        { name: "zsh", meta: "oh-my-zsh" },
      ],
    },
    {
      title: "TOOLS",
      items: [
        { name: "Notion", meta: "docs + writing" },
        { name: "Excalidraw / GoDraw", meta: "UI work" },
        { name: "TablePlus", meta: "DB client" },
      ],
    },
    {
      title: "STACK DEFAULTS",
      items: [
        { name: "Golang/Javascript", meta: "Backend" },
        { name: "Next.js / React js", meta: "Web" },
        { name: "React Native / Expo", meta: "Mobile" },
        { name: "PostgreSQL + Redis", meta: "Data Layer" },
        { name: "Qdrant + OpenSearch", meta: "Search / Vectors" },
        { name: "MinIO / R2 / S3", meta: "Object Storage" },
        { name: "Dokploy / Vercel", meta: "Deployment" },
        { name: "Beszel + k6", meta: "Monitoring / Load Testing" },
      ],
    },
  ],
};