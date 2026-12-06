/**
 * The home page's tabs, in order. app/page.tsx pairs each with its panel; the
 * ⌘K menu (home hero and /writing header) lists the same set. Writing is left
 * out when there are no posts, as the page does.
 */
export type HomeTabId = "overview" | "engineering" | "experience" | "gtm" | "writing" | "stack" | "about";

export const HOME_TABS: { id: HomeTabId; label: string }[] = [
  { id: "overview", label: "Overview" },
  { id: "engineering", label: "Engineering" },
  { id: "experience", label: "Experience" },
  { id: "gtm", label: "GTM" },
  { id: "writing", label: "Writing" },
  { id: "stack", label: "Stack" },
  { id: "about", label: "About" },
];

export function homeTabs(hasWriting: boolean) {
  return HOME_TABS.filter((t) => hasWriting || t.id !== "writing");
}
