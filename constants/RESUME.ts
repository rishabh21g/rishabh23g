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

export type ResumeExperience = {
  company: string;
  role: string;
  start: string; // "Jul 2025"
  end: string;   // "Present"
  location: string; // "Remote"
  highlights: string[];
  techTags?: string[];
  links?: ResumeLink[];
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
      highlights: [
        "Built **Scout** solo, end to end: an **AI native web search and knowledge API** for LLMs and agents, with its own crawler, index and hybrid retrieval.",
        "Ran its production fleet, **13 microservices on 6 VPS** serving **100 requests per second**, and cut **search latency nearly in half** on the same hardware.",
        "Also shipped **Inboxkit**: automated domain, DNS and mailbox setup for cold email.",
      ],
    },
    {
      company: "Logicknots",
      role: "Software Development Engineer I",
      start: "Jul 2025",
      end: "Jan 2026",
      location: "Remote",
      highlights: [
        "Promoted from Intern to **SDE I** for leading a **canvas based draw editor** and a **cross platform LMS app**.",
        "Built the backend APIs and containerized the services for consistent deploys.",
      ],
    },
    {
      company: "SocialZone",
      role: "Freelance Developer",
      start: "Feb 2025",
      end: "May 2025",
      location: "Remote",
      highlights: [
        "Built the company's official website.",
      ],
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
        "Free infinite collaborative whiteboard with AI built in.",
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
      end: "Present",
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
        "Top 15 out of 7,000+ applicants (250 teams) for ideathon; product development + pitching.",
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