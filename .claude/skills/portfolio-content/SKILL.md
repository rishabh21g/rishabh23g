---
name: portfolio-content
description: Use when adding or editing anything on Rishabh's portfolio (rishabh.business) - blog posts, jobs, founded projects, engineering case studies, GTM themes/tools, stack items, diagrams, links, bio or SEO.
---

# Portfolio content

`CONTENT.md` at the repo root is the full reference: file map, snippets, MDX components, privacy model, publishing steps. Read the section you need; don't guess field names.

## 1. Identify the content type and file

| Content | File |
| --- | --- |
| Bio, links, jobs, founded products, education, awards | `constants/RESUME.ts` (+ hero/about copy in `components/minimal/Hero.tsx`, `About.tsx`) |
| Engineering case studies, stats, principles | `constants/ENGINEERING.ts` |
| GTM themes, tools, pipeline | `constants/GTM.ts` |
| Stack tools, brand icons, aliases | `constants/STACK.ts` (+ `public/logos/tools/*.png`) |
| Diagrams | `constants/DIAGRAMS.ts` |
| External / LinkedIn / X posts | `constants/WRITING.ts` |
| Blog post | `npm run new:post -- "Title" --tags "a,b"` → `content/writing/<slug>.mdx` |
| Tabs | `app/page.tsx` |
| SEO | `lib/site.ts` (+ `app/layout.tsx` JSON-LD, `app/opengraph-image.tsx`) |

If the role, headline or a metric changes, update every duplicate listed in CONTENT.md section 1.

## 2. Edit, following the rules

- **Privacy (public repo):** never write any name listed in `PRIVATE.md` (git-ignored, local only; ask Rishabh if it is missing) or any client name anywhere (code, posts, commits, alt text). Contact email and Spotify URL come from env vars only; never print or hard-code env values.
- **Facts only:** numbers and claims come from `RESUME.ts`, a project README or Rishabh. Never invent or inflate metrics. If a fact is missing, ask.
- **Posts:** frontmatter `title`, `description`, `date: "YYYY-MM-DD"` (quoted), `tags`, `icon` (must be in `POST_ICONS` in `components/minimal/Writing.tsx`). Use the registered components (`Steps/Step`, `Callout`, `Cards/Card`, `Tabs/Tab`, `Pipeline`) with icons imported the same way the existing posts do. No Tailwind classes in MDX.
- **UI:** `exa-*` colour tokens only, no `dark:`, tools as `<TechChip>`, panels in `<Section>`, respect reduced motion. Don't touch `/classic` (`components/legacy`, desktop, mobile, Screens) unless asked.
- Read `node_modules/next/dist/docs/` before writing Next.js framework code (Next 16).

## 3. Verify

```bash
npx tsc --noEmit
npx eslint <paths you touched>
npm run build
```

Then check the page in `npm run dev` (light + dark, phone width) and re-scan your diff for private names and invented numbers.

## 4. Never commit posts

`content/writing/*.mdx` and `GTM.MD` are gitignored. Never `git add -f` them. Posts are published by pushing the `.mdx` to the private content repo and redeploying (CONTENT.md section 4). Don't commit unless the user asks.
