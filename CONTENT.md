# Updating the site

How to change anything on rishabh.business, by hand or with an AI agent.
The repo is **public**: read [Privacy rules](#3-privacy-rules) before you commit.

Contents: [1. Where content lives](#1-where-content-lives) · [2. Blog posts](#2-blog-posts) · [3. Privacy rules](#3-privacy-rules) · [4. Publishing a post](#4-publishing-a-post) · [5. Commands and checklist](#5-commands-and-checklist) · [6. UI and theme rules](#6-ui-and-theme-rules) · [7. /classic](#7-classic)

---

## 1. Where content lives

Almost all content is typed data in `constants/*.ts`. Components in `components/minimal/` only render it.
Exceptions (copy written directly in components) are marked **component**.

| To change | File | Field / place |
| --- | --- | --- |
| Name, handle, location, social links | `constants/RESUME.ts` | `basics` (`links[]`: `key`, `label`, `href`, `icon`) |
| One-line summary (llms.txt `>` line) | `constants/RESUME.ts` | `summary` |
| Hero: status pill, tagline, 2-line bio, which socials show | `components/minimal/Hero.tsx` **component** | JSX text, `SOCIAL` array |
| About tab bio (long version) | `components/minimal/About.tsx` **component** | JSX paragraphs |
| Jobs (Experience tab) | `constants/RESUME.ts` | `experience[]` (newest first) |
| Founded products (Overview tab) | `constants/RESUME.ts` | `projects[]` |
| Founded product logo | `public/logos/<name>.svg` + `components/minimal/Founded.tsx` **component** | `LOGOS` map, keyed by project `name` |
| Education, awards (About tab) | `constants/RESUME.ts` | `education[]`, `achievements[]` |
| Engineering case studies, stats strip, principles | `constants/ENGINEERING.ts` | `ENGINEERING_SYSTEMS`, `ENGINEERING_STATS`, `ENGINEERING_STATS_CAPTION`, `ENGINEERING_PRINCIPLES` |
| Case-study letter tile colour | `components/minimal/SystemCard.tsx` **component** | `MARK_STYLE`, keyed by system `name` |
| GTM intro, themes, tools, pipeline steps | `constants/GTM.ts` | `GTM_INTRO`, `GTM_THEMES`, `GTM_PROJECTS`, `PIPELINE_STEPS` |
| Stack tab (Engineering + GTM groups) | `constants/STACK.ts` | `ENGINEERING_STACK`, `GTM_STACK` |
| Brand icon for a tool named anywhere (tags, stacks) | `constants/STACK.ts` | stack items, `EXTRA_ICONS`, `TECH_ALIASES` |
| Tool logo PNGs | `public/logos/tools/<tool>.png` | referenced by `logo:` in `STACK.ts` |
| Interactive diagrams | `constants/DIAGRAMS.ts` | `DIAGRAMS`, `DIAGRAM_HEIGHTS` |
| External / LinkedIn / X posts in the Writing feed | `constants/WRITING.ts` | `WRITING[]` |
| Blog posts | `content/writing/<slug>.mdx` (gitignored) | see [section 2](#2-blog-posts) |
| Allowed post icons (frontmatter `icon`) | `components/minimal/Writing.tsx` **component** | `POST_ICONS` |
| Tabs: order, labels, ids (= URL hash) | `app/page.tsx` | `tabs` array; old anchors in `ALIASES` |
| Section titles and intros | each component **component** | `<Section title intro>` in `Engineering.tsx`, `Gtm.tsx`, `Experience.tsx`, `Stack.tsx` |
| Overview "Explore" cards (labels; counts are automatic) | `components/minimal/Explore.tsx` **component** | `cards()` |
| SEO title, description, keywords | `lib/site.ts` | `SITE_TITLE`, `SITE_DESCRIPTION`, `SITE_KEYWORDS` |
| JSON-LD person (job title, employer) | `app/layout.tsx` | `personJsonLd` |
| `/llms.txt`, `/llms-full.txt` | `lib/llms.ts` | built from `RESUME` + writing feed; edit only to change structure |
| Social card (OG + Twitter) | `app/opengraph-image.tsx` (`twitter-image.tsx` re-exports it) | pill, name, tagline text |
| Post / `/writing` social card | `public/og-image.png` | static file used by `app/writing/**` |
| Photo | `public/avatar.jpg` (hero, About, OG, JSON-LD); `public/dp.jpeg` (`basics.avatarSrc`, /classic only) | replace the file, keep the name |
| Favicon / app icons | `app/favicon.ico`, `app/icon.png`, `app/apple-icon.png` | replace the file |
| Sitemap, robots | `app/sitemap.ts`, `app/robots.ts` | posts are added automatically |

**When the headline or role changes**, update all of these together (the copy is duplicated):
`RESUME.basics.headline`, `RESUME.summary`, `RESUME.experience[0]`, `Hero.tsx` (pill + bio), `About.tsx`,
`lib/site.ts` (`SITE_TITLE`, `SITE_DESCRIPTION`), `app/layout.tsx` (`jobTitle`, `worksFor`), `app/opengraph-image.tsx`.
Metrics also repeat: GoDraw users (`RESUME.projects`, `ENGINEERING.ts`, `About.tsx`) and Scout numbers
(`RESUME.experience`, `ENGINEERING_STATS`, `About.tsx`, `DIAGRAMS.ts` caption).

### Snippets

**Job** (`RESUME.experience`, newest first; `end: "Present"` shows the live dot):

```ts
{
  company: "Acme",
  role: "Founding Engineer",
  start: "Jan 2027",
  end: "Present",
  location: "Remote",
  links: [{ key: "live", label: "acme.com", href: "https://acme.com", icon: FaEarthAsia }], // optional
  highlights: [
    "Built **the search API** end to end.", // **bold** renders in ink; line 1 also goes into llms.txt
  ],
},
```

**Founded product** (`RESUME.projects`; the card shows only `highlights[0]`, the `live` link's domain, `progress` and `metrics`):

```ts
{
  name: "NewCo",
  subtitle: "Founder",
  progress: "In progress",
  metrics: ["200+ active users", "3k weekly visits"], // number first: it counts up
  links: [{ key: "live", label: "Live", href: "https://newco.com", icon: FaEarthAsia }],
  highlights: ["One line on what it is."],
},
```

Then add `NewCo: { src: "/logos/newco.svg", inset: true }` to `LOGOS` in `Founded.tsx` (`inset` for marks with no background of their own). Without it the card shows a letter tile.

**Engineering case study** (`ENGINEERING_SYSTEMS`; `stack` entries become `TechChip`s):

```ts
{
  name: "Scout",
  role: "Enrich Labs, built solo",
  domain: "enrich.so",
  href: "https://enrich.so",         // optional
  pitch: "One line: what it is.",
  problem: "The problem it solves.",
  built: ["What I built, one point per line."],
  stack: ["Go", "PostgreSQL", "Hybrid retrieval"],
},
```

**Stat** (`ENGINEERING_STATS`): `{ value: "2", prefix: "~", suffix: "×", label: "faster search" }`. A suffix starting with a space (`" req/s"`) renders as a small mono unit.

**GTM theme / tool** (`GTM.ts`; icons are lucide, import them at the top of the file):

```ts
// GTM_THEMES
{ title: "Scraping & enrichment", description: "…", icon: Radar, tags: ["Overture / OSM", "MX + verify"] },
// GTM_PROJECTS ("Tools"; the Explore card counts these)
{ name: "Harvey", meta: "Open source, MIT", domain: "autonomous sales agent", pitch: "…", tags: ["Claude Code"], icon: Sparkles, href: "https://…" },
```

**Stack item** (`STACK.ts`, inside a group's `items`):

```ts
{ name: "Go", icon: SiGo, color: "#00ADD8" },                    // Simple Icons mark + brand hex
{ name: "Clay", logo: "/logos/tools/clay.png", icon: Table2 },   // official logo PNG; lucide icon as fallback, no color
{ name: "Public filings & news", icon: Landmark },               // no brand: neutral lucide icon, no color
```

- Prefer a Simple Icons mark (`react-icons/si`). If none exists, add a `logo`: the site's square icon, 128×128 PNG, saved as `public/logos/tools/<lowercase-name>.png`.
- Near-black brand colours are fine: `TechChip` swaps them for the theme ink.
- A tool named in tags or case studies but not on the Stack grid goes in `EXTRA_ICONS` (so it still gets a mark).
- Another spelling of an existing tool goes in `TECH_ALIASES` (lowercase both sides), e.g. `postgres: "postgresql"`.
- `techIcon(name)` resolves: exact name (case-insensitive) → alias → nothing (plain chip, fine for concepts like "DNS").

**External / LinkedIn / X post** (`constants/WRITING.ts`; public links only, the file is committed):

```ts
{
  kind: "linkedin",                // "external" | "linkedin" | "x"
  title: "Cold email is a system, not a template",
  date: "2026-11-20",
  summary: "One line under the title.",
  href: "https://www.linkedin.com/feed/update/urn:li:share:<id>/",
  embedUrl: "https://www.linkedin.com/embed/feed/update/urn:li:share:<id>", // linkedin/x only; X: https://platform.twitter.com/embed/Tweet.html?id=<id>
  tags: ["cold email"],
},
```

**Diagram** (`DIAGRAMS.ts`): nodes + edges + a grid layout per breakpoint (`wide` ≥640px, `narrow` below); positions are `[column, row]` cells, not pixels. A new diagram needs: its id in `DiagramId`, an entry in `DIAGRAM_HEIGHTS`, the object, and a key in `DIAGRAMS`. Render it with `<LazyFlow id="scout" />` from `components/showcase/LazyFlow.tsx` (lazy, server-rendered text fallback). Facts only, with the source noted in the file header.

**Tab** (`app/page.tsx`): add `{ id: "talks", label: "Talks", panel: <Talks /> }` to `tabs`. The `id` is the URL hash; any `<a href="#talks">` on the page switches to it. Wrap the panel in `<Section>`.

---

## 2. Blog posts

Posts are MDX files in `content/writing/` (Fumadocs MDX, schema in `source.config.ts`). The folder is gitignored.

```bash
npm run new:post -- "My post title" --tags "cold email,gtm"
# → content/writing/my-post-title.mdx, served at /writing/my-post-title
```

### Frontmatter

```yaml
---
title: "llms.txt: a small file that helps AI understand your product"
description: "One sentence. Shown in lists, SEO and social cards."
date: "2026-11-19"          # YYYY-MM-DD, quoted. Sorts the feed.
tags: ["llms.txt", "ai search", "seo"]
icon: FileText              # lucide name, must be in POST_ICONS (see below)
---
```

- `title`, `description`, `date` are required (the build fails otherwise). `tags` defaults to `[]`.
- `icon` must be one of `POST_ICONS` in `components/minimal/Writing.tsx`: currently `FileText`, `Layers`, `Mail`, `MapPin`, `PenLine`, `Search`. Anything else silently falls back to `PenLine`; to use a new one, add it to `POST_ICONS` (a component edit).

### Components (no import needed)

Registered in `mdx-components.tsx`. Icons are **lucide-react**, imported at the top of the post, below the frontmatter. Match the existing posts.

```mdx
import { Target, Lightbulb, Building2 } from "lucide-react";

<Steps>
  <Step icon={<Target />} title="Pick the ICP">What happens here.</Step>
  <Step title="Find the leads">Icon is optional.</Step>
</Steps>

<Callout type="info" title="Takeaway" icon={<Lightbulb />}>
  Types: info, warning (or warn), idea, success, error.
</Callout>

<Cards>
  <Card icon={<Building2 />} title="What your company does" />
  <Card title="With a link" href="https://example.com" description="Optional line" />
</Cards>

<Tabs items={["Go", "Python"]}>
  <Tab value="Go">…</Tab>
  <Tab value="Python">…</Tab>
</Tabs>

<Pipeline />                                          {/* default: GTM.PIPELINE_STEPS */}
<Pipeline steps={["Discover", "Extract", "Validate"]} />
```

Code blocks are plain fenced Markdown; add a filename with `title`:

````mdx
```md title="llms.txt"
# Acme
```
````

Rules for posts:
- **No Tailwind classes in MDX.** `content/writing` is gitignored, so Tailwind never scans it and the classes would not exist in production. Use the components above; add new styling in `mdx-components.tsx` or `app/writing/writing.css`.
- Plain Markdown for everything else (headings, lists, links, tables, images).
- MDX comments are `{/* … */}`, not `<!-- … -->`.

---

## 3. Privacy rules

The repo is public. Keep private things out of it.

| What | Where it lives | How it reaches production |
| --- | --- | --- |
| Blog posts | `content/writing/*.mdx` (gitignored, only `.gitkeep` is tracked) | Private GitHub repo, cloned at build by `scripts/fetch-content.mjs` |
| GTM source notes | `GTM.MD` (gitignored) | Never; it is source material only |
| Contact email | `NEXT_PUBLIC_CONTACT_EMAIL` | Env var (`.env.local` locally, Vercel in production) |
| Spotify profile link | `NEXT_PUBLIC_SPOTIFY_PROFILE_URL` | Env var; the link is hidden when unset |
| Generated `.source/` (imports posts) | gitignored | Rebuilt on dev/build |

**Names that must never appear on the site or in the repo** are listed in `PRIVATE.md` (git-ignored, kept only on Rishabh's machine), plus any client's name. This includes posts, constants, commit messages and alt text.

**Facts only.** Every number and claim must come from `RESUME.ts`, a project's README, or Rishabh. Don't invent or round up metrics, users, revenue or results. Only name projects that are already public.

Other env vars (names only; values live in `.env.local` and Vercel): `REDIS_URL` (visitor counter), `GITHUB_TOKEN`, `GITHUB_USERNAME` (`/api/github`), `SPOTIFY_CLIENT_ID`, `SPOTIFY_CLIENT_SECRET`, `SPOTIFY_REDIRECT_URI`, `SPOTIFY_REFRESH_TOKEN` (now playing), `CONTENT_REPO`, `CONTENT_TOKEN` (posts). Never paste their values into code, docs, posts or logs.

---

## 4. Publishing a post

1. `npm run new:post -- "Title" --tags "a,b"` and write it in `content/writing/<slug>.mdx`.
2. `npm run dev` and check `/writing/<slug>`, `/writing`, the Writing tab on `/`, and both themes.
3. Run the [checklist](#5-commands-and-checklist) (at least `npm run build`, which compiles every post).
4. Copy the `.mdx` to the **private content repo** (files at its root), commit and push there. Never `git add -f` it here.
5. Redeploy on Vercel (Deployments → Redeploy, or a Deploy Hook). The `prebuild` script pulls the posts; the build log shows `[content] pulled N posts from …`.

To edit or remove a post later: change it in the private repo (keep your local copy in sync) and redeploy.

### One-time setup

- [ ] Create a **private** GitHub repo (e.g. `rishabh21g/rishabh23g-writing`) and put the `.mdx` files (and an optional `meta.json`) at its root.
- [ ] Create a fine-grained GitHub token: that repo only, **Contents: Read-only**.
- [ ] Vercel → Project → Settings → Environment Variables (Production and Preview):
  - `CONTENT_REPO` = `owner/repo`
  - `CONTENT_TOKEN` = the token
  - `NEXT_PUBLIC_CONTACT_EMAIL`, `NEXT_PUBLIC_SPOTIFY_PROFILE_URL`
  - `REDIS_URL`, `GITHUB_TOKEN`, `GITHUB_USERNAME`, `SPOTIFY_*` (for the live widgets)
- [ ] Redeploy and confirm the build log line above and that `/writing` lists the posts.

How `scripts/fetch-content.mjs` behaves (runs as `prebuild`, so before every `npm run build`):
- local `content/writing` already has `.mdx` files → uses them, fetches nothing;
- `CONTENT_REPO` / `CONTENT_TOKEN` unset → builds with no posts (the Writing tab and `/writing` list hide or show "Nothing published");
- clone fails → the build fails on purpose (so an empty blog never ships); the token is masked in the log.

---

## 5. Commands and checklist

```bash
npm run dev                          # local dev at http://localhost:3000
npm run build                        # production build (runs prebuild → fetch-content first)
npm run lint                         # eslint, whole repo
npx eslint app/page.tsx constants    # eslint on just the paths you touched
npx tsc --noEmit                     # type check
npm run new:post -- "Title" --tags "a,b"
npx fumadocs-mdx                     # regenerate .source/ by hand (postinstall/dev/build do it too)
```

After any content change:

- [ ] `npx tsc --noEmit` passes.
- [ ] `npx eslint <touched paths>` passes.
- [ ] `npm run build` passes (compiles every post and static route).
- [ ] Looked at the change in `npm run dev`, light and dark theme, phone width.
- [ ] No private names, client names, env values or invented numbers (see [section 3](#3-privacy-rules)).
- [ ] `git status` shows no `content/writing/*.mdx`, `GTM.MD` or `.env*` staged.
- [ ] If the role or a metric changed: every duplicate listed in [section 1](#1-where-content-lives) is updated.

---

## 6. UI and theme rules

For anyone adding or changing components in `components/minimal/` or `app/writing/`. The design follows Exa (exa.ai): paper, hairlines, one blue accent.

- **Colours: `exa-*` tokens only** (`bg-exa-paper`, `bg-exa-surface`, `border-exa-line`, `text-exa-ink`, `text-exa-muted`, `text-exa-sky`, `exa-sky-deep`, `exa-live`, `exa-fire`, `from-exa-hero-from`/`to-exa-hero-to`). Defined in `app/globals.css` (the "Minimal home page" block); they flip for dark mode on their own.
- **Never use `dark:`.** `<body>` always carries `.dark` for the classic site, so `dark:` would always match. Dark mode is `[data-exa-theme]` on `<html>` (set by `ThemeToggle` and the pre-paint script in `app/layout.tsx`) plus the OS setting.
- **Tools and technologies render as `<TechChip name="…" />`** (`size="lg"` for grid tiles), never as hand-made pills. Missing icon → add it in `constants/STACK.ts`.
- **Layout:** each tab panel is a `<Section title intro>` (`Section.tsx`: centred 920px column; its direct children rise in a stagger when the tab opens). Sub-headings inside a section use `<SubLabel>`. Mono eyebrows use `.exa-label`, editorial headings `.exa-serif`, animated underlines `.exa-link`.
- **Shape:** 2px radius on chips/cards (`rounded-[2px]`, 4px for larger cards), 1px `border-exa-line` hairlines, no shadows except the tab indicator.
- **Focus ring:** one global ring (2px `exa-sky`, white on the blue hero via `.exa-on-sky`); don't add per-element outlines. Card-cover links use `.exa-cover`. See the comment above `.exa :focus-visible` in `app/globals.css`.
- **Timing:** see the "Motion tokens" comment in `app/globals.css`. Colour hovers = `transition-colors` (no duration class); arrow/chevron nudges = `duration-200 ease-smooth-out`; accordions and panel enter 250ms; tab indicator 320ms; stagger 500ms; all on `--ease-smooth-out`.
- **Reduced motion:** every animation must respect it. Use `motion-reduce:` / `motion-safe:` on CSS, `useReducedMotion()` in framer-motion (the app is wrapped in `<MotionConfig reducedMotion="user">`). Effects that should play once per session use `components/minimal/fx/once.ts`.
- **Server first:** panels are server components; keep `"use client"` to small leaves (see `Experience.tsx` → `ExperienceRow.tsx`) and pass plain data, not icon components, across the boundary. Heavy widgets load lazily (`LazyFlow`, `CommandMenu`, `HeroAscii`).
- **Next.js 16:** APIs differ from older versions. Read `node_modules/next/dist/docs/` before writing framework code (see `AGENTS.md`).
- **Ready-made extras** in `components/showcase/`: `LazyFlow` (diagrams), `CommandMenu` (⌘K palette), `GithubActivity` (contribution heatmap), `Toaster` (`toast()` in exa style), `Num`. Check `grep -rn "<CommandMenu\|<LazyFlow\|<GithubActivity" app components` to see which are mounted.

---

## 7. /classic

The original macOS-style desktop portfolio lives at `/classic`: `app/classic/page.tsx` → `ClassicLoader.tsx` lazy-loads `components/legacy/LegacyHome.tsx` (client only), which uses `components/{desktop,mobile,Screens,widgets,ui,helpers}`, `constants/{MACICON,TERMINAL,GAME}.ts`, `hooks/` and `types/`. It also reads `RESUME.skills`, `RESUME.systems`, `client_projects`, `techTags` and `basics.avatarSrc`, which the new home page doesn't show (`skills` and `techTags` still feed `/llms-full.txt`).

Leave it alone unless asked. Changing shared `RESUME` fields updates both sites, which is intended.
