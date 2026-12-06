import Image from "next/image";

import { GithubActivity } from "@/components/showcase/GithubActivity";
import { Education } from "./Education";
import { Section } from "./Section";

/** Inline link in the bio, on paper. */
function BioLink({ href, children }: { href: string; children: React.ReactNode }) {
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="exa-link rounded-[1px] font-medium text-exa-ink"
    >
      {children}
      {external ? <span className="sr-only"> (opens in a new tab)</span> : null}
    </a>
  );
}

/** The fuller bio beside education and recognition. */
export function About({ hasWriting }: { hasWriting: boolean }) {
  return (
    <Section>
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-10">
        <div>
          <div className="mb-4 flex items-end gap-4">
            <Image
              src="/avatar.jpg"
              alt="Rishabh Gupta"
              width={112}
              height={112}
              className="size-28 rounded-[2px] border border-exa-line object-cover"
            />
            <div>
              <h2 className="exa-serif text-[24px] leading-none text-exa-ink">Rishabh Gupta</h2>
              <p className="mt-1.5 text-[13px] text-exa-muted">Data Science at IIT Madras</p>
            </div>
          </div>
          <div className="space-y-3 text-pretty text-[14.5px] leading-[1.65] text-exa-muted">
            <p>
              Right now I&apos;m CTO at a stealth startup, building AI for B2B outbound and inbound that earns
              replies, not spam.
            </p>
            <p>
              On the side, I co-founded <BioLink href="https://tryzen.co">Tryzen</BioLink>, LinkedIn outreach
              across many accounts with every reply in one inbox, and founded{" "}
              <BioLink href="https://www.godraw.online/">GoDraw</BioLink>, an AI-native visual workspace on an
              infinite, collaborative canvas. It has 200+ active users and won 1st place at Hustlepreneurs, IIT Madras.
            </p>
            <p>
              Before that I built <BioLink href="https://enrich.so">Scout</BioLink> solo at Enrich Labs: a web
              search API for LLMs and agents with its own crawler, index and hybrid retrieval, running as 13
              services on 6 VPS at 100 requests a second. Earlier I was an SDE I at Logicknots, leading a
              canvas-based draw editor, and freelanced before that.
            </p>
            <p>
              I&apos;m studying Data Science at IIT Madras, and I{" "}
              {hasWriting ? <BioLink href="#writing">write</BioLink> : "write"} about cold email infra, scraping
              and GTM engineering.
            </p>
          </div>
          <div className="mt-8">
            <h3 className="exa-label mb-3">GitHub</h3>
            {/* Fetches only once the About tab is open and this is on screen. */}
            <GithubActivity />
          </div>
        </div>
        <Education />
      </div>
    </Section>
  );
}
