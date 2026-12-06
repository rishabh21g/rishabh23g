import type { Edge, Node } from "@xyflow/react";
import type {
  Diagram,
  DiagramEdgeKind,
  DiagramNodeKind,
  GridCell,
  LayoutName,
  Side,
} from "@/constants/DIAGRAMS";

export type ChipData = {
  label: string;
  sub?: string;
  detail: string;
  kind: DiagramNodeKind;
  /** Vertical band (spans rows in one column): text runs top to bottom. */
  vertical: boolean;
  /** Which way the tooltip opens and how it lines up, so it stays inside the canvas. */
  tip: "top" | "bottom";
  align: "start" | "center" | "end";
};

export type FlowEdgeData = {
  kind: DiagramEdgeKind;
  label?: string;
};

export type ChipNode = Node<ChipData, "chip">;
export type FlowEdge = Edge<FlowEdgeData, "flow">;

const BAND_THICKNESS = 40;

function span(cell: GridCell) {
  const [c, r, cs = 1, rs = 1] = cell;
  return { c, r, cs, rs, cx: c + (cs - 1) / 2, cy: r + (rs - 1) / 2 };
}

/** Side pair for an edge, from where the two cells sit relative to each other. */
function pickSides(from: GridCell, to: GridCell): [Side, Side] {
  const a = span(from);
  const b = span(to);
  const dx = b.cx - a.cx;
  const dy = b.cy - a.cy;
  if (Math.abs(dx) >= Math.abs(dy)) return dx >= 0 ? ["r", "l"] : ["l", "r"];
  return dy >= 0 ? ["b", "t"] : ["t", "b"];
}

/**
 * Turns a diagram's grid table into React Flow nodes and edges.
 * Nodes are positioned by their centre (use nodeOrigin [0.5, 0.5]).
 */
export function layoutDiagram(diagram: Diagram, name: LayoutName): { nodes: ChipNode[]; edges: FlowEdge[] } {
  const layout = diagram.layouts[name];
  const { cell, chip, at } = layout;

  const cells = Object.values(at).map(span);
  const maxCol = Math.max(...cells.map((s) => s.c + s.cs - 1));
  const maxRow = Math.max(...cells.map((s) => s.r + s.rs - 1));

  const nodes: ChipNode[] = diagram.nodes
    .filter((n) => at[n.id])
    .map((n) => {
      const s = span(at[n.id]);
      const kind = n.kind ?? "step";
      const vertical = kind === "band" && s.rs > 1 && s.cs === 1;
      const width =
        s.cs > 1 ? (s.cs - 1) * cell.x + chip : vertical ? BAND_THICKNESS : chip;
      const height = vertical ? (s.rs - 1) * cell.y + BAND_THICKNESS : undefined;

      // Tooltips open away from the nearest top/bottom edge and line up with
      // the nearest side, so they aren't clipped by the canvas.
      const tip = s.cy < maxRow / 2 || maxRow === 0 ? "bottom" : "top";
      const align =
        maxCol === 0 || s.cs > 1 ? "center" : s.c === 0 ? "start" : s.c + s.cs - 1 === maxCol ? "end" : "center";

      return {
        id: n.id,
        type: "chip",
        position: { x: s.cx * cell.x, y: s.cy * cell.y },
        // Fixed width keeps the grid aligned; height follows the content
        // except for vertical bands.
        width,
        height,
        ariaLabel: `${n.label}. ${n.detail}`,
        data: { label: n.label, sub: n.sub, detail: n.detail, kind, vertical, tip, align },
      } satisfies ChipNode;
    });

  const edges: FlowEdge[] = diagram.edges
    .filter((e) => at[e.from] && at[e.to])
    .map((e, i) => {
      const [s, t] = e.sides?.[name] ?? pickSides(at[e.from], at[e.to]);
      return {
        id: `${e.from}-${e.to}-${i}`,
        type: "flow",
        source: e.from,
        target: e.to,
        sourceHandle: `s-${s}`,
        targetHandle: `t-${t}`,
        selectable: false,
        focusable: false,
        data: { kind: e.kind ?? "flow", label: e.label },
      } satisfies FlowEdge;
    });

  return { nodes, edges };
}

/** Ids of the nodes directly connected to `id`. */
export function neighbours(edges: FlowEdge[], id: string | null): Set<string> {
  const out = new Set<string>();
  if (!id) return out;
  for (const e of edges) {
    if (e.source === id) out.add(e.target);
    if (e.target === id) out.add(e.source);
  }
  return out;
}
