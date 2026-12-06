"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckIcon, CopyIcon } from "@phosphor-icons/react";
import { cn } from "@/lib/utils";

/**
 * Copies an email address to the clipboard. The icon morphs into a check
 * and the label reads "Copied" for a moment (without changing the button's width), and a
 * toast confirms it where a <LazyToaster> is mounted. Falls back to `mailto:` if the
 * Clipboard API isn't available.
 */
export function CopyEmail({
  email,
  label = "Copy email",
  className,
}: {
  email: string;
  label?: string;
  className?: string;
}) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | null>(null);

  useEffect(() => () => {
    if (timer.current !== null) window.clearTimeout(timer.current);
  }, []);

  const onClick = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      if (timer.current !== null) window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(false), 1800);
      // Loaded on click so sonner stays out of the first-load bundle. It is the same
      // module the page's <LazyToaster> loads, so the toast shows there (and is a no-op
      // on pages without one). The inline "Copied" state above stays either way.
      void import("@/components/showcase/Toaster")
        .then(({ toast }) => toast.success("Email copied"))
        .catch(() => {});
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  // Nothing to copy (e.g. NEXT_PUBLIC_CONTACT_EMAIL unset): render nothing rather than a dead button.
  if (!email) return null;

  return (
    <button
      type="button"
      onClick={onClick}
      title={email}
      aria-label={copied ? `Copied ${email}` : `${label}: ${email}`}
      className={cn("inline-flex cursor-pointer items-center gap-2", className)}
    >
      <span className="relative inline-flex size-3.5 items-center justify-center" aria-hidden>
        <AnimatePresence initial={false} mode="popLayout">
          <motion.span
            key={copied ? "check" : "copy"}
            initial={{ opacity: 0, scale: 0.4, rotate: copied ? -45 : 45 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            exit={{ opacity: 0, scale: 0.4 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 inline-flex items-center justify-center"
          >
            {copied ? <CheckIcon weight="bold" className="size-3.5" /> : <CopyIcon weight="regular" className="size-3.5" />}
          </motion.span>
        </AnimatePresence>
      </span>
      {/* Both labels share one grid cell, so the button keeps its width when the text swaps. */}
      <span aria-hidden className="grid text-left">
        <span className={cn("[grid-area:1/1]", copied && "invisible")}>{label}</span>
        <span className={cn("[grid-area:1/1]", !copied && "invisible")}>Copied</span>
      </span>
    </button>
  );
}
