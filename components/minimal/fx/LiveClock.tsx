"use client";

import { useSyncExternalStore } from "react";
import { cn } from "@/lib/utils";

const formatter = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Kolkata",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hour12: false,
});

function subscribe(onChange: () => void) {
  const id = window.setInterval(onChange, 1000);
  return () => window.clearInterval(id);
}

const getSnapshot = () => formatter.format(new Date());
// Server and hydration render a placeholder, so markup always matches.
const getServerSnapshot = () => null;

/** Live New Delhi time (IST), ticking every second. Hydration-safe. */
export function LiveClock({ className }: { className?: string }) {
  const time = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  return (
    <time
      className={cn("font-mono tabular-nums", className)}
      aria-label={time ? `Local time in New Delhi: ${time}` : "Local time in New Delhi"}
    >
      {time ?? "--:--:--"}
    </time>
  );
}
