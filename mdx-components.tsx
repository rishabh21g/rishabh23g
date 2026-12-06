import { cloneElement, isValidElement, type ComponentProps, type HTMLAttributes, type ReactNode } from "react";
import type { MDXComponents } from "mdx/types";
import defaultMdxComponents from "fumadocs-ui/mdx";
import { Callout as FdCallout } from "fumadocs-ui/components/callout";
import { Card as FdCard, Cards as FdCards } from "fumadocs-ui/components/card";
import { Step as FdStep, Steps } from "fumadocs-ui/components/steps";
import { Tab, Tabs as FdTabs } from "fumadocs-ui/components/tabs";
import { CodeBlock, Pre } from "fumadocs-ui/components/codeblock";

import { Pipeline } from "@/components/minimal/Pipeline";
import { cn } from "@/lib/utils";

/*
 * Fumadocs UI components re-skinned for the Exa look: 2px radius, #E5E5E5
 * hairlines, #1818EB accents. Class overrides go through Fumadocs' `cn`
 * (tailwind-merge), so they replace the defaults instead of fighting them.
 * Leftover internals are handled in app/writing/writing.css.
 */

/**
 * Posts pass Phosphor icons from `@phosphor-icons/react/dist/ssr` (`icon={<TargetIcon />}`).
 * They default to the light weight to match the page's hairline icons; a post can still set `weight`.
 */
function light(icon: ReactNode): ReactNode {
  return isValidElement<{ weight?: string }>(icon) && icon.props.weight === undefined
    ? cloneElement(icon, { weight: "light" })
    : icon;
}

/** A numbered step with an optional Phosphor icon and title: `<Step icon={<TargetIcon />} title="...">`. */
function Step({ icon, title, children }: { icon?: ReactNode; title?: ReactNode; children?: ReactNode }) {
  return (
    <FdStep>
      {title ? (
        <h3 className="not-prose flex min-h-7 items-center gap-2 text-[19px] font-semibold leading-tight tracking-[-0.01em] text-exa-ink">
          {icon ? (
            <span aria-hidden className="inline-flex shrink-0 text-exa-sky [&_svg]:size-[18px]">
              {light(icon)}
            </span>
          ) : null}
          {title}
        </h3>
      ) : null}
      <div className="prose-no-margin mt-2">{children}</div>
    </FdStep>
  );
}

/**
 * Posts pass a Phosphor icon (`icon={<CoinsIcon />}`); it takes the callout's type color.
 * No Tailwind classes inside MDX: content/writing is gitignored, so Tailwind never scans it.
 */
function Callout({ className, icon, ...props }: ComponentProps<typeof FdCallout>) {
  return (
    <FdCallout
      icon={light(icon)}
      className={cn(
        "exa-callout my-8 rounded-[2px] border-exa-line bg-exa-surface p-4 ps-1.5 text-[15px] leading-relaxed [--color-fd-muted-foreground:color-mix(in_oklab,var(--exa-ink)_78%,transparent)] [&>svg]:mt-0.5 [&>svg]:size-[18px] [&>svg]:shrink-0",
        icon ? "[&>svg]:text-(--callout-color)" : null,
        className,
      )}
      {...props}
    />
  );
}

function Cards({ className, ...props }: ComponentProps<typeof FdCards>) {
  return <FdCards className={cn("my-8 gap-2.5", className)} {...props} />;
}

function Card({ className, icon, ...props }: ComponentProps<typeof FdCard>) {
  return (
    <FdCard
      icon={light(icon)}
      className={cn(
        "exa-card rounded-[2px] border-exa-line p-4 transition-colors duration-200",
        props.href && "hover:border-exa-sky/40 hover:bg-exa-surface",
        className,
      )}
      {...props}
    />
  );
}

function Tabs({ className, ...props }: ComponentProps<typeof FdTabs>) {
  return (
    <FdTabs
      className={cn("exa-tabs my-8 rounded-[2px] border-exa-line bg-exa-surface", className)}
      {...props}
    />
  );
}

function CodePre(props: HTMLAttributes<HTMLPreElement>) {
  return (
    <CodeBlock {...props} className={cn("my-6 rounded-[2px] border-exa-line bg-[#fafafa]", props.className)}>
      <Pre>{props.children}</Pre>
    </CodeBlock>
  );
}

/** The cold email pipeline chips, kept out of prose list styling. */
function PostPipeline(props: ComponentProps<typeof Pipeline>) {
  return (
    <div className="not-prose my-8">
      <Pipeline {...props} />
    </div>
  );
}

export function getMDXComponents(components?: MDXComponents): MDXComponents {
  return {
    ...defaultMdxComponents,
    pre: CodePre,
    Callout,
    Cards,
    Card,
    Steps,
    Step,
    Tabs,
    Tab,
    Pipeline: PostPipeline,
    ...components,
  };
}

export const useMDXComponents = getMDXComponents;
