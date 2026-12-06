"use client";

import { useSyncExternalStore } from "react";
import { MoonIcon, SunIcon } from "@phosphor-icons/react";
import { cn } from "@/lib/utils";
import { readTheme, setTheme, type Theme } from "./theme";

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
  const theme = useSyncExternalStore<Theme | null>(subscribe, readTheme, () => null);

  function toggle(e: React.MouseEvent<HTMLButtonElement>) {
    // Keyboard activation reports 0,0: use the button's centre instead.
    const box = e.currentTarget.getBoundingClientRect();
    const x = e.clientX || box.left + box.width / 2;
    const y = e.clientY || box.top + box.height / 2;
    setTheme(readTheme() === "dark" ? "light" : "dark", { x, y });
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
          "exa-theme-icon absolute size-4 transition-all duration-300 ease-out motion-reduce:transition-none",
          dark ? "rotate-0 scale-100 opacity-100" : "-rotate-90 scale-50 opacity-0",
        )}
      />
      <MoonIcon
        weight="light"
        aria-hidden
        className={cn(
          "exa-theme-icon absolute size-4 transition-all duration-300 ease-out motion-reduce:transition-none",
          dark ? "rotate-90 scale-50 opacity-0" : "rotate-0 scale-100 opacity-100",
        )}
      />
    </button>
  );
}
