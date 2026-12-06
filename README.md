# rishabh.business

Personal site of Rishabh Gupta: CTO, founder, backend and infrastructure engineer.
Live at [www.rishabh.business](https://www.rishabh.business).

## What's here

- **Home (`/`)**: a single page with a blue hero and tabs: Overview, Engineering, Experience, GTM, Writing, Stack, About. Each tab id is a URL hash (`/#engineering`). All panels are server-rendered and the tabs only toggle visibility.
- **Writing (`/writing`)**: MDX blog posts (Fumadocs) merged with external, LinkedIn and X posts. Posts are kept out of this public repo and pulled from a private repo at build time.
- **`/llms.txt` and `/llms-full.txt`**: the profile in plain Markdown for LLMs, generated from the resume data.
- **Classic (`/classic`)**: the original macOS-style desktop portfolio, kept as is and lazy-loaded.
- Light and dark theme, reduced-motion support, generated Open Graph image, sitemap and JSON-LD.

## Stack

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · Fumadocs MDX · Framer Motion · React Flow · Phosphor Icons and react-icons (lucide only in /classic) · Redis (visitor counter) · Vercel.

## Quick start

```bash
npm install
npm run dev   # http://localhost:3000
```

Env vars go in `.env.local` (gitignored). The names are listed in [CONTENT.md, section 3](./CONTENT.md#3-privacy-rules). The email button and Spotify link hide when their vars are unset. The visitor counter needs `REDIS_URL`, and posts need local files in `content/writing/` or `CONTENT_REPO` + `CONTENT_TOKEN`.

```bash
npm run build                          # production build (pulls posts first, see CONTENT.md)
npm run lint && npx tsc --noEmit       # lint and type check
npm run new:post -- "Title" --tags "a,b"
```

## Updating content

Almost all content is typed data in `constants/*.ts`. See **[CONTENT.md](./CONTENT.md)** for where every piece of content lives, how to write and publish posts, the privacy rules for this public repo, and the UI conventions.

AI agents: see `AGENTS.md` and the `portfolio-content` skill in `.claude/skills/`.
