import React, { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, Check, FileCheck2 } from "lucide-react";
import type { ScreenId, ViewportMode } from "../../data/screens";
import type { PrototypeData } from "../../context/FlowContext";
import { TradePactWordmark } from "../../components/shared/TradePactLogo";
import { BackLink, Btn, Display, Lede, Rise, Stamp, cx } from "../../components/ui";
import { STAGE_COPY, SiteSheetStage, computeQuotePreview, formatGbp, type StageMode } from "./SiteSheetStage";

/**
 * CONCEPT A — "Site Sheet"
 * Calm paper & ink. Cream canvas, one hairline header, flat controls and a
 * small live preview card. Minimal on purpose.
 */

export interface MastheadAction {
  label: string;
  onClick: () => void;
  kind?: "primary" | "quiet";
}

function MastAction({ action }: { action?: MastheadAction }) {
  if (!action) return null;
  const primary = action.kind === "primary";
  return (
    <button
      type="button"
      data-proto-hotspot="true"
      onClick={action.onClick}
      className={cx(
        "cursor-pointer transition-colors text-[12.5px] font-medium whitespace-nowrap",
        primary
          ? "h-9 px-4 rounded-[10px] bg-[#1c1917] text-[#fffdf8] hover:bg-[#3a3531]"
          : "text-[rgba(28,25,23,0.62)] hover:text-[#1c1917]",
      )}
    >
      {action.label}
    </button>
  );
}

function Masthead({
  mobile,
  action,
  center,
}: {
  mobile: boolean;
  action?: MastheadAction;
  center?: React.ReactNode;
}) {
  return (
    <header
      className={cx(
        "text-[#1c1917] flex items-center justify-between shrink-0 gap-4 border-b border-[rgba(28,25,23,0.1)]",
        mobile ? "h-[52px] px-5" : "h-[58px] px-10",
      )}
    >
      <TradePactWordmark height={mobile ? 20 : 24} />
      {!mobile && center}
      <MastAction action={action} />
    </header>
  );
}

export function ConceptAAuthLayout({
  viewport,
  stageMode = "settlement",
  data,
  action,
  children,
}: {
  viewport: ViewportMode;
  data: PrototypeData;
  stageMode?: StageMode;
  action?: MastheadAction;
  children: React.ReactNode;
}) {
  const isMobile = viewport === "mobile";

  if (isMobile) {
    return (
      <div className="min-h-full flex flex-col paper-canvas text-[#1c1917]">
        <Masthead mobile action={action} />
        <main className="flex-1 px-5 pt-8 pb-10">{children}</main>
      </div>
    );
  }

  return (
    <div className="min-h-full flex flex-col paper-canvas text-[#1c1917]">
      <Masthead mobile={false} action={action} />
      <div className="flex-1 grid grid-cols-12">
        <aside className="col-span-6 paper-warm flex items-center justify-center px-14 py-12">
          <SiteSheetStage mode={stageMode} data={data} />
        </aside>
        <main className="col-span-6 flex items-center justify-center px-12 py-5 bg-[#fffdf8]">
          <div className="w-full max-w-[380px]">{children}</div>
        </main>
      </div>
    </div>
  );
}

const OB_STEPS: { id: ScreenId; code: string; label: string }[] = [
  { id: "onboarding-business", code: "01", label: "Business" },
  { id: "onboarding-tax", code: "02", label: "Tax & CIS" },
  { id: "onboarding-payments", code: "03", label: "Bank" },
  { id: "onboarding-terms", code: "04", label: "Terms" },
];

function StepRibbon({
  stepIndex,
  prevMode = false,
  onNavigate,
}: {
  stepIndex: number;
  prevMode?: boolean;
  onNavigate: (s: ScreenId) => void;
}) {
  return (
    <nav className="flex items-center gap-1">
      {OB_STEPS.map((st, idx) => {
        const active = idx === stepIndex;
        const done = idx < stepIndex;
        const target = (prevMode ? `${st.id}-prev` : st.id) as ScreenId;
        return (
          <button
            key={st.id}
            type="button"
            data-proto-hotspot="true"
            onClick={() => onNavigate(target)}
            className={cx(
              "h-7 px-3 rounded-full text-[12.5px] font-medium cursor-pointer transition-colors inline-flex items-center gap-1.5",
              active
                ? "bg-[#1c1917] text-[#fffdf8]"
                : done
                  ? "text-[#1c1917] hover:bg-[rgba(28,25,23,0.06)]"
                  : "text-[rgba(28,25,23,0.45)] hover:bg-[rgba(28,25,23,0.06)]",
            )}
          >
            {done && <Check size={13} strokeWidth={3} className="text-[#ea580c]" />}
            {st.label}
          </button>
        );
      })}
    </nav>
  );
}

export function ConceptAOnboardingLayout({
  viewport,
  stepIndex,
  data,
  stageMode,
  prevMode = false,
  onNavigate,
  onBack,
  onNext,
  nextLabel = "Continue",
  onSkip,
  children,
}: {
  viewport: ViewportMode;
  stepIndex: number;
  data: PrototypeData;
  stageMode: StageMode;
  prevMode?: boolean;
  onNavigate: (s: ScreenId) => void;
  onBack?: () => void;
  onNext: () => void;
  nextLabel?: string;
  onSkip: () => void;
  children: React.ReactNode;
}) {
  const isMobile = viewport === "mobile";
  const step = OB_STEPS[stepIndex];

  const footer = (
    <footer
      className={cx(
        "shrink-0 bg-[#fffdf8] border-t border-[rgba(28,25,23,0.1)] flex items-center gap-3",
        "sticky bottom-0 z-10",
        isMobile ? "px-4 py-3" : "h-[64px] px-10 justify-between",
      )}
    >
      {onBack ? (
        <Btn
          tone="paper"
          variant="ghost"
          size={isMobile ? "lg" : "md"}
          onClick={onBack}
          icon={<ArrowLeft size={16} />}
          className={isMobile ? "!px-4" : ""}
          aria-label="Back"
        >
          {isMobile ? null : "Back"}
        </Btn>
      ) : (
        !isMobile && (
          <div className="flex items-center gap-2 text-[13px] text-[rgba(28,25,23,0.55)]">
            <Check size={14} strokeWidth={3} className="text-[#15803d]" />
            Progress auto-saved
          </div>
        )
      )}
      <Btn
        tone="paper"
        variant="primary"
        size="lg"
        onClick={onNext}
        iconRight={<ArrowRight size={18} />}
        className={isMobile ? "flex-1" : "min-w-[200px]"}
      >
        {nextLabel}
      </Btn>
    </footer>
  );

  if (isMobile) {
    return (
      <div className="min-h-full flex flex-col paper-canvas text-[#1c1917]">
        <Masthead mobile action={{ label: "Skip", onClick: onSkip }} />
        <div className="px-5 pt-4">
          <div className="flex items-center justify-between text-[12.5px] text-[rgba(28,25,23,0.55)]">
            <span className="font-semibold text-[#1c1917]">{step.label}</span>
            <span>
              Step {stepIndex + 1} of {OB_STEPS.length}
            </span>
          </div>
          <div className="mt-2 grid grid-cols-4 gap-1.5">
            {OB_STEPS.map((s, i) => (
              <button
                key={s.id}
                type="button"
                data-proto-hotspot="true"
                aria-label={`Go to ${s.label}`}
                onClick={() => onNavigate((prevMode ? `${s.id}-prev` : s.id) as ScreenId)}
                className={cx(
                  "h-1 rounded-full cursor-pointer transition-colors",
                  i <= stepIndex ? "bg-[#ea580c]" : "bg-[rgba(28,25,23,0.12)]",
                )}
              />
            ))}
          </div>
        </div>
        <div className="flex-1 px-5 pt-7 pb-8">{children}</div>
        {footer}
      </div>
    );
  }

  return (
    <div className="min-h-full flex flex-col paper-canvas text-[#1c1917]">
      <Masthead
        mobile={false}
        action={{ label: "Skip setup", onClick: onSkip }}
        center={<StepRibbon stepIndex={stepIndex} prevMode={prevMode} onNavigate={onNavigate} />}
      />
      <div className="flex-1 grid grid-cols-12">
        <div className="col-span-7 bg-[#fffdf8] flex items-center justify-center px-12 py-10">
          <div className="w-full max-w-[420px]">{children}</div>
        </div>
        <aside className="col-span-5 paper-warm flex items-center justify-center px-10 py-10">
          <SiteSheetStage mode={stageMode} data={data} preview />
        </aside>
      </div>
      {footer}
    </div>
  );
}

/* ───────────────────── Shared Redesigned Bento & Ticket Primitives ───────────────────── */

const T_PAPER = "paper" as const;

/** Perforated cutout ticket card used inside the dark charcoal showcase. */
export function TicketCardShell({
  topStub,
  bottomStub,
  className = "",
}: {
  topStub: React.ReactNode;
  bottomStub: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cx("drop-shadow-[0_24px_38px_rgba(0,0,0,0.48)]", className)}>
      <div className="rounded-t-[20px] bg-[#f6f1e6] text-[#1c1917]">{topStub}</div>

      <div className="relative z-10 -my-[1px] h-5 flex items-center">
        <div
          className="w-2.5 h-full shrink-0"
          style={{
            background: "linear-gradient(to bottom, #f6f1e6 50%, #fffdf8 50%)",
            WebkitMaskImage: "radial-gradient(circle at 0 50%, transparent 7px, #000 7.5px)",
            maskImage: "radial-gradient(circle at 0 50%, transparent 7px, #000 7.5px)",
          }}
        />
        <div
          className="flex-1 h-full flex items-center px-1"
          style={{ background: "linear-gradient(to bottom, #f6f1e6 50%, #fffdf8 50%)" }}
        >
          <div className="w-full border-t-[1.5px] border-dashed border-[rgba(28,25,23,0.16)]" />
        </div>
        <div
          className="w-2.5 h-full shrink-0"
          style={{
            background: "linear-gradient(to bottom, #f6f1e6 50%, #fffdf8 50%)",
            WebkitMaskImage: "radial-gradient(circle at 100% 50%, transparent 7px, #000 7.5px)",
            maskImage: "radial-gradient(circle at 100% 50%, transparent 7px, #000 7.5px)",
          }}
        />
      </div>

      <div className="rounded-b-[20px] bg-[#fffdf8] text-[#1c1917]">{bottomStub}</div>
    </div>
  );
}

export function SettlementTicketCard() {
  return (
    <TicketCardShell
      topStub={
        <>
          <div className="px-6 py-3.5 flex items-center justify-between border-b border-[rgba(28,25,23,0.08)]">
            <span className="money text-[12px] font-medium tracking-[0.02em] text-[rgba(28,25,23,0.55)]">
              Quote TP-1042
            </span>
            <Stamp color="green">Deposit paid</Stamp>
          </div>
          <div className="px-6 pt-4 pb-3.5 flex items-end justify-between gap-4">
            <div>
              <div className="text-[15.5px] font-semibold text-[#1c1917] leading-tight">
                Sarah &amp; Tom Davies
              </div>
              <div className="mt-1 text-[13px] text-[rgba(28,25,23,0.56)]">Loft steel &amp; first fix</div>
            </div>
            <div className="display text-[32px] leading-none tracking-[-0.03em] tabular-nums text-[#1c1917]">
              £6,400
            </div>
          </div>
        </>
      }
      bottomStub={
        <div className="px-6 pt-3 pb-4.5 space-y-2.5">
          <div className="-mx-2.5 px-2.5 py-2 rounded-[10px] bg-[#dcf5e3]/55 flex items-center justify-between gap-4">
            <span className="text-[13px] font-medium text-[#15803d]">25% deposit received</span>
            <span className="money text-[13.5px] font-semibold text-[#15803d] text-right">+£1,600.00</span>
          </div>
          <div className="flex items-center justify-between gap-4 pt-0.5">
            <span className="text-[13px] text-[rgba(28,25,23,0.58)]">Platform fee</span>
            <span className="money text-[13px] text-[#1c1917] text-right">£0.00</span>
          </div>
        </div>
      }
    />
  );
}

export function LetterheadTicketCard({
  data,
}: {
  data: {
    tradingName: string;
    primaryTrade: string;
    customTrade: string;
    businessType: string;
    address: string;
    city: string;
  };
}) {
  const tradingName = data.tradingName.trim() || "D. Harris Builders Ltd";
  const trade = data.primaryTrade === "Other" ? data.customTrade || "Trade" : data.primaryTrade;
  const initials =
    tradingName
      .split(" ")
      .filter(Boolean)
      .slice(0, 2)
      .map((w) => w[0]?.toUpperCase())
      .join("") || "TP";
  const slug =
    tradingName
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "") || "your-business";

  return (
    <TicketCardShell
      topStub={
        <>
          <div className="px-6 py-3.5 flex items-center justify-between border-b border-[rgba(28,25,23,0.08)]">
            <span className="money text-[12px] font-medium tracking-[0.02em] text-[rgba(28,25,23,0.55)]">
              Quote letterhead
            </span>
          </div>
          <div className="px-6 pt-4 pb-3.5 flex items-center gap-3.5">
            <div className="display h-11 w-11 rounded-[11px] bg-[#1c1917] text-[#fffdf8] flex items-center justify-center text-[15px] shrink-0">
              {initials}
            </div>
            <div className="min-w-0">
              <div className="display text-[17.5px] leading-[1.1] text-[#1c1917] truncate">{tradingName}</div>
              <div className="mt-0.5 text-[12.5px] text-[rgba(28,25,23,0.58)] truncate">
                {trade} · {data.businessType}
              </div>
            </div>
          </div>
        </>
      }
      bottomStub={
        <div className="px-6 pt-3 pb-4.5 space-y-2.5">
          <div className="flex items-center justify-between gap-4">
            <span className="text-[13px] text-[rgba(28,25,23,0.58)]">Address</span>
            <span className="money text-[13px] text-[#1c1917] text-right">
              {`${data.address || "14 Millhouse Lane"}, ${data.city || "Sheffield"}`.slice(0, 30)}
            </span>
          </div>
          <div className="flex items-center justify-between gap-4 pt-2 border-t border-[rgba(28,25,23,0.08)]">
            <span className="text-[13px] text-[rgba(28,25,23,0.58)]">Quote page</span>
            <span className="money text-[13px] text-[#1c1917] text-right">{`/q/${slug}`.slice(0, 26)}</span>
          </div>
        </div>
      }
    />
  );
}

function BentoShellFrame({
  reverse,
  formPanel,
  showcasePanel,
  outerClassName = "p-6 lg:p-8",
}: {
  reverse: boolean;
  formPanel: React.ReactNode;
  showcasePanel: React.ReactNode;
  outerClassName?: string;
}) {
  return (
    <div
      className={cx("min-h-full flex items-center justify-center bg-[#efe8d8] text-[#1c1917]", outerClassName)}
      style={{
        backgroundImage: reverse
          ? "radial-gradient(circle at 25% 25%, rgba(234,88,12,0.07), transparent 55%), linear-gradient(to right, rgba(28,25,23,0.028) 1px, transparent 1px), linear-gradient(to bottom, rgba(28,25,23,0.028) 1px, transparent 1px)"
          : "radial-gradient(circle at 75% 25%, rgba(234,88,12,0.07), transparent 55%), linear-gradient(to right, rgba(28,25,23,0.028) 1px, transparent 1px), linear-gradient(to bottom, rgba(28,25,23,0.028) 1px, transparent 1px)",
        backgroundSize: "100% 100%, 40px 40px, 40px 40px",
      }}
    >
      <div className="w-full max-w-[1040px] rounded-[28px] overflow-hidden border border-[rgba(28,25,23,0.12)] shadow-[0_32px_72px_-24px_rgba(28,25,23,0.22)] grid grid-cols-12 bg-[#fffdf8]">
        {reverse ? (
          <>
            {showcasePanel}
            {formPanel}
          </>
        ) : (
          <>
            {formPanel}
            {showcasePanel}
          </>
        )}
      </div>
    </div>
  );
}

function BentoActionButton({
  action,
  reverse,
}: {
  action?: { label: string; onClick: () => void; primary?: boolean };
  reverse: boolean;
}) {
  if (!action) return <div className="h-8.5" />;
  return (
    <button
      type="button"
      data-proto-hotspot="true"
      onClick={action.onClick}
      className={
        action.primary
          ? "cursor-pointer transition-all h-8.5 px-4 rounded-[10px] bg-[#ea580c] text-white hover:bg-[#c2410c] text-[12.5px] font-semibold whitespace-nowrap shadow-[0_6px_16px_-6px_rgba(234,88,12,0.85)]"
          : reverse
            ? "cursor-pointer transition-all h-8.5 px-4 rounded-[10px] bg-[#f6f1e6] text-[#1c1917] hover:bg-[#ede5d2] border border-[rgba(28,25,23,0.14)] text-[12.5px] font-semibold whitespace-nowrap"
            : "cursor-pointer transition-all h-8.5 px-4 rounded-[10px] bg-white/10 text-[#fffdf8] hover:bg-white/18 border border-white/15 text-[12.5px] font-medium whitespace-nowrap"
      }
    >
      {action.label}
    </button>
  );
}

function BentoShowcasePanel({
  reverse,
  action,
  headline,
  lede,
  cardLabel,
  card,
}: {
  reverse: boolean;
  action?: { label: string; onClick: () => void; primary?: boolean };
  headline: React.ReactNode;
  lede: React.ReactNode;
  cardLabel?: string;
  card?: React.ReactNode;
}) {
  return (
    <aside
      className="col-span-6 relative overflow-hidden bg-[#1c1917] text-[#f6f1e6] p-9 lg:px-12 flex flex-col justify-between"
      style={{
        backgroundImage:
          "radial-gradient(circle at 86% 14%, rgba(234,88,12,0.24), transparent 52%), radial-gradient(circle at 18% 92%, rgba(234,88,12,0.11), transparent 50%), linear-gradient(to right, rgba(246,241,230,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(246,241,230,0.035) 1px, transparent 1px)",
        backgroundSize: "100% 100%, 100% 100%, 36px 36px, 36px 36px",
      }}
    >
      <div className={`relative z-10 flex items-center ${reverse ? "justify-start" : "justify-end"}`}>
        {reverse ? <TradePactWordmark light height={22} /> : <BentoActionButton action={action} reverse={false} />}
      </div>

      <div className="relative z-10 my-auto py-4">
        <div className="rise">
          <div className="w-10 h-[3px] rounded-full bg-[#ea580c] mb-4" />
          <Display tone={T_PAPER} size="lg" className="!text-[#fffdf8] !text-[35px] !leading-[1.03] tracking-[-0.03em]">
            {headline}
          </Display>
          <Lede tone={T_PAPER} className="mt-3 max-w-[370px] !text-[14.5px] !leading-[1.55] !text-[rgba(246,241,230,0.7)]">
            {lede}
          </Lede>
        </div>

        <div className="mt-7 rise" style={{ ["--d" as string]: "140ms" }}>
          {cardLabel && (
            <div className="text-[12px] font-semibold text-[rgba(246,241,230,0.55)] mb-2.5">{cardLabel}</div>
          )}
          {card ?? <SettlementTicketCard />}
        </div>
      </div>

      <div className="h-2" />
    </aside>
  );
}

let lastInteractiveMobileTab: "login" | "signup" | null = null;

export function RedesignedAuthShell({
  mobile,
  interactive = false,
  reverse = false,
  action,
  mobileTab,
  mobileHeroTitle,
  mobileHeroLede,
  desktopHeader,
  showcaseHeadline = "Signed Tuesday.\nPaid Wednesday.",
  showcaseLede = "Quotes your customers sign on their phone, with the deposit landing straight in your bank.",
  showcaseCard,
  desktopFormClassName = "py-9",
  children,
}: {
  mobile: boolean;
  interactive?: boolean;
  reverse?: boolean;
  action?: { label: string; onClick: () => void; primary?: boolean };
  mobileTab?: { active: "login" | "signup"; onSwitch: () => void };
  mobileHeroTitle: React.ReactNode;
  mobileHeroLede?: React.ReactNode;
  desktopHeader: React.ReactNode;
  showcaseHeadline?: React.ReactNode;
  showcaseLede?: React.ReactNode;
  showcaseCard?: React.ReactNode;
  desktopFormClassName?: string;
  children: React.ReactNode;
}) {
  const activeTab = mobileTab?.active;
  const [transitionDir] = useState<"left" | "right" | null>(() => {
    if (!mobile || !interactive || !activeTab) return null;
    if (lastInteractiveMobileTab && lastInteractiveMobileTab !== activeTab) {
      return activeTab === "signup" ? "right" : "left";
    }
    return null;
  });

  const [pillAtSignup, setPillAtSignup] = useState<boolean>(() => {
    if (transitionDir === "right") return false;
    if (transitionDir === "left") return true;
    return activeTab === "signup";
  });

  useEffect(() => {
    if (!mobile || !interactive || !activeTab) return;
    lastInteractiveMobileTab = activeTab;
    let raf2 = 0;
    const raf1 = requestAnimationFrame(() => {
      raf2 = requestAnimationFrame(() => {
        setPillAtSignup(activeTab === "signup");
      });
    });
    return () => {
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
    };
  }, [mobile, interactive, activeTab]);

  if (mobile) {
    const paneAnimCls =
      transitionDir === "right"
        ? "tab-slide-right tab-no-rise"
        : transitionDir === "left"
          ? "tab-slide-left tab-no-rise"
          : "";

    return (
      <div className="min-h-full flex flex-col bg-[#f6f1e6] text-[#1c1917] overflow-x-hidden">
        <header className="relative px-5 pt-5 pb-3 flex flex-col items-center shrink-0">
          <TradePactWordmark height={22} />
          {action && !mobileTab && (
            <button
              type="button"
              data-proto-hotspot="true"
              onClick={action.onClick}
              className="absolute right-5 top-5 text-[12.5px] font-medium text-[rgba(28,25,23,0.62)] hover:text-[#1c1917] cursor-pointer"
            >
              {action.label}
            </button>
          )}

          {mobileTab && (
            <div className="relative mt-4 w-full p-1 rounded-[14px] bg-[#e7decb] grid grid-cols-2">
              <span
                aria-hidden
                className="pointer-events-none absolute top-1 bottom-1 left-1 w-[calc(50%-4px)] rounded-[10px] bg-[#1c1917] shadow-[0_3px_10px_rgba(28,25,23,0.22)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{ transform: pillAtSignup ? "translateX(100%)" : "translateX(0%)" }}
              />
              <button
                type="button"
                data-proto-hotspot={mobileTab.active === "signup" ? "true" : undefined}
                onClick={mobileTab.active === "signup" ? mobileTab.onSwitch : undefined}
                className={`relative z-10 h-9 rounded-[10px] text-[13px] transition-colors duration-200 ${
                  !pillAtSignup
                    ? "text-[#fffdf8] font-semibold cursor-default"
                    : "text-[rgba(28,25,23,0.68)] hover:text-[#1c1917] font-medium cursor-pointer"
                }`}
              >
                Sign in
              </button>
              <button
                type="button"
                data-proto-hotspot={mobileTab.active === "login" ? "true" : undefined}
                onClick={mobileTab.active === "login" ? mobileTab.onSwitch : undefined}
                className={`relative z-10 h-9 rounded-[10px] text-[13px] transition-colors duration-200 ${
                  pillAtSignup
                    ? "text-[#fffdf8] font-semibold cursor-default"
                    : "text-[rgba(28,25,23,0.68)] hover:text-[#1c1917] font-medium cursor-pointer"
                }`}
              >
                Start free trial →
              </button>
            </div>
          )}
        </header>

        <div className={`flex-1 flex flex-col ${paneAnimCls}`}>
          <div className="px-5 pt-2 pb-4 shrink-0">
            <Rise>
              <Display tone={T_PAPER} mobile className="!text-[28px] !leading-[1.08] tracking-[-0.03em]">
                {mobileHeroTitle}
              </Display>
              {mobileHeroLede && (
                <Lede tone={T_PAPER} className="mt-1.5 !text-[14px] !leading-[1.45]">
                  {mobileHeroLede}
                </Lede>
              )}
            </Rise>
          </div>

          <div className="flex-1 flex flex-col">{children}</div>
        </div>
      </div>
    );
  }

  const formPanel = (
    <main className={`col-span-6 px-10 lg:px-12 flex flex-col justify-between bg-[#fffdf8] ${desktopFormClassName}`}>
      <div className={`flex items-center ${reverse ? "justify-end" : "justify-start"} mb-4`}>
        {reverse ? <BentoActionButton action={action} reverse /> : <TradePactWordmark height={22} />}
      </div>

      <div className="my-auto w-full max-w-[392px] mx-auto">
        {desktopHeader}
        {children}
      </div>

      <div className="h-2" />
    </main>
  );

  const showcasePanel = (
    <BentoShowcasePanel
      reverse={reverse}
      action={action}
      headline={showcaseHeadline}
      lede={showcaseLede}
      card={showcaseCard}
    />
  );

  return <BentoShellFrame reverse={reverse} formPanel={formPanel} showcasePanel={showcasePanel} />;
}

const STAGE_MODES: StageMode[] = ["business", "tax", "payments", "terms"];

function AccumulatingQuoteDocument({
  data,
  stepIndex,
  dark = false,
}: {
  data: PrototypeData;
  stepIndex: number;
  dark?: boolean;
}) {
  const { tradingName, trade, vatPct, subtotal, vatAmt, total, depPct, depAmt } = computeQuotePreview(data);
  const initials =
    tradingName
      .split(" ")
      .filter(Boolean)
      .slice(0, 2)
      .map((w) => w[0]?.toUpperCase())
      .join("") || "TP";
  const slug =
    tradingName
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "") || "your-business";
  const stageCopy = STAGE_COPY[STAGE_MODES[stepIndex]];

  const cardBg = dark
    ? "bg-[#1c1917] border-white/12 text-[#f6f1e6] shadow-[0_24px_54px_-18px_rgba(0,0,0,0.75)]"
    : "bg-[#fffdf8] border-[rgba(28,25,23,0.12)] text-[#1c1917] shadow-[0_24px_56px_-22px_rgba(28,25,23,0.22)]";
  const barBg = dark ? "bg-[#141210] border-white/10" : "bg-[#1c1917] text-[#fffdf8]";
  const muted = dark ? "text-[rgba(246,241,230,0.58)]" : "text-[rgba(28,25,23,0.58)]";
  const rowBorder = dark ? "border-white/10" : "border-[rgba(28,25,23,0.08)]";
  const activeBlock = dark
    ? "bg-[#ea580c]/12 ring-1 ring-[#ea580c]/55"
    : "bg-[#fff6ee] ring-1 ring-[#ea580c]/45";
  const quietBlock = dark ? "bg-white/[0.03]" : "bg-[#faf6ec]/70";

  return (
    <div className={cx("w-full max-w-[440px] rounded-[20px] border overflow-hidden", cardBg)}>
      {/* Live Quote Browser Bar */}
      <div className={cx("px-4.5 py-2.5 flex items-center justify-between gap-2 border-b", barBg)}>
        <span className="inline-flex items-center gap-2 text-[11.5px] font-semibold text-[rgba(246,241,230,0.88)]">
          <span className="h-2 w-2 rounded-full bg-[#4ade80] glow-pulse" />
          What your customer sees
        </span>
        <span className="money text-[10.5px] px-2 py-0.5 rounded bg-white/10 text-[rgba(246,241,230,0.82)] max-w-[185px] truncate">
          {`/q/${slug}`}
        </span>
      </div>

      <div className="p-4.5 space-y-2.5">
        {/* 01 · Letterhead Block */}
        <div className={cx("rounded-[12px] p-3 transition-all", stepIndex === 0 ? activeBlock : quietBlock)}>
          <div className="flex items-center gap-3">
            <div
              className={cx(
                "display h-9 w-9 rounded-[9px] flex items-center justify-center text-[13px] shrink-0",
                stepIndex === 0 ? "bg-[#ea580c] text-white" : dark ? "bg-white/12 text-[#fffdf8]" : "bg-[#1c1917] text-[#fffdf8]",
              )}
            >
              {initials}
            </div>
            <div className="min-w-0 flex-1">
              <div className="display text-[15px] leading-tight truncate">{tradingName}</div>
              <div className={cx("text-[11.5px] truncate", muted)}>
                {trade} · {data.businessType} · {`${data.address || "14 Millhouse Lane"}, ${data.city || "Sheffield"}`}
              </div>
            </div>
          </div>
        </div>

        {/* 02 · Pricing & VAT Block */}
        <div className={cx("rounded-[12px] p-3 transition-all", stepIndex === 1 ? activeBlock : quietBlock)}>
          <div className="flex items-center justify-between gap-2 mb-1.5">
            <span className={cx("text-[11px] font-semibold", muted)}>Quote total</span>
            {data.hiresSubbies && <Stamp color="green">CIS on</Stamp>}
          </div>
          <div className="flex items-center justify-between text-[12px] py-0.5">
            <span className={muted}>Labour &amp; materials</span>
            <span className="money">{formatGbp(subtotal)}</span>
          </div>
          <div className={cx("flex items-center justify-between text-[12px] py-0.5 border-b pb-1.5", rowBorder)}>
            <span className={muted}>{data.vatRegistered ? `VAT (${vatPct}%)` : "VAT (not registered)"}</span>
            <span className="money">{data.vatRegistered ? formatGbp(vatAmt) : "£0.00"}</span>
          </div>
          <div className="pt-1.5 flex items-center justify-between">
            <span className="text-[12.5px] font-semibold">Client total</span>
            <span className="display text-[19px] leading-none tabular-nums">{formatGbp(total)}</span>
          </div>
        </div>

        {/* 03 · Deposit & Bank Block */}
        <div className={cx("rounded-[12px] p-3 transition-all flex items-center justify-between gap-3", stepIndex === 2 ? activeBlock : quietBlock)}>
          <div>
            <div className="flex items-center gap-1.5">
              <span className={cx("text-[11px] font-semibold", muted)}>Deposit</span>
              {depPct > 0 && <Stamp color="orange">{depPct}%</Stamp>}
            </div>
            <div className="display text-[18px] leading-tight tabular-nums mt-0.5">
              {depPct > 0 ? formatGbp(depAmt) : "£0.00"}
            </div>
          </div>
          <div className="text-right">
            <div className={cx("money text-[11.5px]", muted)}>{data.sortCode || "20-45-18"}</div>
            <div className={cx("money text-[11.5px]", muted)}>{data.accountNumber || "48291034"}</div>
          </div>
        </div>

        {/* 04 · Terms Block */}
        <div className={cx("rounded-[12px] p-3 transition-all flex items-center justify-between gap-3", stepIndex === 3 ? activeBlock : quietBlock)}>
          <div className="flex items-center gap-2.5 min-w-0">
            <FileCheck2 size={17} className={data.termsFilename ? "text-[#15803d] shrink-0" : "text-[#ea580c] shrink-0"} />
            <div className="min-w-0">
              <div className="text-[12.5px] font-semibold truncate">{data.termsFilename || "Terms & Conditions PDF"}</div>
              <div className={cx("text-[11px] truncate", muted)}>
                {data.termsFilename ? "Locked when customer signs" : "Optional, attach any time"}
              </div>
            </div>
          </div>
          {data.termsFilename && <Stamp color="green">Attached</Stamp>}
        </div>
      </div>

      {/* Insight Footer */}
      <div className={cx("px-4.5 py-3 border-t", dark ? "bg-[#141210] border-white/10" : "bg-[#faf6ec] border-[rgba(28,25,23,0.08)]")}>
        <div className="text-[13px] font-bold leading-snug">{stageCopy.headline.replace("\n", " ")}</div>
        <div className={cx("text-[11.5px] mt-0.5 leading-snug", muted)}>{stageCopy.lede}</div>
      </div>
    </div>
  );
}

function DesktopStepperHeader({
  stepIndex,
  onNavigate,
  onSkip,
  dark = false,
}: {
  stepIndex: number;
  onNavigate: (s: ScreenId) => void;
  onSkip: () => void;
  dark?: boolean;
}) {
  return (
    <header
      className={cx(
        "h-[60px] shrink-0 px-8 flex items-center justify-between gap-4 border-b",
        dark ? "bg-[#1c1917] border-white/10 text-[#fffdf8]" : "bg-[#fffdf8] border-[rgba(28,25,23,0.09)] text-[#1c1917]",
      )}
    >
      <TradePactWordmark light={dark} height={22} />

      <nav className="flex items-center gap-2">
        {OB_STEPS.map((st, idx) => {
          const active = idx === stepIndex;
          const done = idx < stepIndex;
          return (
            <React.Fragment key={st.id}>
              <button
                type="button"
                data-proto-hotspot="true"
                onClick={() => onNavigate(st.id)}
                className={cx(
                  "h-8 px-3 rounded-full text-[12.5px] cursor-pointer transition-all inline-flex items-center gap-2 whitespace-nowrap",
                  dark
                    ? active
                      ? "bg-[#ea580c] text-white font-semibold shadow-[0_4px_14px_-4px_rgba(234,88,12,0.8)]"
                      : done
                        ? "text-[#fffdf8] font-medium hover:bg-white/10"
                        : "text-[rgba(246,241,230,0.5)] font-medium hover:bg-white/8"
                    : active
                      ? "bg-[#fff0e3] text-[#c2410c] font-semibold ring-1 ring-[#ea580c]/35"
                      : done
                        ? "text-[#1c1917] font-medium hover:bg-[#f6f1e6]"
                        : "text-[rgba(28,25,23,0.46)] font-medium hover:bg-[#f6f1e6] hover:text-[#1c1917]",
                )}
              >
                <span
                  className={cx(
                    "h-5 w-5 rounded-full flex items-center justify-center text-[10.5px] money shrink-0",
                    dark
                      ? active
                        ? "bg-white/20 text-white font-semibold"
                        : done
                          ? "bg-[#15803d] text-white"
                          : "bg-white/10 text-[rgba(246,241,230,0.65)]"
                      : active
                        ? "bg-[#ea580c] text-white font-semibold"
                        : done
                          ? "bg-[#dcf5e3] text-[#15803d]"
                          : "bg-[#eae2d0] text-[rgba(28,25,23,0.55)]",
                  )}
                >
                  {done ? <Check size={11} strokeWidth={3} /> : idx + 1}
                </span>
                <span>{st.label}</span>
              </button>
              {idx < OB_STEPS.length - 1 && (
                <div
                  className={cx(
                    "w-4 h-[1.5px] rounded-full",
                    dark
                      ? idx < stepIndex
                        ? "bg-[#4ade80]/50"
                        : "bg-white/12"
                      : idx < stepIndex
                        ? "bg-[#15803d]/45"
                        : "bg-[#e3dac6]",
                  )}
                />
              )}
            </React.Fragment>
          );
        })}
      </nav>

      <button
        type="button"
        data-proto-hotspot="true"
        onClick={onSkip}
        className={cx(
          "h-8 px-3.5 rounded-full border text-[12.5px] font-medium cursor-pointer transition-colors whitespace-nowrap",
          dark
            ? "border-white/15 text-[rgba(246,241,230,0.78)] hover:text-white hover:bg-white/10"
            : "border-[rgba(28,25,23,0.14)] text-[rgba(28,25,23,0.72)] hover:text-[#1c1917] hover:bg-[#f6f1e6]",
        )}
      >
        Skip setup
      </button>
    </header>
  );
}

function MobileProgressHeader({
  stepIndex,
  onSkip,
  dark = false,
  complete = false,
}: {
  stepIndex: number;
  onSkip: () => void;
  dark?: boolean;
  complete?: boolean;
}) {
  const progressPct = complete ? 100 : ((stepIndex + 1) / OB_STEPS.length) * 100;
  return (
    <header className={cx("shrink-0", dark ? "bg-[#1c1917] text-[#fffdf8]" : "bg-[#fffdf8] text-[#1c1917]")}>
      <div className="px-5 py-3 flex items-center justify-between gap-3">
        <TradePactWordmark light={dark} height={20} />
        <div className="flex items-center gap-2.5">
          {!complete && (
            <span className={cx("text-[12px] font-medium", dark ? "text-[rgba(246,241,230,0.65)]" : "text-[rgba(28,25,23,0.56)]")}>
              Step {stepIndex + 1} of {OB_STEPS.length}
            </span>
          )}
          <button
            type="button"
            data-proto-hotspot="true"
            onClick={onSkip}
            className={cx(
              "h-7 px-2.5 rounded-full border text-[12px] font-medium cursor-pointer transition-colors",
              dark
                ? "border-white/15 text-[rgba(246,241,230,0.82)] hover:bg-white/10"
                : "border-[rgba(28,25,23,0.14)] text-[rgba(28,25,23,0.7)] hover:text-[#1c1917] hover:bg-[#f6f1e6]",
            )}
          >
            Skip
          </button>
        </div>
      </div>
      <div className={cx("h-1 w-full", dark ? "bg-white/12" : "bg-[#eae2d0]")}>
        <div
          className={cx("h-full transition-all duration-300 ease-out", complete ? "bg-[#15803d]" : "bg-[#ea580c]")}
          style={{ width: `${progressPct}%` }}
        />
      </div>
    </header>
  );
}

export function RedesignedOnboardingShell({
  viewport,
  stepIndex,
  data,
  onNavigate,
  onBack,
  onNext,
  nextLabel = "Continue",
  onSkip,
  title,
  lede,
  liveStrip,
  mobileLiveStrip,
  children,
}: {
  viewport: ViewportMode;
  stepIndex: number;
  data: PrototypeData;
  reverse?: boolean;
  onNavigate: (s: ScreenId) => void;
  onBack?: () => void;
  onNext: () => void;
  nextLabel?: string;
  onSkip: () => void;
  icon?: React.ReactNode;
  title: React.ReactNode;
  lede?: React.ReactNode;
  showcaseHeadline?: React.ReactNode;
  showcaseLede?: React.ReactNode;
  showcaseCard?: React.ReactNode;
  liveStrip: React.ReactNode;
  mobileLiveStrip: React.ReactNode;
  children: React.ReactNode;
}) {
  const isMobile = viewport === "mobile";
  const step = OB_STEPS[stepIndex];
  const styleMode = data.onboardingStyle || "1";
  const copy = STAGE_COPY[STAGE_MODES[stepIndex]];

  /* ── OPT 3: DARK BUILDER COCKPIT ── */
  if (styleMode === "3") {
    if (isMobile) {
      return (
        <div className="min-h-full flex flex-col bg-[#141210] text-[#fffdf8] overflow-x-clip dark-cockpit">
          <MobileProgressHeader stepIndex={stepIndex} onSkip={onSkip} dark />
          <div className="px-4 pt-3 shrink-0">
            <div className="rounded-[14px] bg-[#1f1c19] border border-white/10 px-3.5 py-2.5 flex items-center justify-between gap-3">
              {mobileLiveStrip}
            </div>
          </div>
          <main className="flex-1 px-4 pt-3 pb-3.5">
            <div className="rounded-[20px] bg-[#1f1c19] border border-white/10 p-4">
              <div className="mb-3.5">
                <div className="text-[11px] font-semibold text-[#fb923c] mb-0.5">
                  {step.code} · {step.label}
                </div>
                <Display tone={T_PAPER} mobile className="!text-[#fffdf8] !text-[22px] !leading-[1.1]">
                  {title}
                </Display>
                {lede && <Lede tone={T_PAPER} className="mt-1 !text-[12.5px] !text-[rgba(246,241,230,0.65)]">{lede}</Lede>}
              </div>
              {children}
            </div>
          </main>
          <footer className="mt-auto sticky bottom-0 z-20 bg-[#1c1917] border-t border-white/10 px-4 py-2.5 flex items-center gap-3">
            {onBack && (
              <Btn
                tone={T_PAPER}
                variant="ghost"
                size="lg"
                onClick={onBack}
                icon={<ArrowLeft size={16} />}
                className="!h-[46px] !px-4 !rounded-[11px] shrink-0"
                aria-label="Back"
              />
            )}
            <Btn
              tone={T_PAPER}
              variant="primary"
              size="lg"
              onClick={onNext}
              iconRight={<ArrowRight size={18} />}
              className="flex-1 !h-[46px] !rounded-[11px] !text-[14.5px] shadow-[0_10px_24px_-8px_rgba(234,88,12,0.8)]"
            >
              {nextLabel}
            </Btn>
          </footer>
        </div>
      );
    }

    return (
      <div
        className="min-h-full flex flex-col bg-[#141210] text-[#fffdf8] dark-cockpit"
        style={{
          backgroundImage:
            "radial-gradient(circle at 82% 20%, rgba(234,88,12,0.16), transparent 48%), linear-gradient(to right, rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.025) 1px, transparent 1px)",
          backgroundSize: "100% 100%, 36px 36px, 36px 36px",
        }}
      >
        <DesktopStepperHeader stepIndex={stepIndex} onNavigate={onNavigate} onSkip={onSkip} dark />
        <div className="flex-1 px-7 py-5 flex items-center justify-center">
          <div className="w-full max-w-[1030px] grid grid-cols-12 gap-6 items-center">
            <main className="col-span-7 rounded-[22px] bg-[#1f1c19] border border-white/10 shadow-[0_28px_64px_-22px_rgba(0,0,0,0.7)] p-6">
              <div className="mb-4 flex items-start justify-between gap-4 pb-3.5 border-b border-white/10">
                <div>
                  <div className="text-[11.5px] font-semibold text-[#fb923c] mb-1">
                    Step {stepIndex + 1} of {OB_STEPS.length} · {step.label}
                  </div>
                  <Display tone={T_PAPER} className="!text-[#fffdf8] !text-[27px] !leading-[1.08]">
                    {title}
                  </Display>
                  {lede && <Lede tone={T_PAPER} className="mt-1.5 !text-[13.5px] !text-[rgba(246,241,230,0.65)]">{lede}</Lede>}
                </div>
                <span className="display h-11 w-11 rounded-[12px] bg-[#ea580c]/15 border border-[#ea580c]/30 flex items-center justify-center text-[18px] text-[#fb923c] shrink-0">
                  {step.code}
                </span>
              </div>

              {children}

              <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between gap-3">
                {onBack ? (
                  <BackLink tone={T_PAPER} onClick={onBack} className="!text-[rgba(246,241,230,0.7)] hover:!text-white" />
                ) : (
                  <div className="flex items-center gap-1.5 text-[12.5px] text-[rgba(246,241,230,0.6)]">
                    <Check size={14} strokeWidth={3} className="text-[#4ade80]" />
                    Progress auto-saved
                  </div>
                )}
                <Btn
                  tone={T_PAPER}
                  variant="primary"
                  size="lg"
                  onClick={onNext}
                  iconRight={<ArrowRight size={17} />}
                  className="!h-[45px] !px-6 !rounded-[11px] shadow-[0_12px_26px_-10px_rgba(234,88,12,0.8)] shrink-0"
                >
                  {nextLabel}
                </Btn>
              </div>
            </main>

            <aside className="col-span-5 flex justify-center">
              <AccumulatingQuoteDocument data={data} stepIndex={stepIndex} dark />
            </aside>
          </div>
        </div>
      </div>
    );
  }

  /* ── OPT 2: CENTERED SINGLE-FOCUS WIZARD (Zero 2-col Split) ── */
  if (styleMode === "2") {
    if (isMobile) {
      return (
        <div className="min-h-full flex flex-col bg-[#f7f3ea] text-[#1c1917] overflow-x-clip">
          <MobileProgressHeader stepIndex={stepIndex} onSkip={onSkip} />
          <main className="flex-1 px-4 pt-4 pb-3.5 space-y-3">
            <div className="px-1">
              <div className="text-[11.5px] font-semibold text-[#c2410c] mb-0.5">
                {step.code} · {step.label}
              </div>
              <Display tone={T_PAPER} mobile className="!text-[23px] !leading-[1.08] tracking-[-0.025em]">
                {title}
              </Display>
              {lede && <Lede tone={T_PAPER} className="mt-1 !text-[13px]">{lede}</Lede>}
            </div>

            <div className="rounded-[20px] bg-[#fffdf8] border border-[rgba(28,25,23,0.09)] shadow-[0_12px_28px_-14px_rgba(28,25,23,0.12)] p-4">
              {children}
            </div>

            <div className="rounded-[14px] bg-[#1c1917] text-[#f6f1e6] px-3.5 py-2.5 flex items-center justify-between gap-3">
              {mobileLiveStrip}
            </div>
          </main>
          <footer className="mt-auto sticky bottom-0 z-20 bg-[#fffdf8] border-t border-[rgba(28,25,23,0.09)] px-4 py-2.5 flex items-center gap-3">
            {onBack && (
              <Btn
                tone={T_PAPER}
                variant="ghost"
                size="lg"
                onClick={onBack}
                icon={<ArrowLeft size={16} />}
                className="!h-[46px] !px-4 !rounded-[11px] shrink-0"
                aria-label="Back"
              />
            )}
            <Btn
              tone={T_PAPER}
              variant="primary"
              size="lg"
              onClick={onNext}
              iconRight={<ArrowRight size={18} />}
              className="flex-1 !h-[46px] !rounded-[11px] !text-[14.5px] shadow-[0_10px_22px_-10px_rgba(234,88,12,0.7)]"
            >
              {nextLabel}
            </Btn>
          </footer>
        </div>
      );
    }

    return (
      <div className="min-h-full flex flex-col bg-[#f7f3ea] text-[#1c1917]">
        <DesktopStepperHeader stepIndex={stepIndex} onNavigate={onNavigate} onSkip={onSkip} />
        <div className="flex-1 px-6 py-5 flex items-center justify-center">
          <div className="w-full max-w-[680px]">
            <div className="text-center mb-4">
              <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-[#fff0e3] text-[#c2410c] text-[11.5px] font-semibold mb-1.5">
                Step {stepIndex + 1} of {OB_STEPS.length} · {step.label}
              </div>
              <Display tone={T_PAPER} className="!text-[32px] !leading-[1.06] tracking-[-0.03em]">
                {typeof title === "string" ? title.replace(/\n/g, " ") : title}
              </Display>
              {lede && <Lede tone={T_PAPER} className="mt-1.5 !text-[14px] max-w-[520px] mx-auto">{lede}</Lede>}
            </div>

            <main className="rounded-[24px] bg-[#fffdf8] border border-[rgba(28,25,23,0.1)] shadow-[0_24px_60px_-24px_rgba(28,25,23,0.15)] overflow-hidden">
              <div className="p-6">{children}</div>

              {/* Tucked Compact Live Preview Footer Strip */}
              <div className="px-6 py-3 bg-[#1c1917] text-[#f6f1e6] flex items-center justify-between gap-4">
                <div className="min-w-0 flex-1 flex items-center gap-3">{mobileLiveStrip}</div>
                <div className="pl-4 border-l border-white/12 text-right shrink-0 max-w-[240px]">
                  <div className="text-[10.5px] font-semibold text-[#fb923c]">What your customer sees</div>
                  <div className="text-[11.5px] text-[rgba(246,241,230,0.72)] truncate">{copy.headline.replace("\n", " ")}</div>
                </div>
              </div>

              <div className="px-6 py-3.5 bg-[#faf6ec] border-t border-[rgba(28,25,23,0.08)] flex items-center justify-between gap-3">
                {onBack ? (
                  <BackLink tone={T_PAPER} onClick={onBack} />
                ) : (
                  <div className="flex items-center gap-1.5 text-[12.5px] text-[rgba(28,25,23,0.58)]">
                    <Check size={14} strokeWidth={3} className="text-[#15803d]" />
                    Progress auto-saved
                  </div>
                )}
                <Btn
                  tone={T_PAPER}
                  variant="primary"
                  size="lg"
                  onClick={onNext}
                  iconRight={<ArrowRight size={17} />}
                  className="!h-[44px] !px-6 !rounded-[11px] shadow-[0_12px_26px_-10px_rgba(234,88,12,0.72)] shrink-0"
                >
                  {nextLabel}
                </Btn>
              </div>
            </main>
          </div>
        </div>
      </div>
    );
  }

  /* ── OPT 1: FULL-HEIGHT LIVE QUOTE BUILDER (Edge-to-Edge Control Drawer + Full Accumulating Quote Page) ── */
  if (styleMode === "1") {
    if (isMobile) {
      return (
        <div className="min-h-full flex flex-col bg-[#fffdf8] text-[#1c1917] overflow-x-clip">
          <MobileProgressHeader stepIndex={stepIndex} onSkip={onSkip} />
          <div className="px-4 py-2.5 bg-[#1c1917] text-[#f6f1e6] flex items-center justify-between gap-3">
            {mobileLiveStrip}
          </div>
          <main className="flex-1 px-5 pt-3.5 pb-4">
            <div className="mb-3">
              <div className="text-[11.5px] font-semibold text-[#c2410c] mb-0.5">
                {step.code} · {step.label}
              </div>
              <Display tone={T_PAPER} mobile className="!text-[23px] !leading-[1.08] tracking-[-0.025em]">
                {title}
              </Display>
              {lede && <Lede tone={T_PAPER} className="mt-1 !text-[13px]">{lede}</Lede>}
            </div>
            {children}
          </main>
          <footer className="mt-auto sticky bottom-0 z-20 bg-[#fffdf8] border-t border-[rgba(28,25,23,0.09)] px-4 py-2.5 flex items-center gap-3">
            {onBack && (
              <Btn
                tone={T_PAPER}
                variant="ghost"
                size="lg"
                onClick={onBack}
                icon={<ArrowLeft size={16} />}
                className="!h-[46px] !px-4 !rounded-[11px] shrink-0"
                aria-label="Back"
              />
            )}
            <Btn
              tone={T_PAPER}
              variant="primary"
              size="lg"
              onClick={onNext}
              iconRight={<ArrowRight size={18} />}
              className="flex-1 !h-[46px] !rounded-[11px] !text-[14.5px] shadow-[0_10px_22px_-10px_rgba(234,88,12,0.7)]"
            >
              {nextLabel}
            </Btn>
          </footer>
        </div>
      );
    }

    return (
      <div className="min-h-full flex flex-col bg-[#fffdf8] text-[#1c1917]">
        <DesktopStepperHeader stepIndex={stepIndex} onNavigate={onNavigate} onSkip={onSkip} />
        <div className="flex-1 grid grid-cols-12 min-h-0">
          {/* Left Edge-to-Edge Setup Panel */}
          <main className="col-span-6 bg-[#fffdf8] border-r border-[rgba(28,25,23,0.09)] px-9 py-6 flex flex-col justify-between">
            <div>
              <div className="mb-5">
                <div className="text-[12px] font-semibold text-[#c2410c] mb-1">
                  Step {stepIndex + 1} of {OB_STEPS.length} · {step.label}
                </div>
                <Display tone={T_PAPER} className="!text-[28px] !leading-[1.06] tracking-[-0.03em]">
                  {title}
                </Display>
                {lede && <Lede tone={T_PAPER} className="mt-1.5 !text-[13.5px]">{lede}</Lede>}
              </div>
              {children}
            </div>

            <div className="mt-5 pt-4 border-t border-[rgba(28,25,23,0.08)] flex items-center justify-between gap-3">
              {onBack ? (
                <BackLink tone={T_PAPER} onClick={onBack} />
              ) : (
                <div className="flex items-center gap-1.5 text-[12.5px] text-[rgba(28,25,23,0.58)]">
                  <Check size={14} strokeWidth={3} className="text-[#15803d]" />
                  Progress auto-saved
                </div>
              )}
              <Btn
                tone={T_PAPER}
                variant="primary"
                size="lg"
                onClick={onNext}
                iconRight={<ArrowRight size={17} />}
                className="!h-[45px] !px-6 !rounded-[11px] shadow-[0_12px_26px_-10px_rgba(234,88,12,0.72)] shrink-0"
              >
                {nextLabel}
              </Btn>
            </div>
          </main>

          {/* Right Edge-to-Edge Drafting Mat + Accumulating Full Quote Document */}
          <aside
            className="col-span-6 bg-[#ece4d3] px-8 py-5 flex items-center justify-center"
            style={{
              backgroundImage:
                "radial-gradient(circle at 80% 20%, rgba(234,88,12,0.09), transparent 55%), linear-gradient(to right, rgba(28,25,23,0.032) 1px, transparent 1px), linear-gradient(to bottom, rgba(28,25,23,0.032) 1px, transparent 1px)",
              backgroundSize: "100% 100%, 32px 32px, 32px 32px",
            }}
          >
            <AccumulatingQuoteDocument data={data} stepIndex={stepIndex} />
          </aside>
        </div>
      </div>
    );
  }

  /* ── OPT 4: TOP LIVE QUOTE STRIP + WIDE HORIZONTAL BENTO SHEET ── */
  if (isMobile) {
    return (
      <div
        className="min-h-full flex flex-col bg-[#efe8d8] text-[#1c1917] overflow-x-clip"
        style={{
          backgroundImage:
            "radial-gradient(circle at 85% 15%, rgba(234,88,12,0.08), transparent 50%), linear-gradient(to right, rgba(28,25,23,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(28,25,23,0.03) 1px, transparent 1px)",
          backgroundSize: "100% 100%, 32px 32px, 32px 32px",
        }}
      >
        <MobileProgressHeader stepIndex={stepIndex} onSkip={onSkip} />

        {/* Compact Live Customer Preview Ribbon */}
        <div className="px-4 pt-3 shrink-0">
          <div className="rounded-[14px] bg-[#1c1917] text-[#f6f1e6] px-3.5 py-2.5 shadow-[0_10px_24px_-12px_rgba(28,25,23,0.45)] flex items-center justify-between gap-3">
            {mobileLiveStrip}
          </div>
        </div>

        {/* Single Wide Architectural Form Sheet */}
        <main className="flex-1 px-4 pt-3 pb-3.5">
          <div className="rounded-[20px] bg-[#fffdf8] border border-[rgba(28,25,23,0.1)] shadow-[0_14px_32px_-16px_rgba(28,25,23,0.16)] p-4">
            <div className="mb-3.5 flex items-start justify-between gap-3">
              <div className="min-w-0">
                <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#c2410c] mb-0.5">
                  <span className="money">{step.code}</span>
                  <span>·</span>
                  <span>{step.label}</span>
                </div>
                <Display tone={T_PAPER} mobile className="!text-[22px] !leading-[1.1] tracking-[-0.025em]">
                  {title}
                </Display>
                {lede && (
                  <Lede tone={T_PAPER} className="mt-1 !text-[12.5px] !leading-[1.4]">
                    {lede}
                  </Lede>
                )}
              </div>
              <div className="display h-9 w-9 rounded-[10px] bg-[#fff0e3]/80 border border-[#ea580c]/20 flex items-center justify-center text-[15px] text-[#ea580c] shrink-0">
                {step.code}
              </div>
            </div>

            {children}
          </div>
        </main>

        {/* Sticky White Bottom Dock */}
        <footer className="mt-auto sticky bottom-0 z-20 bg-[#fffdf8] border-t border-[rgba(28,25,23,0.09)] px-4 py-2.5 shadow-[0_-6px_20px_-12px_rgba(28,25,23,0.08)] flex items-center gap-3">
          {onBack && (
            <Btn
              tone={T_PAPER}
              variant="ghost"
              size="lg"
              onClick={onBack}
              icon={<ArrowLeft size={16} />}
              className="!h-[46px] !px-4 !rounded-[11px] shrink-0"
              aria-label="Back"
            />
          )}
          <Btn
            tone={T_PAPER}
            variant="primary"
            size="lg"
            onClick={onNext}
            iconRight={<ArrowRight size={18} />}
            className="flex-1 !h-[46px] !rounded-[11px] !text-[14.5px] shadow-[0_10px_22px_-10px_rgba(234,88,12,0.7)]"
          >
            {nextLabel}
          </Btn>
        </footer>
      </div>
    );
  }

  return (
    <div
      className="min-h-full flex flex-col bg-[#efe8d8] text-[#1c1917]"
      style={{
        backgroundImage:
          "radial-gradient(circle at 50% 18%, rgba(234,88,12,0.08), transparent 56%), linear-gradient(to right, rgba(28,25,23,0.028) 1px, transparent 1px), linear-gradient(to bottom, rgba(28,25,23,0.028) 1px, transparent 1px)",
        backgroundSize: "100% 100%, 36px 36px, 36px 36px",
      }}
    >
      <DesktopStepperHeader stepIndex={stepIndex} onNavigate={onNavigate} onSkip={onSkip} />

      {/* Single-Axis Stacked Studio: Top Live Quote Strip + Wide Horizontal Bento Sheet */}
      <div className="flex-1 px-7 py-5 flex items-center justify-center">
        <div className="w-full max-w-[880px] space-y-4">
          <div
            className="rounded-[20px] bg-[#1c1917] text-[#f6f1e6] border border-[rgba(28,25,23,0.22)] shadow-[0_22px_48px_-20px_rgba(28,25,23,0.45)] overflow-hidden"
            style={{
              backgroundImage:
                "radial-gradient(circle at 92% 18%, rgba(234,88,12,0.28), transparent 48%), linear-gradient(to right, rgba(246,241,230,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(246,241,230,0.035) 1px, transparent 1px)",
              backgroundSize: "100% 100%, 28px 28px, 28px 28px",
            }}
          >
            {liveStrip}
          </div>

          <main className="rounded-[24px] bg-[#fffdf8] border border-[rgba(28,25,23,0.11)] shadow-[0_28px_64px_-24px_rgba(28,25,23,0.18)] overflow-hidden">
            <div className="px-7 pt-5 pb-4 bg-gradient-to-r from-[#fffdf8] via-[#fffdf8] to-[#faf4e8] border-b border-[rgba(28,25,23,0.08)] flex items-center justify-between gap-4">
              <div>
                <div className="text-[12px] font-semibold text-[#c2410c] mb-0.5">
                  Step {stepIndex + 1} of {OB_STEPS.length} · {step.label}
                </div>
                <Display tone={T_PAPER} className="!text-[26px] !leading-[1.08] tracking-[-0.03em]">
                  {title}
                </Display>
                {lede && (
                  <Lede tone={T_PAPER} className="mt-1 !text-[13.5px]">
                    {lede}
                  </Lede>
                )}
              </div>
              <div className="display h-12 w-12 rounded-[14px] bg-[#fff0e3]/80 border border-[#ea580c]/20 flex items-center justify-center text-[20px] text-[#ea580c] shrink-0">
                {step.code}
              </div>
            </div>

            <div className="px-7 py-5">{children}</div>

            <div className="px-7 py-3.5 bg-[#faf6ec] border-t border-[rgba(28,25,23,0.08)] flex items-center justify-between gap-3">
              {onBack ? (
                <BackLink tone={T_PAPER} onClick={onBack} />
              ) : (
                <div className="flex items-center gap-1.5 text-[12.5px] text-[rgba(28,25,23,0.58)]">
                  <Check size={14} strokeWidth={3} className="text-[#15803d]" />
                  Progress auto-saved
                </div>
              )}
              <Btn
                tone={T_PAPER}
                variant="primary"
                size="lg"
                onClick={onNext}
                iconRight={<ArrowRight size={17} />}
                className="!h-[44px] !px-6 !rounded-[11px] shadow-[0_12px_26px_-10px_rgba(234,88,12,0.72)] shrink-0"
              >
                {nextLabel}
              </Btn>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}

export function RedesignedFirstQuoteShell({
  viewport,
  data,
  headerBadge,
  onSkip,
  leftTicketStub,
  mobileHeroTitle,
  mobileHeroLede,
  children,
}: {
  viewport: ViewportMode;
  data: PrototypeData;
  headerBadge: React.ReactNode;
  onSkip: () => void;
  onNavigate?: (s: ScreenId) => void;
  previewCard?: React.ReactNode;
  leftTicketStub: React.ReactNode;
  mobileHeroTitle: React.ReactNode;
  mobileHeroLede: React.ReactNode;
  children: React.ReactNode;
}) {
  const isMobile = viewport === "mobile";
  const styleMode = data.onboardingStyle || "1";
  const isDark = styleMode === "3";

  if (isMobile) {
    return (
      <div
        className={cx(
          "min-h-full flex flex-col overflow-x-clip",
          isDark ? "bg-[#141210] text-[#fffdf8] dark-cockpit" : "bg-[#efe8d8] text-[#1c1917]",
        )}
      >
        <MobileProgressHeader stepIndex={3} onSkip={onSkip} dark={isDark} complete />

        <div className="flex-1 px-4 py-4 flex flex-col">
          <div className="drop-shadow-[0_18px_36px_rgba(28,25,23,0.2)] flex-1 flex flex-col">
            <div className={cx("rounded-t-[22px] p-5", isDark ? "bg-[#1f1c19] border border-white/10" : "bg-[#fffdf8]")}>
              <Rise>
                <div
                  className={cx(
                    "inline-flex items-center px-2.5 py-0.5 rounded-full text-[11.5px] font-semibold mb-2",
                    isDark
                      ? "bg-[#15803d]/25 border border-[#4ade80]/30 text-[#86efac]"
                      : "bg-[#eef9f1] border border-[#15803d]/20 text-[#15803d]",
                  )}
                >
                  {headerBadge}
                </div>
                <Display
                  tone={T_PAPER}
                  mobile
                  className={cx("!text-[24px] !leading-[1.08] tracking-[-0.025em]", isDark && "!text-[#fffdf8]")}
                >
                  {mobileHeroTitle}
                </Display>
                <Lede
                  tone={T_PAPER}
                  className={cx("mt-1.5 !text-[13.5px] !leading-[1.45]", isDark && "!text-[rgba(246,241,230,0.68)]")}
                >
                  {mobileHeroLede}
                </Lede>
              </Rise>
              <div className="mt-4">{children}</div>
            </div>

            <div className="relative z-10 -my-[1px] h-5 flex items-center">
              <div
                className="w-2.5 h-full shrink-0"
                style={{
                  background: `linear-gradient(to bottom, ${isDark ? "#1f1c19" : "#fffdf8"} 50%, #1c1917 50%)`,
                  WebkitMaskImage: "radial-gradient(circle at 0 50%, transparent 7px, #000 7.5px)",
                  maskImage: "radial-gradient(circle at 0 50%, transparent 7px, #000 7.5px)",
                }}
              />
              <div
                className="flex-1 h-full flex items-center px-1"
                style={{ background: `linear-gradient(to bottom, ${isDark ? "#1f1c19" : "#fffdf8"} 50%, #1c1917 50%)` }}
              >
                <div className="w-full border-t-[1.5px] border-dashed border-[rgba(234,88,12,0.45)]" />
              </div>
              <div
                className="w-2.5 h-full shrink-0"
                style={{
                  background: `linear-gradient(to bottom, ${isDark ? "#1f1c19" : "#fffdf8"} 50%, #1c1917 50%)`,
                  WebkitMaskImage: "radial-gradient(circle at 100% 50%, transparent 7px, #000 7.5px)",
                  maskImage: "radial-gradient(circle at 100% 50%, transparent 7px, #000 7.5px)",
                }}
              />
            </div>

            <div
              className="rounded-b-[22px] bg-[#1c1917] text-[#fffdf8] p-5 border-x border-b border-white/10"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 86% 14%, rgba(234,88,12,0.24), transparent 55%), linear-gradient(to right, rgba(246,241,230,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(246,241,230,0.035) 1px, transparent 1px)",
                backgroundSize: "100% 100%, 28px 28px, 28px 28px",
              }}
            >
              {leftTicketStub}
            </div>
          </div>
        </div>
      </div>
    );
  }

  /* Desktop First Quote Header */
  const topBar = (
    <header
      className={cx(
        "h-[60px] shrink-0 border-b px-8 flex items-center justify-between gap-4",
        isDark ? "bg-[#1c1917] border-white/10 text-[#fffdf8]" : "bg-[#fffdf8] border-[rgba(28,25,23,0.09)] text-[#1c1917]",
      )}
    >
      <TradePactWordmark light={isDark} height={22} />
      <div
        className={cx(
          "px-3.5 py-1 rounded-full text-[12.5px] font-semibold",
          isDark
            ? "bg-[#15803d]/25 border border-[#4ade80]/30 text-[#86efac]"
            : "bg-[#eef9f1] border border-[#15803d]/20 text-[#15803d]",
        )}
      >
        {headerBadge}
      </div>
      <button
        type="button"
        data-proto-hotspot="true"
        onClick={onSkip}
        className={cx(
          "h-8 px-3.5 rounded-full border text-[12.5px] font-medium cursor-pointer transition-colors whitespace-nowrap",
          isDark
            ? "border-white/15 text-[rgba(246,241,230,0.78)] hover:text-white hover:bg-white/10"
            : "border-[rgba(28,25,23,0.14)] text-[rgba(28,25,23,0.72)] hover:text-[#1c1917] hover:bg-[#f6f1e6]",
        )}
      >
        Skip
      </button>
    </header>
  );

  /* OPT 1: Full-Height Split Quote Sheet (Left: Dark Interactive Quote, Right: White Launch Sheet) */
  if (styleMode === "1") {
    return (
      <div className="min-h-full flex flex-col bg-[#fffdf8] text-[#1c1917]">
        {topBar}
        <div className="flex-1 grid grid-cols-12 min-h-0">
          <aside
            className="col-span-6 bg-[#ece4d3] px-9 py-6 flex items-center justify-center border-r border-[rgba(28,25,23,0.09)]"
            style={{
              backgroundImage:
                "radial-gradient(circle at 24% 24%, rgba(234,88,12,0.09), transparent 55%), linear-gradient(to right, rgba(28,25,23,0.032) 1px, transparent 1px), linear-gradient(to bottom, rgba(28,25,23,0.032) 1px, transparent 1px)",
              backgroundSize: "100% 100%, 32px 32px, 32px 32px",
            }}
          >
            <div className="w-full max-w-[400px] rounded-[22px] bg-[#1c1917] text-[#fffdf8] p-6 shadow-[0_28px_56px_-18px_rgba(28,25,23,0.45)]">
              {leftTicketStub}
            </div>
          </aside>
          <main className="col-span-6 bg-[#fffdf8] px-10 py-8 flex items-center justify-center">
            <div className="w-full max-w-[420px]">{children}</div>
          </main>
        </div>
      </div>
    );
  }

  /* OPT 2: Centered Unified Folio Card (max-w-[780px]) */
  if (styleMode === "2") {
    return (
      <div className="min-h-full flex flex-col bg-[#f7f3ea] text-[#1c1917]">
        {topBar}
        <div className="flex-1 px-6 py-6 flex items-center justify-center">
          <div className="w-full max-w-[780px] rounded-[24px] bg-[#fffdf8] border border-[rgba(28,25,23,0.1)] shadow-[0_24px_60px_-24px_rgba(28,25,23,0.16)] overflow-hidden grid grid-cols-12">
            <aside className="col-span-5 bg-[#1c1917] text-[#fffdf8] p-6 flex flex-col justify-between">
              {leftTicketStub}
            </aside>
            <main className="col-span-7 p-7 flex flex-col justify-center">{children}</main>
          </div>
        </div>
      </div>
    );
  }

  /* OPT 3: Dark Builder Cockpit */
  if (styleMode === "3") {
    return (
      <div
        className="min-h-full flex flex-col bg-[#141210] text-[#fffdf8] dark-cockpit"
        style={{
          backgroundImage:
            "radial-gradient(circle at 26% 30%, rgba(234,88,12,0.16), transparent 50%), linear-gradient(to right, rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.025) 1px, transparent 1px)",
          backgroundSize: "100% 100%, 36px 36px, 36px 36px",
        }}
      >
        {topBar}
        <div className="flex-1 px-7 py-6 flex items-center justify-center">
          <div className="w-full max-w-[960px] grid grid-cols-12 gap-6 items-stretch">
            <aside className="col-span-6 rounded-[24px] bg-[#1c1917] border border-white/12 p-7 shadow-[0_28px_64px_-22px_rgba(0,0,0,0.75)]">
              {leftTicketStub}
            </aside>
            <main className="col-span-6 rounded-[24px] bg-[#1f1c19] border border-white/10 p-8 shadow-[0_28px_64px_-22px_rgba(0,0,0,0.7)] flex flex-col justify-center">
              {children}
            </main>
          </div>
        </div>
      </div>
    );
  }

  /* OPT 4: Unified Horizontal Tear-Off Ticket Stage */
  return (
    <div
      className="min-h-full flex flex-col bg-[#efe8d8] text-[#1c1917]"
      style={{
        backgroundImage:
          "radial-gradient(circle at 50% 30%, rgba(234,88,12,0.08), transparent 56%), linear-gradient(to right, rgba(28,25,23,0.028) 1px, transparent 1px), linear-gradient(to bottom, rgba(28,25,23,0.028) 1px, transparent 1px)",
        backgroundSize: "100% 100%, 36px 36px, 36px 36px",
      }}
    >
      {topBar}

      <div className="flex-1 px-7 py-6 flex items-center justify-center">
        <div className="w-full max-w-[900px] drop-shadow-[0_32px_60px_rgba(28,25,23,0.22)] flex items-stretch">
          <aside
            className="w-[45%] shrink-0 rounded-l-[26px] bg-[#1c1917] text-[#fffdf8] p-7 flex flex-col justify-between relative overflow-hidden"
            style={{
              backgroundImage:
                "radial-gradient(circle at 86% 14%, rgba(234,88,12,0.28), transparent 52%), radial-gradient(circle at 18% 92%, rgba(234,88,12,0.12), transparent 50%), linear-gradient(to right, rgba(246,241,230,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(246,241,230,0.04) 1px, transparent 1px)",
              backgroundSize: "100% 100%, 100% 100%, 28px 28px, 28px 28px",
            }}
          >
            {leftTicketStub}
          </aside>

          <div className="relative z-10 -mx-[1px] w-6 shrink-0 flex flex-col">
            <div
              className="h-3 w-full shrink-0"
              style={{
                background: "linear-gradient(to right, #1c1917 50%, #fffdf8 50%)",
                WebkitMaskImage: "radial-gradient(circle at 50% 0, transparent 8px, #000 8.5px)",
                maskImage: "radial-gradient(circle at 50% 0, transparent 8px, #000 8.5px)",
              }}
            />
            <div
              className="flex-1 w-full flex justify-center py-1"
              style={{ background: "linear-gradient(to right, #1c1917 50%, #fffdf8 50%)" }}
            >
              <div className="h-full border-l-[1.5px] border-dashed border-[rgba(234,88,12,0.45)]" />
            </div>
            <div
              className="h-3 w-full shrink-0"
              style={{
                background: "linear-gradient(to right, #1c1917 50%, #fffdf8 50%)",
                WebkitMaskImage: "radial-gradient(circle at 50% 100%, transparent 8px, #000 8.5px)",
                maskImage: "radial-gradient(circle at 50% 100%, transparent 8px, #000 8.5px)",
              }}
            />
          </div>

          <main className="flex-1 rounded-r-[26px] bg-[#fffdf8] p-8 lg:p-9 flex flex-col justify-center">
            {children}
          </main>
        </div>
      </div>
    </div>
  );
}
