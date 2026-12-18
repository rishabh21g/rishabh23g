import Image from "next/image";
import Link from "next/link";
import { ArrowUpRightIcon, CoffeeIcon, HeartIcon } from "@phosphor-icons/react/dist/ssr";
import { RESUME, type ResumeLinkKey } from "@/constants/RESUME";
import { CopyEmail } from "./fx/CopyEmail";
import { HeroAscii } from "./fx/HeroAscii";
import { LiveClock } from "./fx/LiveClock";
import { ThemeToggle } from "./fx/ThemeToggle";
import { VisitorCounter } from "./fx/VisitorCounter";

const SOCIAL: { key: ResumeLinkKey; label: string }[] = [
  { key: "github", label: "GitHub" },
  { key: "linkedin", label: "LinkedIn" },
  { key: "twitter", label: "X" },
];

/** Support links shown above the greeting. */
const SUPPORT = [
  { label: "Sponsor", href: "https://github.com/sponsors/rishabh21g", Icon: HeartIcon, tint: "text-[#ff8ccf]" },
  { label: "Buy me a chai", href: "https://buymeachai.ezee.li/rishabh21g", Icon: CoffeeIcon, tint: "text-[#ffd76a]" },
];

function linkFor(key: ResumeLinkKey) {
  return RESUME.basics.links.find((l) => l.key === key);
}

/** Inline link inside the bio, on the blue hero. */
function BioLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="exa-link rounded-[1px] font-medium text-white"
    >
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

/**
 * Compact sky band: brand row (⌘K menu, Classic, theme), status, greeting, a two-line bio and contact.
 * The page's only navigation is the tab bar right below it (components/minimal/Tabs);
 * the fuller bio lives in the About tab.
 */
export function Hero({ command }: { command?: React.ReactNode }) {
  const { name, email } = RESUME.basics;

  return (
    <header id="top" className="exa-on-sky relative isolate overflow-hidden bg-exa-hero-to text-white">
      {/* faint grid, fading out from the centre */}
      <div
        aria-hidden
        className="exa-grid pointer-events-none absolute inset-0 -z-10 opacity-60 [mask-image:radial-gradient(ellipse_60%_70%_at_50%_30%,#000_10%,transparent_80%)]"
      />
      {/* drifting ASCII sky (client-only, lazy) */}
      <div data-hero-ascii aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <HeroAscii />
      </div>

      {/* brand row */}
      <div className="border-b border-white/10">
        <div className="mx-auto flex h-12 w-full max-w-[920px] items-center justify-between gap-4 px-4 sm:px-6">
          <a
            href="#overview"
            className="flex items-center gap-2.5 rounded-[2px] focus-visible:outline-offset-4"
          >
            <Image
              src="/avatar.jpg"
              alt="Rishabh Gupta"
              width={32}
              height={32}
              loading="eager"
              className="size-8 rounded-[2px] object-cover ring-1 ring-white/30"
            />
            <span className="text-[14px] font-medium tracking-[-0.01em] text-white">{name}</span>
          </a>
          <div className="flex items-center gap-3">
            {/* ⌘K menu (client), passed in by the page with its tab list and posts. */}
            {command}
            <Link
              href="/classic"
              className="rounded-[2px] font-mono text-[11px] text-white/55 transition-colors hover:text-white focus-visible:text-white focus-visible:outline-offset-4"
            >
              Classic
            </Link>
            <ThemeToggle className="text-white/80 hover:text-white" />
          </div>
        </div>
      </div>

      {/* hero copy */}
      <div className="mx-auto grid w-full max-w-[920px] gap-6 px-4 pb-8 pt-7 sm:px-6 sm:pt-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,380px)] lg:items-end lg:gap-12">
        <div>
          <div className="mb-4 flex flex-wrap gap-2">
            {SUPPORT.map(({ label, href, Icon, tint }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-7 items-center gap-1.5 rounded-[2px] border border-white/20 bg-white/[0.04] px-2.5 text-[12.5px] font-medium text-white transition-colors hover:border-white/40 hover:bg-white/10"
              >
                <Icon weight="fill" aria-hidden className={`size-3.5 ${tint}`} />
                {label}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            ))}
          </div>
          <h1>
            <span className="exa-serif block text-[38px] font-semibold italic leading-[1.08] sm:text-[48px]">
              Hey, I&apos;m {name.split(" ")[0]}
              <span className="sr-only"> ({name})</span>
            </span>
            <span className="exa-serif mt-3 block text-balance text-[19px] font-semibold italic leading-[1.3] text-white/75 sm:text-[22px]">
              I build backend systems, and the tools that help businesses grow.
            </span>
          </h1>
        </div>

        <div className="max-w-[560px]">
          <div className="space-y-2 text-pretty text-[14.5px] leading-[1.6] text-white/70">
            <p>
              CTO at a stealth startup, building AI for B2B outbound and inbound that earns replies, not spam.
            </p>
            <p>
              Co-founder of <BioLink href="https://tryzen.co">Tryzen</BioLink>, founder of{" "}
              <BioLink href="https://www.godraw.online/">GoDraw</BioLink>, and before that I built a web search API
              for LLMs solo at <BioLink href="https://enrich.so">Enrich Labs</BioLink>.
            </p>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-2 lg:flex-nowrap lg:gap-1.5">
            {email ? (
              <CopyEmail
                email={email}
                className="h-9 shrink-0 rounded-[2px] bg-white px-3.5 text-[13.5px] font-medium text-exa-sky-deep transition-colors hover:bg-white/90"
              />
            ) : null}
            {SOCIAL.map(({ key, label }) => {
              const link = linkFor(key);
              if (!link) return null;
              const Icon = link.icon;
              // "X" next to the X mark says nothing twice: icon-only, named for screen readers.
              const iconOnly = key === "twitter";
              return (
                <a
                  key={key}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={iconOnly ? label : undefined}
                  className={`group inline-flex h-9 shrink-0 items-center gap-2 rounded-[2px] border border-white/20 bg-white/[0.04] text-[13.5px] text-white transition-colors hover:border-white/40 hover:bg-white/10 ${iconOnly ? "px-2.5" : "px-3"}`}
                >
                  <Icon aria-hidden className="size-3.5" />
                  {iconOnly ? <span className="sr-only">{label}</span> : label}
                  <ArrowUpRightIcon
                    weight="regular"
                    aria-hidden
                    className="size-3.5 text-white/60 transition-[transform,color] duration-200 ease-smooth-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white motion-reduce:transition-none"
                  />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              );
            })}
          </div>
        </div>
      </div>

      {/* location strip */}
      <div className="border-t border-white/10">
        <div className="exa-label mx-auto flex h-10 w-full max-w-[920px] items-center justify-between px-4 text-white/55 sm:px-6">
          <span className="flex items-center gap-4">
            <span>New Delhi, IN</span>
            <VisitorCounter />
          </span>
          <span className="flex items-center gap-2">
            <span>IST</span>
            <LiveClock className="text-white/85" />
          </span>
        </div>
      </div>
    </header>
  );
}
