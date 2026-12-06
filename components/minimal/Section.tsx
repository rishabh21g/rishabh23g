import { cn } from "@/lib/utils";

/**
 * Panel shell for the home page tabs: centered 920px column, compact rhythm,
 * optional serif title + one-line intro. Its direct children are the blocks
 * that rise in a short stagger when Tabs swaps the panel in (data-stagger).
 * No scroll reveal: hidden panels must not wait on intersection.
 */
export function Section({
  title,
  intro,
  children,
  className,
}: {
  title?: React.ReactNode;
  intro?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section data-stagger className={cn("mx-auto flex w-full max-w-[920px] flex-col gap-6 px-4 py-8 sm:px-6", className)}>
      {title || intro ? (
        <header className="max-w-[680px]">
          {title ? (
            <h2 className="exa-serif text-balance text-[26px] leading-[1.1] text-exa-ink sm:text-[28px]">{title}</h2>
          ) : null}
          {intro ? <p className="mt-2 text-pretty text-[14.5px] leading-relaxed text-exa-muted">{intro}</p> : null}
        </header>
      ) : null}
      {children}
    </section>
  );
}
