import React, { useCallback, useEffect, useState } from "react";
import type { ConceptId, ConceptViewMode, ScreenId, ViewportMode } from "./data/screens";
import { FlowProvider, useFlow } from "./context/FlowContext";
import { StudioToolbar } from "./studio/StudioToolbar";
import { LayersSidebar } from "./studio/LayersSidebar";
import { FigmaCanvas } from "./studio/FigmaCanvas";
import { InspectorPanel } from "./studio/InspectorPanel";
import { PrototypePlayer } from "./studio/PrototypePlayer";

function StudioShell() {
  const { data, navigate, updateData, resetData } = useFlow();

  const [mode, setMode] = useState<"canvas" | "prototype">("canvas");
  const [conceptView, setConceptView] = useState<ConceptViewMode>("A");
  const [protoConcept, setProtoConcept] = useState<ConceptId>("A");
  const [viewport, setViewport] = useState<ViewportMode>("desktop");
  const [selectedScreen, setSelectedScreen] = useState<ScreenId>("login");
  const [showConnectors, setShowConnectors] = useState(true);
  const [zoom, setZoom] = useState(0.32);
  const [fitTrigger, setFitTrigger] = useState(0);
  const [focusTrigger, setFocusTrigger] = useState<{ screenId: ScreenId; seq: number } | null>(null);
  const [showHotspots, setShowHotspots] = useState(false);
  const [leftOpen, setLeftOpen] = useState(true);
  const [rightOpen, setRightOpen] = useState(true);

  const triggerHotspots = useCallback(() => {
    setShowHotspots(true);
    window.setTimeout(() => setShowHotspots(false), 2600);
  }, []);

  // Keyboard shortcuts (Esc to Canvas, H for Hotspots, 1/2 for Concept A/B)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName)) return;

      if (e.key === "Escape" && mode === "prototype") {
        setMode("canvas");
      } else if ((e.key === "h" || e.key === "H") && mode === "prototype") {
        triggerHotspots();
      } else if (e.key === "1") {
        setConceptView("A");
        setProtoConcept("A");
      } else if (e.key === "2") {
        setConceptView("B");
        setProtoConcept("B");
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mode, triggerHotspots]);

  const handleSelectScreen = (id: ScreenId, onboardingStyle?: "1" | "2" | "3" | "4") => {
    if (onboardingStyle) updateData("onboardingStyle", onboardingStyle);
    setSelectedScreen(id);
    setFocusTrigger((prev) => ({ screenId: id, seq: (prev?.seq ?? 0) + 1 }));
  };

  const handlePlayFrom = (id: ScreenId, concept?: ConceptId, onboardingStyle?: "1" | "2" | "3" | "4") => {
    const resolvedConcept = concept ?? (conceptView === "B" ? "B" : "A");
    if (onboardingStyle) updateData("onboardingStyle", onboardingStyle);
    setProtoConcept(resolvedConcept);
    setSelectedScreen(id);
    navigate(id);
    setMode("prototype");
  };

  const handleConceptViewChange = (next: ConceptViewMode) => {
    setConceptView(next);
    if (next === "A" || next === "B") setProtoConcept(next);
  };

  const handleModeChange = (nextMode: "canvas" | "prototype") => {
    if (nextMode === "prototype") {
      setProtoConcept(conceptView === "B" ? "B" : "A");
      navigate(selectedScreen);
    }
    setMode(nextMode);
  };

  const handleLaunchPresetFlow = (preset: "signup-full" | "login-2fa" | "recovery") => {
    setProtoConcept(conceptView === "B" ? "B" : "A");
    if (preset === "signup-full") {
      updateData("demoSentChannel", null);
      navigate("signup");
      setSelectedScreen("signup");
    } else if (preset === "login-2fa") {
      updateData("simulate2fa", true);
      navigate("login");
      setSelectedScreen("login");
    } else {
      updateData("forgotSent", false);
      updateData("resetState", "form");
      navigate("forgot-password");
      setSelectedScreen("forgot-password");
    }
    setMode("prototype");
  };

  return (
    <div className="h-screen w-screen overflow-hidden flex flex-col bg-[#181614]">
      <StudioToolbar
        mode={mode}
        onModeChange={handleModeChange}
        conceptView={mode === "prototype" ? protoConcept : conceptView}
        onConceptViewChange={handleConceptViewChange}
        viewport={viewport}
        onViewportChange={setViewport}
        showConnectors={showConnectors}
        onToggleConnectors={() => setShowConnectors((v) => !v)}
        zoom={zoom}
        onZoomIn={() => setZoom((z) => Math.min(z + 0.1, 1.35))}
        onZoomOut={() => setZoom((z) => Math.max(z - 0.1, 0.07))}
        onFitAll={() => setFitTrigger((c) => c + 1)}
        showHotspots={showHotspots}
        onTriggerHotspots={triggerHotspots}
        onResetFlow={resetData}
        leftOpen={leftOpen}
        onToggleLeft={() => setLeftOpen((v) => !v)}
        rightOpen={rightOpen}
        onToggleRight={() => setRightOpen((v) => !v)}
      />

      <div className="flex-1 flex min-h-0 overflow-hidden">
        {mode === "canvas" ? (
          <>
            {leftOpen && (
              <LayersSidebar
                selectedScreen={selectedScreen}
                onSelectScreen={handleSelectScreen}
                onPlayFrom={(id) => handlePlayFrom(id)}
                onLaunchPresetFlow={handleLaunchPresetFlow}
              />
            )}

            <FigmaCanvas
              conceptView={conceptView}
              viewport={viewport}
              selectedScreen={selectedScreen}
              selectedOnboardingStyle={data.onboardingStyle}
              onSelectScreen={(id, style) => {
                if (style) updateData("onboardingStyle", style);
                setSelectedScreen(id);
              }}
              onPlayFrom={handlePlayFrom}
              showConnectors={showConnectors}
              zoom={zoom}
              onZoomChange={setZoom}
              fitTrigger={fitTrigger}
              focusTrigger={focusTrigger}
            />

            {rightOpen && (
              <InspectorPanel
                selectedScreen={selectedScreen}
                conceptView={conceptView}
                onSelectScreen={handleSelectScreen}
                onPlayFrom={(id) => handlePlayFrom(id)}
              />
            )}
          </>
        ) : (
          <PrototypePlayer
            concept={protoConcept}
            onConceptChange={(c) => {
              setProtoConcept(c);
              setConceptView(c);
            }}
            viewport={viewport}
            showHotspots={showHotspots}
            onExitToCanvas={() => setMode("canvas")}
          />
        )}
      </div>
    </div>
  );
}

export default function App() {
  return (
    <FlowProvider initialScreen="login">
      <StudioShell />
    </FlowProvider>
  );
}
