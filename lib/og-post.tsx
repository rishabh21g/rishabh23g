import { OgGrid, SKY } from "@/lib/og";

/** A writing card: eyebrow, Lora italic title, one line of description, byline with the photo. */
export function OgPostCard({
  eyebrow,
  title,
  description,
  avatar,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  avatar: string;
}) {
  const long = title.length > 60;
  return (
    <div style={{ ...SKY, width: "100%", height: "100%", display: "flex", position: "relative" }}>
      <OgGrid />
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          width: "100%",
          padding: "72px 80px",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 22, fontWeight: 500, letterSpacing: 3, textTransform: "uppercase", color: "rgba(255,255,255,0.6)" }}>
            {eyebrow}
          </div>
          <div
            style={{
              fontFamily: "Lora",
              fontStyle: "italic",
              fontWeight: 600,
              fontSize: long ? 60 : 72,
              lineHeight: 1.1,
              marginTop: 26,
              maxWidth: 1000,
            }}
          >
            {title}
          </div>
          {description ? (
            <div
              style={{
                fontSize: 28,
                lineHeight: 1.4,
                marginTop: 24,
                maxWidth: 960,
                color: "rgba(255,255,255,0.75)",
                // keep it to two lines
                display: "block",
                lineClamp: 2,
              }}
            >
              {description}
            </div>
          ) : null}
        </div>
        <div style={{ display: "flex", alignItems: "center" }}>
          <img src={avatar} width={56} height={56} alt="" style={{ borderRadius: 4, border: "1px solid rgba(255,255,255,0.35)" }} />
          <div style={{ display: "flex", flexDirection: "column", marginLeft: 18 }}>
            <div style={{ fontSize: 24, fontWeight: 500 }}>Rishabh Gupta</div>
            <div style={{ fontSize: 20, color: "rgba(255,255,255,0.6)" }}>rishabh.business/writing</div>
          </div>
        </div>
      </div>
    </div>
  );
}
