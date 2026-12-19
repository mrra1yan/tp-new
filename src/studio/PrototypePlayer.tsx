import React, { useRef, useState } from "react";
import {
  ArrowLeft,
  Eraser,
  Globe,
  LayoutGrid,
  Shield,
  SlidersHorizontal,
  Sparkles,
} from "lucide-react";
import {
  CANVAS_SCREEN_IDS,
  SCREENS,
  type ConceptId,
  type ScreenId,
  type ViewportMode,
} from "../data/screens";
import { useFlow, type ScreenRenderContext } from "../context/FlowContext";
import { ScreenRenderer } from "../concepts/ScreenRenderer";
import { CustomSelect } from "../components/shared/CustomSelect";
import { CONCEPT_META, ConceptSwatch } from "./concepts";

export function PrototypePlayer({
  concept,
  onConceptChange,
  viewport,
  showHotspots,
  onExitToCanvas,
}: {
  concept: ConceptId;
  onConceptChange: (c: ConceptId) => void;
  viewport: ViewportMode;
  showHotspots: boolean;
  onExitToCanvas: () => void;
}) {
  const { data, updateData, resetData, fillBlankDraft, currentScreen, navDir, history, navigate, goBack } =
    useFlow();
  const [toolsOpen, setToolsOpen] = useState(false);
  const prevConceptRef = useRef<ConceptId>(concept);
  const isConceptSwap = prevConceptRef.current !== concept;
  prevConceptRef.current = concept;

  const screenAnimClass = isConceptSwap
    ? "proto-swap"
    : navDir === "back"
      ? "proto-back"
      : navDir === "forward"
        ? "proto-forward"
        : "proto-swap";

  const meta = SCREENS[currentScreen];
  const isDarkOnboarding = concept === "A" && meta.section === "onboarding" && data.onboardingStyle === "3";
  const screenBg = isDarkOnboarding ? "#141210" : concept === "A" ? "#f6f1e6" : "#ffffff";
  const barBg = "#1c1917";

  const renderCtx: ScreenRenderContext = {
    interactive: true,
    viewport,
    data,
    updateData,
    navigate,
    concept,
  };

  return (
    <div
      className={`relative flex-1 bg-[#100e0c] bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,rgba(234,88,12,0.13),transparent_70%)] flex flex-col items-center justify-center overflow-hidden p-4 sm:p-6 ${
        showHotspots ? "hotspot-active" : ""
      }`}
    >
      {/* Device Presentation Stage */}
      {viewport === "mobile" ? (
        <div className="relative flex flex-col items-center">
          <div
            className="w-[392px] max-w-full h-[min(812px,calc(100vh-148px))] rounded-[54px] border-[12px] border-[#2a2623] shadow-[0_40px_90px_-20px_rgba(0,0,0,0.8),0_0_0_1px_rgba(255,255,255,0.12)] flex flex-col overflow-hidden"
            style={{ background: barBg }}
          >
            {/* iOS Status Bar */}
            <div
              className="h-10 text-[#fffdf8] px-6 flex items-center justify-between text-[11.5px] font-bold shrink-0"
              style={{ background: barBg }}
            >
              <span className="money">9:41</span>
              <div className="w-24 h-5 rounded-full bg-black" />
              <span className="text-[10.5px]">5G · 100%</span>
            </div>

            {/* Interactive Scrollable Screen */}
            <div
              key={
                concept === "A" && (currentScreen === "login" || currentScreen === "signup")
                  ? "A-mobile-auth-tabs"
                  : `${concept}-${currentScreen}`
              }
              className={`flex-1 overflow-y-auto overflow-x-hidden thin-scroll ${
                concept === "A" && (currentScreen === "login" || currentScreen === "signup") && !isConceptSwap
                  ? ""
                  : screenAnimClass
              }`}
              style={{ background: screenBg }}
            >
              <ScreenRenderer screenId={currentScreen} ctx={renderCtx} />
            </div>

            {/* Home Indicator */}
            <div className="h-5 flex items-center justify-center shrink-0" style={{ background: screenBg }}>
              <div
                className={`w-28 h-1 rounded-full ${
                  concept === "A" && !isDarkOnboarding ? "bg-[#1c1917]/30" : "bg-white/30"
                }`}
              />
            </div>
          </div>
        </div>
      ) : (
        <div className="w-full max-w-[1220px] h-[min(780px,calc(100vh-148px))] rounded-[20px] border border-white/14 bg-[#1c1917] shadow-[0_40px_100px_-20px_rgba(0,0,0,0.85)] flex flex-col overflow-hidden">
          {/* Desktop Browser Chrome */}
          <div className="h-10 bg-[#24211e] border-b border-white/10 px-4 flex items-center justify-between gap-3 shrink-0 select-none">
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f56]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#ffbd2e]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#27c93f]" />
            </div>

            <div className="flex-1 max-w-[420px] mx-auto h-6.5 rounded-[7px] bg-[#181614] border border-white/8 px-3 flex items-center justify-center gap-1.5 text-[11.5px] text-[#f6f1e6]/70">
              <Globe size={11} className="text-[#ea580c]" />
              <span className="money truncate">app.tradepact.co.uk{meta.route.split(" ")[0]}</span>
            </div>

            <span className="inline-flex items-center gap-2 text-[11.5px] font-bold text-[#fdba74]">
              <ConceptSwatch concept={concept} size={13} />
              {CONCEPT_META[concept].name}
            </span>
          </div>

          {/* Live Scrollable Desktop Screen */}
          <div
            key={`${concept}-${currentScreen}`}
            className={`flex-1 overflow-y-auto overflow-x-hidden thin-scroll ${screenAnimClass}`}
            style={{ background: screenBg }}
          >
            <ScreenRenderer screenId={currentScreen} ctx={renderCtx} />
          </div>
        </div>
      )}

      {/* Floating Bottom Prototype HUD */}
      <div className="mt-4 flex flex-wrap items-center justify-center gap-2 px-3 py-2 rounded-full bg-[#1c1917]/95 backdrop-blur-md border border-white/12 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.7)] text-[#f6f1e6] z-30">
        {/* Back button */}
        <button
          type="button"
          onClick={goBack}
          disabled={history.length <= 1}
          title="Previous screen"
          className="h-8 px-2.5 rounded-full bg-[#292524] hover:bg-white/14 disabled:opacity-35 text-[12px] font-semibold inline-flex items-center gap-1 cursor-pointer"
        >
          <ArrowLeft size={13} />
          Back
        </button>

        {/* Custom Upward Screen Jumper */}
        <CustomSelect
          variant="dark-hud"
          direction="up"
          value={currentScreen}
          onChange={(v) => navigate(v as ScreenId)}
          options={[...CANVAS_SCREEN_IDS, "dashboard-ready" as ScreenId].map((id) => ({
            value: id,
            code: SCREENS[id].code,
            label: SCREENS[id].title,
          }))}
        />

        <span className="h-4 w-px bg-white/14 hidden sm:block" />

        {/* Live Concept A <-> B Instant Swap */}
        <div className="inline-flex items-center bg-[#292524] p-0.5 rounded-full border border-white/8 text-[11.5px]">
          {(["A", "B"] as const).map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => onConceptChange(c)}
              className={`px-3 py-1 rounded-full font-bold inline-flex items-center gap-1.5 transition-all cursor-pointer ${
                concept === c ? "bg-[#ea580c] text-white" : "text-[#f6f1e6]/65 hover:text-white"
              }`}
            >
              <ConceptSwatch concept={c} size={12} />
              {CONCEPT_META[c].name}
            </button>
          ))}
        </div>

        {/* Section 06 Design Option Switcher (1-4) */}
        {concept === "A" &&
          (currentScreen === "onboarding-business" ||
            currentScreen === "onboarding-tax" ||
            currentScreen === "onboarding-payments" ||
            currentScreen === "onboarding-terms" ||
            currentScreen === "first-quote") && (
            <div className="inline-flex items-center bg-[#292524] p-0.5 rounded-full border border-white/10 text-[11.5px]">
              {(
                [
                  { id: "1", label: "Opt 1 · Builder" },
                  { id: "2", label: "Opt 2 · Focus" },
                  { id: "3", label: "Opt 3 · Dark" },
                  { id: "4", label: "Opt 4 · Strip" },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => updateData("onboardingStyle", opt.id)}
                  className={`px-2.5 py-1 rounded-full font-semibold transition-all cursor-pointer ${
                    data.onboardingStyle === opt.id
                      ? "bg-[#fffdf8] text-[#1c1917]"
                      : "text-[#f6f1e6]/70 hover:text-white"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          )}

        {/* Demo Edge-Case Drawer Toggle */}
        <div className="relative">
          <button
            type="button"
            onClick={() => setToolsOpen((v) => !v)}
            className={`h-8 px-3 rounded-full text-[12px] font-semibold inline-flex items-center gap-1.5 border transition-colors cursor-pointer ${
              toolsOpen
                ? "bg-[rgba(234,88,12,0.2)] border-[#ea580c] text-[#fdba74]"
                : "bg-[#292524] border-white/10 text-[#f6f1e6]/80 hover:text-white"
            }`}
          >
            <SlidersHorizontal size={12} />
            Demo State
          </button>

          {toolsOpen && (
            <div className="absolute bottom-11 right-0 w-[250px] p-3.5 rounded-[14px] bg-[#1c1917] border border-white/14 shadow-[0_14px_40px_rgba(0,0,0,0.65)] space-y-2.5 text-[12px]">
              <div className="text-[10.5px] font-extrabold uppercase tracking-[0.08em] text-[#fdba74]">
                Prototype State Controls
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={data.simulate2fa}
                onClick={() => updateData("simulate2fa", !data.simulate2fa)}
                className="w-full flex items-center justify-between gap-2 p-2 rounded-[9px] bg-[#292524] hover:bg-white/10 transition-colors cursor-pointer"
              >
                <span className="inline-flex items-center gap-1.5 font-semibold">
                  <Shield size={13} className="text-[#ea580c]" />
                  Require 2FA on Login
                </span>
                <span
                  className={`w-8 h-4.5 rounded-full p-0.5 transition-colors flex items-center ${
                    data.simulate2fa ? "bg-[#ea580c] justify-end" : "bg-white/20 justify-start"
                  }`}
                >
                  <span className="h-3.5 w-3.5 rounded-full bg-white shadow-xs" />
                </span>
              </button>

              <button
                type="button"
                onClick={() => {
                  fillBlankDraft();
                  setToolsOpen(false);
                }}
                className="w-full h-8 px-3 rounded-[9px] bg-[#292524] hover:bg-white/12 text-left font-semibold inline-flex items-center gap-2 cursor-pointer"
              >
                <Eraser size={13} className="text-[#f59e0b]" />
                Clear fields (test blank state)
              </button>

              <button
                type="button"
                onClick={() => {
                  resetData();
                  setToolsOpen(false);
                }}
                className="w-full h-8 px-3 rounded-[9px] bg-[#292524] hover:bg-white/12 text-left font-semibold inline-flex items-center gap-2 cursor-pointer"
              >
                <Sparkles size={13} className="text-[#30d158]" />
                Load sample UK builder data
              </button>
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={onExitToCanvas}
          className="h-8 px-3 rounded-full bg-white/10 hover:bg-white/18 text-[12px] font-bold inline-flex items-center gap-1.5 cursor-pointer"
        >
          <LayoutGrid size={12} />
          Canvas (Esc)
        </button>
      </div>
    </div>
  );
}
