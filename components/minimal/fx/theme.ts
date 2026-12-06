export type Theme = "light" | "dark";
const KEY = "exa-theme";

/** Effective theme: the explicit choice on <html data-exa-theme>, else the OS setting. */
export function readTheme(): Theme {
  const set = document.documentElement.dataset.exaTheme;
  if (set === "dark" || set === "light") return set;
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

/**
 * Switches the theme. Colour transitions are paused for the frame of the switch
 * (`.exa-theme-switching` in globals.css), so hundreds of elements don't animate
 * their colours at once, which is what made the switch lag on phones.
 * With `origin` (a click point) on desktop, the new theme is revealed as a circle
 * growing from it. Touch screens, small viewports and reduced motion switch instantly,
 * because snapshotting the whole page for a View Transition is slow on mobile.
 */
export function setTheme(next: Theme, origin?: { x: number; y: number }) {
  const root = document.documentElement;
  const commit = () => {
    root.classList.add("exa-theme-switching");
    root.dataset.exaTheme = next;
    try {
      localStorage.setItem(KEY, next);
    } catch {
      /* storage blocked: the theme still applies for this page view */
    }
    requestAnimationFrame(() => requestAnimationFrame(() => root.classList.remove("exa-theme-switching")));
  };

  const doc = document as Document & { startViewTransition?: (cb: () => void) => { ready: Promise<void> } };
  const instant =
    !origin ||
    !doc.startViewTransition ||
    window.matchMedia("(prefers-reduced-motion: reduce), (pointer: coarse), (max-width: 767px)").matches;
  if (instant) return commit();

  const { x, y } = origin;
  const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  doc.startViewTransition!(commit).ready.then(() => {
    root.animate(
      { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
      { duration: 450, easing: "cubic-bezier(0.22, 1, 0.36, 1)", pseudoElement: "::view-transition-new(root)" },
    );
  });
}
