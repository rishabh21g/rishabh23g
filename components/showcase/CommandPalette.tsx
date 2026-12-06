"use client";

import type { ComponentType, ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Command } from "cmdk";
import { Dialog } from "radix-ui";
import {
  ArrowUpRightIcon,
  BookOpenIcon,
  CopyIcon,
  FileTextIcon,
  HashIcon,
  MagnifyingGlassIcon,
  MonitorIcon,
  MoonIcon,
  SunIcon,
} from "@phosphor-icons/react";
import { FaGithub, FaLinkedinIn, FaXTwitter } from "react-icons/fa6";
import { cn } from "@/lib/utils";
import { copyWithToast } from "./Toaster";

export type CommandTab = { id: string; label: string };
export type CommandPost = { title: string; href: string };
export type CommandLinks = { github?: string; linkedin?: string; x?: string };

type Theme = "light" | "dark";

function currentTheme(): Theme {
  const set = document.documentElement.dataset.exaTheme;
  if (set === "dark" || set === "light") return set;
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function setTheme(next: Theme) {
  document.documentElement.dataset.exaTheme = next;
  try {
    localStorage.setItem("exa-theme", next);
  } catch {
    /* storage blocked: the theme still applies to this page view */
  }
}

type IconType = ComponentType<{ className?: string; "aria-hidden"?: boolean }>;

function Item({
  icon: Icon,
  children,
  hint,
  keywords,
  value,
  onSelect,
}: {
  icon: IconType;
  children: ReactNode;
  hint?: ReactNode;
  keywords?: string[];
  value: string;
  onSelect: () => void;
}) {
  return (
    <Command.Item
      value={value}
      keywords={keywords}
      onSelect={onSelect}
      className={cn(
        "group flex cursor-pointer select-none items-center gap-3 rounded-[2px] px-2.5 py-2",
        "text-[14px] leading-tight text-exa-ink",
        "data-[selected=true]:bg-exa-surface",
      )}
    >
      <Icon aria-hidden className="size-3.5 shrink-0 text-exa-muted group-data-[selected=true]:text-exa-ink" />
      <span className="min-w-0 flex-1 truncate">{children}</span>
      {hint ? <span className="shrink-0 font-mono text-[11px] text-exa-muted">{hint}</span> : null}
    </Command.Item>
  );
}

const GROUP = cn(
  "[&_[cmdk-group-heading]]:px-2.5 [&_[cmdk-group-heading]]:pb-1.5 [&_[cmdk-group-heading]]:pt-3",
  "[&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-[11px] [&_[cmdk-group-heading]]:uppercase",
  "[&_[cmdk-group-heading]]:tracking-[0.08em] [&_[cmdk-group-heading]]:text-exa-muted",
);

/**
 * The palette itself. Loaded lazily by <CommandMenu>; not meant to be used directly.
 * Radix Dialog gives the focus trap, Esc to close, scroll lock and focus return.
 */
export default function CommandPalette({
  open,
  onOpenChange,
  tabs,
  posts,
  email,
  links,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  tabs: CommandTab[];
  posts: CommandPost[];
  email: string;
  links: CommandLinks;
}) {
  const router = useRouter();
  const pathname = usePathname();
  // Re-read on every render (each open/close re-renders), so the label says what the action will do.
  const theme: Theme = typeof document === "undefined" ? "light" : currentTheme();

  const run = (action: () => void) => {
    onOpenChange(false);
    action();
  };

  const goToTab = (id: string) =>
    run(() => {
      if (pathname === "/") window.location.hash = id;
      else router.push(`/#${id}`);
    });

  const openExternal = (href: string) => run(() => window.open(href, "_blank", "noopener,noreferrer"));

  const profiles = [
    { key: "github", label: "GitHub", icon: FaGithub, href: links.github },
    { key: "linkedin", label: "LinkedIn", icon: FaLinkedinIn, href: links.linkedin },
    { key: "x", label: "X", icon: FaXTwitter, href: links.x, keywords: ["twitter"] },
  ].filter((p): p is typeof p & { href: string } => Boolean(p.href));

  const nextTheme: Theme = theme === "dark" ? "light" : "dark";

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay
          className={cn(
            "fixed inset-0 z-50 bg-exa-paper/70 backdrop-blur-[2px]",
            "data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=closed]:animate-out data-[state=closed]:fade-out-0",
            "motion-reduce:animate-none",
          )}
        />
        <Dialog.Content
          className={cn(
            "fixed left-1/2 top-[12vh] z-50 w-[min(560px,calc(100vw-32px))] -translate-x-1/2",
            "overflow-hidden rounded-[2px] border border-exa-line bg-exa-paper text-exa-ink",
            "font-body outline-none",
            "data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:slide-in-from-top-1",
            "data-[state=closed]:animate-out data-[state=closed]:fade-out-0",
            "motion-reduce:animate-none",
          )}
        >
          <Dialog.Title className="sr-only">Command menu</Dialog.Title>
          <Dialog.Description className="sr-only">
            Type to filter, move with the arrow keys, press Enter to run, Escape to close.
          </Dialog.Description>

          <Command label="Command menu" loop className={GROUP}>
            <div className="flex items-center gap-2.5 border-b border-exa-line px-3.5">
              <MagnifyingGlassIcon weight="light" aria-hidden className="size-4 shrink-0 text-exa-muted" />
              <Command.Input
                autoFocus
                placeholder="Jump to a section, open a post, copy email…"
                className="h-12 min-w-0 flex-1 bg-transparent text-[15px] text-exa-ink outline-none placeholder:text-exa-muted"
              />
              <kbd className="shrink-0 rounded-[2px] border border-exa-line px-1.5 py-0.5 font-mono text-[10px] text-exa-muted">
                esc
              </kbd>
            </div>

            <Command.List className="max-h-[min(380px,60vh)] overflow-y-auto overscroll-contain px-1.5 pb-1.5">
              <Command.Empty className="px-2.5 py-8 text-center text-[13px] text-exa-muted">
                Nothing matches. Try a section name, “email” or “theme”.
              </Command.Empty>

              <Command.Group heading="Go to">
                {tabs.map((t) => (
                  <Item key={t.id} value={`tab ${t.label}`} icon={HashIcon} hint={`#${t.id}`} onSelect={() => goToTab(t.id)}>
                    {t.label}
                  </Item>
                ))}
              </Command.Group>

              <Command.Group heading="Actions">
                {email ? (
                  <Item
                    value="copy email"
                    icon={CopyIcon}
                    keywords={["mail", "contact", "clipboard"]}
                    hint={email}
                    onSelect={() => run(() => void copyWithToast(email, "Email copied"))}
                  >
                    Copy email
                  </Item>
                ) : null}
                <Item
                  // Value matches the label, so typing what's on screen ("switch to dark…") finds it.
                  value={nextTheme === "dark" ? "switch to dark mode" : "switch to light mode"}
                  icon={nextTheme === "dark" ? MoonIcon : SunIcon}
                  keywords={["toggle", "theme", "dark", "light"]}
                  onSelect={() => run(() => setTheme(nextTheme))}
                >
                  {nextTheme === "dark" ? "Switch to dark mode" : "Switch to light mode"}
                </Item>
              </Command.Group>

              <Command.Group heading="Writing">
                <Item value="all writing" icon={BookOpenIcon} keywords={["posts", "blog"]} hint="/writing" onSelect={() => run(() => router.push("/writing"))}>
                  All writing
                </Item>
                {posts.map((p) => (
                  <Item
                    key={p.href}
                    value={`post ${p.title}`}
                    icon={p.href.startsWith("/") ? FileTextIcon : ArrowUpRightIcon}
                    keywords={["post"]}
                    onSelect={() => (p.href.startsWith("/") ? run(() => router.push(p.href)) : openExternal(p.href))}
                  >
                    {p.title}
                  </Item>
                ))}
              </Command.Group>

              <Command.Group heading="Elsewhere">
                {profiles.map((p) => (
                  <Item key={p.key} value={p.label} icon={p.icon} keywords={p.keywords} hint="↗" onSelect={() => openExternal(p.href)}>
                    {p.label}
                  </Item>
                ))}
                <Item value="classic desktop" icon={MonitorIcon} keywords={["old", "macos", "classic"]} hint="/classic" onSelect={() => run(() => router.push("/classic"))}>
                  Classic desktop
                </Item>
              </Command.Group>
            </Command.List>

            <div className="flex items-center gap-4 border-t border-exa-line px-3.5 py-2 font-mono text-[10.5px] text-exa-muted">
              <span>↑↓ move</span>
              <span>↵ open</span>
              <span className="ml-auto">esc close</span>
            </div>
          </Command>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
