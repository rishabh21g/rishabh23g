"use client";

import dynamic from "next/dynamic";

// sonner stays out of the first-load bundle: the Toaster chunk is fetched after
// hydration (ssr: false must be used from a Client Component, per Next's lazy-loading guide).
const Toaster = dynamic(() => import("@/components/showcase/Toaster").then((m) => m.Toaster), { ssr: false });

/** Mount once per page; `toast()` from components/showcase/Toaster then shows here. */
export function LazyToaster() {
  return <Toaster />;
}
