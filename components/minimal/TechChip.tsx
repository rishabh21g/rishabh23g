import type { CSSProperties } from "react";
import Image from "next/image";

import { techIcon } from "@/constants/STACK";
import { cn } from "@/lib/utils";

/**
 * Near-black brand colours (Next.js, Vercel, Bun, OpenAI…) vanish on dark
 * paper, so those hover to the theme's ink instead of their brand hex.
 */
function isNearBlack(hex: string): boolean {
  const m = /^#?([0-9a-f]{6})$/i.exec(hex);
  if (!m) return false;
  const n = parseInt(m[1], 16);
  const lin = (c: number) => {
    const v = c / 255;
    return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  };
  const l = 0.2126 * lin((n >> 16) & 255) + 0.7152 * lin((n >> 8) & 255) + 0.0722 * lin(n & 255);
  return l < 0.03;
}

function brandVar(color?: string) {
  return color && !isNearBlack(color) ? color : "var(--color-exa-ink)";
}

/**
 * Official brand mark (public/logos/tools) on a tiny white tile with a hairline,
 * so dark-on-transparent marks stay legible on dark paper. Grey and dimmed at
 * rest, full colour on chip hover, like the Simple Icons beside it.
 */
function Logo({ src, px }: { src: string; px: number }) {
  return (
    <span
      aria-hidden
      className="grid shrink-0 place-items-center overflow-hidden rounded-[2px] border border-exa-line bg-white p-px"
      style={{ width: px, height: px }}
    >
      <Image
        src={src}
        alt=""
        width={px - 4}
        height={px - 4}
        className="size-full rounded-[1px] object-contain opacity-70 grayscale transition-[filter,opacity] duration-150 group-hover/chip:opacity-100 group-hover/chip:grayscale-0"
      />
    </span>
  );
}

/**
 * Mono chip for a technology, with its brand mark in grey that takes the
 * brand colour on hover. Names without a mark (concepts like "DNS") render
 * as a plain chip. `size="lg"` is the Stack grid tile.
 */
export function TechChip({
  name,
  size = "sm",
  className,
}: {
  name: string;
  size?: "sm" | "lg";
  className?: string;
}) {
  const match = techIcon(name);
  const Icon = match?.icon;
  const logo = match?.logo;
  const style = { "--brand": brandVar(match?.color) } as CSSProperties;

  if (size === "lg") {
    return (
      <span
        style={style}
        className={cn(
          "group/chip flex min-w-0 items-center gap-2 rounded-[3px] border border-exa-line bg-exa-paper px-2.5 py-2 text-[13px] leading-none text-exa-ink/80 transition-colors hover:border-exa-ink/20 hover:text-exa-ink",
          className,
        )}
      >
        {logo ? (
          <Logo src={logo} px={16} />
        ) : Icon ? (
          <Icon
            aria-hidden
            className="size-4 shrink-0 text-exa-muted transition-colors group-hover/chip:text-(--brand)"
          />
        ) : null}
        <span className="truncate">{name}</span>
      </span>
    );
  }

  return (
    <span
      style={Icon && !logo ? style : undefined}
      className={cn(
        "group/chip inline-flex items-center gap-1.5 rounded-[2px] border border-exa-line bg-exa-paper px-1.5 py-1 font-mono text-[10.5px] leading-none text-exa-ink/75 transition-colors hover:border-exa-ink/20 hover:text-exa-ink",
        className,
      )}
    >
      {logo ? (
        <Logo src={logo} px={14} />
      ) : Icon ? (
        <Icon
          aria-hidden
          className="size-3 shrink-0 text-exa-muted transition-colors group-hover/chip:text-(--brand)"
        />
      ) : null}
      {name}
    </span>
  );
}
