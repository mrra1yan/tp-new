import React from "react";
import { Layers, Play, Zap } from "lucide-react";
import { SCREENS, SECTIONS, type ScreenId } from "../data/screens";

export function LayersSidebar({
  selectedScreen,
  onSelectScreen,
  onPlayFrom,
  onLaunchPresetFlow,
}: {
  selectedScreen: ScreenId;
  onSelectScreen: (id: ScreenId) => void;
  onPlayFrom: (id: ScreenId) => void;
  onLaunchPresetFlow: (preset: "signup-full" | "login-2fa" | "recovery") => void;
}) {
  const total = SECTIONS.reduce((n, s) => n + s.screens.length, 0);

  return (
    <aside className="w-[268px] bg-[#151311] text-[#f6f1e6] border-r border-white/[0.08] flex flex-col shrink-0 select-none overflow-hidden">
      {/* Quick prototype flows */}
      <div className="p-4 border-b border-white/[0.08]">
        <div className="flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#f6f1e6]/50 mb-3">
          <Zap size={12} className="text-[#ea580c]" />
          Play a journey
        </div>
        <div className="space-y-2">
          {[
            { id: "signup-full" as const, title: "New builder", sub: "Sign up → verify → setup → demo", badge: "7 steps" },
            { id: "login-2fa" as const, title: "Returning login", sub: "Sign in with two-factor", badge: "2FA" },
            { id: "recovery" as const, title: "Forgot password", sub: "Request link → reset", badge: "2 steps" },
          ].map((flow) => (
            <button
              key={flow.id}
              type="button"
              onClick={() => onLaunchPresetFlow(flow.id)}
              className="w-full px-3.5 py-3 rounded-[16px] bg-white/[0.045] hover:bg-[rgba(234,88,12,0.16)] border border-white/[0.07] hover:border-[rgba(234,88,12,0.5)] text-left flex items-center gap-3 transition-all group cursor-pointer"
            >
              <span className="h-9 w-9 rounded-full bg-[#ea580c] text-white flex items-center justify-center shrink-0 shadow-[0_8px_20px_-8px_rgba(234,88,12,0.9)] group-hover:scale-105 transition-transform">
                <Play size={13} className="fill-current ml-0.5" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="flex items-center justify-between gap-2">
                  <span className="text-[13px] font-extrabold text-[#fffdf8] truncate">{flow.title}</span>
                  <span className="money text-[10px] px-1.5 py-0.5 rounded-full bg-white/10 text-[#f6f1e6]/70 shrink-0">
                    {flow.badge}
                  </span>
                </span>
                <span className="block text-[11.5px] text-[#f6f1e6]/50 truncate mt-0.5">{flow.sub}</span>
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Artboards tree */}
      <div className="flex-1 overflow-y-auto thin-scroll-dark p-4 space-y-5">
        <div className="flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#f6f1e6]/50">
          <Layers size={12} />
          Artboards · {total + 1}
        </div>

        {SECTIONS.map((section) => (
          <div key={section.id}>
            <div className="px-1 pb-2 flex items-baseline gap-2">
              <span className="money text-[11px] text-[#ea580c]">{section.index}</span>
              <span className="text-[12.5px] font-extrabold text-[#fffdf8] truncate">{section.title}</span>
            </div>
            <div className="ml-[7px] pl-3 border-l border-white/10 space-y-0.5">
              {section.screens.map((screenId) => {
                const s = SCREENS[screenId];
                const isSelected = selectedScreen === screenId;
                return (
                  <div
                    key={screenId}
                    onClick={() => onSelectScreen(screenId)}
                    className={`group relative flex items-center justify-between gap-1 rounded-[12px] pl-3 pr-1.5 py-2 text-[12.5px] transition-colors cursor-pointer ${
                      isSelected
                        ? "bg-[rgba(234,88,12,0.18)] text-[#fffdf8] font-extrabold"
                        : "text-[#f6f1e6]/70 font-semibold hover:bg-white/[0.06] hover:text-white"
                    }`}
                  >
                    {isSelected && (
                      <span className="absolute -left-[13px] top-1/2 -translate-y-1/2 h-2.5 w-2.5 rounded-full bg-[#ea580c] shadow-[0_0_10px_rgba(234,88,12,0.9)]" />
                    )}
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span
                        className={`money text-[10px] px-1.5 py-0.5 rounded-full ${
                          isSelected ? "bg-[#ea580c] text-white" : "bg-white/8 text-[#f6f1e6]/55"
                        }`}
                      >
                        {s.code}
                      </span>
                      <span className="truncate">{s.shortTitle}</span>
                    </div>
                    <button
                      type="button"
                      title={`Play prototype from ${s.title}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        onPlayFrom(screenId);
                      }}
                      className="h-7 w-7 rounded-full opacity-0 group-hover:opacity-100 hover:bg-[#ea580c] text-white flex items-center justify-center transition-all shrink-0 cursor-pointer"
                    >
                      <Play size={11} className="fill-current ml-0.5" />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </aside>
  );
}
