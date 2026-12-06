import { ImageResponse } from "next/og";
import { OG_SIZE, OgGrid, SKY, ogAvatar, ogFonts } from "@/lib/og";

// Home social card: the hero as a picture.
export const alt = "Rishabh Gupta: backend, crawlers and search infra. GTM on the side. Always shipping.";
export const size = OG_SIZE;
export const contentType = "image/png";

export default async function Image() {
  const [fonts, avatar] = await Promise.all([ogFonts(), ogAvatar()]);
  return new ImageResponse(
    (
      <div style={{ ...SKY, width: "100%", height: "100%", display: "flex", position: "relative" }}>
        <OgGrid />
        <div
          style={{
            display: "flex",
            width: "100%",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "0 80px",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", maxWidth: 640 }}>
            <div style={{ fontFamily: "Lora", fontStyle: "italic", fontWeight: 600, fontSize: 76, lineHeight: 1.05, whiteSpace: "nowrap" }}>
              Hey, I&apos;m Rishabh
            </div>
            <div
              style={{
                fontFamily: "Lora",
                fontStyle: "italic",
                fontWeight: 600,
                fontSize: 36,
                lineHeight: 1.3,
                marginTop: 22,
                color: "rgba(255,255,255,0.78)",
              }}
            >
              backend, crawlers and search infra. GTM on the side. always shipping.
            </div>
            <div style={{ fontSize: 26, lineHeight: 1.45, marginTop: 34, color: "rgba(255,255,255,0.72)" }}>
              CTO at a stealth startup. Co-founder of Tryzen, founder of GoDraw.
            </div>
            <div style={{ fontSize: 22, fontWeight: 500, letterSpacing: 2, marginTop: 34, color: "rgba(255,255,255,0.6)" }}>
              rishabh.business
            </div>
          </div>
          <img
            src={avatar}
            width={380}
            height={380}
            alt=""
            style={{ borderRadius: 4, border: "1px solid rgba(255,255,255,0.35)" }}
          />
        </div>
      </div>
    ),
    { ...size, fonts },
  );
}
