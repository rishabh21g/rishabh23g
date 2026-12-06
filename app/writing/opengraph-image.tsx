import { ImageResponse } from "next/og";
import { OG_SIZE, ogAvatar, ogFonts } from "@/lib/og";
import { OgPostCard } from "@/lib/og-post";

export const alt = "Writing by Rishabh Gupta: cold email infra, scraping and GTM engineering.";
export const size = OG_SIZE;
export const contentType = "image/png";

export default async function Image() {
  const [fonts, avatar] = await Promise.all([ogFonts(), ogAvatar()]);
  return new ImageResponse(
    (
      <OgPostCard
        eyebrow="Writing"
        title="Notes on cold email, scraping and GTM engineering"
        description="What I learn building outbound systems, written down plainly."
        avatar={avatar}
      />
    ),
    { ...size, fonts },
  );
}
