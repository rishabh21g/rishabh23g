"use client";

import dynamic from "next/dynamic";

// The original desktop/mobile experience, kept intact and only loaded on /classic.
const LegacyHome = dynamic(() => import("@/components/legacy/LegacyHome"), {
  ssr: false,
  loading: () => <div className="desktop-bg min-h-screen w-screen" />,
});

export default function ClassicLoader() {
  return <LegacyHome />;
}
