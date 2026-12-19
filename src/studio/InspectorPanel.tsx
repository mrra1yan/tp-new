import React from "react";
import { ArrowRight, Play, Route } from "lucide-react";
import { SCREENS, type ConceptId, type ConceptViewMode, type ScreenId } from "../data/screens";
import { CONCEPT_META, ConceptSwatch } from "./concepts";

export function InspectorPanel({
  selectedScreen,
  conceptView,
  onSelectScreen,
  onPlayFrom,
}: {
  selectedScreen: ScreenId;
  conceptView: ConceptViewMode;
  onSelectScreen: (id: ScreenId) => void;
  onPlayFrom: (id: ScreenId) => void;
}) {
  const screen = SCREENS[selectedScreen];
  const concepts: ConceptId[] = conceptView === "compare" ? ["A", "B"] : [conceptView];

  return (
    <aside className="w-[300px] bg-[#151311] text-[#f6f1e6] border-l border-white/[0.08] flex flex-col shrink-0 overflow-y-auto thin-scroll-dark">
      {/* Header */}
      <div className="p-5 border-b border-white/[0.08]">
        <div className="flex items-center justify-between gap-2">
          <span className="money text-[11px] font-medium px-2.5 py-1 rounded-full bg-[rgba(234,88,12,0.2)] text-[#fdba74]">
            {screen.code}
          </span>
          <span className="money text-[11px] text-[#f6f1e6]/45 truncate">{screen.route}</span>
        </div>
        <h2 className="display mt-4 text-[26px] text-[#fffdf8]">{screen.title}</h2>
        <p className="mt-2 text-[12.5px] text-[#f6f1e6]/62 leading-relaxed">{screen.subtitle}</p>

        <button
          type="button"
          onClick={() => onPlayFrom(selectedScreen)}
          className="mt-5 w-full h-11 rounded-full bg-[#ea580c] hover:brightness-110 text-white text-[13px] font-extrabold flex items-center justify-center gap-2 transition-all shadow-[0_12px_28px_-10px_rgba(234,88,12,0.9)] cursor-pointer"
        >
          <Play size={12} className="fill-current" />
          Play from this screen
        </button>
      </div>

      {/* UX notes */}
      <div className="p-5 border-b border-white/[0.08] space-y-6">
        {concepts.map((c) => {
          const items = c === "A" ? screen.uxHighlightsA : screen.uxHighlightsB;
          return (
            <div key={c}>
              <div className="flex items-center gap-2.5 mb-3">
                <ConceptSwatch concept={c} size={16} />
                <span className="text-[12px] font-extrabold text-[#fffdf8]">{CONCEPT_META[c].name}</span>
                <span className="money text-[10.5px] uppercase tracking-[0.1em] text-[#f6f1e6]/40">
                  {CONCEPT_META[c].tag}
                </span>
              </div>
              <ul className="space-y-2.5">
                {items.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-[12.5px] text-[#f6f1e6]/75 leading-snug">
                    <span className="mt-[7px] h-1.5 w-1.5 rounded-full bg-[#ea580c] shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>

      {/* Prototype connections */}
      <div className="p-5 space-y-3">
        <div className="flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#f6f1e6]/50">
          <Route size={12} />
          Where it goes next
        </div>
        <div className="space-y-2">
          {screen.nextHints.map((hint) => (
            <button
              key={hint.label}
              type="button"
              onClick={() =>
                hint.target === "dashboard-ready" ? onPlayFrom(selectedScreen) : onSelectScreen(hint.target)
              }
              className="w-full px-4 py-3 rounded-full bg-white/[0.045] hover:bg-white/10 border border-white/[0.07] flex items-center justify-between text-[12.5px] font-semibold text-[#f6f1e6]/88 transition-colors cursor-pointer"
            >
              <span className="truncate">{hint.label}</span>
              <ArrowRight size={14} className="text-[#ea580c] shrink-0" />
            </button>
          ))}
        </div>
      </div>
    </aside>
  );
}
