import { ImageResponse } from "next/og";
import { OG_SIZE, ogAvatar, ogFonts } from "@/lib/og";
import { OgPostCard } from "@/lib/og-post";
import { getPosts, postSlug } from "@/lib/source";
import { formatWritingDate } from "@/lib/writing";

// One card per post: its title, description, date and tags.
export const alt = "A post by Rishabh Gupta";
export const size = OG_SIZE;
export const contentType = "image/png";

export function generateStaticParams() {
  return getPosts().map((p) => ({ slug: postSlug(p) }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPosts().find((p) => postSlug(p) === slug);
  const [fonts, avatar] = await Promise.all([ogFonts(), ogAvatar()]);
  const tags = (post?.data.tags ?? []).slice(0, 3).join(" · ");
  const eyebrow = post ? [formatWritingDate(post.data.date), tags].filter(Boolean).join("  ·  ") : "Writing";
  return new ImageResponse(
    (
      <OgPostCard
        eyebrow={eyebrow}
        title={post?.data.title ?? "Writing"}
        description={post?.data.description}
        avatar={avatar}
      />
    ),
    { ...size, fonts },
  );
}
