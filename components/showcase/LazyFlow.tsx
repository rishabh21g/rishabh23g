"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { DIAGRAMS, type DiagramId } from "@/constants/DIAGRAMS";
import { cn } from "@/lib/utils";
import { AsciiLoader } from "@/components/minimal/fx/AsciiLoader";
import { flowHeightClass, flowHeightStyle } from "./flow-height";

function FlowSkeleton() {
  return (
    <div
      aria-hidden
      className={cn(
        "absolute inset-0 rounded-[2px] border border-exa-line bg-exa-paper",
        "bg-[radial-gradient(var(--exa-line)_1px,transparent_1px)] bg-size-[16px_16px]",
      )}
    />
  );
}

/** Over the skeleton while the React Flow chunk downloads; the diagram replaces it. */
function FlowLoading() {
  return (
    <div className="absolute inset-0 grid place-items-center">
      <AsciiLoader label="loading diagram" />
    </div>
  );
}

// React Flow (~88 kB gzip) is only downloaded once a diagram is about to be seen.
const FlowDiagram = dynamic(() => import("./FlowDiagram"), {
  ssr: false,
  loading: FlowLoading,
});

/**
 * A diagram from constants/DIAGRAMS.ts, loaded lazily.
 *
 * - The server HTML holds the caption and a text version of every step, so
 *   the content is readable without JS and by screen readers.
 * - The React Flow chunk is requested only when the figure comes within
 *   200px of the viewport. A panel hidden with `hidden`/`display:none`
 *   never intersects, so diagrams in inactive tabs cost nothing.
 * - Until then a skeleton of the same height holds the space; while the
 *   chunk loads an ASCII loader sits on it.
 * - Height follows the figure's own width (a container query at 520px, the
 *   same width FlowDiagram switches layouts at), so a diagram in a narrow
 *   card gets the tall, vertical layout even on a wide screen.
 */
export function LazyFlow({
  id,
  caption,
  className,
}: {
  id: DiagramId;
  /** Overrides the diagram's own caption. Pass `null` to hide it. */
  caption?: string | null;
  className?: string;
}) {
  const diagram = DIAGRAMS[id];
  const ref = useRef<HTMLElement>(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      const t = setTimeout(() => setShow(true), 0);
      return () => clearTimeout(t);
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setShow(true);
          io.disconnect();
        }
      },
      { rootMargin: "200px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const text = caption === undefined ? diagram.caption : caption;
  const captionId = `flow-${id}-caption`;

  return (
    <figure ref={ref} aria-label={diagram.title} aria-describedby={text ? captionId : undefined} className={cn("@container", className)}>
      {/* Fixed-height box: the skeleton sits underneath and the diagram paints over
          it once loaded, so the space never collapses or jumps. */}
      <div className={cn("relative w-full", flowHeightClass)} style={flowHeightStyle(id)}>
        <FlowSkeleton />
        {show ? <FlowDiagram id={id} className="absolute inset-0" /> : null}
      </div>

      {text ? (
        <figcaption id={captionId} className="exa-label mt-3">
          {text}
        </figcaption>
      ) : null}

      <ol className="sr-only">
        {diagram.nodes.map((n) => (
          <li key={n.id}>
            {n.label}
            {n.sub ? ` (${n.sub})` : ""}: {n.detail}
          </li>
        ))}
      </ol>
    </figure>
  );
}
