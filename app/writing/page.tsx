import type { Metadata } from "next";
import Link from "next/link";

import { WritingRows } from "@/components/minimal/Writing";
import { getWritingFeed } from "@/lib/writing";

const DESCRIPTION =
  "Notes by Rishabh Gupta on GTM engineering, cold email infrastructure, data scraping and building B2B products.";

export const metadata: Metadata = {
  title: "Writing",
  description: DESCRIPTION,
  alternates: { canonical: "/writing" },
  openGraph: {
    type: "website",
    url: "/writing",
    title: "Writing | Rishabh Gupta",
    description: DESCRIPTION,
    images: ["/opengraph-image"],
  },
};

export default function WritingIndex() {
  const items = getWritingFeed();

  return (
    <div className="mx-auto w-full max-w-[680px] px-4 pt-14 pb-20 sm:px-6 sm:pt-20">
      <p className="exa-label">Writing</p>
      <h1 className="exa-serif mt-4 text-[40px] leading-[1.05] text-exa-ink sm:text-[48px]">
        Notes on <em>GTM</em> &amp; building
      </h1>
      <p className="mt-4 max-w-[52ch] text-pretty text-[17px] leading-[1.6] text-exa-muted">{DESCRIPTION}</p>

      {items.length ? (
        <WritingRows items={items} className="mt-12" />
      ) : (
        <p className="mt-12 border-t border-exa-line pt-6 text-[15px] text-exa-muted">
          Nothing published here yet.{" "}
          <Link href="/" className="text-exa-sky underline decoration-exa-sky/30 underline-offset-4 hover:decoration-exa-sky">
            Back to the home page
          </Link>
          .
        </p>
      )}
    </div>
  );
}
