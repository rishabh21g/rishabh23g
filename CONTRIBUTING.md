# Contributing

This is Rishabh Gupta's personal portfolio ([rishabh.business](https://www.rishabh.business)). Bug reports and small fixes are welcome. Content changes are made by the owner.

## Setup

Requires Node.js 22+ and npm.

```bash
git clone https://github.com/rishabh21g/rishabh23g.git
cd rishabh23g
npm install
npm run dev
```

The site builds and runs without any env vars. Without `NEXT_PUBLIC_CONTACT_EMAIL` the contact buttons are hidden, and without `REDIS_URL` the visitor counter API returns an error (the page still renders). Blog posts are not in this repo, so `/writing` is empty in a fresh clone.

## Before opening a PR

```bash
npx tsc --noEmit
npm run lint
npm run build
```

- Keep the design system: `exa-*` color tokens only (they switch for dark mode), no Tailwind `dark:` variants, and respect reduced motion. See the UI rules in [CONTENT.md](./CONTENT.md).
- The old desktop site under `components/legacy`, `components/desktop`, `components/mobile`, `components/Screens` and `components/widgets` (served at `/classic`) is kept as is. Please don't refactor it.
- Read `AGENTS.md` first: this project uses a Next.js version with breaking changes, and its docs ship in `node_modules/next/dist/docs/`.

## Reporting bugs

Open an issue with the page, browser, theme (light/dark) and steps to reproduce.
