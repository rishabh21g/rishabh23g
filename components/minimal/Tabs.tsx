"use client";

import { useEffect, useEffectEvent, useRef, useState, useSyncExternalStore } from "react";
import { LayoutGroup, motion, useReducedMotion } from "framer-motion";

import { cn } from "@/lib/utils";
import { Scramble } from "./fx/Scramble";

export type TabItem = {
  /** Also the URL hash, e.g. "engineering" → /#engineering. */
  id: string;
  label: string;
  /** Server-rendered panel content. */
  panel: React.ReactNode;
};

/** Fired after we change the hash with push/replaceState (neither fires `hashchange`). */
const HASH_EVENT = "exa:hash";
const EASE = [0.22, 1, 0.36, 1] as const;

function subscribe(onChange: () => void) {
  window.addEventListener("hashchange", onChange);
  window.addEventListener("popstate", onChange);
  window.addEventListener(HASH_EVENT, onChange);
  return () => {
    window.removeEventListener("hashchange", onChange);
    window.removeEventListener("popstate", onChange);
    window.removeEventListener(HASH_EVENT, onChange);
  };
}

function readHash() {
  try {
    return decodeURIComponent(window.location.hash.slice(1)).toLowerCase();
  } catch {
    return "";
  }
}

// The server (and the hydration pass) always renders the default tab.
const serverHash = () => "";

/** Scrolls the (mobile) tab strip sideways so `tab` is visible, without touching page scroll. */
function scrollIntoStrip(tab: HTMLElement) {
  const strip = tab.closest<HTMLElement>("[data-tabstrip]");
  if (!strip) return;
  const s = strip.getBoundingClientRect();
  const r = tab.getBoundingClientRect();
  if (r.left < s.left) strip.scrollLeft -= s.left - r.left + 16;
  else if (r.right > s.right) strip.scrollLeft += r.right - s.right + 16;
}

/**
 * Panel enter animation. Panels are toggled with `hidden`, and a CSS animation
 * restarts whenever an element goes from display:none to shown, so the incoming
 * panel fades in and its blocks rise in a short stagger without remounting the
 * server-rendered content. Gated by [data-armed] so nothing animates on load.
 */
const PANEL_CSS = `
@keyframes exa-panel-in { from { opacity: 0; transform: translateY(6px); filter: blur(2px); } to { opacity: 1; transform: none; filter: none; } }
@keyframes exa-rise { from { opacity: 0; transform: translateY(8px); filter: blur(2px); } to { opacity: 1; transform: none; filter: none; } }
@keyframes exa-fade { from { opacity: 0; } to { opacity: 1; } }
@media (prefers-reduced-motion: no-preference) {
  [data-armed] > .exa-panels > [role="tabpanel"]:not([hidden]) { animation: exa-panel-in .25s cubic-bezier(.22,1,.36,1) both; }
  [data-armed] > .exa-panels > [role="tabpanel"]:not([hidden]) [data-stagger] > :nth-child(-n+8) { animation: exa-rise .5s cubic-bezier(.22,1,.36,1) both; }
  [data-armed] > .exa-panels > [role="tabpanel"]:not([hidden]) [data-stagger] > :nth-child(2) { animation-delay: 40ms; }
  [data-armed] > .exa-panels > [role="tabpanel"]:not([hidden]) [data-stagger] > :nth-child(3) { animation-delay: 80ms; }
  [data-armed] > .exa-panels > [role="tabpanel"]:not([hidden]) [data-stagger] > :nth-child(4) { animation-delay: 120ms; }
  [data-armed] > .exa-panels > [role="tabpanel"]:not([hidden]) [data-stagger] > :nth-child(5) { animation-delay: 160ms; }
  [data-armed] > .exa-panels > [role="tabpanel"]:not([hidden]) [data-stagger] > :nth-child(6) { animation-delay: 200ms; }
  [data-armed] > .exa-panels > [role="tabpanel"]:not([hidden]) [data-stagger] > :nth-child(7) { animation-delay: 240ms; }
  [data-armed] > .exa-panels > [role="tabpanel"]:not([hidden]) [data-stagger] > :nth-child(8) { animation-delay: 280ms; }
}
@media (prefers-reduced-motion: reduce) {
  [data-armed] > .exa-panels > [role="tabpanel"]:not([hidden]) { animation: exa-fade .15s linear both; }
}`;

/**
 * ARIA tabs for the home page. Every panel is server-rendered (so it's all in
 * the HTML); only the active one is shown, the rest carry `hidden`.
 *
 * The active tab lives in the URL hash: read after hydration via
 * useSyncExternalStore, pushState on click (Back returns to the previous tab),
 * replaceState on arrow keys, and `hashchange`/`popstate` are followed. Any
 * in-page `<a href="#engineering">` (Explore cards, bio links) switches tabs
 * too, as do the old section anchors via `aliases` (#work → experience).
 */
export function Tabs({
  tabs,
  defaultId,
  aliases = {},
  label,
}: {
  tabs: TabItem[];
  defaultId: string;
  aliases?: Record<string, string>;
  label: string;
}) {
  const reduce = useReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  // Set on the first user-driven switch; until then nothing slides or fades.
  const [armed, setArmed] = useState(false);

  const resolve = (raw: string): string | null => {
    const id = aliases[raw] ?? raw;
    return tabs.some((t) => t.id === id) ? id : null;
  };

  const hash = useSyncExternalStore(subscribe, readHash, serverHash);
  const active = resolve(hash) ?? defaultId;

  // Prefixed so they never equal a hash: the browser must not jump to a hidden panel.
  const tabId = (id: string) => `tab-${id}`;
  const panelId = (id: string) => `panel-${id}`;

  /** Brings the tab bar + panel start into view when the switch happened off-screen. */
  const reveal = () => {
    const root = rootRef.current;
    if (!root) return;
    const top = root.getBoundingClientRect().top;
    if (top < 0 || top > window.innerHeight * 0.6) {
      root.scrollIntoView({ block: "start", behavior: reduce ? "auto" : "smooth" });
    }
  };

  const select = (id: string, mode: "push" | "replace", focus = false) => {
    setArmed(true);
    if (id !== active) {
      const url = id === defaultId ? window.location.pathname + window.location.search : `#${id}`;
      if (mode === "push") window.history.pushState(null, "", url);
      else window.history.replaceState(null, "", url);
      window.dispatchEvent(new Event(HASH_EVENT));
    }
    const tab = tabRefs.current[id];
    if (focus) tab?.focus({ preventScroll: true });
    if (tab) scrollIntoStrip(tab);
    reveal();
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const i = tabs.findIndex((t) => t.id === active);
    let next = -1;
    if (e.key === "ArrowRight") next = (i + 1) % tabs.length;
    else if (e.key === "ArrowLeft") next = (i - 1 + tabs.length) % tabs.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = tabs.length - 1;
    if (next < 0) return;
    e.preventDefault();
    select(tabs[next].id, "replace", true);
  };

  // In-page hash links anywhere on the page (Explore cards, the bio's "write" link).
  const onDocumentClick = useEffectEvent((e: MouseEvent) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const link = (e.target as Element | null)?.closest?.('a[href^="#"]');
    if (!link) return;
    const id = resolve((link.getAttribute("href") ?? "").slice(1).toLowerCase());
    if (!id) return;
    e.preventDefault();
    select(id, "push", true);
  });

  useEffect(() => {
    const onClick = (e: MouseEvent) => onDocumentClick(e);
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  // Landing on /#writing etc.: on small screens the tab bar can sit below the fold.
  const onLanding = useEffectEvent(() => {
    const id = resolve(readHash());
    if (id && id !== defaultId) {
      const tab = tabRefs.current[id];
      if (tab) scrollIntoStrip(tab);
      reveal();
    }
  });
  useEffect(() => onLanding(), []);

  const indicatorTransition = armed && !reduce ? { type: "tween" as const, duration: 0.32, ease: EASE } : { duration: 0 };

  return (
    <div ref={rootRef} data-armed={armed ? "" : undefined}>
      <style href="exa-tabs" precedence="default">
        {PANEL_CSS}
      </style>

      <div className="sticky top-0 z-30 border-b border-exa-line bg-exa-paper/75 backdrop-blur-md">
        <div className="mx-auto w-full max-w-[920px] px-4 sm:px-6">
          <LayoutGroup id="primary-tabs">
            <motion.div
              layoutScroll
              data-tabstrip
              className="-mx-4 flex overflow-x-auto px-4 py-2 [scrollbar-width:none] max-sm:[mask-image:linear-gradient(to_right,transparent,#000_16px,#000_calc(100%-24px),transparent)] sm:mx-0 sm:px-0 [&::-webkit-scrollbar]:hidden"
            >
              <div
                role="tablist"
                aria-label={label}
                aria-orientation="horizontal"
                onKeyDown={onKeyDown}
                className="flex shrink-0 gap-0.5 rounded-[2px] bg-exa-surface p-[2px]"
              >
                {tabs.map((t) => {
                  const selected = t.id === active;
                  return (
                    <button
                      key={t.id}
                      ref={(el) => {
                        tabRefs.current[t.id] = el;
                      }}
                      type="button"
                      role="tab"
                      data-scramble
                      id={tabId(t.id)}
                      aria-selected={selected}
                      aria-controls={panelId(t.id)}
                      tabIndex={selected ? 0 : -1}
                      onClick={() => select(t.id, "push")}
                      className={cn(
                        "exa-label relative h-8 shrink-0 cursor-pointer rounded-[2px] px-3 transition-colors focus-visible:outline-offset-0",
                        selected ? "text-exa-ink" : "text-exa-muted hover:text-exa-ink",
                      )}
                    >
                      {selected ? (
                        <motion.span
                          layoutId="tab-indicator"
                          transition={indicatorTransition}
                          aria-hidden
                          className="absolute inset-0 rounded-[2px] bg-exa-paper shadow-[0_1px_2px_rgba(0,0,0,.08),0_4px_12px_rgba(0,0,0,.06)]"
                        />
                      ) : null}
                      {/* Decodes through ASCII glyphs as it becomes active (and on mouse hover), ~250ms;
                          never on keyboard focus, so arrowing along the strip doesn't flicker. */}
                      <Scramble
                        text={t.label}
                        on={["hover"]}
                        duration={250}
                        replayKey={armed && selected ? t.id : null}
                        className="relative"
                      />
                    </button>
                  );
                })}
              </div>
            </motion.div>
          </LayoutGroup>
        </div>
      </div>

      <div className="exa-panels min-h-[70vh]">
        {tabs.map((t) => (
          <div
            key={t.id}
            role="tabpanel"
            id={panelId(t.id)}
            aria-labelledby={tabId(t.id)}
            tabIndex={0}
            hidden={t.id !== active}
            className="focus-visible:-outline-offset-2"
          >
            {t.panel}
          </div>
        ))}
      </div>
    </div>
  );
}
