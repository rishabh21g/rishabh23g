<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Updating content

- Content lives in typed data files (`constants/*.ts`), not components. Before changing anything on the site, read `CONTENT.md` (file map, snippets, post workflow) or use the `portfolio-content` skill (`.claude/skills/portfolio-content/SKILL.md`).
- The repo is public: blog posts (`content/writing/*.mdx`) and `GTM.MD` are gitignored and must never be committed. Contact email and Spotify URL come from env vars.
- Never publish the private names listed in `PRIVATE.md` (git-ignored and local only, ask Rishabh if it is missing) or any client name, anywhere in the repo, site or commit messages. Facts only: no invented metrics.
- Write like a person, not a model: plain, specific, short sentences. No em dashes and no semicolons in any visible copy, posts or docs (use periods, commas or colons). Avoid filler like "leveraged", "seamless", "robust", "spearheaded".
- Verify with `npx tsc --noEmit`, `npx eslint <touched paths>` and `npm run build`.
