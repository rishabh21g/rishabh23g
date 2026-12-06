"use client";

import { startTransition, useEffect, useState, useSyncExternalStore } from "react";
import dynamic from "next/dynamic";
import { MagnifyingGlassIcon } from "@phosphor-icons/react";
import { cn } from "@/lib/utils";
import type { CommandLinks, CommandPost, CommandTab } from "./CommandPalette";

export type { CommandLinks, CommandPost, CommandTab };

// The palette (cmdk + Radix Dialog, ~19 kB gzip) loads on first open,
// or earlier when the hint button is hovered or focused.
const loadPalette = () => import("./CommandPalette");
const CommandPalette = dynamic(loadPalette);

export const DEFAULT_TABS: CommandTab[] = [
  { id: "overview", label: "Overview" },
  { id: "engineering", label: "Engineering" },
  { id: "experience", label: "Experience" },
  { id: "gtm", label: "GTM" },
  { id: "writing", label: "Writing" },
  { id: "stack", label: "Stack" },
  { id: "about", label: "About" },
];

export const DEFAULT_LINKS: CommandLinks = {
  github: "https://github.com/rishabh21g",
  linkedin: "https://www.linkedin.com/in/rishabh19g/",
  x: "https://x.com/rishabh21g",
};

const isMac = {
  subscribe: () => () => {},
  get: () => /Mac|iPhone|iPad|iPod/.test(navigator.platform || navigator.userAgent),
  server: () => true,
};

export type CommandMenuProps = {
  /** Tabs to jump to; selecting one sets `location.hash` to its id. */
  tabs?: CommandTab[];
  /** Posts to open, e.g. from getWritingFeed(). "All writing" (/writing) is always listed. */
  posts?: CommandPost[];
  /** Email to copy. Defaults to NEXT_PUBLIC_CONTACT_EMAIL; the item is hidden when empty. */
  email?: string;
  links?: CommandLinks;
  /** Render the small "⌘K" hint button. The shortcut works either way. */
  showTrigger?: boolean;
  /** Classes for the hint button. It uses currentColor, so it suits the blue hero and the paper body. */
  className?: string;
};

/**
 * ⌘K / Ctrl+K command palette for the minimal page: jump to a tab, open
 * writing, copy the email, switch theme, open profiles, go to /classic.
 *
 * Mount once (e.g. in the hero's link row or the tab bar). Pair with
 * <Toaster> so "Email copied" shows.
 */
export function CommandMenu({
  tabs = DEFAULT_TABS,
  posts = [],
  email = process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "",
  links = DEFAULT_LINKS,
  showTrigger = true,
  className,
}: CommandMenuProps) {
  const [open, setOpenState] = useState(false);
  // Stays mounted after the first open so the close animation and focus return run.
  const [mounted, setMounted] = useState(false);
  const openMenu = () => {
    setMounted(true);
    setOpenState(true);
  };
  const mac = useSyncExternalStore(isMac.subscribe, isMac.get, isMac.server);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() !== "k" || !(e.metaKey || e.ctrlKey) || e.altKey || e.shiftKey) return;
      e.preventDefault();
      // Transition: keep the page as is while the palette chunk loads the first time.
      startTransition(() => {
        setMounted(true);
        setOpenState((o) => !o);
      });
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      {showTrigger ? (
        <button
          type="button"
          onClick={() => startTransition(openMenu)}
          onPointerEnter={loadPalette}
          onFocus={loadPalette}
          aria-haspopup="dialog"
          aria-expanded={open}
          aria-keyshortcuts="Meta+K Control+K"
          aria-label="Open command menu"
          title={mac ? "Command menu (⌘K)" : "Command menu (Ctrl+K)"}
          className={cn(
            "inline-flex h-7 cursor-pointer items-center gap-1.5 rounded-[2px] border border-current/25 px-2",
            "font-mono text-[11px] leading-none opacity-80 transition-[opacity,border-color] hover:border-current/60 hover:opacity-100",
            // Focus ring: the page-wide one in globals.css (.exa :focus-visible, white on .exa-on-sky).
            className,
          )}
        >
          <MagnifyingGlassIcon weight="regular" aria-hidden className="size-3" />
          <kbd className="font-mono">{mac ? "⌘K" : "Ctrl K"}</kbd>
        </button>
      ) : null}

      {mounted ? (
        <CommandPalette
          open={open}
          onOpenChange={setOpenState}
          tabs={tabs}
          posts={posts}
          email={email}
          links={links}
        />
      ) : null}
    </>
  );
}

export default CommandMenu;
