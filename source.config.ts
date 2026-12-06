import { defineConfig, defineDocs } from "fumadocs-mdx/config";
import { pageSchema } from "fumadocs-core/source/schema";
import { z } from "zod";

/**
 * Writing posts: content/writing/*.mdx.
 *
 * The folder is gitignored (except .gitkeep) so posts stay out of the public
 * repo. Everything downstream (the /writing routes, the home Writing section,
 * sitemap and llms.txt) must work when it holds zero posts.
 */
export const writing = defineDocs({
  dir: "content/writing",
  docs: {
    schema: pageSchema.extend({
      description: z.string(),
      /** ISO day, e.g. "2026-12-04". Keep it quoted in frontmatter. */
      date: z.iso.date(),
      tags: z.array(z.string()).default([]),
    }),
  },
});

export default defineConfig();
