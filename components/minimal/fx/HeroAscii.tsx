"use client";

import dynamic from "next/dynamic";

// Client-only and code-split: the hero paints without waiting for it, and the
// server render has nothing to hydrate (the field is decoration, aria-hidden).
const AsciiField = dynamic(() => import("./AsciiField").then((m) => m.AsciiField), { ssr: false });

/** Mounts the hero's ASCII sky inside its reserved `data-hero-ascii` layer. */
export function HeroAscii() {
  return <AsciiField />;
}
