import Link from "next/link";
import { NextProvider } from "fumadocs-core/framework/next";

import { LazyToaster } from "@/components/minimal/fx/LazyToaster";
import { ThemeToggle } from "@/components/minimal/fx/ThemeToggle";
import { CommandMenu } from "@/components/showcase/CommandMenu";
import { RESUME } from "@/constants/RESUME";
import { homeTabs } from "@/constants/TABS";
import { getWritingFeed } from "@/lib/writing";

// Fumadocs UI styles, scoped to /writing (see the notes at the top of the file).
import "./writing.css";

export default function WritingLayout({ children }: { children: React.ReactNode }) {
  // The home page only renders #writing when the feed has items; otherwise go to the top.
  const feed = getWritingFeed();
  const backHref = feed.length > 0 ? "/#writing" : "/";

  return (
    <div className="exa exa-writing flex min-h-screen flex-1 flex-col">
      <header className="sticky top-0 z-30 border-b border-exa-line bg-exa-paper/85 backdrop-blur-md">
        <nav
          aria-label="Writing"
          className="mx-auto flex h-12 w-full max-w-[680px] items-center justify-between px-4 sm:px-6"
        >
          <Link
            href={backHref}
            className="exa-label group inline-flex items-center gap-2 text-exa-ink transition-colors focus-visible:text-exa-sky"
          >
            <span
              aria-hidden
              className="transition-transform duration-200 ease-smooth-out group-hover:-translate-x-0.5 motion-reduce:transition-none"
            >
              ←
            </span>
            <span className="exa-link">Rishabh Gupta</span>
          </Link>
          <span className="flex items-center gap-3">
            <Link href="/writing" className="exa-label transition-colors hover:text-exa-ink focus-visible:text-exa-sky">
              <span className="exa-link">Writing</span>
            </Link>
            <CommandMenu
              tabs={homeTabs(feed.length > 0)}
              posts={feed.map(({ title, href }) => ({ title, href }))}
              email={RESUME.basics.email}
              className="text-exa-muted hover:text-exa-ink"
            />
            <ThemeToggle className="text-exa-muted hover:text-exa-ink" />
          </span>
        </nav>
      </header>

      {/* Lets Fumadocs' links use next/link without pulling in its RootProvider (which themes <html>). */}
      <NextProvider>
        <main className="flex-1">{children}</main>
      </NextProvider>

      <footer className="border-t border-exa-line">
        <div className="mx-auto flex w-full max-w-[680px] items-center justify-between px-4 py-8 sm:px-6">
          <Link href="/" className="exa-label transition-colors hover:text-exa-ink">
            <span className="exa-link">rishabh.business</span>
          </Link>
          <a href="/llms.txt" className="exa-label transition-colors hover:text-exa-ink">
            <span className="exa-link">llms.txt</span>
          </a>
        </div>
      </footer>
      <LazyToaster />
    </div>
  );
}
