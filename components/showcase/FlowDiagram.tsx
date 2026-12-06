"use client";

import "@xyflow/react/dist/base.css";

import {
  createContext,
  use,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type FocusEvent,
} from "react";
import {
  Background,
  BackgroundVariant,
  EdgeLabelRenderer,
  Handle,
  NodeToolbar,
  Panel,
  Position,
  ReactFlow,
  getSmoothStepPath,
  useNodesState,
  useReactFlow,
  type EdgeProps,
  type EdgeTypes,
  type FitViewOptions,
  type NodeProps,
  type NodeTypes,
} from "@xyflow/react";
import { DIAGRAMS, type DiagramId, type LayoutName, type Side } from "@/constants/DIAGRAMS";
import { cn } from "@/lib/utils";
import { flowHeightClass, flowHeightStyle } from "./flow-height";
import { layoutDiagram, neighbours, type ChipNode, type FlowEdge } from "./flow-layout";
import styles from "./flow.module.css";

/** Container width (px) from which the horizontal layout is used. Matches the container query in flow-height.ts. */
const WIDE_FROM = 520;

const FIT: FitViewOptions = {
  padding: { x: "20px", y: "24px" },
  maxZoom: 1.05,
  minZoom: 0.4,
};

type Active = { active: string | null; near: Set<string>; marker: string };
const ActiveContext = createContext<Active>({ active: null, near: new Set(), marker: "" });

/* ---------- node ---------- */

const POSITION: Record<Side, Position> = {
  t: Position.Top,
  r: Position.Right,
  b: Position.Bottom,
  l: Position.Left,
};
const SIDES: Side[] = ["t", "r", "b", "l"];

function Chip({ id, data }: NodeProps<ChipNode>) {
  const { active, near } = use(ActiveContext);
  const hot = active === id;
  const dim = active !== null && !hot && !near.has(id);

  return (
    <>
      <NodeToolbar
        isVisible={hot}
        position={data.tip === "top" ? Position.Top : Position.Bottom}
        align={data.align}
        offset={8}
      >
        <div role="tooltip" className={styles.tip}>
          {data.detail}
        </div>
      </NodeToolbar>

      <div
        className={cn(
          styles.chip,
          styles[data.kind],
          data.vertical && styles.bandVertical,
          hot && styles.hot,
          dim && styles.dim,
        )}
        style={{ width: "100%", height: data.vertical ? "100%" : undefined }}
      >
        <span className={styles.label}>{data.label}</span>
        {data.sub ? <span className={styles.sub}>{data.sub}</span> : null}
      </div>

      {SIDES.map((s) => (
        <span key={s}>
          <Handle type="source" id={`s-${s}`} position={POSITION[s]} isConnectable={false} className={styles.handle} />
          <Handle type="target" id={`t-${s}`} position={POSITION[s]} isConnectable={false} className={styles.handle} />
        </span>
      ))}
    </>
  );
}

/* ---------- edge ---------- */

function Flow({
  source,
  target,
  sourceX,
  sourceY,
  targetX,
  targetY,
  sourcePosition,
  targetPosition,
  data,
}: EdgeProps<FlowEdge>) {
  const { active, marker } = use(ActiveContext);
  const hot = active !== null && (active === source || active === target);
  const dim = active !== null && !hot;
  const [path, labelX, labelY] = getSmoothStepPath({
    sourceX,
    sourceY,
    sourcePosition,
    targetX,
    targetY,
    targetPosition,
    borderRadius: 6,
    offset: 14,
  });

  return (
    <g
      className={cn(
        data?.kind === "feedback" && styles.feedback,
        hot && styles.edgeHot,
        dim && styles.edgeDim,
      )}
    >
      <path d={path} className={styles.track} />
      <path d={path} className={styles.dash} markerEnd={`url(#${marker}${hot ? "-hot" : ""})`} />
      {data?.label ? (
        <EdgeLabelRenderer>
          <div
            className={cn(styles.edgeLabel, "nodrag nopan")}
            style={{ transform: `translate(-50%, -50%) translate(${labelX}px, ${labelY}px)` }}
          >
            {data.label}
          </div>
        </EdgeLabelRenderer>
      ) : null}
    </g>
  );
}

const nodeTypes: NodeTypes = { chip: Chip };
const edgeTypes: EdgeTypes = { flow: Flow };

/* ---------- hooks ---------- */

function useWidth(ref: React.RefObject<HTMLElement | null>) {
  const [width, setWidth] = useState<number | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // Border box: the same width the figure's container query sees (the canvas has a 1px border).
    const ro = new ResizeObserver(([entry]) =>
      setWidth(Math.round(entry.borderBoxSize?.[0]?.inlineSize ?? entry.contentRect.width + 2)),
    );
    ro.observe(el);
    return () => ro.disconnect();
  }, [ref]);
  return width;
}

const finePointer = {
  subscribe(cb: () => void) {
    const mq = window.matchMedia("(pointer: fine)");
    mq.addEventListener("change", cb);
    return () => mq.removeEventListener("change", cb);
  },
  get: () => window.matchMedia("(pointer: fine)").matches,
  server: () => false,
};

/** Re-fits the view when the container is resized within the same layout. */
function RefitOnResize({ width }: { width: number }) {
  const { fitView } = useReactFlow();
  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    const raf = requestAnimationFrame(() => void fitView(FIT));
    return () => cancelAnimationFrame(raf);
  }, [width, fitView]);
  return null;
}

/* ---------- canvas ---------- */

function Canvas({
  id,
  layout,
  width,
  onReset,
}: {
  id: DiagramId;
  layout: LayoutName;
  width: number;
  onReset: () => void;
}) {
  const initial = useMemo(() => layoutDiagram(DIAGRAMS[id], layout), [id, layout]);
  const [nodes, , onNodesChange] = useNodesState<ChipNode>(initial.nodes);
  const [hovered, setHovered] = useState<string | null>(null);
  const [focused, setFocused] = useState<string | null>(null);
  const [moved, setMoved] = useState(false);
  // Dragging only with a mouse/trackpad, so a finger on a chip still scrolls the page.
  const draggable = useSyncExternalStore(finePointer.subscribe, finePointer.get, finePointer.server);

  const selected = nodes.find((n) => n.selected)?.id ?? null;
  const active = hovered ?? focused ?? selected;
  const marker = `flow-arrow-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const value = useMemo(
    () => ({ active, near: neighbours(initial.edges, active), marker }),
    [active, initial.edges, marker],
  );

  // Keyboard: a focused chip shows its tooltip (mouse focus is handled by hover).
  const onFocus = (e: FocusEvent<HTMLDivElement>) => {
    const node = (e.target as HTMLElement).closest<HTMLElement>(".react-flow__node");
    setFocused(node && node.matches(":focus-visible") ? node.dataset.id ?? null : null);
  };

  return (
    <ActiveContext value={value}>
      <div className="size-full" onFocus={onFocus} onBlur={() => setFocused(null)}>
        <svg aria-hidden className="pointer-events-none absolute size-0">
          <defs>
            {(["", "-hot"] as const).map((suffix) => (
              <marker
                key={suffix}
                id={`${marker}${suffix}`}
                viewBox="0 0 10 10"
                refX="9"
                refY="5"
                markerWidth="7"
                markerHeight="7"
                orient="auto-start-reverse"
              >
                <path
                  d="M1 1.5 L9 5 L1 8.5"
                  fill="none"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={{ stroke: suffix ? "var(--exa-fire)" : "var(--exa-muted)" }}
                />
              </marker>
            ))}
          </defs>
        </svg>

        <ReactFlow<ChipNode, FlowEdge>
          nodes={nodes}
          edges={initial.edges}
          onNodesChange={onNodesChange}
          nodeTypes={nodeTypes}
          edgeTypes={edgeTypes}
          nodeOrigin={[0.5, 0.5]}
          fitView
          fitViewOptions={FIT}
          minZoom={0.3}
          maxZoom={1.5}
          // Never take over page scrolling or gestures.
          panOnDrag={false}
          panOnScroll={false}
          zoomOnScroll={false}
          zoomOnPinch={false}
          zoomOnDoubleClick={false}
          preventScrolling={false}
          autoPanOnNodeDrag={false}
          // Look, hover, drag. Nothing to connect, delete or box-select.
          nodesDraggable={draggable}
          nodesConnectable={false}
          edgesFocusable={false}
          edgesReconnectable={false}
          deleteKeyCode={null}
          selectionKeyCode={null}
          multiSelectionKeyCode={null}
          onNodeMouseEnter={(_, n) => setHovered(n.id)}
          onNodeMouseLeave={() => setHovered(null)}
          onNodeDragStop={() => setMoved(true)}
          // Attribution stays (React Flow asks that it only be hidden with a Pro plan); restyled in flow.module.css.
        >
          <Background variant={BackgroundVariant.Dots} gap={16} size={1} color="var(--exa-line)" />
          <RefitOnResize width={width} />
          {moved ? (
            <Panel position="top-right">
              <button type="button" onClick={onReset} className={styles.reset}>
                Reset layout
              </button>
            </Panel>
          ) : null}
        </ReactFlow>
      </div>
    </ActiveContext>
  );
}

/**
 * Interactive diagram for one of the diagrams in constants/DIAGRAMS.ts.
 * Horizontal when the container is at least 520px wide, a vertical layout
 * below that. Hover, focus or tap a chip to light it and its neighbours
 * and read what happens there. Chips can be dragged with a mouse.
 *
 * Load it through <LazyFlow>, which adds the caption, a text version for
 * screen readers, and defers this chunk until the diagram is on screen.
 */
export default function FlowDiagram({ id, className }: { id: DiagramId; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const width = useWidth(ref);
  const [version, setVersion] = useState(0);
  const layout: LayoutName | null = width === null ? null : width >= WIDE_FROM ? "wide" : "narrow";

  return (
    <div ref={ref} className={cn(styles.root, flowHeightClass, "relative w-full", className)} style={flowHeightStyle(id)}>
      {layout && width !== null ? (
        <Canvas
          key={`${layout}-${version}`}
          id={id}
          layout={layout}
          width={width}
          onReset={() => setVersion((v) => v + 1)}
        />
      ) : null}
    </div>
  );
}
