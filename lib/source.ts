import { loader, type InferPageType } from "fumadocs-core/source";
import { writing } from "@/.source/server";

/** Fumadocs loader for the in-repo posts in content/writing (may be empty). */
export const source = loader({
  baseUrl: "/writing",
  source: writing.toFumadocsSource(),
});

export type WritingPage = InferPageType<typeof source>;

/** Every post, newest first. Empty when content/writing only holds .gitkeep. */
export function getPosts(): WritingPage[] {
  return [...source.getPages()].sort((a, b) => b.data.date.localeCompare(a.data.date));
}

/** The slug segment for `/writing/[slug]` (posts are flat files, so one segment). */
export function postSlug(page: WritingPage): string {
  return page.slugs.join("/");
}
