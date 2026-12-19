import React from "react";
import {
  Columns2,
  GitBranch,
  LayoutGrid,
  Maximize2,
  Monitor,
  PanelLeft,
  PanelRight,
  Play,
  RotateCcw,
  Smartphone,
  Sparkles,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import type { ConceptViewMode, ViewportMode } from "../data/screens";
import { TradePactMark } from "../components/shared/TradePactLogo";
import { CONCEPT_META, ConceptSwatch } from "./concepts";

/** Pill-shaped segmented group used all over the toolbar. */
function Group({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      className={`inline-flex items-center gap-0.5 p-1 rounded-full bg-white/[0.055] border border-white/[0.08] ${className}`}
    >
      {children}
    </div>
  );
}

function Seg({
  active,
  onClick,
  title,
  tone = "cream",
  children,
}: {
  active: boolean;
  onClick: () => void;
  title?: string;
  tone?: "cream" | "orange" | "soft";
  children: React.ReactNode;
}) {
  const on =
    tone === "orange"
      ? "bg-[#ea580c] text-white shadow-[0_6px_18px_-6px_rgba(234,88,12,0.9)]"
      : tone === "soft"
        ? "bg-white/16 text-white"
        : "bg-[#f6f1e6] text-[#1c1917]";
  return (
    <button
      type="button"
      title={title}
      onClick={onClick}
      className={`h-8 px-3.5 rounded-full text-[12.5px] font-bold inline-flex items-center gap-2 whitespace-nowrap transition-all cursor-pointer ${
        active ? on : "text-[#f6f1e6]/62 hover:text-white hover:bg-white/8"
      }`}
    >
      {children}
    </button>
  );
}

function IconBtn({
  active,
  onClick,
  title,
  children,
}: {
  active?: boolean;
  onClick: () => void;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      title={title}
      className={`h-9 w-9 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
        active ? "bg-white/14 text-white" : "text-[#f6f1e6]/60 hover:bg-white/8 hover:text-white"
      }`}
    >
      {children}
    </button>
  );
}

export function StudioToolbar({
  mode,
  onModeChange,
  conceptView,
  onConceptViewChange,
  viewport,
  onViewportChange,
  showConnectors,
  onToggleConnectors,
  zoom,
  onZoomIn,
  onZoomOut,
  onFitAll,
  showHotspots,
  onTriggerHotspots,
  onResetFlow,
  leftOpen,
  onToggleLeft,
  rightOpen,
  onToggleRight,
}: {
  mode: "canvas" | "prototype";
  onModeChange: (m: "canvas" | "prototype") => void;
  conceptView: ConceptViewMode;
  onConceptViewChange: (v: ConceptViewMode) => void;
  viewport: ViewportMode;
  onViewportChange: (v: ViewportMode) => void;
  showConnectors: boolean;
  onToggleConnectors: () => void;
  zoom: number;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onFitAll: () => void;
  showHotspots: boolean;
  onTriggerHotspots: () => void;
  onResetFlow: () => void;
  leftOpen: boolean;
  onToggleLeft: () => void;
  rightOpen: boolean;
  onToggleRight: () => void;
}) {
  return (
    <header className="h-[58px] bg-[#151311] text-[#f6f1e6] border-b border-white/[0.08] px-3 grid grid-cols-[1fr_auto_1fr] items-center gap-3 select-none shrink-0 z-40">
      {/* Left: panel toggle, brand, concept switcher */}
      <div className="flex items-center gap-3 min-w-0">
        {mode === "canvas" ? (
          <IconBtn active={leftOpen} onClick={onToggleLeft} title="Toggle layers">
            <PanelLeft size={17} />
          </IconBtn>
        ) : (
          <span className="w-9" />
        )}

        <div className="flex items-center gap-2.5 shrink-0">
          <div className="h-8 w-8 rounded-[10px] bg-[#f6f1e6] flex items-center justify-center">
            <TradePactMark size={20} />
          </div>
          <div className="hidden xl:block leading-tight">
            <div className="display text-[15px] text-[#fffdf8] !tracking-[-0.02em]">TradePact Studio</div>
            <div className="text-[10.5px] text-[#f6f1e6]/50 font-semibold">Auth &amp; onboarding</div>
          </div>
        </div>

        <Group>
          {(["A", "B"] as const).map((c) => (
            <Seg
              key={c}
              active={conceptView === c}
              onClick={() => onConceptViewChange(c)}
              tone="cream"
              title={CONCEPT_META[c].blurb}
            >
              <ConceptSwatch concept={c} size={15} />
              <span>{CONCEPT_META[c].name}</span>
            </Seg>
          ))}
          {mode === "canvas" && (
            <Seg active={conceptView === "compare"} onClick={() => onConceptViewChange("compare")} tone="orange">
              <Columns2 size={13} />
              <span className="hidden 2xl:inline">Compare</span>
            </Seg>
          )}
        </Group>
      </div>

      {/* Centre: mode + viewport */}
      <div className="flex items-center gap-2.5">
        <Group>
          <Seg active={mode === "canvas"} onClick={() => onModeChange("canvas")} tone="cream">
            <LayoutGrid size={14} />
            Canvas
          </Seg>
          <Seg active={mode === "prototype"} onClick={() => onModeChange("prototype")} tone="orange">
            <Play size={12} className="fill-current" />
            Prototype
          </Seg>
        </Group>

        <Group>
          <Seg
            active={viewport === "desktop"}
            onClick={() => onViewportChange("desktop")}
            tone="soft"
            title="Desktop Viewport"
          >
            <Monitor size={14} />
            <span className="hidden lg:inline">Desktop</span>
          </Seg>
          <Seg
            active={viewport === "mobile"}
            onClick={() => onViewportChange("mobile")}
            tone="soft"
            title="Mobile Viewport"
          >
            <Smartphone size={14} />
            <span className="hidden lg:inline">Mobile</span>
          </Seg>
        </Group>
      </div>

      {/* Right: canvas tools or prototype tools */}
      <div className="flex items-center justify-end gap-2">
        {mode === "canvas" ? (
          <>
            <button
              type="button"
              onClick={onToggleConnectors}
              title="Toggle prototype flow connectors"
              className={`h-9 px-3.5 rounded-full text-[12.5px] font-bold inline-flex items-center gap-2 border transition-all cursor-pointer ${
                showConnectors
                  ? "bg-[rgba(234,88,12,0.18)] border-[rgba(234,88,12,0.55)] text-[#fdba74]"
                  : "bg-white/[0.055] border-white/[0.08] text-[#f6f1e6]/65 hover:text-white"
              }`}
            >
              <GitBranch size={14} />
              <span className="hidden xl:inline">Flows</span>
            </button>

            <Group className="hidden md:inline-flex">
              <IconBtn onClick={onZoomOut} title="Zoom out">
                <ZoomOut size={14} />
              </IconBtn>
              <span className="money text-[11.5px] w-11 text-center text-[#f6f1e6]/85">{Math.round(zoom * 100)}%</span>
              <IconBtn onClick={onZoomIn} title="Zoom in">
                <ZoomIn size={14} />
              </IconBtn>
              <IconBtn onClick={onFitAll} title="Fit canvas to view">
                <Maximize2 size={13} />
              </IconBtn>
            </Group>

            <IconBtn active={rightOpen} onClick={onToggleRight} title="Toggle inspector">
              <PanelRight size={17} />
            </IconBtn>
          </>
        ) : (
          <>
            <button
              type="button"
              onClick={onTriggerHotspots}
              title="Highlight clickable hotspots (H)"
              className={`h-9 px-3.5 rounded-full text-[12.5px] font-bold inline-flex items-center gap-2 border transition-all cursor-pointer ${
                showHotspots
                  ? "bg-[#ea580c] border-[#ea580c] text-white"
                  : "bg-white/[0.055] border-white/[0.08] text-[#f6f1e6]/80 hover:text-white"
              }`}
            >
              <Sparkles size={14} />
              <span className="hidden sm:inline">Hotspots (H)</span>
            </button>
            <button
              type="button"
              onClick={onResetFlow}
              title="Reset sample form data"
              className="h-9 px-3.5 rounded-full bg-white/[0.055] border border-white/[0.08] text-[12.5px] font-bold text-[#f6f1e6]/80 hover:text-white inline-flex items-center gap-2 cursor-pointer"
            >
              <RotateCcw size={13} />
              <span className="hidden sm:inline">Reset</span>
            </button>
          </>
        )}
      </div>
    </header>
  );
}
