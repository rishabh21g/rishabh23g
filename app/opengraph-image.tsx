import { ImageResponse } from "next/og";
import { join } from "node:path";
import { readFile } from "node:fs/promises";

// Social preview (Open Graph + Twitter): Exa-style sky band with Rishabh's photo.
export const alt = "Rishabh Gupta: backend, crawlers and search infra. GTM on the side.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Square (1:1) crop that keeps the full body in frame
const avatar = await readFile(join(process.cwd(), "public/avatar.jpg"), "base64");
const avatarSrc = `data:image/jpeg;base64,${avatar}`;

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 88px",
          color: "white",
          backgroundImage:
            "radial-gradient(60% 50% at 50% 0%, rgba(255,255,255,0.12), transparent), linear-gradient(180deg, #00046a 0%, #1818eb 100%)",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 640 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              fontSize: 20,
              letterSpacing: 3,
              textTransform: "uppercase",
              color: "rgba(255,255,255,0.7)",
            }}
          >
            <div style={{ width: 10, height: 10, borderRadius: 10, background: "#83ff89", marginRight: 14 }} />
            CTO · Stealth Startup
          </div>
          <div style={{ fontSize: 84, fontWeight: 600, letterSpacing: -2, marginTop: 28, lineHeight: 1 }}>
            Rishabh Gupta
          </div>
          <div style={{ fontSize: 36, marginTop: 24, lineHeight: 1.25, color: "rgba(255,255,255,0.88)" }}>
            Backend, crawlers and search infra. GTM on the side.
          </div>
          <div style={{ fontSize: 22, marginTop: 40, letterSpacing: 2, color: "rgba(255,255,255,0.6)" }}>
            rishabh.business
          </div>
        </div>
        <img
          src={avatarSrc}
          width={400}
          height={400}
          alt=""
          style={{ borderRadius: 4, border: "1px solid rgba(255,255,255,0.35)" }}
        />
      </div>
    ),
    size,
  );
}
