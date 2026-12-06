// Scaffold a new blog post:  npm run new:post -- "My post title" [--tags "cold email,gtm"]
//
// Creates content/writing/<slug>.mdx with valid frontmatter (see source.config.ts).
// Posts are git-ignored in this public repo; publish them by pushing to the private
// content repo (see CONTENT.md).
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const args = process.argv.slice(2);
const tagIdx = args.indexOf("--tags");
const tags = tagIdx >= 0 ? (args[tagIdx + 1] ?? "").split(",").map((t) => t.trim()).filter(Boolean) : [];
const title = args.filter((_, i) => i !== tagIdx && i !== tagIdx + 1).join(" ").trim();

if (!title) {
  console.error('Usage: npm run new:post -- "Post title" [--tags "tag one,tag two"]');
  process.exit(1);
}

const slug = title
  .toLowerCase()
  .normalize("NFKD")
  .replace(/[^\w\s-]/g, "")
  .trim()
  .replace(/[\s_]+/g, "-")
  .replace(/-+/g, "-")
  .slice(0, 80);

const dir = join(process.cwd(), "content", "writing");
const file = join(dir, `${slug}.mdx`);
if (existsSync(file)) {
  console.error(`Already exists: content/writing/${slug}.mdx`);
  process.exit(1);
}

const today = new Date().toISOString().slice(0, 10);
const q = (s) => JSON.stringify(s);

mkdirSync(dir, { recursive: true });
writeFileSync(
  file,
  `---
title: ${q(title)}
description: ${q("One sentence that sums the post up (shown in lists, SEO and social cards).")}
date: ${q(today)}
tags: ${JSON.stringify(tags)}
icon: FileText
---

import { LightbulbIcon, TargetIcon } from "@phosphor-icons/react/dist/ssr";

Opening paragraph.

## Section heading

Write in plain Markdown. Rich components are available without importing:

<Steps>
  <Step icon={<TargetIcon />} title="First step">What happens here.</Step>
  <Step icon={<LightbulbIcon />} title="Second step">What happens here.</Step>
</Steps>

<Callout title="Takeaway">The one thing to remember.</Callout>

{/* Also available: <Cards><Card icon={...} title="" href="" /></Cards>, <Tabs items={["A","B"]}><Tab value="A">…</Tab></Tabs>, <Pipeline steps={["A","B","C"]} /> */}
`,
);
console.log(`Created content/writing/${slug}.mdx → /writing/${slug}`);
