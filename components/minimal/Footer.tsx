import Link from "next/link";
import { RESUME } from "@/constants/RESUME";
import { CopyEmail } from "./fx/CopyEmail";

/** One compact line under the tab panels, signed off with a small ASCII prompt. */
export function Footer() {
  const { name, email } = RESUME.basics;
  const year = new Date().getFullYear();
  const linkClass =
    "rounded-[1px] transition-colors hover:text-exa-ink";

  return (
    <footer id="contact" className="border-t border-exa-line">
      <div className="exa-label mx-auto flex w-full max-w-[920px] flex-wrap items-center justify-between gap-x-6 gap-y-3 px-4 py-5 sm:px-6">
        <nav aria-label="Footer" className="flex flex-wrap items-center gap-x-5 gap-y-3">
          {email ? <CopyEmail email={email} label="Copy email" className={`uppercase ${linkClass}`} /> : null}
          <a href="/llms.txt" className={linkClass}>
            <span className="exa-link">llms.txt</span>
          </a>
          <Link href="/classic" className={linkClass}>
            <span className="exa-link">Classic</span>
          </Link>
        </nav>
        <p className="flex flex-wrap items-center gap-x-4 gap-y-2">
          {/* tiny terminal signature; the caret blinks only when motion is allowed */}
          <span aria-hidden className="font-mono text-[11px] normal-case tracking-normal text-exa-muted/80">
            rg@rishabh.business:~$<span className="exa-caret ml-1 text-exa-sky">▍</span>
          </span>
          <span>
            © {year} {name}
          </span>
        </p>
      </div>
    </footer>
  );
}
