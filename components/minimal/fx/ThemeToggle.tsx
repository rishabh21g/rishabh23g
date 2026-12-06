"use client";

import { useSyncExternalStore } from "react";
import { MoonIcon, SunIcon } from "@phosphor-icons/react";
import { cn } from "@/lib/utils";

type Theme = "light" | "dark";
const KEY = "exa-theme";

// Effective theme = explicit choice on <html data-exa-theme>, else the OS setting.
function read(): Theme {
  const set = document.documentElement.dataset.exaTheme;
  if (set === "dark" || set === "light") return set;
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function subscribe(onChange: () => void) {
  const mq = window.matchMedia("(prefers-color-scheme: dark)");
  const mo = new MutationObserver(onChange);
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-exa-theme"] });
  mq.addEventListener("change", onChange);
  return () => {
    mo.disconnect();
    mq.removeEventListener("change", onChange);
  };
}

/**
 * Light/dark switch for the minimal page. The sun/moon icons rotate and swap;
 * where the View Transitions API exists the new theme is revealed as a circle
 * growing from the button (skipped under reduced motion).
 */
export function ThemeToggle({ className }: { className?: string }) {
  // null on the server and first client render → hydration-safe
  const theme = useSyncExternalStore<Theme | null>(subscribe, read, () => null);

  function toggle(e: React.MouseEvent<HTMLButtonElement>) {
    const next: Theme = read() === "dark" ? "light" : "dark";
    const apply = () => {
      document.documentElement.dataset.exaTheme = next;
      try {
        localStorage.setItem(KEY, next);
      } catch {
        /* storage blocked: theme still applies for this page view */
      }
    };

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const doc = document as Document & { startViewTransition?: (cb: () => void) => { ready: Promise<void> } };
    if (!doc.startViewTransition || reduce) return apply();

    const { clientX: x, clientY: y } = e;
    const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    doc.startViewTransition(apply).ready.then(() => {
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
        { duration: 450, easing: "cubic-bezier(0.22, 1, 0.36, 1)", pseudoElement: "::view-transition-new(root)" },
      );
    });
  }

  const dark = theme === "dark";
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      title={dark ? "Light mode" : "Dark mode"}
      className={cn(
        "relative grid size-8 cursor-pointer place-items-center overflow-hidden rounded-[2px] transition-[transform,color] active:scale-95",
        className,
      )}
    >
      <SunIcon
        weight="light"
        aria-hidden
        className={cn(
          "absolute size-4 transition-all duration-300 ease-out motion-reduce:transition-none",
          dark ? "rotate-0 scale-100 opacity-100" : "-rotate-90 scale-50 opacity-0",
        )}
      />
      <MoonIcon
        weight="light"
        aria-hidden
        className={cn(
          "absolute size-4 transition-all duration-300 ease-out motion-reduce:transition-none",
          dark ? "rotate-90 scale-50 opacity-0" : "rotate-0 scale-100 opacity-100",
        )}
      />
    </button>
  );
}
