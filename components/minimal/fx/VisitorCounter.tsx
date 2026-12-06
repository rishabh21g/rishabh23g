"use client";

import { useEffect } from "react";
import { useVisitor } from "@/hooks/useVisitor";
import { Num } from "@/components/showcase/Num";

const SESSION_KEY = "rg:visit-counted";

/**
 * Live visitor count for the minimal page, backed by the same Redis counter
 * (/api/visitors) as the classic desktop's Visitors widget. Counts a visit once
 * per browser session so refreshes don't inflate the number.
 */
export function VisitorCounter({ className }: { className?: string }) {
  const { counts, fetchVisits } = useVisitor();

  useEffect(() => {
    let counted = false;
    try {
      counted = sessionStorage.getItem(SESSION_KEY) === "1";
      if (!counted) sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      // storage blocked (private mode): just read the count
      counted = true;
    }
    fetchVisits(!counted);
  }, [fetchVisits]);

  return (
    <span className={className} aria-live="polite">
      <span
        aria-hidden
        className="mr-2 inline-block size-1.5 rounded-full bg-exa-live align-middle motion-safe:animate-pulse"
      />
      {counts ? (
        // Rolls up from 0 the first time in a session, then animates in place if the count changes.
        <span key="count" className="motion-safe:animate-[exa-fade-in_150ms_ease-out]">
          <Num
            value={counts.totalVisits}
            locales="en-IN"
            onceKey="count:visits"
            srText={`${counts.totalVisits.toLocaleString("en-IN")} visits`}
            numberClassName="text-white/85"
          />{" "}
          <span aria-hidden>visits</span>
        </span>
      ) : (
        <span key="placeholder" className="tabular-nums">··· visits</span>
      )}
    </span>
  );
}
