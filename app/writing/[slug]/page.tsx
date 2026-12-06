import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { getMDXComponents } from "@/mdx-components";
import { getPosts, postSlug, source } from "@/lib/source";
import { formatWritingDate } from "@/lib/writing";
import { SITE_URL } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

// Posts are compiled at build time; anything not generated below is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return getPosts().map((page) => ({ slug: postSlug(page) }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = source.getPage([slug]);
  if (!page) notFound();

  const { title, description, date, tags } = page.data;
  return {
    title,
    description,
    keywords: tags,
    authors: [{ name: "Rishabh Gupta", url: SITE_URL }],
    alternates: { canonical: page.url },
    openGraph: {
      type: "article",
      url: page.url,
      title,
      description,
      siteName: "Rishabh Gupta",
      publishedTime: date,
      authors: ["Rishabh Gupta"],
      tags,
      images: ["/opengraph-image"],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      creator: "@rishabh21g",
      images: ["/twitter-image"],
    },
  };
}

function readingMinutes(text: string) {
  const words = text.replace(/^---[\s\S]*?---/, "").split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}

export default async function WritingPost({ params }: Props) {
  const { slug } = await params;
  const page = source.getPage([slug]);
  if (!page) notFound();

  const { title, description, date, tags, body: MDX } = page.data;
  const minutes = readingMinutes(await page.data.getText("raw"));

  const posts = getPosts();
  const index = posts.findIndex((p) => p.url === page.url);
  const newer = index > 0 ? posts[index - 1] : undefined;
  const older = index >= 0 ? posts[index + 1] : undefined;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: title,
    description,
    datePublished: date,
    keywords: tags.join(", "),
    url: `${SITE_URL}${page.url}`,
    author: { "@type": "Person", name: "Rishabh Gupta", url: SITE_URL },
  };

  return (
    <article className="mx-auto w-full max-w-[680px] px-4 pt-14 pb-20 sm:px-6 sm:pt-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />

      <header>
        <p className="flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-[11px] uppercase leading-none tracking-[0.08em] text-exa-muted">
          <time dateTime={date} className="text-exa-ink">
            {formatWritingDate(date)}
          </time>
          <span>{minutes} min read</span>
          {tags.length ? (
            <span className="flex flex-wrap gap-1.5">
              {tags.map((tag) => (
                <span key={tag} className="rounded-[2px] bg-exa-surface px-1.5 py-1 text-[10px] text-exa-ink/70">
                  {tag}
                </span>
              ))}
            </span>
          ) : null}
        </p>

        <h1 className="exa-serif mt-6 text-balance text-[40px] leading-[1.04] text-exa-ink sm:text-[48px]">{title}</h1>
        <p className="mt-5 text-pretty text-[18px] leading-[1.55] text-exa-muted">{description}</p>
      </header>

      <hr className="my-10 border-exa-line" />

      <div className="exa-prose">
        <MDX components={getMDXComponents()} />
      </div>

      {newer || older ? (
        <nav aria-label="More writing" className="mt-16 grid gap-px border border-exa-line bg-exa-line sm:grid-cols-2">
          {[
            { page: older, label: "Older" },
            { page: newer, label: "Newer" },
          ].map(({ page: p, label }) =>
            p ? (
              <Link
                key={label}
                href={p.url}
                className={`group bg-exa-paper p-5 transition-colors hover:bg-exa-surface ${label === "Newer" ? "sm:text-right" : ""}`}
              >
                <span className="exa-label">{label}</span>
                <span className="exa-serif mt-2 block text-[22px] leading-[1.15] text-exa-ink transition-colors group-hover:text-exa-sky">
                  {p.data.title}
                </span>
              </Link>
            ) : (
              <span key={label} aria-hidden className="hidden bg-exa-paper sm:block" />
            ),
          )}
        </nav>
      ) : null}
    </article>
  );
}
