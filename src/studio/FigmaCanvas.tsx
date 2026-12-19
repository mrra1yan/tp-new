import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Play } from "lucide-react";
import {
  FLOW_CONNECTORS,
  SCREENS,
  SECTIONS,
  type ConceptId,
  type ConceptViewMode,
  type ScreenId,
  type ViewportMode,
} from "../data/screens";
import { INITIAL_PROTOTYPE_DATA, type ScreenRenderContext } from "../context/FlowContext";
import { ScreenRenderer } from "../concepts/ScreenRenderer";
import { CONCEPT_META, ConceptSwatch } from "./concepts";

type OnboardingStyleId = "1" | "2" | "3" | "4";

const ONBOARDING_STYLE_VARIANTS: {
  style: OnboardingStyleId;
  index: string;
  title: string;
  description: string;
}[] = [
  {
    style: "1",
    index: "06",
    title: "Onboarding & First Quote · Option 1 (Live Builder)",
    description: "Edge-to-edge white setup drawer + full accumulating Quote Document on blueprint mat.",
  },
  {
    style: "2",
    index: "07",
    title: "Onboarding & First Quote · Option 2 (Centered Focus)",
    description: "Zero 2-col split — centered single-focus editorial wizard + tucked dark preview strip.",
  },
  {
    style: "3",
    index: "08",
    title: "Onboarding & First Quote · Option 3 (Dark Cockpit)",
    description: "High-contrast dark studio cockpit with orange accents + dark Quote Document.",
  },
  {
    style: "4",
    index: "09",
    title: "Onboarding & First Quote · Option 4 (Top Strip)",
    description: "Full-width dark live quote strip on top + wide horizontal Bento sheet + tear-off ticket.",
  },
];

interface ArtboardBox {
  key: string;
  sectionKey: string;
  screenId: ScreenId;
  concept: ConceptId;
  onboardingStyle?: OnboardingStyleId;
  x: number;
  y: number;
  w: number;
  h: number;
}

interface SectionBox {
  id: string;
  index: string;
  title: string;
  description: string;
  x: number;
  y: number;
  w: number;
  h: number;
}

export function FigmaCanvas({
  conceptView,
  viewport,
  selectedScreen,
  selectedOnboardingStyle = "1",
  onSelectScreen,
  onPlayFrom,
  showConnectors,
  zoom,
  onZoomChange,
  fitTrigger,
  focusTrigger,
}: {
  conceptView: ConceptViewMode;
  viewport: ViewportMode;
  selectedScreen: ScreenId;
  selectedOnboardingStyle?: OnboardingStyleId;
  onSelectScreen: (id: ScreenId, onboardingStyle?: OnboardingStyleId) => void;
  onPlayFrom: (id: ScreenId, concept: ConceptId, onboardingStyle?: OnboardingStyleId) => void;
  showConnectors: boolean;
  zoom: number;
  onZoomChange: (z: number) => void;
  fitTrigger: number;
  focusTrigger: { screenId: ScreenId; seq: number } | null;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [pan, setPan] = useState({ x: 64, y: 48 });
  const [dragging, setDragging] = useState(false);
  const dragStartRef = useRef<{ x: number; y: number; panX: number; panY: number } | null>(null);

  const frameW = viewport === "desktop" ? 1140 : 390;
  const frameH = viewport === "desktop" ? 760 : 812;
  const gapX = viewport === "desktop" ? 96 : 64;
  const rowGapY = 92;
  const secPadX = 48;
  const secPadTop = 86;
  const secPadBottom = 48;
  const secGapY = 96;

  // Deterministic Figma layout coordinates for every Section & Artboard
  const layout = useMemo(() => {
    const sections: SectionBox[] = [];
    const boards: ArtboardBox[] = [];
    const concepts: ConceptId[] =
      conceptView === "compare" ? ["A", "B"] : [conceptView];

    let curY = 40;
    let maxRight = 0;

    for (const sec of SECTIONS) {
      if (sec.id === "onboarding" && conceptView !== "B") {
        // Duplicate the full Redesigned Onboarding section across all 4 design options
        ONBOARDING_STYLE_VARIANTS.forEach((variant, vIdx) => {
          const rowConcepts: ConceptId[] =
            conceptView === "compare" && vIdx === 0 ? ["A", "B"] : ["A"];
          const count = sec.screens.length;
          const innerW = count * frameW + (count - 1) * gapX;
          const innerH = rowConcepts.length === 2 ? frameH * 2 + rowGapY : frameH;
          const secW = innerW + secPadX * 2;
          const secH = innerH + secPadTop + secPadBottom;
          const sectionKey = `onboarding-opt-${variant.style}`;

          sections.push({
            id: sectionKey,
            index: variant.index,
            title: variant.title,
            description: variant.description,
            x: 40,
            y: curY,
            w: secW,
            h: secH,
          });

          rowConcepts.forEach((concept, rowIdx) => {
            sec.screens.forEach((screenId, colIdx) => {
              const bx = 40 + secPadX + colIdx * (frameW + gapX);
              const by = curY + secPadTop + rowIdx * (frameH + rowGapY);
              boards.push({
                key: `${concept}-${sectionKey}-${screenId}`,
                sectionKey,
                screenId,
                concept,
                onboardingStyle: concept === "A" ? variant.style : undefined,
                x: bx,
                y: by,
                w: frameW,
                h: frameH,
              });
            });
          });

          maxRight = Math.max(maxRight, 40 + secW);
          curY += secH + secGapY;
        });
        continue;
      }

      const count = sec.screens.length;
      const innerW = count * frameW + (count - 1) * gapX;
      const innerH =
        concepts.length === 2 ? frameH * 2 + rowGapY : frameH;
      const secW = innerW + secPadX * 2;
      const secH = innerH + secPadTop + secPadBottom;

      sections.push({
        id: sec.id,
        index: sec.index,
        title: sec.title,
        description: sec.description,
        x: 40,
        y: curY,
        w: secW,
        h: secH,
      });

      concepts.forEach((concept, rowIdx) => {
        sec.screens.forEach((screenId, colIdx) => {
          const bx = 40 + secPadX + colIdx * (frameW + gapX);
          const by = curY + secPadTop + rowIdx * (frameH + rowGapY);
          boards.push({
            key: `${concept}-${sec.id}-${screenId}`,
            sectionKey: sec.id,
            screenId,
            concept,
            x: bx,
            y: by,
            w: frameW,
            h: frameH,
          });
        });
      });

      maxRight = Math.max(maxRight, 40 + secW);
      curY += secH + secGapY;
    }

    return {
      sections,
      boards,
      totalW: maxRight + 80,
      totalH: curY + 40,
    };
  }, [conceptView, frameW, frameH, gapX]);

  // Fit entire canvas cleanly into viewport
  const fitAll = useCallback(() => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pad = 48;
    const scaleX = (rect.width - pad * 2) / layout.totalW;
    const scaleY = (rect.height - pad * 2) / layout.totalH;
    const nextZoom = Math.min(Math.max(Math.min(scaleX, scaleY), 0.07), 0.85);
    const offsetX = Math.max(pad, (rect.width - layout.totalW * nextZoom) / 2);
    const offsetY = Math.max(pad, (rect.height - layout.totalH * nextZoom) / 2);
    onZoomChange(nextZoom);
    setPan({ x: offsetX, y: offsetY });
  }, [layout.totalW, layout.totalH, onZoomChange]);

  useEffect(() => {
    fitAll();
  }, [fitAll, fitTrigger, conceptView, viewport]);

  // Focus specific screen when clicked from sidebar
  useEffect(() => {
    if (!focusTrigger) return;
    const el = containerRef.current;
    if (!el) return;
    const preferredConcept: ConceptId = conceptView === "B" ? "B" : "A";
    const board = layout.boards.find(
      (b) => b.screenId === focusTrigger.screenId && b.concept === preferredConcept,
    );
    if (!board) return;
    const rect = el.getBoundingClientRect();
    const targetZoom = viewport === "desktop" ? 0.62 : 0.78;
    const nextX = rect.width / 2 - (board.x + board.w / 2) * targetZoom;
    const nextY = rect.height / 2 - (board.y + board.h / 2) * targetZoom;
    onZoomChange(targetZoom);
    setPan({ x: nextX, y: nextY });
  }, [focusTrigger, conceptView, layout.boards, onZoomChange, viewport]);

  // Wheel pan & Ctrl/Cmd zoom
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      if (e.ctrlKey || e.metaKey) {
        const rect = el.getBoundingClientRect();
        const cursorX = e.clientX - rect.left;
        const cursorY = e.clientY - rect.top;
        const factor = e.deltaY > 0 ? 0.91 : 1.09;
        const nextZoom = Math.min(Math.max(zoom * factor, 0.07), 1.35);
        const ratio = nextZoom / zoom;
        setPan((prev) => ({
          x: cursorX - (cursorX - prev.x) * ratio,
          y: cursorY - (cursorY - prev.y) * ratio,
        }));
        onZoomChange(nextZoom);
      } else {
        setPan((prev) => ({
          x: prev.x - e.deltaX,
          y: prev.y - e.deltaY,
        }));
      }
    };
    el.addEventListener("wheel", handleWheel, { passive: false });
    return () => el.removeEventListener("wheel", handleWheel);
  }, [zoom, onZoomChange]);

  const handleMouseDown = (e: React.MouseEvent) => {
    if (e.button !== 0 && e.button !== 1) return;
    setDragging(true);
    dragStartRef.current = { x: e.clientX, y: e.clientY, panX: pan.x, panY: pan.y };
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!dragging || !dragStartRef.current) return;
    const dx = e.clientX - dragStartRef.current.x;
    const dy = e.clientY - dragStartRef.current.y;
    setPan({ x: dragStartRef.current.panX + dx, y: dragStartRef.current.panY + dy });
  };

  const handleMouseUp = () => {
    setDragging(false);
    dragStartRef.current = null;
  };

  // Pre-compute SVG connectors for visible concept rows
  const connectorPaths = useMemo(() => {
    if (!showConnectors) return [];
    const lookupFirst = new Map<string, ArtboardBox>();
    const lookupBySection = new Map<string, ArtboardBox>();
    layout.boards.forEach((b) => {
      const firstKey = `${b.concept}-${b.screenId}`;
      if (!lookupFirst.has(firstKey)) lookupFirst.set(firstKey, b);
      lookupBySection.set(`${b.concept}-${b.sectionKey}-${b.screenId}`, b);
    });
    const conceptsToDraw: ConceptId[] =
      conceptView === "compare" ? ["A"] : [conceptView];

    const onboardingStyleKeys =
      conceptView !== "B" ? ONBOARDING_STYLE_VARIANTS.map((v) => `onboarding-opt-${v.style}`) : ["onboarding"];

    const paths: {
      id: string;
      d: string;
      label?: string;
      lx: number;
      ly: number;
      dashed?: boolean;
    }[] = [];

    for (const c of conceptsToDraw) {
      for (const conn of FLOW_CONNECTORS) {
        const isOnboardingInternal =
          SCREENS[conn.from]?.section === "onboarding" && SCREENS[conn.to]?.section === "onboarding";

        const pairs: { idSuffix: string; from?: ArtboardBox; to?: ArtboardBox }[] = isOnboardingInternal
          ? onboardingStyleKeys.map((sk) => ({
              idSuffix: sk,
              from: lookupBySection.get(`${c}-${sk}-${conn.from}`),
              to: lookupBySection.get(`${c}-${sk}-${conn.to}`),
            }))
          : [
              {
                idSuffix: "main",
                from: lookupFirst.get(`${c}-${conn.from}`),
                to: lookupFirst.get(`${c}-${conn.to}`),
              },
            ];

        for (const pair of pairs) {
          const { from, to, idSuffix } = pair;
          if (!from || !to) continue;

          const sameRow = Math.abs(from.y - to.y) < 10;
          if (sameRow && to.x > from.x) {
            const x1 = from.x + from.w;
            const y1 = from.y + from.h * 0.42;
            const x2 = to.x;
            const y2 = to.y + to.h * 0.42;
            const dx = Math.max(40, (x2 - x1) * 0.45);
            // Arch slightly if skipping a frame
            const arch = x2 - x1 > gapX + 100 ? -110 : 0;
            const d = `M ${x1} ${y1} C ${x1 + dx} ${y1 + arch}, ${x2 - dx} ${y2 + arch}, ${x2} ${y2}`;
            paths.push({
              id: `${c}-${conn.id}-${idSuffix}`,
              d,
              label: conn.label,
              lx: (x1 + x2) / 2,
              ly: (y1 + y2) / 2 + arch * 0.72 - 12,
              dashed: conn.dashed,
            });
          } else {
            // Cross-section connector (bottom of source to top of target)
            const x1 = from.x + from.w * 0.5;
            const y1 = from.y + from.h;
            const x2 = to.x + to.w * 0.5;
            const y2 = to.y;
            const midY = (y1 + y2) / 2;
            const d = `M ${x1} ${y1} C ${x1} ${midY}, ${x2} ${midY}, ${x2} ${y2}`;
            paths.push({
              id: `${c}-${conn.id}-${idSuffix}`,
              d,
              label: conn.label,
              lx: (x1 + x2) / 2,
              ly: midY - 8,
              dashed: conn.dashed,
            });
          }
        }
      }
    }
    return paths;
  }, [showConnectors, layout.boards, conceptView, gapX]);

  const noopUpdate = useCallback(() => {}, []);
  const noopNav = useCallback(() => {}, []);

  return (
    <div
      ref={containerRef}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      className={`relative flex-1 overflow-hidden figma-canvas-bg select-none ${
        dragging ? "cursor-grabbing" : "cursor-grab"
      }`}
    >
      {/* Infinite Transformed World */}
      <div
        style={{
          transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
          transformOrigin: "0 0",
          width: layout.totalW,
          height: layout.totalH,
          position: "relative",
        }}
      >
        {/* Figma Sections */}
        {layout.sections.map((sec) => (
          <div
            key={sec.id}
            style={{ left: sec.x, top: sec.y, width: sec.w, height: sec.h }}
            className="absolute rounded-[36px] bg-white/[0.035] border border-white/[0.09]"
          >
            <div className="px-10 pt-6 flex items-baseline justify-between">
              <div className="flex items-baseline gap-3">
                <span className="money text-[16px] font-medium text-[#ea580c]">{sec.index}</span>
                <span className="display text-[30px] text-[#fffdf8]">
                  {sec.title}
                </span>
                <span className="text-[14px] text-[#f6f1e6]/50 ml-2">{sec.description}</span>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-[12px] font-bold uppercase tracking-[0.08em] text-[#f6f1e6]/40">
                  {conceptView === "compare"
                    ? `Row 1: ${CONCEPT_META.A.name} · Row 2: ${CONCEPT_META.B.name}`
                    : CONCEPT_META[conceptView].name}
                </span>
              </div>
            </div>
          </div>
        ))}

        {/* Live Rendered Artboards */}
        {layout.boards.map((board) => {
          const meta = SCREENS[board.screenId];
          const isSelected =
            selectedScreen === board.screenId &&
            (!board.onboardingStyle || board.onboardingStyle === selectedOnboardingStyle);
          const renderCtx: ScreenRenderContext = {
            interactive: false,
            viewport,
            data: {
              ...INITIAL_PROTOTYPE_DATA,
              onboardingStyle: board.onboardingStyle ?? INITIAL_PROTOTYPE_DATA.onboardingStyle,
            },
            updateData: noopUpdate,
            navigate: noopNav,
            concept: board.concept,
          };

          return (
            <div
              key={board.key}
              style={{ left: board.x, top: board.y, width: board.w }}
              className="absolute group"
              onMouseDown={(e) => e.stopPropagation()}
              onClick={() => onSelectScreen(board.screenId, board.onboardingStyle)}
              onDoubleClick={() => onPlayFrom(board.screenId, board.concept, board.onboardingStyle)}
            >
              {/* Figma Frame Label Bar */}
              <div className="mb-2.5 flex items-center justify-between gap-2 px-1">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="inline-flex items-center gap-2 money text-[12px] font-medium px-2.5 py-1 rounded-full bg-white/10 text-[#f6f1e6]/85">
                    <ConceptSwatch concept={board.concept} size={13} />
                    {meta.code}
                  </span>
                  <span
                    className={`text-[16px] font-extrabold truncate ${
                      isSelected ? "text-[#fdba74]" : "text-[#f6f1e6]/88"
                    }`}
                  >
                    {meta.title}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onPlayFrom(board.screenId, board.concept, board.onboardingStyle);
                  }}
                  className="px-2.5 py-1 rounded-full bg-[#ea580c] hover:bg-[#c2410c] text-white text-[12px] font-bold inline-flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity shadow-md cursor-pointer"
                >
                  <Play size={11} className="fill-current" />
                  Play
                </button>
              </div>

              {/* Artboard Frame */}
              <div
                style={{ width: board.w, height: board.h }}
                className={`relative overflow-hidden transition-shadow ${
                  viewport === "mobile"
                    ? `rounded-[46px] border-[11px] border-[#2a2623] ${
                        board.concept === "A" && board.onboardingStyle === "3"
                          ? "bg-[#141210]"
                          : board.concept === "A"
                            ? "bg-[#f6f1e6]"
                            : "bg-white"
                      }`
                    : `rounded-[18px] border border-white/15 ${
                        board.concept === "A" && board.onboardingStyle === "3"
                          ? "bg-[#141210]"
                          : board.concept === "A"
                            ? "bg-[#f6f1e6]"
                            : "bg-white"
                      }`
                } ${
                  isSelected
                    ? "ring-[3px] ring-[#ea580c] shadow-[0_0_0_8px_rgba(234,88,12,0.18),0_20px_50px_rgba(0,0,0,0.45)]"
                    : "shadow-[0_16px_42px_rgba(0,0,0,0.42)] group-hover:ring-2 group-hover:ring-white/35"
                }`}
              >
                {/* Mobile Status Bar */}
                {viewport === "mobile" && (
                  <div
                    className="h-9 text-[#fffdf8] px-6 flex items-center justify-between text-[11px] font-bold shrink-0"
                    style={{ background: "#1c1917" }}
                  >
                    <span className="money">9:41</span>
                    <div className="w-20 h-4 rounded-full bg-black/80" />
                    <span className="text-[10px]">5G · 100%</span>
                  </div>
                )}

                {/* Non-interactive preview surface (double-click to play) */}
                <div
                  className="w-full h-full overflow-hidden pointer-events-none"
                  style={{ height: viewport === "mobile" ? board.h - 56 : board.h }}
                >
                  <ScreenRenderer screenId={board.screenId} ctx={renderCtx} />
                </div>
              </div>
            </div>
          );
        })}

        {/* SVG Prototype Flow Connectors */}
        {showConnectors && connectorPaths.length > 0 && (
          <svg
            width={layout.totalW}
            height={layout.totalH}
            className="absolute inset-0 pointer-events-none overflow-visible z-20"
          >
            <defs>
              <marker
                id="tp-arrow"
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="8"
                markerHeight="8"
                orient="auto-start-reverse"
              >
                <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="#ea580c" />
              </marker>
            </defs>
            {connectorPaths.map((p) => (
              <g key={p.id}>
                <path
                  d={p.d}
                  fill="none"
                  stroke="#ea580c"
                  strokeWidth={2.5}
                  strokeDasharray={p.dashed ? "8 6" : undefined}
                  markerEnd="url(#tp-arrow)"
                  opacity={0.88}
                />
                {p.label && (
                  <g transform={`translate(${p.lx}, ${p.ly})`}>
                    <rect
                      x={-54}
                      y={-12}
                      width={108}
                      height={22}
                      rx={11}
                      fill="#1c1917"
                      stroke="#ea580c"
                      strokeWidth={1.2}
                    />
                    <text
                      textAnchor="middle"
                      dominantBaseline="central"
                      y={-1}
                      fill="#f6f1e6"
                      fontSize={11}
                      fontWeight={700}
                      fontFamily="Plus Jakarta Sans, sans-serif"
                    >
                      {p.label}
                    </text>
                  </g>
                )}
              </g>
            ))}
          </svg>
        )}
      </div>

      {/* Bottom Floating Canvas Controls Hint */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 px-4 py-2 rounded-full bg-[#1c1917]/92 backdrop-blur-md border border-white/12 text-[11.5px] text-[#f6f1e6]/80 flex items-center gap-3 shadow-lg pointer-events-none">
        <span>Drag to pan</span>
        <span className="opacity-30">·</span>
        <span>Ctrl + Scroll to zoom</span>
        <span className="opacity-30">·</span>
        <span className="text-[#fdba74] font-semibold">Double-click any screen to play ▶</span>
      </div>
    </div>
  );
}
