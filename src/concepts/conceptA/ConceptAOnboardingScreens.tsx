import React, { useState } from "react";
import {
  ArrowRight,
  Check,
  FileCheck2,
  FileText,
  Mail,
  MapPin,
  MessageSquare,
  Upload,
} from "lucide-react";
import type { PrototypeData, ScreenRenderContext } from "../../context/FlowContext";
import {
  ConceptAAuthLayout,
  ConceptAOnboardingLayout,
  RedesignedFirstQuoteShell,
  RedesignedOnboardingShell,
} from "./ConceptAShell";
import { STAGE_COPY, computeQuotePreview, formatGbp } from "./SiteSheetStage";
import { BUSINESS_TYPES, OTHER_TRADE, PRIMARY_TRADES } from "../../data/trades";
import { AddressLookup } from "../../components/shared/AddressLookup";
import { CustomSelect } from "../../components/shared/CustomSelect";
import {
  Badge,
  Btn,
  Display,
  Eyebrow,
  Field,
  Label,
  Lede,
  Rise,
  Segmented,
  Stamp,
  TextLink,
  Tile,
  cx,
} from "../../components/ui";

const T = "paper" as const;

function formatSortCode(raw: string): string {
  const digits = raw.replace(/\D/g, "").slice(0, 6);
  return [digits.slice(0, 2), digits.slice(2, 4), digits.slice(4, 6)].filter(Boolean).join("-");
}

function toSlug(name: string) {
  return (
    name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "") || "your-business"
  );
}

/* ───────────────────── Horizontal Live Preview Strip Shell ───────────────────── */

function LiveStripFrame({
  headline,
  lede,
  children,
}: {
  headline: string;
  lede: string;
  children: React.ReactNode;
}) {
  return (
    <div className="px-6 py-4 flex items-center justify-between gap-6">
      <div className="min-w-0 flex-1">{children}</div>
      <div className="w-[270px] shrink-0 pl-5 border-l border-white/12">
        <div className="text-[11px] font-semibold text-[#fb923c] mb-1 inline-flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-[#4ade80]" />
          What your customer sees
        </div>
        <div className="display text-[15px] leading-snug text-[#fffdf8] whitespace-pre-line">{headline}</div>
        <p className="mt-0.5 text-[11.5px] leading-snug text-[rgba(246,241,230,0.62)] line-clamp-2">{lede}</p>
      </div>
    </div>
  );
}

/* ───────────────────── Step 1 · Business ───────────────────── */

export function ConceptABusiness({ ctx, prevMode = false }: { ctx: ScreenRenderContext; prevMode?: boolean }) {
  const { data, updateData, navigate, viewport } = ctx;
  const mobile = viewport === "mobile";
  const [editAddr, setEditAddr] = useState(!data.address);

  if (prevMode) {
    return (
      <ConceptAOnboardingLayout
        viewport={viewport}
        stepIndex={0}
        data={data}
        stageMode="business"
        prevMode
        onNavigate={navigate}
        onNext={() => navigate("onboarding-tax-prev")}
        nextLabel="Continue to tax"
        onSkip={() => navigate("dashboard-ready")}
      >
        <Rise>
          <Display tone={T} mobile={mobile} className="mt-3">
            {"What's your\nbusiness called?"}
          </Display>
        </Rise>

        <Rise i={1} className="mt-7 space-y-5">
          <Field
            tone={T}
            label="Trading name"
            value={data.tradingName}
            onChange={(v) => updateData("tradingName", v)}
            placeholder="D. Harris Builders Ltd"
          />

          <div>
            <Label tone={T}>Business type</Label>
            <Segmented
              tone={T}
              value={data.businessType as (typeof BUSINESS_TYPES)[number]}
              onChange={(v) => updateData("businessType", v)}
              options={BUSINESS_TYPES.map((t) => ({
                value: t,
                label: t === "Limited company" ? "Ltd" : t === "Sole trader" ? "Sole trader" : "Partnership",
              }))}
            />
          </div>

          <div>
            <Label tone={T}>Primary trade</Label>
            <CustomSelect
              variant="light"
              searchable
              searchPlaceholder="Search UK trades…"
              value={data.primaryTrade}
              onChange={(v) => updateData("primaryTrade", v)}
              options={PRIMARY_TRADES.map((t) => ({
                value: t,
                label: t === OTHER_TRADE ? "Other (type your own)" : t,
              }))}
            />
            {data.primaryTrade === OTHER_TRADE && (
              <input
                value={data.customTrade}
                onChange={(e) => updateData("customTrade", e.target.value)}
                placeholder="Type your trade"
                className="inp inp-paper mt-3"
              />
            )}
          </div>

          <div>
            <Label tone={T}>Registered address</Label>
            {!editAddr && data.address ? (
              <div className="h-11 px-3.5 rounded-[10px] border border-[#ea580c] bg-[#fff6ee] flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 min-w-0">
                  <MapPin size={17} className="text-[#ea580c] shrink-0" />
                  <span className="truncate text-[14.5px] font-medium">
                    {data.address}, <span className="money">{data.postcode}</span>
                  </span>
                </div>
                <TextLink tone={T} strong hotspot={false} onClick={() => setEditAddr(true)}>
                  Edit
                </TextLink>
              </div>
            ) : (
              <div className="space-y-3">
                <AddressLookup
                  variant="light"
                  onPick={(p) => {
                    updateData("address", p.address);
                    updateData("city", p.city);
                    updateData("postcode", p.postcode);
                    setEditAddr(false);
                  }}
                />
                <div className="grid grid-cols-12 gap-3">
                  <input
                    value={data.address}
                    onChange={(e) => updateData("address", e.target.value)}
                    placeholder="Street"
                    className="inp inp-paper col-span-12"
                  />
                  <input
                    value={data.city}
                    onChange={(e) => updateData("city", e.target.value)}
                    placeholder="City"
                    className="inp inp-paper col-span-6"
                  />
                  <input
                    value={data.postcode}
                    onChange={(e) => updateData("postcode", e.target.value.toUpperCase())}
                    placeholder="Postcode"
                    className="inp inp-paper col-span-6 money"
                  />
                </div>
              </div>
            )}
          </div>
        </Rise>
      </ConceptAOnboardingLayout>
    );
  }

  const { tradingName, trade } = computeQuotePreview(data);
  const initials =
    tradingName
      .split(" ")
      .filter(Boolean)
      .slice(0, 2)
      .map((w) => w[0]?.toUpperCase())
      .join("") || "TP";
  const slug = toSlug(tradingName);
  const isDark = data.onboardingStyle === "3";
  const isWide = !mobile && data.onboardingStyle === "4";
  const isNarrow = !mobile && data.onboardingStyle === "1";
  const inputCls = isDark ? "h-[42px] rounded-[10px]" : "h-[42px] rounded-[10px] bg-[#faf7f0] focus:bg-[#fffdf8]";

  return (
    <RedesignedOnboardingShell
      viewport={viewport}
      stepIndex={0}
      data={data}
      onNavigate={navigate}
      onNext={() => navigate("onboarding-tax")}
      nextLabel="Continue to tax"
      onSkip={() => navigate("dashboard-ready")}
      title={"What's your\nbusiness called?"}
      mobileLiveStrip={
        <>
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="display h-8 w-8 rounded-[8px] bg-[#ea580c] text-white flex items-center justify-center text-[12px] shrink-0">
              {initials}
            </div>
            <div className="min-w-0">
              <div className="text-[12.5px] font-semibold text-[#fffdf8] truncate">{tradingName}</div>
              <div className="text-[11px] text-[rgba(246,241,230,0.62)] truncate">
                {trade} · {data.businessType}
              </div>
            </div>
          </div>
          <span className="money text-[10.5px] px-2 py-0.5 rounded bg-white/10 text-[rgba(246,241,230,0.8)] shrink-0">
            {`/q/${slug}`.slice(0, 16)}
          </span>
        </>
      }
      liveStrip={
        <LiveStripFrame headline={STAGE_COPY.business.headline} lede={STAGE_COPY.business.lede}>
          <div className="flex items-center gap-4">
            <div className="display h-12 w-12 rounded-[12px] bg-[#ea580c] text-white flex items-center justify-center text-[17px] shadow-[0_8px_18px_-6px_rgba(234,88,12,0.75)] shrink-0">
              {initials}
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2.5">
                <span className="text-[11px] font-semibold text-[rgba(246,241,230,0.52)]">Quote letterhead</span>
                <span className="money text-[11px] px-2 py-0.5 rounded-[6px] bg-white/10 text-[#fdba74] truncate">
                  {`/q/${slug}`.slice(0, 26)}
                </span>
              </div>
              <div className="display text-[20px] leading-tight text-[#fffdf8] truncate mt-0.5">{tradingName}</div>
              <div className="text-[12px] text-[rgba(246,241,230,0.66)] truncate mt-0.5">
                {trade} · {data.businessType} · {`${data.address || "14 Millhouse Lane"}, ${data.city || "Sheffield"}`.slice(0, 30)}
              </div>
            </div>
          </div>
        </LiveStripFrame>
      }
    >
      {/* Adaptive Bento Grid: wide 4-col/2-row in Opt 4, comfortable proportions in Opt 1/2/3 */}
      <div className={cx("grid gap-4", mobile ? "grid-cols-1" : "grid-cols-12")}>
        <Field
          tone={T}
          className={mobile ? "" : isWide ? "col-span-6" : isNarrow ? "col-span-12" : "col-span-5"}
          label="Trading name"
          value={data.tradingName}
          onChange={(v) => updateData("tradingName", v)}
          placeholder="D. Harris Builders Ltd"
          inputClassName={inputCls}
        />

        <div className={mobile ? "" : isWide ? "col-span-6" : isNarrow ? "col-span-12" : "col-span-7"}>
          <Label tone={T}>Business type</Label>
          <Segmented
            tone={T}
            value={data.businessType as (typeof BUSINESS_TYPES)[number]}
            onChange={(v) => updateData("businessType", v)}
            options={BUSINESS_TYPES.map((t) => ({
              value: t,
              label: t === "Limited company" ? "Ltd" : t === "Sole trader" ? "Sole trader" : "Partnership",
            }))}
          />
        </div>

        <div className={mobile ? "" : isWide ? "col-span-5" : isNarrow ? "col-span-12" : "col-span-5"}>
          <Label tone={T}>Primary trade</Label>
          <CustomSelect
            variant="light"
            searchable
            searchPlaceholder="Search UK trades…"
            value={data.primaryTrade}
            onChange={(v) => updateData("primaryTrade", v)}
            className={cx(
              "[&>button]:h-[42px] [&>button]:rounded-[10px]",
              !isDark && "[&>button]:bg-[#faf7f0]",
            )}
            options={PRIMARY_TRADES.map((t) => ({
              value: t,
              label: t === OTHER_TRADE ? "Other (type your own)" : t,
            }))}
          />
          {data.primaryTrade === OTHER_TRADE && (
            <input
              value={data.customTrade}
              onChange={(e) => updateData("customTrade", e.target.value)}
              placeholder="Type your trade"
              className={cx("inp inp-paper mt-2.5", inputCls)}
            />
          )}
        </div>

        <div className={mobile ? "" : isWide ? "col-span-7" : isNarrow ? "col-span-12" : "col-span-7"}>
          <Label tone={T}>Registered address</Label>
          <div key={!editAddr && data.address ? "picked" : "editing"} className="proto-swap">
            {!editAddr && data.address ? (
              <div
                className={cx(
                  "h-[42px] px-3.5 rounded-[10px] border border-[#ea580c] flex items-center justify-between gap-3",
                  isDark ? "bg-[#291b12] text-[#fffdf8]" : "bg-[#fff6ee] text-[#1c1917]",
                )}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <MapPin size={16} className="text-[#ea580c] shrink-0" />
                  <span className="truncate text-[14px] font-medium">
                    {data.address}, <span className="money">{data.postcode}</span>
                  </span>
                </div>
                <TextLink tone={T} strong hotspot={false} onClick={() => setEditAddr(true)}>
                  Edit
                </TextLink>
              </div>
            ) : (
              <div className="space-y-2.5">
                <AddressLookup
                  variant="light"
                  onPick={(p) => {
                    updateData("address", p.address);
                    updateData("city", p.city);
                    updateData("postcode", p.postcode);
                    setEditAddr(false);
                  }}
                />
                <div className="grid grid-cols-12 gap-2.5">
                  <input
                    value={data.address}
                    onChange={(e) => updateData("address", e.target.value)}
                    placeholder="Street"
                    className={cx("inp inp-paper col-span-12", inputCls)}
                  />
                  <input
                    value={data.city}
                    onChange={(e) => updateData("city", e.target.value)}
                    placeholder="City"
                    className={cx("inp inp-paper col-span-6", inputCls)}
                  />
                  <input
                    value={data.postcode}
                    onChange={(e) => updateData("postcode", e.target.value.toUpperCase())}
                    placeholder="Postcode"
                    className={cx("inp inp-paper col-span-6 money", inputCls)}
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </RedesignedOnboardingShell>
  );
}

/* ───────────────────── Step 2 · Tax & CIS ───────────────────── */

export function ConceptATax({ ctx, prevMode = false }: { ctx: ScreenRenderContext; prevMode?: boolean }) {
  const { data, updateData, navigate, viewport } = ctx;
  const mobile = viewport === "mobile";

  if (prevMode) {
    return (
      <ConceptAOnboardingLayout
        viewport={viewport}
        stepIndex={1}
        data={data}
        stageMode="tax"
        prevMode
        onNavigate={navigate}
        onBack={() => navigate("onboarding-business-prev")}
        onNext={() => navigate("onboarding-payments-prev")}
        nextLabel="Continue to bank"
        onSkip={() => navigate("dashboard-ready")}
      >
        <Rise>
          <Display tone={T} mobile={mobile} className="mt-3">
            {"How do you\nhandle tax?"}
          </Display>
        </Rise>

        <Rise i={1} className="mt-7 space-y-7">
          <div>
            <Label tone={T}>Are you VAT registered?</Label>
            <div className="grid grid-cols-2 gap-3">
              <Tile
                tone={T}
                selected={data.vatRegistered === true}
                onClick={() => updateData("vatRegistered", true)}
                title="Yes, I charge VAT"
                sub="Quotes add VAT for you"
              />
              <Tile
                tone={T}
                selected={data.vatRegistered === false}
                onClick={() => updateData("vatRegistered", false)}
                title="No, not registered"
                sub="No VAT on quotes"
              />
            </div>

            <div className={`accordion ${data.vatRegistered ? "open" : ""}`}>
              <div>
                <div className="mt-4 grid grid-cols-12 gap-3">
                  <Field
                    tone={T}
                    className={mobile ? "col-span-12" : "col-span-7"}
                    label="VAT number"
                    mono
                    value={data.vatNumber}
                    onChange={(v) => updateData("vatNumber", v.toUpperCase())}
                    placeholder="GB 123 4567 89"
                  />
                  <div className={mobile ? "col-span-12" : "col-span-5"}>
                    <Label tone={T}>Rate</Label>
                    <Segmented
                      tone={T}
                      accent
                      mono
                      value={data.vatRate}
                      onChange={(v) => updateData("vatRate", v)}
                      options={(["0%", "5%", "20%"] as const).map((r) => ({ value: r, label: r }))}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div>
            <Label tone={T}>Do you hire subcontractors?</Label>
            <div className="grid grid-cols-2 gap-3">
              <Tile
                tone={T}
                selected={data.hiresSubbies === true}
                onClick={() => updateData("hiresSubbies", true)}
                title="Yes, CIS applies"
                sub="CIS tools + monthly reminders"
              />
              <Tile
                tone={T}
                selected={data.hiresSubbies === false}
                onClick={() => updateData("hiresSubbies", false)}
                title="No, just me"
                sub="Skip CIS for now"
              />
            </div>
          </div>
        </Rise>
      </ConceptAOnboardingLayout>
    );
  }

  const { vatPct, subtotal, vatAmt, total } = computeQuotePreview(data);
  const isDark = data.onboardingStyle === "3";
  const isWideSplit = !mobile && data.onboardingStyle === "4";
  const taxInputCls = isDark ? "h-[42px] rounded-[10px]" : "h-[42px] rounded-[10px] bg-[#faf7f0] focus:bg-[#fffdf8]";

  return (
    <RedesignedOnboardingShell
      viewport={viewport}
      stepIndex={1}
      data={data}
      onNavigate={navigate}
      onBack={() => navigate("onboarding-business")}
      onNext={() => navigate("onboarding-payments")}
      nextLabel="Continue to bank"
      onSkip={() => navigate("dashboard-ready")}
      title={"How do you\nhandle tax?"}
      mobileLiveStrip={
        <>
          <div className="min-w-0">
            <div className="text-[11px] text-[rgba(246,241,230,0.6)]">
              Quote total · {data.vatRegistered ? `VAT (${vatPct}%)` : "VAT (not registered)"}
            </div>
            <div className="display text-[19px] leading-tight text-[#fffdf8] tabular-nums">{formatGbp(total)}</div>
          </div>
          {data.hiresSubbies && <Stamp color="green">CIS on</Stamp>}
        </>
      }
      liveStrip={
        <LiveStripFrame headline={STAGE_COPY.tax.headline} lede={STAGE_COPY.tax.lede}>
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-6">
              <div>
                <div className="text-[11px] text-[rgba(246,241,230,0.55)]">Labour &amp; materials</div>
                <div className="money text-[15px] font-medium text-[#fffdf8] mt-0.5">{formatGbp(subtotal)}</div>
              </div>
              <span className="text-[rgba(246,241,230,0.3)]">+</span>
              <div>
                <div className="text-[11px] text-[rgba(246,241,230,0.55)]">
                  {data.vatRegistered ? `VAT (${vatPct}%)` : "VAT (not registered)"}
                </div>
                <div className="money text-[15px] font-medium text-[#fffdf8] mt-0.5">
                  {data.vatRegistered ? formatGbp(vatAmt) : "£0.00"}
                </div>
              </div>
              <span className="text-[rgba(246,241,230,0.3)]">=</span>
              <div>
                <div className="text-[11px] text-[#fb923c] font-semibold">Client total</div>
                <div className="display text-[22px] leading-none text-[#fffdf8] tabular-nums mt-0.5">
                  {formatGbp(total)}
                </div>
              </div>
            </div>
            {data.hiresSubbies && <Stamp color="green">CIS on</Stamp>}
          </div>
        </LiveStripFrame>
      }
    >
      <div className={cx("grid gap-5", isWideSplit ? "grid-cols-12" : "grid-cols-1 gap-3.5")}>
        {/* VAT Section */}
        <div className={isWideSplit ? "col-span-7" : ""}>
          <Label tone={T}>Are you VAT registered?</Label>
          <div className="grid grid-cols-2 gap-2.5">
            <Tile
              tone={T}
              selected={data.vatRegistered === true}
              onClick={() => updateData("vatRegistered", true)}
              title="Yes, I charge VAT"
              sub="Quotes add VAT for you"
            />
            <Tile
              tone={T}
              selected={data.vatRegistered === false}
              onClick={() => updateData("vatRegistered", false)}
              title="No, not registered"
              sub="No VAT on quotes"
            />
          </div>

          <div className={`accordion ${data.vatRegistered ? "open" : ""}`}>
            <div>
              <div className="mt-2.5 grid grid-cols-12 gap-2.5">
                <Field
                  tone={T}
                  className={mobile ? "col-span-12" : "col-span-7"}
                  label="VAT number"
                  mono
                  value={data.vatNumber}
                  onChange={(v) => updateData("vatNumber", v.toUpperCase())}
                  placeholder="GB 123 4567 89"
                  inputClassName={taxInputCls}
                />
                <div className={mobile ? "col-span-12" : "col-span-5"}>
                  <Label tone={T}>Rate</Label>
                  <Segmented
                    tone={T}
                    accent
                    mono
                    value={data.vatRate}
                    onChange={(v) => updateData("vatRate", v)}
                    options={(["0%", "5%", "20%"] as const).map((r) => ({ value: r, label: r }))}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Subcontractors Section */}
        <div
          className={
            isWideSplit
              ? "col-span-5 pl-5 border-l border-[rgba(28,25,23,0.08)]"
              : cx("pt-3 border-t", isDark ? "border-white/10" : "border-[rgba(28,25,23,0.08)]")
          }
        >
          <Label tone={T}>Do you hire subcontractors?</Label>
          <div className={cx("grid gap-2.5", isWideSplit ? "grid-cols-1" : "grid-cols-2")}>
            <Tile
              tone={T}
              selected={data.hiresSubbies === true}
              onClick={() => updateData("hiresSubbies", true)}
              title="Yes, CIS applies"
              sub="CIS tools + monthly reminders"
            />
            <Tile
              tone={T}
              selected={data.hiresSubbies === false}
              onClick={() => updateData("hiresSubbies", false)}
              title="No, just me"
              sub="Skip CIS for now"
            />
          </div>
        </div>
      </div>
    </RedesignedOnboardingShell>
  );
}

/* ───────────────────── Step 3 · Payments & Bank ───────────────────── */

export function ConceptAPayments({ ctx, prevMode = false }: { ctx: ScreenRenderContext; prevMode?: boolean }) {
  const { data, updateData, navigate, viewport } = ctx;
  const mobile = viewport === "mobile";
  const DEPOSITS: ("None" | "10%" | "25%" | "33%" | "50%")[] = ["None", "10%", "25%", "33%", "50%"];

  if (prevMode) {
    return (
      <ConceptAOnboardingLayout
        viewport={viewport}
        stepIndex={2}
        data={data}
        stageMode="payments"
        prevMode
        onNavigate={navigate}
        onBack={() => navigate("onboarding-tax-prev")}
        onNext={() => navigate("onboarding-terms-prev")}
        nextLabel="Continue to terms"
        onSkip={() => navigate("dashboard-ready")}
      >
        <Rise>
          <Display tone={T} mobile={mobile} className="mt-3">
            {"Where should\ndeposits land?"}
          </Display>
        </Rise>

        <Rise i={1} className="mt-7 space-y-5">
          <div>
            <Label tone={T}>Default deposit on quotes</Label>
            <Segmented
              tone={T}
              accent
              mono
              value={data.depositAmount}
              onChange={(v) => updateData("depositAmount", v)}
              options={DEPOSITS.map((d) => ({ value: d, label: d }))}
            />
          </div>

          <Field
            tone={T}
            label="Account holder name"
            value={data.accountName}
            onChange={(v) => updateData("accountName", v)}
            placeholder="D Harris Builders Ltd"
          />

          <div className="grid grid-cols-2 gap-3">
            <Field
              tone={T}
              label="Sort code"
              mono
              inputMode="numeric"
              value={data.sortCode}
              onChange={(v) => updateData("sortCode", formatSortCode(v))}
              placeholder="20-45-18"
            />
            <Field
              tone={T}
              label="Account number"
              mono
              inputMode="numeric"
              value={data.accountNumber}
              onChange={(v) => updateData("accountNumber", v.replace(/\D/g, "").slice(0, 8))}
              placeholder="48291034"
            />
          </div>
        </Rise>
      </ConceptAOnboardingLayout>
    );
  }

  const { depPct, depAmt } = computeQuotePreview(data);
  const isDark = data.onboardingStyle === "3";
  const isTwoRowBank = mobile || data.onboardingStyle === "1";
  const payInputCls = isDark ? "h-[42px] rounded-[10px]" : "h-[42px] rounded-[10px] bg-[#fffdf8] focus:bg-[#fffdf8]";

  return (
    <RedesignedOnboardingShell
      viewport={viewport}
      stepIndex={2}
      data={data}
      onNavigate={navigate}
      onBack={() => navigate("onboarding-tax")}
      onNext={() => navigate("onboarding-terms")}
      nextLabel="Continue to terms"
      onSkip={() => navigate("dashboard-ready")}
      title={"Where should\ndeposits land?"}
      mobileLiveStrip={
        <>
          <div className="min-w-0">
            <div className="text-[11px] text-[rgba(246,241,230,0.6)]">
              {depPct > 0 ? "Paid to book the job" : "No upfront deposit"}
            </div>
            <div className="display text-[19px] leading-tight text-[#fffdf8] tabular-nums">
              {depPct > 0 ? formatGbp(depAmt) : "£0.00"}
            </div>
          </div>
          <div className="text-right">
            {depPct > 0 && <Stamp color="orange">{depPct}%</Stamp>}
            <div className="money text-[10.5px] text-[rgba(246,241,230,0.65)] mt-0.5">
              {data.sortCode || "20-45-18"}
            </div>
          </div>
        </>
      }
      liveStrip={
        <LiveStripFrame headline={STAGE_COPY.payments.headline} lede={STAGE_COPY.payments.lede}>
          <div className="flex items-center gap-6">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[11px] text-[rgba(246,241,230,0.58)]">Deposit</span>
                {depPct > 0 && <Stamp color="orange">{depPct}%</Stamp>}
              </div>
              <div className="display text-[24px] leading-none text-[#fffdf8] tabular-nums mt-1">
                {depPct > 0 ? formatGbp(depAmt) : "£0.00"}
              </div>
              <div className="text-[11px] text-[rgba(246,241,230,0.58)] mt-0.5">
                {depPct > 0 ? "Paid to book the job" : "No upfront deposit"}
              </div>
            </div>
            <div className="pl-6 border-l border-white/12 flex items-center gap-5">
              <div>
                <div className="text-[11px] text-[rgba(246,241,230,0.55)]">Sort code</div>
                <div className="money text-[15px] font-medium text-[#fffdf8] mt-0.5">{data.sortCode || "20-45-18"}</div>
              </div>
              <div>
                <div className="text-[11px] text-[rgba(246,241,230,0.55)]">Account no.</div>
                <div className="money text-[15px] font-medium text-[#fffdf8] mt-0.5">
                  {data.accountNumber || "48291034"}
                </div>
              </div>
            </div>
          </div>
        </LiveStripFrame>
      }
    >
      <div className="space-y-4">
        <div>
          <Label tone={T}>Default deposit on quotes</Label>
          <Segmented
            tone={T}
            accent
            mono
            value={data.depositAmount}
            onChange={(v) => updateData("depositAmount", v)}
            options={DEPOSITS.map((d) => ({ value: d, label: d }))}
          />
        </div>

        {/* UK Bank Payout Strip */}
        <div
          className={cx(
            "rounded-[14px] border p-4",
            isDark ? "bg-[#141210] border-white/10" : "bg-[#faf6ec] border-[rgba(28,25,23,0.09)]",
          )}
        >
          <div className={cx("grid gap-3", isTwoRowBank ? "grid-cols-2" : "grid-cols-12")}>
            <Field
              tone={T}
              className={isTwoRowBank ? "col-span-2" : "col-span-6"}
              label="Account holder name"
              value={data.accountName}
              onChange={(v) => updateData("accountName", v)}
              placeholder="D Harris Builders Ltd"
              inputClassName={payInputCls}
            />
            <Field
              tone={T}
              className={isTwoRowBank ? "col-span-1" : "col-span-3"}
              label="Sort code"
              mono
              inputMode="numeric"
              value={data.sortCode}
              onChange={(v) => updateData("sortCode", formatSortCode(v))}
              placeholder="20-45-18"
              inputClassName={payInputCls}
            />
            <Field
              tone={T}
              className={isTwoRowBank ? "col-span-1" : "col-span-3"}
              label="Account number"
              mono
              inputMode="numeric"
              value={data.accountNumber}
              onChange={(v) => updateData("accountNumber", v.replace(/\D/g, "").slice(0, 8))}
              placeholder="48291034"
              inputClassName={payInputCls}
            />
          </div>
        </div>
      </div>
    </RedesignedOnboardingShell>
  );
}

/* ───────────────────── Step 4 · Terms & Conditions ───────────────────── */

export function ConceptATerms({ ctx, prevMode = false }: { ctx: ScreenRenderContext; prevMode?: boolean }) {
  const { data, updateData, navigate, viewport } = ctx;
  const mobile = viewport === "mobile";
  const [pasteMode, setPasteMode] = useState(false);

  if (prevMode) {
    return (
      <ConceptAOnboardingLayout
        viewport={viewport}
        stepIndex={3}
        data={data}
        stageMode="terms"
        prevMode
        onNavigate={navigate}
        onBack={() => navigate("onboarding-payments-prev")}
        onNext={() => navigate("first-quote-prev")}
        nextLabel="Finish activation"
        onSkip={() => navigate("dashboard-ready")}
      >
        <Rise>
          <Display tone={T} mobile={mobile} className="mt-3">
            {"Add your terms\n& conditions"}
          </Display>
          <Lede tone={T} className="mt-3">
            Customers accept these before they can sign. Optional, so add them now or later.
          </Lede>
        </Rise>

        <Rise i={1} className="mt-7 space-y-4">
          <div key={data.termsFilename ? "attached" : pasteMode ? "paste" : "pick"} className="proto-swap">
            {data.termsFilename ? (
              <div className="p-4 rounded-[14px] border border-[#15803d]/30 bg-[#eef9f1] flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="h-9 w-9 rounded-[9px] bg-[#dcf5e3] text-[#15803d] flex items-center justify-center shrink-0">
                    <FileText size={18} />
                  </span>
                  <div className="min-w-0">
                    <div className="text-[14.5px] font-semibold truncate">{data.termsFilename}</div>
                    <div className="text-[12px] font-semibold text-[#15803d]">Attached and sealed</div>
                  </div>
                </div>
                <TextLink tone={T} strong hotspot={false} onClick={() => updateData("termsFilename", "")}>
                  Replace
                </TextLink>
              </div>
            ) : !pasteMode ? (
              <div className="grid grid-cols-2 gap-3">
                <Tile
                  tone={T}
                  hotspot
                  icon={<Upload size={18} />}
                  title="Upload a PDF"
                  sub="Up to 5 MB"
                  onClick={() => updateData("termsFilename", "D_Harris_Terms_2026.pdf")}
                />
                <Tile
                  tone={T}
                  hotspot
                  icon={<FileText size={18} />}
                  title="Paste wording"
                  sub="We make the PDF"
                  onClick={() => setPasteMode(true)}
                />
              </div>
            ) : (
              <div className="space-y-3">
                <textarea
                  value={data.termsPasted}
                  onChange={(e) => updateData("termsPasted", e.target.value)}
                  placeholder="Paste your standard T&Cs here…"
                  className="inp inp-paper h-36"
                />
                <div className="flex items-center justify-between">
                  <TextLink tone={T} hotspot={false} onClick={() => setPasteMode(false)}>
                    Cancel
                  </TextLink>
                  <Btn
                    tone={T}
                    variant="ink"
                    size="md"
                    onClick={() => {
                      updateData("termsFilename", "Terms_and_Conditions.pdf");
                      setPasteMode(false);
                    }}
                  >
                    Save as PDF
                  </Btn>
                </div>
              </div>
            )}
          </div>

          <TextLink tone={T} onClick={() => navigate("first-quote-prev")}>
            I&apos;ll add terms later →
          </TextLink>
        </Rise>
      </ConceptAOnboardingLayout>
    );
  }

  const attached = Boolean(data.termsFilename);

  return (
    <RedesignedOnboardingShell
      viewport={viewport}
      stepIndex={3}
      data={data}
      onNavigate={navigate}
      onBack={() => navigate("onboarding-payments")}
      onNext={() => navigate("first-quote")}
      nextLabel="Finish activation"
      onSkip={() => navigate("dashboard-ready")}
      title={"Add your terms\n& conditions"}
      lede="Customers accept these before they can sign. Optional, so add them now or later."
      mobileLiveStrip={
        <>
          <div className="flex items-center gap-2.5 min-w-0">
            <FileCheck2 size={18} className={attached ? "text-[#4ade80] shrink-0" : "text-[#fb923c] shrink-0"} />
            <div className="min-w-0">
              <div className="text-[12.5px] font-semibold text-[#fffdf8] truncate">
                {data.termsFilename || "Terms & Conditions PDF"}
              </div>
              <div className="text-[11px] text-[rgba(246,241,230,0.62)] truncate">
                {attached ? "Locked when customer signs" : "Optional, attach any time"}
              </div>
            </div>
          </div>
          {attached && <Stamp color="green">Attached</Stamp>}
        </>
      }
      liveStrip={
        <LiveStripFrame headline={STAGE_COPY.terms.headline} lede={STAGE_COPY.terms.lede}>
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3.5 min-w-0">
              <div
                className={cx(
                  "h-11 w-11 rounded-[12px] flex items-center justify-center shrink-0",
                  attached ? "bg-[#15803d]/25 text-[#4ade80]" : "bg-[#ea580c]/25 text-[#fb923c]",
                )}
              >
                <FileCheck2 size={22} />
              </div>
              <div className="min-w-0">
                <div className="text-[11px] text-[rgba(246,241,230,0.55)]">Terms</div>
                <div className="text-[15.5px] font-semibold text-[#fffdf8] truncate">
                  {data.termsFilename || "Terms & Conditions PDF"}
                </div>
                <div className="text-[12px] text-[rgba(246,241,230,0.64)]">
                  {attached ? "Locked when customer signs" : "Optional, attach any time"}
                </div>
              </div>
            </div>
            {attached && <Stamp color="green">Attached</Stamp>}
          </div>
        </LiveStripFrame>
      }
    >
      <div className="space-y-4">
        <div key={data.termsFilename ? "attached" : pasteMode ? "paste" : "pick"} className="proto-swap">
          {data.termsFilename ? (
            <div
              className={cx(
                "p-4 rounded-[14px] border flex items-center justify-between gap-3",
                data.onboardingStyle === "3"
                  ? "border-[#22c55e]/30 bg-[#112418] text-[#fffdf8]"
                  : "border-[#15803d]/30 bg-[#eef9f1]",
              )}
            >
              <div className="flex items-center gap-3 min-w-0">
                <span
                  className={cx(
                    "h-10 w-10 rounded-[10px] flex items-center justify-center shrink-0",
                    data.onboardingStyle === "3"
                      ? "bg-[#22c55e]/20 text-[#4ade80]"
                      : "bg-[#dcf5e3] text-[#15803d]",
                  )}
                >
                  <FileText size={19} />
                </span>
                <div className="min-w-0">
                  <div className="text-[14.5px] font-semibold truncate">{data.termsFilename}</div>
                  <div
                    className={cx(
                      "text-[12px] font-semibold",
                      data.onboardingStyle === "3" ? "text-[#4ade80]" : "text-[#15803d]",
                    )}
                  >
                    Attached and sealed
                  </div>
                </div>
              </div>
              <TextLink tone={T} strong hotspot={false} onClick={() => updateData("termsFilename", "")}>
                Replace
              </TextLink>
            </div>
          ) : !pasteMode ? (
            <div className="grid grid-cols-2 gap-3.5">
              <Tile
                tone={T}
                hotspot
                icon={<Upload size={18} />}
                title="Upload a PDF"
                sub="Up to 5 MB"
                className="!p-4 border-dashed"
                onClick={() => updateData("termsFilename", "D_Harris_Terms_2026.pdf")}
              />
              <Tile
                tone={T}
                hotspot
                icon={<FileText size={18} />}
                title="Paste wording"
                sub="We make the PDF"
                className="!p-4 border-dashed"
                onClick={() => setPasteMode(true)}
              />
            </div>
          ) : (
            <div className="space-y-3">
              <textarea
                value={data.termsPasted}
                onChange={(e) => updateData("termsPasted", e.target.value)}
                placeholder="Paste your standard T&Cs here…"
                className={cx(
                  "inp inp-paper h-32 rounded-[10px]",
                  data.onboardingStyle !== "3" && "bg-[#faf7f0] focus:bg-[#fffdf8]",
                )}
              />
              <div className="flex items-center justify-between">
                <TextLink tone={T} hotspot={false} onClick={() => setPasteMode(false)}>
                  Cancel
                </TextLink>
                <Btn
                  tone={T}
                  variant="ink"
                  size="md"
                  onClick={() => {
                    updateData("termsFilename", "Terms_and_Conditions.pdf");
                    setPasteMode(false);
                  }}
                >
                  Save as PDF
                </Btn>
              </div>
            </div>
          )}
        </div>

        <TextLink tone={T} onClick={() => navigate("first-quote")}>
          I&apos;ll add terms later →
        </TextLink>
      </div>
    </RedesignedOnboardingShell>
  );
}

/* ───────────────────── Step 5 · First Quote Quick Demo ───────────────────── */

export function ConceptAFirstQuote({ ctx, prevMode = false }: { ctx: ScreenRenderContext; prevMode?: boolean }) {
  const { data, updateData, navigate, viewport } = ctx;
  const mobile = viewport === "mobile";
  const [signed, setSigned] = useState(false);

  if (prevMode) {
    return (
      <ConceptAAuthLayout
        viewport={viewport}
        data={data}
        stageMode="demo"
        action={{ label: "Skip", onClick: () => navigate("dashboard-ready") }}
      >
        {data.demoSentChannel ? (
          <Rise>
            <Badge tone={T} kind="success" size={76}>
              <Check size={38} strokeWidth={3.5} />
            </Badge>
            <Display tone={T} mobile={mobile} className="mt-6">
              {"Demo quote\nsent."}
            </Display>
            <Lede tone={T} className="mt-3">
              Check{" "}
              <strong className="text-[#1c1917]">
                {data.demoSentChannel === "sms" ? data.businessPhone || "07700 904821" : data.businessEmail}
              </strong>{" "}
              and tap the link to sign it.
            </Lede>
            <Btn
              tone={T}
              variant="primary"
              full
              iconRight={<ArrowRight size={18} />}
              className="mt-7"
              onClick={() => navigate("dashboard-ready")}
            >
              Open dashboard
            </Btn>
          </Rise>
        ) : (
          <>
            <Rise>
              <Eyebrow tone={T}>✓ Account activated</Eyebrow>
              <Display tone={T} mobile={mobile} className="mt-3">
                {"Send yourself\na live quote."}
              </Display>
              <Lede tone={T} className="mt-3">
                Get a real demo on your phone. Or try <strong className="text-[#1c1917]">Tap to sign</strong> on the
                sheet {mobile ? "below" : "on the left"}.
              </Lede>
            </Rise>
            <Rise i={1} className="mt-7 space-y-3">
              <Btn
                tone={T}
                variant="primary"
                full
                icon={<MessageSquare size={18} />}
                onClick={() => updateData("demoSentChannel", "sms")}
              >
                Text demo to my phone
              </Btn>
              <Btn
                tone={T}
                variant="ghost"
                size="md"
                full
                icon={<Mail size={16} />}
                onClick={() => updateData("demoSentChannel", "email")}
              >
                Email it instead
              </Btn>
            </Rise>
          </>
        )}
      </ConceptAAuthLayout>
    );
  }

  const { tradingName, total, depPct, depAmt } = computeQuotePreview(data);
  const slug = toSlug(tradingName);
  const isDark = data.onboardingStyle === "3";
  const sentTarget = data.demoSentChannel === "sms" ? data.businessPhone || "07700 904821" : data.businessEmail;

  const ticketStubContent = (
    <div className="flex flex-col justify-between h-full">
      <div>
        <div className="flex items-center justify-between gap-2 pb-3 border-b border-white/12">
          <span className="text-[12.5px] font-semibold text-[#fffdf8] truncate">{tradingName.slice(0, 26)}</span>
          {signed ? (
            <Stamp color="green">Signed</Stamp>
          ) : (
            <span className="money text-[10.5px] px-2 py-0.5 rounded bg-white/10 text-[rgba(246,241,230,0.82)] shrink-0">
              {`/q/${slug}`.slice(0, 20)}
            </span>
          )}
        </div>

        <div className="mt-4">
          <div className="display text-[23px] leading-[1.08] text-[#fffdf8] whitespace-pre-line">
            {STAGE_COPY.demo.headline}
          </div>
          <p className="mt-1.5 text-[12.5px] leading-relaxed text-[rgba(246,241,230,0.68)]">{STAGE_COPY.demo.lede}</p>
        </div>

        <div className="mt-4 p-3.5 rounded-[12px] bg-white/8 border border-white/10 flex items-end justify-between gap-3">
          <span className="display text-[30px] leading-none tabular-nums text-[#fffdf8]">{formatGbp(total)}</span>
          <span className="money text-[12px] text-[#fdba74]">
            {depPct > 0 ? `${formatGbp(depAmt)} deposit` : "No deposit"}
          </span>
        </div>
      </div>

      <Btn
        tone={T}
        variant={signed ? "ghost" : "primary"}
        size="md"
        full
        onClick={() => setSigned((v) => !v)}
        icon={signed ? <Check size={16} strokeWidth={3} /> : undefined}
        className={cx(
          "mt-4 !h-[44px] !rounded-[11px]",
          signed
            ? "!bg-[#15803d] !border-transparent !text-white"
            : "shadow-[0_10px_24px_-8px_rgba(234,88,12,0.8)]",
        )}
      >
        {signed ? "Signed" : "Tap to sign"}
      </Btn>
    </div>
  );

  return (
    <RedesignedFirstQuoteShell
      viewport={viewport}
      data={data}
      headerBadge="✓ Account activated"
      onSkip={() => navigate("dashboard-ready")}
      onNavigate={navigate}
      leftTicketStub={ticketStubContent}
      mobileHeroTitle={
        <span key={data.demoSentChannel ? "sent-mtitle" : "pick-mtitle"} className="proto-swap block">
          {data.demoSentChannel ? "Demo quote\nsent." : "Send yourself\na live quote."}
        </span>
      }
      mobileHeroLede={
        <span key={data.demoSentChannel ? "sent-mlede" : "pick-mlede"} className="proto-swap block">
          {data.demoSentChannel ? (
            <>
              Check <strong className={isDark ? "text-[#fffdf8]" : "text-[#1c1917]"}>{sentTarget}</strong> and tap the link to sign it.
            </>
          ) : (
            <>
              Get a real demo on your phone. Or try{" "}
              <strong className={isDark ? "text-[#fffdf8]" : "text-[#1c1917]"}>Tap to sign</strong> on the sheet below.
            </>
          )}
        </span>
      }
    >
      {mobile ? (
        <div key={data.demoSentChannel ? "sent-mob" : "pick-mob"} className="proto-swap">
          {data.demoSentChannel ? (
            <Btn
              tone={T}
              variant="primary"
              full
              iconRight={<ArrowRight size={18} />}
              className="!h-[48px] !rounded-[11px] shadow-[0_10px_22px_-10px_rgba(234,88,12,0.7)]"
              onClick={() => navigate("dashboard-ready")}
            >
              Open dashboard
            </Btn>
          ) : (
            <div className="space-y-2.5">
              <Btn
                tone={T}
                variant="primary"
                full
                icon={<MessageSquare size={18} />}
                className="!h-[48px] !rounded-[11px] shadow-[0_10px_22px_-10px_rgba(234,88,12,0.7)]"
                onClick={() => updateData("demoSentChannel", "sms")}
              >
                Text demo to my phone
              </Btn>
              <Btn
                tone={T}
                variant="ghost"
                size="md"
                full
                icon={<Mail size={16} />}
                className="!h-[44px] !rounded-[11px]"
                onClick={() => updateData("demoSentChannel", "email")}
              >
                Email it instead
              </Btn>
            </div>
          )}
        </div>
      ) : (
        <div key={data.demoSentChannel ? "sent-desk" : "pick-desk"} className="proto-swap">
          {data.demoSentChannel ? (
            <>
              <Badge tone={T} kind="success" size={72}>
                <Check size={34} strokeWidth={3.2} />
              </Badge>
              <Display
                tone={T}
                className={cx("mt-5 !text-[32px] !leading-[1.06] tracking-[-0.025em]", isDark && "!text-[#fffdf8]")}
              >
                {"Demo quote\nsent."}
              </Display>
              <Lede tone={T} className={cx("mt-2.5 !text-[14px]", isDark && "!text-[rgba(246,241,230,0.68)]")}>
                Check <strong className={isDark ? "text-[#fffdf8]" : "text-[#1c1917]"}>{sentTarget}</strong> and tap the link to sign it.
              </Lede>
              <Btn
                tone={T}
                variant="primary"
                full
                iconRight={<ArrowRight size={18} />}
                className="mt-6 !h-[48px] !rounded-[11px] shadow-[0_12px_26px_-10px_rgba(234,88,12,0.72)]"
                onClick={() => navigate("dashboard-ready")}
              >
                Open dashboard
              </Btn>
            </>
          ) : (
            <>
              <Display
                tone={T}
                className={cx("!text-[32px] !leading-[1.06] tracking-[-0.025em]", isDark && "!text-[#fffdf8]")}
              >
                {"Send yourself\na live quote."}
              </Display>
              <Lede tone={T} className={cx("mt-2.5 !text-[14px]", isDark && "!text-[rgba(246,241,230,0.68)]")}>
                Get a real demo on your phone. Or try{" "}
                <strong className={isDark ? "text-[#fffdf8]" : "text-[#1c1917]"}>Tap to sign</strong> on the sheet on the
                left.
              </Lede>

              <div
                className={cx(
                  "mt-6 rounded-[18px] border p-4 space-y-3",
                  isDark
                    ? "bg-[#161412] border-white/10"
                    : "bg-[#f6f1e6] border-[rgba(28,25,23,0.08)] shadow-[inset_0_1px_0_rgba(255,255,255,0.68)]",
                )}
              >
                <Btn
                  tone={T}
                  variant="primary"
                  full
                  icon={<MessageSquare size={18} />}
                  className="!h-[48px] !rounded-[11px] shadow-[0_12px_26px_-10px_rgba(234,88,12,0.72)]"
                  onClick={() => updateData("demoSentChannel", "sms")}
                >
                  Text demo to my phone
                </Btn>
                <Btn
                  tone={T}
                  variant="ghost"
                  size="md"
                  full
                  icon={<Mail size={16} />}
                  className={cx("!h-[44px] !rounded-[11px]", !isDark && "!bg-[#fffdf8]")}
                  onClick={() => updateData("demoSentChannel", "email")}
                >
                  Email it instead
                </Btn>
              </div>
            </>
          )}
        </div>
      )}
    </RedesignedFirstQuoteShell>
  );
}

/* ───────────────────── End State · Dashboard Ready ───────────────────── */

export function ConceptADashboardReady({ ctx }: { ctx: ScreenRenderContext }) {
  const { data, navigate, viewport } = ctx;
  const mobile = viewport === "mobile";
  return (
    <ConceptAAuthLayout viewport={viewport} data={data} stageMode="settlement">
      <Rise>
        <Badge tone={T} kind="success" size={76}>
          <Check size={38} strokeWidth={3.5} />
        </Badge>
        <Display tone={T} mobile={mobile} className="mt-6">
          {`You're in,\n${data.firstName || "Dave"}.`}
        </Display>
        <Lede tone={T} className="mt-3">
          {data.tradingName || "Your business"} is live on TradePact. Time to send your first quote.
        </Lede>
      </Rise>
      <Rise i={1} className="mt-7 grid grid-cols-2 gap-3">
        <Btn tone={T} variant="ghost" size="md" onClick={() => navigate("login")}>
          Sign in
        </Btn>
        <Btn tone={T} variant="primary" size="md" onClick={() => navigate("signup")}>
          Replay flow
        </Btn>
      </Rise>
    </ConceptAAuthLayout>
  );
}
