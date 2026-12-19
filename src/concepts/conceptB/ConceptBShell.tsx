import React from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { ScreenId, ViewportMode } from "../../data/screens";
import type { PrototypeData } from "../../context/FlowContext";
import { TradePactWordmark } from "../../components/shared/TradePactLogo";
import { Btn, cx } from "../../components/ui";

/**
 * CONCEPT B — "Clean Slate"
 * Dark and focused. One calm card (auth) or one decision per screen with a
 * simple bottom bar (onboarding). No decoration.
 */

export interface NightAction {
  label: string;
  onClick: () => void;
  kind?: "primary" | "quiet";
}

function NightHeader({
  mobile,
  action,
  right,
}: {
  mobile: boolean;
  action?: NightAction;
  right?: React.ReactNode;
}) {
  return (
    <header
      className={cx(
        "relative z-10 flex items-center justify-between shrink-0",
        mobile ? "h-[52px] px-5" : "h-[60px] px-10",
      )}
    >
      <TradePactWordmark height={mobile ? 20 : 24} />
      <div className="flex items-center gap-4">
        {right}
        {action && (
          <button
            type="button"
            data-proto-hotspot="true"
            onClick={action.onClick}
            className={cx(
              "cursor-pointer transition-colors text-[12.5px] font-medium whitespace-nowrap",
              action.kind === "primary"
                ? "h-9 px-4 rounded-full bg-[#ea580c] text-white hover:bg-[#f06210]"
                : "h-9 px-3 rounded-full text-[rgba(28,25,23,0.65)] hover:text-[#1c1917]",
            )}
          >
            {action.label}
          </button>
        )}
      </div>
    </header>
  );
}

export function ConceptBAuthLayout({
  viewport,
  action,
  children,
}: {
  viewport: ViewportMode;
  action?: NightAction;
  children: React.ReactNode;
}) {
  const isMobile = viewport === "mobile";

  if (isMobile) {
    return (
      <div className="relative min-h-full night-canvas flex flex-col">
        <NightHeader mobile action={action} />
        <main className="relative z-10 flex-1 px-5 pt-8 pb-10">{children}</main>
      </div>
    );
  }

  return (
    <div className="relative min-h-full night-canvas flex flex-col">
      <NightHeader mobile={false} action={action} />
      <main className="relative z-10 flex-1 flex items-center justify-center px-6 pb-12">
        <div className="glass rounded-[16px] w-full max-w-[400px] px-8 py-8 proto-enter">{children}</div>
      </main>
    </div>
  );
}

export const MILESTONES: { id: ScreenId; num: string; label: string }[] = [
  { id: "onboarding-business", num: "01", label: "Business" },
  { id: "onboarding-tax", num: "02", label: "Tax & CIS" },
  { id: "onboarding-payments", num: "03", label: "Bank & deposit" },
  { id: "onboarding-terms", num: "04", label: "Terms" },
  { id: "first-quote", num: "05", label: "Test quote" },
];

export function ConceptBOnboardingLayout({
  viewport,
  stepIndex,
  data,
  onNavigate,
  onBack,
  onNext,
  nextLabel = "Continue",
  hideDock,
  onSkip,
  children,
}: {
  viewport: ViewportMode;
  stepIndex: number;
  data: PrototypeData;
  onNavigate: (s: ScreenId) => void;
  onBack?: () => void;
  onNext?: () => void;
  nextLabel?: string;
  hideDock?: boolean;
  onSkip: () => void;
  children: React.ReactNode;
}) {
  const isMobile = viewport === "mobile";
  const pct = ((stepIndex + 1) / MILESTONES.length) * 100;

  const dock = !hideDock && (
    <div
      className={cx(
        "sticky bottom-0 z-20 bg-gradient-to-t from-white via-white to-white/0",
        isMobile ? "px-4 pb-4 pt-8" : "pb-7 pt-10",
      )}
    >
      <div className={cx("flex items-center gap-3 mx-auto", isMobile ? "" : "max-w-[600px] px-6")}>
        {onBack && (
          <Btn
            tone="night"
            variant="ghost"
            size="lg"
            onClick={onBack}
            aria-label="Back"
            className="!px-0 !w-[44px] shrink-0"
          >
            <ArrowLeft size={18} />
          </Btn>
        )}
        {onNext && (
          <Btn
            tone="night"
            variant="primary"
            size="lg"
            onClick={onNext}
            iconRight={<ArrowRight size={18} />}
            className="flex-1"
          >
            {nextLabel}
          </Btn>
        )}
      </div>
    </div>
  );

  return (
    <div className="relative min-h-full night-canvas flex flex-col text-[#1c1917]">
      {/* thin progress line */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-[rgba(28,25,23,0.08)] z-30">
        <div className="h-full bg-[#ea580c] transition-all duration-500" style={{ width: `${pct}%` }} />
      </div>

      <NightHeader
        mobile={isMobile}
        action={{ label: isMobile ? "Skip" : "Skip to dashboard", onClick: onSkip }}
      />

      <main
        className={cx(
          "relative z-10 flex-1 w-full mx-auto",
          isMobile ? "px-5 pt-4 pb-6" : "max-w-[600px] px-6 pt-4 pb-6",
        )}
      >
        <div className="text-[12.5px] text-[rgba(28,25,23,0.45)] mb-5">
          Step {stepIndex + 1} of {MILESTONES.length} · {MILESTONES[stepIndex].label}
        </div>
        {children}
      </main>

      {dock}
    </div>
  );
}
