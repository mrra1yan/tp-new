import React, { useState } from "react";
import {
  ArrowRight,
  Bath,
  Check,
  FileText,
  Flame,
  Hammer,
  HardHat,
  Home,
  Mail,
  MapPin,
  MessageSquare,
  Upload,
  Zap,
} from "lucide-react";
import type { ScreenRenderContext } from "../../context/FlowContext";
import { ConceptBAuthLayout, ConceptBOnboardingLayout } from "./ConceptBShell";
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
  TextLink,
  Tile,
  cx,
} from "../../components/ui";

const T = "night" as const;

function formatSortCode(raw: string): string {
  const digits = raw.replace(/\D/g, "").slice(0, 6);
  return [digits.slice(0, 2), digits.slice(2, 4), digits.slice(4, 6)].filter(Boolean).join("-");
}

const FEATURED_TRADES = [
  { name: "General Builder", icon: HardHat },
  { name: "Electrician", icon: Zap },
  { name: "Plumbing & Heating", icon: Flame },
  { name: "Kitchens & Bathrooms", icon: Bath },
  { name: "Extensions & Loft Conversions", icon: Home },
  { name: "Carpentry & Joinery", icon: Hammer },
] as const;

function Question({
  mobile,
  eyebrow,
  children,
  lede,
}: {
  mobile: boolean;
  eyebrow: string;
  children: React.ReactNode;
  lede?: string;
}) {
  return (
    <Rise>
      <Display tone={T} mobile={mobile} size="lg" className="mt-3">
        {children}
      </Display>
      {lede && (
        <Lede tone={T} className="mt-3 max-w-[520px]">
          {lede}
        </Lede>
      )}
    </Rise>
  );
}

const gbp = (n: number) => `£${n.toLocaleString("en-GB")}`;

function totals(data: ScreenRenderContext["data"]) {
  const parsedVat = parseInt(data.vatRate, 10);
  const vatPct = data.vatRegistered ? (Number.isNaN(parsedVat) ? 20 : parsedVat) : 0;
  const subtotal = 3200;
  const vatAmt = Math.round(subtotal * (vatPct / 100));
  return { vatPct, subtotal, vatAmt, total: subtotal + vatAmt };
}

export function ConceptBBusiness({ ctx, prevMode = false }: { ctx: ScreenRenderContext; prevMode?: boolean }) {
  const { data, updateData, navigate, viewport } = ctx;
  const mobile = viewport === "mobile";
  const [editAddr, setEditAddr] = useState(!data.address);
  const isFeatured = FEATURED_TRADES.some((t) => t.name === data.primaryTrade);

  return (
    <ConceptBOnboardingLayout
      viewport={viewport}
      stepIndex={0}
      data={data}
      onNavigate={navigate}
      onNext={() => navigate(prevMode ? "onboarding-tax-prev" : "onboarding-tax")}
      nextLabel="Continue"
      onSkip={() => navigate("dashboard-ready")}
    >
      <Question
        mobile={mobile}
        eyebrow="Your business"
        lede="This is the name and trade customers see on every quote."
      >
        {"Who are we\nquoting as?"}
      </Question>

      <Rise i={1} className="mt-8 space-y-7">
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
            options={BUSINESS_TYPES.map((t) => ({ value: t, label: t === "Limited company" ? "Ltd" : t }))}
          />
        </div>

        <div>
          <Label tone={T}>What's your main trade?</Label>
          <div className={cx("grid gap-3", mobile ? "grid-cols-2" : "grid-cols-3")}>
            {FEATURED_TRADES.map(({ name, icon: Icon }) => (
              <Tile
                key={name}
                tone={T}
                selected={data.primaryTrade === name}
                onClick={() => updateData("primaryTrade", name)}
                icon={<Icon size={19} />}
                title={<span className="text-[14px]">{name}</span>}
              />
            ))}
          </div>
          <div className="mt-3">
            <CustomSelect
              variant="dark"
              searchable
              searchPlaceholder="Search all UK trades…"
              placeholder="More trades…"
              value={isFeatured ? "" : data.primaryTrade}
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
                className="inp inp-night mt-3"
              />
            )}
          </div>
        </div>

        <div>
          <Label tone={T}>Registered address</Label>
          {!editAddr && data.address ? (
            <div className="h-11 px-3.5 rounded-[10px] border border-[#ea580c] bg-[rgba(234,88,12,0.12)] flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <MapPin size={17} className="text-[#c2410c] shrink-0" />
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
                variant="dark"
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
                  className="inp inp-night col-span-12"
                />
                <input
                  value={data.city}
                  onChange={(e) => updateData("city", e.target.value)}
                  placeholder="City"
                  className="inp inp-night col-span-6"
                />
                <input
                  value={data.postcode}
                  onChange={(e) => updateData("postcode", e.target.value.toUpperCase())}
                  placeholder="Postcode"
                  className="inp inp-night col-span-6 money"
                />
              </div>
            </div>
          )}
        </div>
      </Rise>
    </ConceptBOnboardingLayout>
  );
}

export function ConceptBTax({ ctx, prevMode = false }: { ctx: ScreenRenderContext; prevMode?: boolean }) {
  const { data, updateData, navigate, viewport } = ctx;
  const mobile = viewport === "mobile";
  const { vatPct, subtotal, vatAmt, total } = totals(data);

  return (
    <ConceptBOnboardingLayout
      viewport={viewport}
      stepIndex={1}
      data={data}
      onNavigate={navigate}
      onBack={() => navigate(prevMode ? "onboarding-business-prev" : "onboarding-business")}
      onNext={() => navigate(prevMode ? "onboarding-payments-prev" : "onboarding-payments")}
      onSkip={() => navigate("dashboard-ready")}
    >
      <Question
        mobile={mobile}
        eyebrow="HMRC & VAT"
        lede="Tell us how you're set up and every quote works out the tax for you."
      >
        {"Do you charge\nVAT?"}
      </Question>

      <Rise i={1} className="mt-8 space-y-7">
        <div className="grid grid-cols-2 gap-3">
          <Tile
            tone={T}
            selected={data.vatRegistered === true}
            onClick={() => updateData("vatRegistered", true)}
            title={<span className="display text-[20px]">Yes</span>}
            sub="I'm VAT registered"
            className="!p-4"
          />
          <Tile
            tone={T}
            selected={data.vatRegistered === false}
            onClick={() => updateData("vatRegistered", false)}
            title={<span className="display text-[20px]">No</span>}
            sub="Not registered"
            className="!p-4"
          />
        </div>

        <div className={`accordion ${data.vatRegistered ? "open" : ""}`}>
          <div>
            <div className="grid grid-cols-12 gap-3">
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

        {/* Live quote maths */}
        <div className="rounded-[14px] border border-[rgba(28,25,23,0.1)] bg-[rgba(28,25,23,0.04)] p-4">
          <div className="text-[12px] text-[rgba(28,25,23,0.45)]">
            Sample quote · live maths
          </div>
          <div className="mt-4 flex items-center gap-3 flex-wrap money text-[16px]">
            <span>{gbp(subtotal)}</span>
            <span className="text-[rgba(28,25,23,0.35)]">+</span>
            <span className={data.vatRegistered ? "text-[#c2410c]" : "text-[rgba(28,25,23,0.35)]"}>
              {gbp(vatAmt)} <span className="text-[12px]">VAT {vatPct}%</span>
            </span>
            <span className="text-[rgba(28,25,23,0.35)]">=</span>
          </div>
          <div className="display text-[34px] mt-1">{gbp(total)}</div>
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
    </ConceptBOnboardingLayout>
  );
}

export function ConceptBPayments({ ctx, prevMode = false }: { ctx: ScreenRenderContext; prevMode?: boolean }) {
  const { data, updateData, navigate, viewport } = ctx;
  const mobile = viewport === "mobile";
  const { total } = totals(data);
  const DEPOSITS: ("None" | "10%" | "25%" | "33%" | "50%")[] = ["None", "10%", "25%", "33%", "50%"];
  const depPct = data.depositAmount === "None" ? 0 : parseInt(data.depositAmount, 10) || 0;
  const depAmt = Math.round(total * (depPct / 100));

  return (
    <ConceptBOnboardingLayout
      viewport={viewport}
      stepIndex={2}
      data={data}
      onNavigate={navigate}
      onBack={() => navigate(prevMode ? "onboarding-tax-prev" : "onboarding-tax")}
      onNext={() => navigate(prevMode ? "onboarding-terms-prev" : "onboarding-terms")}
      onSkip={() => navigate("dashboard-ready")}
    >
      <Question
        mobile={mobile}
        eyebrow="Get paid"
        lede="Customers pay straight into your bank by Faster Payments, with no platform fee."
      >
        {"How much up\nfront?"}
      </Question>

      <Rise i={1} className="mt-8 space-y-7">
        <div className={cx("grid gap-3", mobile ? "grid-cols-3" : "grid-cols-5")}>
          {DEPOSITS.map((d) => {
            const pct = d === "None" ? 0 : parseInt(d, 10);
            return (
              <Tile
                key={d}
                tone={T}
                selected={data.depositAmount === d}
                onClick={() => updateData("depositAmount", d)}
                align="center"
                className="!px-2 !py-4"
                title={<span className="display text-[19px]">{d === "None" ? "None" : d}</span>}
                sub={<span className="text-[12.5px]">{pct ? gbp(Math.round(total * (pct / 100))) : "£0"}</span>}
              />
            );
          })}
        </div>

        {/* Deposit vs balance bar */}
        <div className="rounded-[14px] border border-[rgba(28,25,23,0.1)] bg-[rgba(28,25,23,0.04)] p-4">
          <div className="flex items-center justify-between money text-[12px]">
            <span className="text-[#c2410c]">
              Deposit {depPct}% · {gbp(depAmt)}
            </span>
            <span className="text-[rgba(28,25,23,0.6)]">Balance · {gbp(total - depAmt)}</span>
          </div>
          <div className="mt-3 h-4 rounded-full bg-[rgba(28,25,23,0.1)] p-[3px] flex gap-1">
            <div
              className="h-full rounded-full bg-[#ea580c] transition-all duration-500"
              style={{ width: `${Math.max(depPct, 2)}%` }}
            />
            <div className="h-full flex-1 rounded-full bg-[#f6f1e6]/85" />
          </div>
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
    </ConceptBOnboardingLayout>
  );
}

export function ConceptBTerms({ ctx, prevMode = false }: { ctx: ScreenRenderContext; prevMode?: boolean }) {
  const { data, updateData, navigate, viewport } = ctx;
  const mobile = viewport === "mobile";
  const [pasteMode, setPasteMode] = useState(false);

  return (
    <ConceptBOnboardingLayout
      viewport={viewport}
      stepIndex={3}
      data={data}
      onNavigate={navigate}
      onBack={() => navigate(prevMode ? "onboarding-payments-prev" : "onboarding-payments")}
      onNext={() => navigate(prevMode ? "first-quote-prev" : "first-quote")}
      nextLabel="Finish setup"
      onSkip={() => navigate("dashboard-ready")}
    >
      <Question
        mobile={mobile}
        eyebrow="Protect the job"
        lede="Customers accept these before they can sign, and the PDF is sealed to the quote. Optional."
      >
        {"Got terms &\nconditions?"}
      </Question>

      <Rise i={1} className="mt-8 space-y-5">
        {data.termsFilename ? (
          <div className="rounded-[14px] border border-[#30d158]/50 bg-[rgba(48,209,88,0.1)] p-4 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3.5 min-w-0">
              <span className="h-9 w-9 rounded-[9px] bg-[#30d158] text-[#1c1917] flex items-center justify-center shrink-0">
                <FileText size={22} />
              </span>
              <div className="min-w-0">
                <div className="text-[15.5px] font-semibold truncate">{data.termsFilename}</div>
                <div className="text-[12.5px] font-semibold text-[#15803d]">Attached and sealed</div>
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
              icon={<Upload size={20} />}
              title="Upload a PDF"
              sub="Up to 5 MB"
              className="!p-4"
              onClick={() => updateData("termsFilename", "D_Harris_Terms_2026.pdf")}
            />
            <Tile
              tone={T}
              hotspot
              icon={<FileText size={20} />}
              title="Paste wording"
              sub="We build the PDF"
              className="!p-4"
              onClick={() => setPasteMode(true)}
            />
          </div>
        ) : (
          <div className="space-y-3">
            <textarea
              value={data.termsPasted}
              onChange={(e) => updateData("termsPasted", e.target.value)}
              placeholder="Paste your standard T&Cs here…"
              className="inp inp-night h-40"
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

        <TextLink tone={T} onClick={() => navigate(prevMode ? "first-quote-prev" : "first-quote")}>
          I&apos;ll add terms later →
        </TextLink>
      </Rise>
    </ConceptBOnboardingLayout>
  );
}

export function ConceptBFirstQuote({ ctx, prevMode = false }: { ctx: ScreenRenderContext; prevMode?: boolean }) {
  const { data, updateData, navigate, viewport } = ctx;
  const mobile = viewport === "mobile";
  const [signed, setSigned] = useState(false);
  const { total } = totals(data);
  const depPct = data.depositAmount === "None" ? 0 : parseInt(data.depositAmount, 10) || 0;
  const depAmt = Math.round(total * (depPct / 100));

  return (
    <ConceptBOnboardingLayout
      viewport={viewport}
      stepIndex={4}
      data={data}
      onNavigate={navigate}
      onBack={() => navigate(prevMode ? "onboarding-terms-prev" : "onboarding-terms")}
      onNext={() => navigate("dashboard-ready")}
      nextLabel="Open dashboard"
      onSkip={() => navigate("dashboard-ready")}
    >
      <Question
        mobile={mobile}
        eyebrow="✓ Account activated"
        lede="This is exactly what your customer sees. Sign it yourself, then send a real demo to your phone."
      >
        {"Try your first\nquote."}
      </Question>

      <Rise i={1} className="mt-8 space-y-5">
        <div className="relative rounded-[14px] bg-[#f6f1e6] text-[#1c1917] p-5 overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="text-[14px] font-semibold truncate">{data.tradingName || "D. Harris Builders Ltd"}</span>
            <span
              className={cx(
                "text-[12px] px-2.5 py-1 rounded-full font-medium",
                signed ? "bg-[#30d158] text-[#1c1917]" : "bg-[#ea580c]/15 text-[#c2410c]",
              )}
            >
              {signed ? "Signed" : "Demo quote"}
            </span>
          </div>
          <div className="mt-5 text-[12px] text-[rgba(28,25,23,0.5)]">
            Kitchen knock-through &amp; RSJ
          </div>
          <div className="mt-1 flex items-end justify-between gap-3">
            <span className="display text-[40px]">{gbp(total)}</span>
            <span className="money text-[13px] text-[#c2410c] pb-2">
              {depPct > 0 ? `${gbp(depAmt)} deposit` : "No deposit"}
            </span>
          </div>
          <Btn
            tone="paper"
            variant={signed ? "ghost" : "ink"}
            size="md"
            full
            className="mt-5"
            onClick={() => setSigned((v) => !v)}
            icon={signed ? <Check size={16} strokeWidth={3} /> : undefined}
          >
            {signed ? "Signed · bank details unlocked" : "Tap to sign"}
          </Btn>
        </div>

        {data.demoSentChannel ? (
          <div className="rounded-[14px] border border-[#30d158]/40 bg-[rgba(48,209,88,0.1)] p-4 flex items-center gap-3.5 pop-in">
            <Badge tone={T} kind="success" size={44}>
              <Check size={22} strokeWidth={3.5} />
            </Badge>
            <div className="text-[14px]">
              <div className="font-semibold">Demo sent</div>
              <div className="text-[rgba(28,25,23,0.65)]">
                {data.demoSentChannel === "sms" ? data.businessPhone || "07700 904821" : data.businessEmail}
              </div>
            </div>
          </div>
        ) : (
          <div className={cx("grid gap-3", mobile ? "grid-cols-1" : "grid-cols-2")}>
            <Btn
              tone={T}
              variant="ghost"
              size="lg"
              icon={<MessageSquare size={18} />}
              onClick={() => updateData("demoSentChannel", "sms")}
            >
              Text me a demo
            </Btn>
            <Btn
              tone={T}
              variant="ghost"
              size="lg"
              icon={<Mail size={18} />}
              onClick={() => updateData("demoSentChannel", "email")}
            >
              Email me a demo
            </Btn>
          </div>
        )}
      </Rise>
    </ConceptBOnboardingLayout>
  );
}

export function ConceptBDashboardReady({ ctx }: { ctx: ScreenRenderContext }) {
  const { data, navigate, viewport } = ctx;
  const mobile = viewport === "mobile";
  return (
    <ConceptBAuthLayout viewport={viewport}>
      <Rise>
        <div className="relative w-[84px] h-[84px] flex items-center justify-center">
          <span className="absolute inset-0 rounded-full bg-[#30d158]/20 glow-pulse" />
          <Badge tone={T} kind="success" size={76}>
            <Check size={38} strokeWidth={3.5} />
          </Badge>
        </div>
        <Display tone={T} mobile={mobile} size={mobile ? "lg" : "md"} className="mt-3">
          {`You're in, ${data.firstName || "Dave"}`}
        </Display>
        <Lede tone={T} className="mt-2.5">
          {data.tradingName || "Your business"} is live on TradePact. Time to send your first quote.
        </Lede>
      </Rise>
      <Rise i={1} className="mt-7 grid grid-cols-2 gap-3">
        <Btn tone={T} variant="ghost" size="md" onClick={() => navigate("login")}>
          Sign in
        </Btn>
        <Btn tone={T} variant="primary" size="md" iconRight={<ArrowRight size={16} />} onClick={() => navigate("signup")}>
          Replay flow
        </Btn>
      </Rise>
    </ConceptBAuthLayout>
  );
}
