import React, { useState } from "react";
import { Check, FileCheck2 } from "lucide-react";
import type { PrototypeData } from "../../context/FlowContext";
import { Btn, Display, Lede, Stamp } from "../../components/ui";

export type StageMode =
  | "settlement"
  | "security"
  | "business"
  | "tax"
  | "payments"
  | "terms"
  | "demo";

export const STAGE_COPY: Record<StageMode, { headline: string; lede: string }> = {
  settlement: {
    headline: "Signed Tuesday.\nPaid Wednesday.",
    lede: "Quotes your customers sign on their phone, with the deposit landing straight in your bank.",
  },
  security: {
    headline: "Your books,\nlocked down.",
    lede: "Every login is checked twice, so your quotes, jobs and payouts stay yours.",
  },
  business: {
    headline: "Your name on\nevery quote.",
    lede: "This is the letterhead customers see on every quote, invoice and payment page.",
  },
  tax: {
    headline: "VAT sorted,\nfirst time.",
    lede: "Tell us how you're registered and every quote does the sums for you.",
  },
  payments: {
    headline: "Deposits, straight\nto your bank.",
    lede: "Faster Payments from your customer to you. No middleman, no fee.",
  },
  terms: {
    headline: "Terms they\nsign first.",
    lede: "Customers accept your T&Cs before they can sign, and the PDF is sealed to the quote.",
  },
  demo: {
    headline: "Try it.\nTap to sign.",
    lede: "This is what your customer sees. Sign it yourself to feel how quick it is.",
  },
};

function toSlug(name: string) {
  return (
    name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "") || "your-business"
  );
}

function Row({
  left,
  right,
  strong,
  green,
}: {
  left: React.ReactNode;
  right: React.ReactNode;
  strong?: boolean;
  green?: boolean;
}) {
  return (
    <div className="flex items-center justify-between gap-4 py-2 border-t border-[rgba(28,25,23,0.08)] first:border-t-0">
      <span className={`text-[13px] ${strong ? "font-semibold" : ""} text-[rgba(28,25,23,0.62)]`}>{left}</span>
      <span className={`money text-[13px] text-right ${green ? "text-[#15803d]" : "text-[#1c1917]"}`}>{right}</span>
    </div>
  );
}

function Card({ title, children, status }: { title: string; children: React.ReactNode; status?: React.ReactNode }) {
  return (
    <div className="w-full rounded-[14px] bg-[#fffdf8] border border-[rgba(28,25,23,0.1)] px-4 py-3.5">
      <div className="flex items-center justify-between mb-2">
        <span className="text-[12.5px] font-semibold text-[rgba(28,25,23,0.5)]">{title}</span>
        {status}
      </div>
      {children}
    </div>
  );
}

export const formatGbp = (n: number) => `£${n.toLocaleString("en-GB")}.00`;

export function computeQuotePreview(data: PrototypeData) {
  const tradingName = data.tradingName.trim() || "D. Harris Builders Ltd";
  const trade = data.primaryTrade === "Other" ? data.customTrade || "Trade" : data.primaryTrade;
  const parsedVat = parseInt(data.vatRate, 10);
  const vatPct = data.vatRegistered ? (Number.isNaN(parsedVat) ? 20 : parsedVat) : 0;
  const subtotal = 3200;
  const vatAmt = Math.round(subtotal * (vatPct / 100));
  const total = subtotal + vatAmt;
  const depPct = data.depositAmount === "None" ? 0 : parseInt(data.depositAmount, 10) || 0;
  const depAmt = Math.round(total * (depPct / 100));
  return { tradingName, trade, vatPct, subtotal, vatAmt, total, depPct, depAmt };
}

export function SiteSheetStage({
  mode,
  data,
  preview = false,
}: {
  mode: StageMode;
  data: PrototypeData;
  /** preview = card only with a small label (used beside onboarding forms) */
  preview?: boolean;
}) {
  const [signed, setSigned] = useState(false);

  const { tradingName, trade, vatPct, subtotal, vatAmt, total, depPct, depAmt } = computeQuotePreview(data);
  const copy = STAGE_COPY[mode];
  const gbp = formatGbp;

  let sheet: React.ReactNode;

  if (mode === "settlement") {
    sheet = (
      <Card title="Quote TP-1042" status={<Stamp color="green">Deposit paid</Stamp>}>
        <div className="flex items-end justify-between gap-3 pb-3">
          <div className="text-[14px] font-semibold leading-tight">
            Sarah &amp; Tom Davies
            <div className="font-normal text-[12.5px] text-[rgba(28,25,23,0.55)]">Loft steel &amp; first fix</div>
          </div>
          <div className="display text-[26px] leading-none">£6,400</div>
        </div>
        <Row left="25% deposit received" right="+£1,600.00" green />
        <Row left="Platform fee" right="£0.00" />
      </Card>
    );
  } else if (mode === "security") {
    sheet = (
      <Card title="Account protection" status={<Stamp color="ink">Encrypted</Stamp>}>
        <Row left="Sign-in" right="Password + code" />
        <Row left="Email" right={(data.email || "dave@dharrisbuilders.co.uk").slice(0, 26)} />
        <Row left="Mobile" right={data.mobile || "07700 904821"} />
      </Card>
    );
  } else if (mode === "business") {
    const initials =
      tradingName
        .split(" ")
        .filter(Boolean)
        .slice(0, 2)
        .map((w) => w[0]?.toUpperCase())
        .join("") || "TP";
    sheet = (
      <Card title="Quote letterhead">
        <div className="flex items-center gap-3.5 pb-3">
          <div className="display h-10 w-10 rounded-[10px] bg-[#1c1917] text-[#fffdf8] flex items-center justify-center text-[15px] shrink-0">
            {initials}
          </div>
          <div className="min-w-0">
            <div className="display text-[17px] leading-[1.1] truncate">{tradingName}</div>
            <div className="mt-0.5 text-[12.5px] text-[rgba(28,25,23,0.55)] truncate">
              {trade} · {data.businessType}
            </div>
          </div>
        </div>
        <Row left="Address" right={`${data.address || "14 Millhouse Lane"}, ${data.city || "Sheffield"}`.slice(0, 30)} />
        <Row left="Quote page" right={`/q/${toSlug(tradingName)}`.slice(0, 26)} />
      </Card>
    );
  } else if (mode === "tax") {
    sheet = (
      <Card
        title="Quote total"
        status={data.hiresSubbies ? <Stamp color="green">CIS on</Stamp> : undefined}
      >
        <Row left="Labour & materials" right={gbp(subtotal)} />
        <Row
          left={data.vatRegistered ? `VAT (${vatPct}%)` : "VAT (not registered)"}
          right={data.vatRegistered ? gbp(vatAmt) : "£0.00"}
        />
        <Row left="Client total" strong right={<span className="font-medium">{gbp(total)}</span>} />
      </Card>
    );
  } else if (mode === "payments") {
    sheet = (
      <Card title="Deposit" status={depPct > 0 ? <Stamp color="orange">{depPct}%</Stamp> : undefined}>
        <div className="flex items-end justify-between pb-3">
          <span className="text-[13px] text-[rgba(28,25,23,0.55)]">
            {depPct > 0 ? "Paid to book the job" : "No upfront deposit"}
          </span>
          <span className="display text-[26px] leading-none">{depPct > 0 ? gbp(depAmt) : "£0.00"}</span>
        </div>
        <Row left="Sort code" right={data.sortCode || "20-45-18"} />
        <Row left="Account no." right={data.accountNumber || "48291034"} />
      </Card>
    );
  } else if (mode === "terms") {
    sheet = (
      <Card title="Terms" status={data.termsFilename ? <Stamp color="green">Attached</Stamp> : undefined}>
        <div className="flex items-center gap-3 pb-2">
          <FileCheck2 size={22} className={data.termsFilename ? "text-[#15803d]" : "text-[#ea580c]"} />
          <div className="min-w-0">
            <div className="text-[14px] font-semibold truncate">{data.termsFilename || "Terms & Conditions PDF"}</div>
            <div className="text-[12.5px] text-[rgba(28,25,23,0.55)]">
              {data.termsFilename ? "Locked when customer signs" : "Optional, attach any time"}
            </div>
          </div>
        </div>
      </Card>
    );
  } else {
    sheet = (
      <Card title={tradingName.slice(0, 26)} status={signed ? <Stamp color="green">Signed</Stamp> : undefined}>
        <div className="flex items-end justify-between pb-4">
          <span className="display text-[28px] leading-none">{gbp(total)}</span>
          <span className="money text-[12.5px] text-[rgba(28,25,23,0.55)]">
            {depPct > 0 ? `${gbp(depAmt)} deposit` : "No deposit"}
          </span>
        </div>
        <Btn
          tone="paper"
          variant={signed ? "ghost" : "ink"}
          size="md"
          full
          onClick={() => setSigned((v) => !v)}
          icon={signed ? <Check size={16} strokeWidth={3} /> : undefined}
        >
          {signed ? "Signed" : "Tap to sign"}
        </Btn>
      </Card>
    );
  }

  if (preview) {
    return (
      <div className="w-full max-w-[380px]">
        <div className="text-[12.5px] font-semibold text-[rgba(28,25,23,0.5)] mb-3">What your customer sees</div>
        {sheet}
      </div>
    );
  }

  return (
    <div className="w-full max-w-[430px]">
      <div className="rise">
        <Display tone="paper" size="lg">
          {copy.headline}
        </Display>
        <Lede tone="paper" className="mt-3 max-w-[380px]">
          {copy.lede}
        </Lede>
      </div>
      <div className="mt-8 rise" style={{ ["--d" as string]: "120ms" }}>
        {sheet}
      </div>
    </div>
  );
}
