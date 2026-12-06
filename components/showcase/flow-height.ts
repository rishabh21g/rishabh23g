import type { CSSProperties } from "react";
import { DIAGRAM_HEIGHTS, type DiagramId } from "@/constants/DIAGRAMS";

/**
 * Canvas height, shared by the skeleton and the diagram so nothing jumps
 * when the diagram loads: `narrow` while the nearest container (LazyFlow's
 * figure, `@container`) is under 520px wide, `wide` from 520px. That is the
 * width FlowDiagram switches from the vertical to the horizontal layout at.
 */
export const flowHeightClass = "h-(--flow-h-narrow) @min-[520px]:h-(--flow-h-wide)";

export function flowHeightStyle(id: DiagramId): CSSProperties {
  const h = DIAGRAM_HEIGHTS[id];
  return { "--flow-h-narrow": `${h.narrow}px`, "--flow-h-wide": `${h.wide}px` } as CSSProperties;
}
