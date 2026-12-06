import type { CSSProperties } from "react";

/*
 * Tryzen's logo: the "loaded die" from tryzen.co, ported as plain CSS 3D (no library, no JS).
 * A white die with a big cherry pip on top. Hovering or focusing anything marked `.tz-die-hover`
 * (the card it sits in) tumbles it once and it lands red side up again. Reduced motion turns it off.
 * The stylesheet is a React 19 hoisted <style>, so it ships once per page and works from server components.
 */
const DIE_CSS = `
.tz-die{--tz-ink:#141414;position:relative;display:inline-block;flex:none;width:calc(var(--tz-die)*1.42);height:calc(var(--tz-die)*1.62);perspective:calc(var(--tz-die)*9);vertical-align:middle}
.tz-die-pose{position:absolute;left:50%;top:50%;display:block;width:var(--tz-die);height:var(--tz-die);margin:calc(var(--tz-die)/-2) 0 0 calc(var(--tz-die)/-2);transform-style:preserve-3d;transform:rotateX(-33deg) rotateY(45deg)}
.tz-die-cube{position:absolute;inset:0;display:block;transform-style:preserve-3d;transition:transform .8s cubic-bezier(.34,1.25,.5,1)}
.tz-die-core{position:absolute;inset:2.5%;display:block;background:var(--tz-ink);transform:var(--tz-r) translateZ(calc(var(--tz-die)*.475))}
.tz-die-face{position:absolute;inset:0;display:block;box-sizing:border-box;border:max(1.5px,calc(var(--tz-die)*.034)) solid var(--tz-ink);border-radius:20%;background:var(--tz-bg);transform:var(--tz-r) translateZ(calc(var(--tz-die)*.5))}
.tz-die-pip{position:absolute;display:block;width:18%;height:18%;margin:-9% 0 0 -9%;border-radius:50%;background:var(--tz-ink)}
.tz-die-pip[data-big]{width:38%;height:38%;margin:-19% 0 0 -19%;background:#d2042d}
.tz-die-hover:hover .tz-die-cube,.tz-die-hover:focus-within .tz-die-cube{transform:rotateX(360deg) rotateZ(360deg)}
@media (prefers-reduced-motion:reduce){.tz-die-cube{transition:none!important}}
`;

const L = 27;
const C = 50;
const R = 73;

// Opposite faces add up to 7. In the pose, the top (1, cherry), left (3) and front (2) face the viewer.
const FACES: { value: number; turn: string; bg: string; pips: [number, number][] }[] = [
  { value: 1, turn: "rotateX(90deg)", bg: "#ffffff", pips: [[C, C]] },
  { value: 2, turn: "rotateY(0deg)", bg: "#f1f1f4", pips: [[L, L], [R, R]] },
  { value: 3, turn: "rotateY(-90deg)", bg: "#e4e4e9", pips: [[L, L], [C, C], [R, R]] },
  { value: 4, turn: "rotateY(90deg)", bg: "#ffffff", pips: [[L, L], [R, L], [L, R], [R, R]] },
  { value: 5, turn: "rotateY(180deg)", bg: "#ffffff", pips: [[L, L], [R, L], [C, C], [L, R], [R, R]] },
  { value: 6, turn: "rotateX(-90deg)", bg: "#ffffff", pips: [[L, L], [L, C], [L, R], [R, L], [R, C], [R, R]] },
];

/** `size` is the cube's edge in px. The box it takes is about 1.42× wide and 1.62× tall. */
export function TryzenDie({ size = 14, className }: { size?: number; className?: string }) {
  return (
    <span
      role="img"
      aria-label="Tryzen logo"
      className={`tz-die ${className ?? ""}`}
      style={{ "--tz-die": `${size}px` } as CSSProperties}
    >
      <style href="tz-die" precedence="default">
        {DIE_CSS}
      </style>
      <span className="tz-die-pose" aria-hidden>
        <span className="tz-die-cube">
          {FACES.map((f) => (
            <span key={`core-${f.value}`} className="tz-die-core" style={{ "--tz-r": f.turn } as CSSProperties} />
          ))}
          {FACES.map((f) => (
            <span
              key={f.value}
              className="tz-die-face"
              style={{ "--tz-r": f.turn, "--tz-bg": f.bg } as CSSProperties}
            >
              {f.pips.map(([x, y]) => (
                <span
                  key={`${x}-${y}`}
                  className="tz-die-pip"
                  data-big={f.value === 1 ? "" : undefined}
                  style={{ left: `${x}%`, top: `${y}%` }}
                />
              ))}
            </span>
          ))}
        </span>
      </span>
    </span>
  );
}
