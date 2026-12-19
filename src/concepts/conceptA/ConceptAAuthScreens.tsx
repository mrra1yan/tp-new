import React, { useState } from "react";
import { ArrowRight, Check, ChevronDown, Eye, EyeOff, KeyRound, MailCheck, MessageSquare, ShieldAlert } from "lucide-react";
import type { ScreenRenderContext } from "../../context/FlowContext";
import {
  ConceptAAuthLayout,
  LetterheadTicketCard,
  RedesignedAuthShell,
  TicketCardShell,
} from "./ConceptAShell";
import { LegalConsent, OAuthButtons } from "../../components/shared/OAuthButtons";
import { OtpDigits } from "../../components/shared/OtpDigits";
import { StrengthMeter } from "../../components/shared/StrengthMeter";
import {
  BackLink,
  Badge,
  Btn,
  Display,
  Eyebrow,
  Field,
  Lede,
  OrDivider,
  Rise,
  Segmented,
  Stamp,
  TextLink,
} from "../../components/ui";

const T = "paper" as const;

function PassToggle({ show, onToggle }: { show: boolean; onToggle: () => void }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={show ? "Hide password" : "Show password"}
      className="h-9 w-9 rounded-[10px] flex items-center justify-center text-[rgba(28,25,23,0.55)] hover:text-[#1c1917] hover:bg-[#f6f1e6] cursor-pointer"
    >
      {show ? <Eye size={18} /> : <EyeOff size={18} />}
    </button>
  );
}

export function ConceptALoginPrevious({ ctx }: { ctx: ScreenRenderContext }) {
  const { data, updateData, navigate, viewport } = ctx;
  const mobile = viewport === "mobile";
  const [showPass, setShowPass] = useState(false);

  return (
    <ConceptAAuthLayout
      viewport={viewport}
      data={data}
      stageMode="settlement"
      action={{ label: "Start free trial →", kind: "primary", onClick: () => navigate("signup-prev") }}
    >
      <Rise>
        <Display tone={T} mobile={mobile} className="mt-3">
          Sign in
        </Display>
        <Lede tone={T} className="mt-3">
          Pick up your quotes, jobs and payouts where you left them.
        </Lede>
      </Rise>

      <Rise i={1} className="mt-7">
        <OAuthButtons
          variant="light"
          onGoogle={() => navigate("dashboard-ready")}
          onApple={() => navigate("dashboard-ready")}
        />
      </Rise>

      <Rise i={2} className="my-6">
        <OrDivider tone={T}>or use email</OrDivider>
      </Rise>

      <Rise i={3}>
        <form
          className="space-y-4"
          onSubmit={(e) => {
            e.preventDefault();
            navigate(data.simulate2fa ? "two-factor-prev" : "dashboard-ready");
          }}
        >
          <Field
            tone={T}
            label="Work email"
            type="email"
            value={data.email}
            onChange={(v) => updateData("email", v)}
            placeholder="dave@dharrisbuilders.co.uk"
          />
          <Field
            tone={T}
            label="Password"
            labelRight={
              <TextLink tone={T} strong onClick={() => navigate("forgot-password-prev")}>
                Forgot?
              </TextLink>
            }
            type={showPass ? "text" : "password"}
            value={data.password}
            onChange={(v) => updateData("password", v)}
            placeholder="Enter your password"
            suffix={<PassToggle show={showPass} onToggle={() => setShowPass((s) => !s)} />}
          />
          <Btn tone={T} variant="ink" type="submit" full iconRight={<ArrowRight size={18} />} className="!mt-6">
            Sign in
          </Btn>
          <LegalConsent variant="light" align="left" />
        </form>
      </Rise>
    </ConceptAAuthLayout>
  );
}

function SecurityTicketCard({
  email,
  mobile,
  channel,
}: {
  email: string;
  mobile: string;
  channel: "email" | "sms";
}) {
  return (
    <TicketCardShell
      topStub={
        <>
          <div className="px-6 py-3.5 flex items-center justify-between border-b border-[rgba(28,25,23,0.08)]">
            <span className="money text-[12px] font-medium tracking-[0.02em] text-[rgba(28,25,23,0.55)]">
              Account protection
            </span>
            <Stamp color="ink">Encrypted</Stamp>
          </div>

          <div className="px-6 pt-4 pb-3.5 flex items-center justify-between gap-4">
            <span className="text-[13px] text-[rgba(28,25,23,0.58)]">Sign-in</span>
            <span className="text-[14.5px] font-semibold text-[#1c1917]">Password + code</span>
          </div>
        </>
      }
      bottomStub={
        <div className="px-6 pt-3 pb-4.5 space-y-2">
          <div
            className={`-mx-2.5 px-2.5 py-2 rounded-[10px] flex items-center justify-between gap-4 transition-colors ${
              channel === "sms" ? "bg-[#fff0e3]/80" : ""
            }`}
          >
            <span className={`text-[13px] ${channel === "sms" ? "font-semibold text-[#c2410c]" : "text-[rgba(28,25,23,0.58)]"}`}>
              Mobile
            </span>
            <span className={`money text-[13px] text-right ${channel === "sms" ? "font-semibold text-[#1c1917]" : "text-[#1c1917]"}`}>
              {mobile || "07700 904821"}
            </span>
          </div>
          <div
            className={`-mx-2.5 px-2.5 py-2 rounded-[10px] flex items-center justify-between gap-4 transition-colors ${
              channel === "email" ? "bg-[#fff0e3]/80" : ""
            }`}
          >
            <span className={`text-[13px] ${channel === "email" ? "font-semibold text-[#c2410c]" : "text-[rgba(28,25,23,0.58)]"}`}>
              Email
            </span>
            <span className={`money text-[13px] text-right ${channel === "email" ? "font-semibold text-[#1c1917]" : "text-[#1c1917]"}`}>
              {(email || "dave@dharrisbuilders.co.uk").slice(0, 26)}
            </span>
          </div>
        </div>
      }
    />
  );
}

export function ConceptALogin({ ctx }: { ctx: ScreenRenderContext }) {
  const { data, updateData, navigate, viewport } = ctx;
  const mobile = viewport === "mobile";
  const [showPass, setShowPass] = useState(false);

  return (
    <RedesignedAuthShell
      mobile={mobile}
      interactive={ctx.interactive}
      action={{ label: "Start free trial →", onClick: () => navigate("signup"), primary: true }}
      mobileTab={{ active: "login", onSwitch: () => navigate("signup") }}
      mobileHeroTitle="Sign in"
      mobileHeroLede="Pick up your quotes, jobs and payouts where you left them."
      desktopHeader={
        <Rise className="mb-6">
          <Display tone={T} className="!text-[36px] !leading-[1.04] tracking-[-0.03em]">
            Sign in
          </Display>
          <Lede tone={T} className="mt-2.5 !text-[14.5px]">
            Pick up your quotes, jobs and payouts where you left them.
          </Lede>
        </Rise>
      }
    >
      {mobile ? (
        <form
          className="flex-1 flex flex-col"
          onSubmit={(e) => {
            e.preventDefault();
            navigate(data.simulate2fa ? "two-factor" : "dashboard-ready");
          }}
        >
          <div className="px-5 pb-5 space-y-4">
            <Rise i={1}>
              <OAuthButtons
                variant="light"
                buttonClassName="!h-[48px] !rounded-[14px] !bg-[#fffdf8] !border-[rgba(28,25,23,0.1)] shadow-[0_2px_8px_-4px_rgba(28,25,23,0.1)] hover:!border-[rgba(28,25,23,0.35)]"
                onGoogle={() => navigate("dashboard-ready")}
                onApple={() => navigate("dashboard-ready")}
              />
            </Rise>

            <Rise i={2}>
              <OrDivider tone={T}>or use email</OrDivider>
            </Rise>

            <Rise i={3}>
              <div className="rounded-[20px] bg-[#fffdf8] border border-[rgba(28,25,23,0.09)] shadow-[0_4px_16px_-8px_rgba(28,25,23,0.1)] p-4 space-y-3.5">
                <Field
                  tone={T}
                  label="Work email"
                  type="email"
                  value={data.email}
                  onChange={(v) => updateData("email", v)}
                  placeholder="dave@dharrisbuilders.co.uk"
                  inputClassName="h-[48px] rounded-[12px] bg-[#f6f1e6]/55 focus:bg-[#fffdf8]"
                />
                <Field
                  tone={T}
                  label="Password"
                  labelRight={
                    <TextLink tone={T} strong onClick={() => navigate("forgot-password")}>
                      Forgot?
                    </TextLink>
                  }
                  type={showPass ? "text" : "password"}
                  value={data.password}
                  onChange={(v) => updateData("password", v)}
                  placeholder="Enter your password"
                  inputClassName="h-[48px] rounded-[12px] bg-[#f6f1e6]/55 focus:bg-[#fffdf8]"
                  suffix={<PassToggle show={showPass} onToggle={() => setShowPass((s) => !s)} />}
                />
              </div>
            </Rise>
          </div>

          <div className="mt-auto bg-[#fffdf8] border-t border-[rgba(28,25,23,0.09)] px-5 pt-3.5 pb-5 shadow-[0_-8px_24px_-12px_rgba(28,25,23,0.08)]">
            <Btn
              tone={T}
              variant="primary"
              type="submit"
              full
              iconRight={<ArrowRight size={18} />}
              className="!h-[52px] !rounded-[14px] !text-[15px] shadow-[0_12px_26px_-10px_rgba(234,88,12,0.72)]"
            >
              Sign in
            </Btn>
            <div className="mt-3">
              <LegalConsent variant="light" align="center" />
            </div>
          </div>
        </form>
      ) : (
        <>
          <Rise i={1}>
            <OAuthButtons
              variant="light"
              buttonClassName="!h-[44px] !rounded-[11px] hover:!bg-[#f6f1e6]/60"
              onGoogle={() => navigate("dashboard-ready")}
              onApple={() => navigate("dashboard-ready")}
            />
          </Rise>

          <Rise i={2} className="my-5">
            <OrDivider tone={T}>or use email</OrDivider>
          </Rise>

          <Rise i={3}>
            <form
              className="space-y-3.5"
              onSubmit={(e) => {
                e.preventDefault();
                navigate(data.simulate2fa ? "two-factor" : "dashboard-ready");
              }}
            >
              <Field
                tone={T}
                label="Work email"
                type="email"
                value={data.email}
                onChange={(v) => updateData("email", v)}
                placeholder="dave@dharrisbuilders.co.uk"
                inputClassName="h-[46px] rounded-[11px] bg-[#f6f1e6]/55 focus:bg-[#fffdf8]"
              />
              <Field
                tone={T}
                label="Password"
                labelRight={
                  <TextLink tone={T} strong onClick={() => navigate("forgot-password")}>
                    Forgot?
                  </TextLink>
                }
                type={showPass ? "text" : "password"}
                value={data.password}
                onChange={(v) => updateData("password", v)}
                placeholder="Enter your password"
                inputClassName="h-[46px] rounded-[11px] bg-[#f6f1e6]/55 focus:bg-[#fffdf8]"
                suffix={<PassToggle show={showPass} onToggle={() => setShowPass((s) => !s)} />}
              />
              <Btn
                tone={T}
                variant="primary"
                type="submit"
                full
                iconRight={<ArrowRight size={18} />}
                className="!mt-5 !h-[47px] !rounded-[11px] shadow-[0_12px_26px_-10px_rgba(234,88,12,0.72)]"
              >
                Sign in
              </Btn>
              <div className="pt-4 mt-4 border-t border-[rgba(28,25,23,0.08)]">
                <LegalConsent variant="light" align="left" />
              </div>
            </form>
          </Rise>
        </>
      )}
    </RedesignedAuthShell>
  );
}

export function ConceptASignupPrevious({ ctx }: { ctx: ScreenRenderContext }) {
  const { data, updateData, navigate, viewport } = ctx;
  const mobile = viewport === "mobile";
  const [showPass, setShowPass] = useState(false);

  return (
    <ConceptAAuthLayout
      viewport={viewport}
      data={data}
      stageMode="settlement"
      action={{ label: "Sign in", onClick: () => navigate("login-prev") }}
    >
      <Rise>
        <Display tone={T} mobile={mobile} size={mobile ? "lg" : "md"}>
          {mobile ? "Create your\naccount" : "Create your account"}
        </Display>
      </Rise>

      <Rise i={1} className="mt-5">
        <OAuthButtons
          variant="light"
          onGoogle={() => navigate("onboarding-business-prev")}
          onApple={() => navigate("onboarding-business-prev")}
        />
      </Rise>

      <Rise i={2} className="my-4">
        <OrDivider tone={T}>or use email</OrDivider>
      </Rise>

      <Rise i={3}>
        <form
          className="space-y-3.5"
          onSubmit={(e) => {
            e.preventDefault();
            if (data.email) updateData("businessEmail", data.email);
            if (data.mobile) updateData("businessPhone", data.mobile);
            navigate("verify-email-prev");
          }}
        >
          <div className="grid grid-cols-2 gap-3">
            <Field tone={T} label="First name" value={data.firstName} onChange={(v) => updateData("firstName", v)} placeholder="Dave" />
            <Field tone={T} label="Last name" value={data.lastName} onChange={(v) => updateData("lastName", v)} placeholder="Harris" />
          </div>
          <Field
            tone={T}
            label="Work email"
            type="email"
            value={data.email}
            onChange={(v) => updateData("email", v)}
            placeholder="dave@dharrisbuilders.co.uk"
          />
          <Field
            tone={T}
            label="UK mobile"
            type="tel"
            prefix="+44"
            mono
            value={data.mobile}
            onChange={(v) => updateData("mobile", v)}
            placeholder="07700 900000"
          />
          <div>
            <Field
              tone={T}
              label="Password"
              type={showPass ? "text" : "password"}
              value={data.password}
              onChange={(v) => updateData("password", v)}
              placeholder="8+ characters"
              suffix={<PassToggle show={showPass} onToggle={() => setShowPass((s) => !s)} />}
            />
            <StrengthMeter password={data.password || "Builder2026!"} />
          </div>
          <Btn tone={T} variant="primary" type="submit" full iconRight={<ArrowRight size={18} />} className="!mt-5">
            Start free trial
          </Btn>
          <LegalConsent variant="light" align="left" />
        </form>
      </Rise>
    </ConceptAAuthLayout>
  );
}

export function ConceptASignup({ ctx }: { ctx: ScreenRenderContext }) {
  const { data, updateData, navigate, viewport } = ctx;
  const mobile = viewport === "mobile";
  const [showPass, setShowPass] = useState(false);

  return (
    <RedesignedAuthShell
      mobile={mobile}
      interactive={ctx.interactive}
      reverse
      action={{ label: "Sign in", onClick: () => navigate("login") }}
      mobileTab={{ active: "signup", onSwitch: () => navigate("login") }}
      mobileHeroTitle={"Create your\naccount"}
      desktopFormClassName="py-7"
      desktopHeader={
        <Rise className="mb-4">
          <Display tone={T} className="!text-[32px] !leading-[1.06] tracking-[-0.03em]">
            Create your account
          </Display>
        </Rise>
      }
    >
      {mobile ? (
        <form
          className="flex-1 flex flex-col"
          onSubmit={(e) => {
            e.preventDefault();
            if (data.email) updateData("businessEmail", data.email);
            if (data.mobile) updateData("businessPhone", data.mobile);
            navigate("verify-email-prev");
          }}
        >
          <div className="px-5 pb-4 space-y-3">
            <Rise i={1}>
              <OAuthButtons
                variant="light"
                buttonClassName="!h-[44px] !rounded-[13px] !bg-[#fffdf8] !border-[rgba(28,25,23,0.1)] shadow-[0_2px_8px_-4px_rgba(28,25,23,0.1)] hover:!border-[rgba(28,25,23,0.35)]"
                onGoogle={() => navigate("onboarding-business")}
                onApple={() => navigate("onboarding-business")}
              />
            </Rise>

            <Rise i={2}>
              <OrDivider tone={T}>or use email</OrDivider>
            </Rise>

            <Rise i={3}>
              <div className="rounded-[20px] bg-[#fffdf8] border border-[rgba(28,25,23,0.09)] shadow-[0_4px_16px_-8px_rgba(28,25,23,0.1)] p-4 space-y-2.5">
                <div className="grid grid-cols-2 gap-2.5">
                  <Field
                    tone={T}
                    label="First name"
                    value={data.firstName}
                    onChange={(v) => updateData("firstName", v)}
                    placeholder="Dave"
                    inputClassName="h-[42px] rounded-[11px] bg-[#f6f1e6]/55 focus:bg-[#fffdf8]"
                  />
                  <Field
                    tone={T}
                    label="Last name"
                    value={data.lastName}
                    onChange={(v) => updateData("lastName", v)}
                    placeholder="Harris"
                    inputClassName="h-[42px] rounded-[11px] bg-[#f6f1e6]/55 focus:bg-[#fffdf8]"
                  />
                </div>
                <Field
                  tone={T}
                  label="Work email"
                  type="email"
                  value={data.email}
                  onChange={(v) => updateData("email", v)}
                  placeholder="dave@dharrisbuilders.co.uk"
                  inputClassName="h-[42px] rounded-[11px] bg-[#f6f1e6]/55 focus:bg-[#fffdf8]"
                />
                <Field
                  tone={T}
                  label="UK mobile"
                  type="tel"
                  prefix="+44"
                  mono
                  value={data.mobile}
                  onChange={(v) => updateData("mobile", v)}
                  placeholder="07700 900000"
                  inputClassName="h-[42px] rounded-[11px] bg-[#f6f1e6]/55 focus:bg-[#fffdf8]"
                />
                <div>
                  <Field
                    tone={T}
                    label="Password"
                    type={showPass ? "text" : "password"}
                    value={data.password}
                    onChange={(v) => updateData("password", v)}
                    placeholder="8+ characters"
                    inputClassName="h-[42px] rounded-[11px] bg-[#f6f1e6]/55 focus:bg-[#fffdf8]"
                    suffix={<PassToggle show={showPass} onToggle={() => setShowPass((s) => !s)} />}
                  />
                  <StrengthMeter password={data.password || "Builder2026!"} />
                </div>
              </div>
            </Rise>
          </div>

          <div className="mt-auto bg-[#fffdf8] border-t border-[rgba(28,25,23,0.09)] px-5 pt-3 pb-4 shadow-[0_-8px_24px_-12px_rgba(28,25,23,0.08)]">
            <Btn
              tone={T}
              variant="primary"
              type="submit"
              full
              iconRight={<ArrowRight size={18} />}
              className="!h-[48px] !rounded-[13px] !text-[15px] shadow-[0_12px_26px_-10px_rgba(234,88,12,0.72)]"
            >
              Start free trial
            </Btn>
            <div className="mt-2.5">
              <LegalConsent variant="light" align="center" />
            </div>
          </div>
        </form>
      ) : (
        <>
          <Rise i={1}>
            <OAuthButtons
              variant="light"
              buttonClassName="!h-[42px] !rounded-[11px] hover:!bg-[#f6f1e6]/60"
              onGoogle={() => navigate("onboarding-business")}
              onApple={() => navigate("onboarding-business")}
            />
          </Rise>

          <Rise i={2} className="my-3.5">
            <OrDivider tone={T}>or use email</OrDivider>
          </Rise>

          <Rise i={3}>
            <form
              className="space-y-2.5"
              onSubmit={(e) => {
                e.preventDefault();
                if (data.email) updateData("businessEmail", data.email);
                if (data.mobile) updateData("businessPhone", data.mobile);
                navigate("verify-email");
              }}
            >
              <div className="grid grid-cols-2 gap-3">
                <Field
                  tone={T}
                  label="First name"
                  value={data.firstName}
                  onChange={(v) => updateData("firstName", v)}
                  placeholder="Dave"
                  inputClassName="h-[42px] rounded-[11px] bg-[#f6f1e6]/55 focus:bg-[#fffdf8]"
                />
                <Field
                  tone={T}
                  label="Last name"
                  value={data.lastName}
                  onChange={(v) => updateData("lastName", v)}
                  placeholder="Harris"
                  inputClassName="h-[42px] rounded-[11px] bg-[#f6f1e6]/55 focus:bg-[#fffdf8]"
                />
              </div>
              <Field
                tone={T}
                label="Work email"
                type="email"
                value={data.email}
                onChange={(v) => updateData("email", v)}
                placeholder="dave@dharrisbuilders.co.uk"
                inputClassName="h-[42px] rounded-[11px] bg-[#f6f1e6]/55 focus:bg-[#fffdf8]"
              />
              <Field
                tone={T}
                label="UK mobile"
                type="tel"
                prefix="+44"
                mono
                value={data.mobile}
                onChange={(v) => updateData("mobile", v)}
                placeholder="07700 900000"
                inputClassName="h-[42px] rounded-[11px] bg-[#f6f1e6]/55 focus:bg-[#fffdf8]"
              />
              <div>
                <Field
                  tone={T}
                  label="Password"
                  type={showPass ? "text" : "password"}
                  value={data.password}
                  onChange={(v) => updateData("password", v)}
                  placeholder="8+ characters"
                  inputClassName="h-[42px] rounded-[11px] bg-[#f6f1e6]/55 focus:bg-[#fffdf8]"
                  suffix={<PassToggle show={showPass} onToggle={() => setShowPass((s) => !s)} />}
                />
                <StrengthMeter password={data.password || "Builder2026!"} />
              </div>
              <Btn
                tone={T}
                variant="primary"
                type="submit"
                full
                iconRight={<ArrowRight size={18} />}
                className="!mt-4 !h-[46px] !rounded-[11px] shadow-[0_12px_26px_-10px_rgba(234,88,12,0.72)]"
              >
                Start free trial
              </Btn>
              <div className="pt-3 mt-3 border-t border-[rgba(28,25,23,0.08)]">
                <LegalConsent variant="light" align="left" />
              </div>
            </form>
          </Rise>
        </>
      )}
    </RedesignedAuthShell>
  );
}

export function ConceptATwoFactorPrevious({ ctx }: { ctx: ScreenRenderContext }) {
  const { data, updateData, navigate, viewport } = ctx;
  const mobile = viewport === "mobile";
  const [digits, setDigits] = useState<string[]>(["4", "8", "2", "", "", ""]);
  const lastFour = (data.mobile || "07700 904821").replace(/\s/g, "").slice(-4);

  return (
    <ConceptAAuthLayout viewport={viewport} data={data} stageMode="security">
      <Rise>
        <BackLink tone={T} onClick={() => navigate("login-prev")} />
        <Display tone={T} mobile={mobile} className="mt-5">
          {"Enter your\ncode"}
        </Display>
        <Lede tone={T} className="mt-3">
          We sent a 6-digit code to{" "}
          <strong className="text-[#1c1917]">
            {data.twoFaChannel === "sms" ? `your phone ending ${lastFour}` : data.email}
          </strong>
          .
        </Lede>
      </Rise>

      <Rise i={1} className="mt-6">
        <Segmented
          tone={T}
          value={data.twoFaChannel}
          onChange={(v) => updateData("twoFaChannel", v)}
          options={[
            { value: "sms", label: `SMS ··${lastFour}` },
            { value: "email", label: "Email" },
          ]}
        />
      </Rise>

      <Rise i={2} className="mt-6">
        <OtpDigits value={digits} onChange={setDigits} variant="light" interactive={ctx.interactive} />
      </Rise>

      <Rise i={3} className="mt-7">
        <Btn tone={T} variant="ink" full iconRight={<ArrowRight size={18} />} onClick={() => navigate("dashboard-ready")}>
          Verify &amp; sign in
        </Btn>
        <div className="mt-4 text-center">
          <TextLink tone={T} hotspot={false}>
            Didn&apos;t get it? Resend code
          </TextLink>
        </div>
      </Rise>
    </ConceptAAuthLayout>
  );
}

export function ConceptATwoFactor({ ctx }: { ctx: ScreenRenderContext }) {
  const { data, updateData, navigate, viewport } = ctx;
  const mobile = viewport === "mobile";
  const [digits, setDigits] = useState<string[]>(["4", "8", "2", "", "", ""]);
  const lastFour = (data.mobile || "07700 904821").replace(/\s/g, "").slice(-4);
  const destination = data.twoFaChannel === "sms" ? `your phone ending ${lastFour}` : data.email;

  return (
    <RedesignedAuthShell
      mobile={mobile}
      interactive={ctx.interactive}
      mobileHeroTitle={"Enter your\ncode"}
      mobileHeroLede={
        <>
          We sent a 6-digit code to <strong className="text-[#1c1917]">{destination}</strong>.
        </>
      }
      showcaseHeadline={"Your books,\nlocked down."}
      showcaseLede="Every login is checked twice, so your quotes, jobs and payouts stay yours."
      showcaseCard={<SecurityTicketCard email={data.email} mobile={data.mobile} channel={data.twoFaChannel} />}
      desktopHeader={
        <Rise className="mb-6">
          <Display tone={T} className="!text-[36px] !leading-[1.04] tracking-[-0.03em]">
            {"Enter your\ncode"}
          </Display>
          <Lede tone={T} className="mt-3 !text-[14.5px]">
            We sent a 6-digit code to <strong className="text-[#1c1917]">{destination}</strong>.
          </Lede>
        </Rise>
      }
    >
      {mobile ? (
        <div className="flex-1 flex flex-col">
          <div className="px-5 pb-5">
            <div className="rounded-[20px] bg-[#fffdf8] border border-[rgba(28,25,23,0.09)] shadow-[0_4px_16px_-8px_rgba(28,25,23,0.1)] p-4 space-y-5">
              <Rise i={1}>
                <Segmented
                  tone={T}
                  value={data.twoFaChannel}
                  onChange={(v) => updateData("twoFaChannel", v)}
                  options={[
                    { value: "sms", label: `SMS ··${lastFour}` },
                    { value: "email", label: "Email" },
                  ]}
                />
              </Rise>

              <Rise
                i={2}
                className="[&_input]:h-[54px] [&_input]:rounded-[13px] [&_input]:bg-[#f6f1e6]/55 [&_input]:focus:bg-[#fffdf8]"
              >
                <OtpDigits value={digits} onChange={setDigits} variant="light" interactive={ctx.interactive} />
              </Rise>
            </div>
          </div>

          <Rise
            i={3}
            className="mt-auto bg-[#fffdf8] border-t border-[rgba(28,25,23,0.09)] px-5 pt-3.5 pb-5 shadow-[0_-8px_24px_-12px_rgba(28,25,23,0.08)]"
          >
            <Btn
              tone={T}
              variant="primary"
              full
              iconRight={<ArrowRight size={18} />}
              onClick={() => navigate("dashboard-ready")}
              className="!h-[52px] !rounded-[14px] !text-[15px] shadow-[0_12px_26px_-10px_rgba(234,88,12,0.72)]"
            >
              Verify &amp; sign in
            </Btn>
            <div className="mt-3 text-center">
              <TextLink tone={T} hotspot={false}>
                Didn&apos;t get it? Resend code
              </TextLink>
            </div>
          </Rise>
        </div>
      ) : (
        <>
          <Rise i={1}>
            <Segmented
              tone={T}
              value={data.twoFaChannel}
              onChange={(v) => updateData("twoFaChannel", v)}
              options={[
                { value: "sms", label: `SMS ··${lastFour}` },
                { value: "email", label: "Email" },
              ]}
            />
          </Rise>

          <Rise
            i={2}
            className="mt-6 [&_input]:h-[52px] [&_input]:rounded-[11px] [&_input]:bg-[#f6f1e6]/55 [&_input]:focus:bg-[#fffdf8]"
          >
            <OtpDigits value={digits} onChange={setDigits} variant="light" interactive={ctx.interactive} />
          </Rise>

          <Rise i={3} className="mt-6">
            <Btn
              tone={T}
              variant="primary"
              full
              iconRight={<ArrowRight size={18} />}
              onClick={() => navigate("dashboard-ready")}
              className="!h-[47px] !rounded-[11px] shadow-[0_12px_26px_-10px_rgba(234,88,12,0.72)]"
            >
              Verify &amp; sign in
            </Btn>
            <div className="mt-4 pt-4 border-t border-[rgba(28,25,23,0.08)] text-center">
              <TextLink tone={T} hotspot={false}>
                Didn&apos;t get it? Resend code
              </TextLink>
            </div>
          </Rise>
        </>
      )}
    </RedesignedAuthShell>
  );
}

export function ConceptAVerifyEmailPrevious({ ctx }: { ctx: ScreenRenderContext }) {
  const { data, updateData, navigate, viewport } = ctx;
  const mobile = viewport === "mobile";
  const [digits, setDigits] = useState<string[]>(["4", "8", "2", "9", "", ""]);
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(data.email || "dave@dharrisbuilders.co.uk");

  return (
    <ConceptAAuthLayout viewport={viewport} data={data} stageMode="security">
      <Rise>
        <Display tone={T} mobile={mobile} className="mt-3">
          {"Confirm your\nemail"}
        </Display>
        <Lede tone={T} className="mt-3">
          We sent a code to <strong className="text-[#1c1917]">{data.email}</strong>.
        </Lede>
      </Rise>

      <Rise i={1} className="mt-7">
        <OtpDigits value={digits} onChange={setDigits} variant="light" interactive={ctx.interactive} />
      </Rise>

      <Rise i={2} className="mt-7">
        <Btn
          tone={T}
          variant="primary"
          full
          iconRight={<ArrowRight size={18} />}
          onClick={() => navigate("verified-prev")}
        >
          Verify email
        </Btn>
        <div className="mt-5 flex items-center justify-center gap-4 flex-wrap">
          <TextLink tone={T} hotspot={false}>
            Resend
          </TextLink>
          <span className="text-[rgba(28,25,23,0.3)]">·</span>
          <TextLink tone={T} strong hotspot={false} onClick={() => setEditing((v) => !v)}>
            Edit email
          </TextLink>
          <span className="text-[rgba(28,25,23,0.3)]">·</span>
          <TextLink tone={T} onClick={() => navigate("check-email-prev")}>
            Use SMS instead
          </TextLink>
        </div>
      </Rise>

      <div className={`accordion ${editing ? "open" : ""}`}>
        <div>
          <div className="mt-5 flex gap-2 items-end">
            <Field tone={T} type="email" value={draft} onChange={setDraft} className="flex-1" />
            <Btn
              tone={T}
              variant="ink"
              size="lg"
              hotspot={false}
              onClick={() => {
                updateData("email", draft);
                setEditing(false);
              }}
            >
              Save
            </Btn>
          </div>
        </div>
      </div>
    </ConceptAAuthLayout>
  );
}

export function ConceptAVerifyEmail({ ctx }: { ctx: ScreenRenderContext }) {
  const { data, updateData, navigate, viewport } = ctx;
  const mobile = viewport === "mobile";
  const [digits, setDigits] = useState<string[]>(["4", "8", "2", "9", "", ""]);
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(data.email || "dave@dharrisbuilders.co.uk");

  return (
    <RedesignedAuthShell
      mobile={mobile}
      interactive={ctx.interactive}
      mobileHeroTitle={"Confirm your\nemail"}
      mobileHeroLede={
        <>
          We sent a code to <strong className="text-[#1c1917]">{data.email}</strong>.
        </>
      }
      showcaseHeadline={"Your books,\nlocked down."}
      showcaseLede="Every login is checked twice, so your quotes, jobs and payouts stay yours."
      showcaseCard={<SecurityTicketCard email={data.email} mobile={data.mobile} channel="email" />}
      desktopHeader={
        <Rise className="mb-6">
          <Display tone={T} className="!text-[36px] !leading-[1.04] tracking-[-0.03em]">
            {"Confirm your\nemail"}
          </Display>
          <Lede tone={T} className="mt-3 !text-[14.5px]">
            We sent a code to <strong className="text-[#1c1917]">{data.email}</strong>.
          </Lede>
        </Rise>
      }
    >
      {mobile ? (
        <div className="flex-1 flex flex-col">
          <div className="px-5 pb-5">
            <div className="rounded-[20px] bg-[#fffdf8] border border-[rgba(28,25,23,0.09)] shadow-[0_4px_16px_-8px_rgba(28,25,23,0.1)] p-4">
              <Rise
                i={1}
                className="[&_input]:h-[54px] [&_input]:rounded-[13px] [&_input]:bg-[#f6f1e6]/55 [&_input]:focus:bg-[#fffdf8]"
              >
                <OtpDigits value={digits} onChange={setDigits} variant="light" interactive={ctx.interactive} />
              </Rise>

              <Rise i={2} className="mt-4 pt-3.5 border-t border-[rgba(28,25,23,0.08)] flex items-center justify-center gap-3.5 flex-wrap">
                <TextLink tone={T} hotspot={false}>
                  Resend
                </TextLink>
                <span className="text-[rgba(28,25,23,0.28)]">·</span>
                <TextLink tone={T} strong hotspot={false} onClick={() => setEditing((v) => !v)}>
                  Edit email
                </TextLink>
                <span className="text-[rgba(28,25,23,0.28)]">·</span>
                <TextLink tone={T} onClick={() => navigate("check-email")}>
                  Use SMS instead
                </TextLink>
              </Rise>

              <div className={`accordion ${editing ? "open" : ""}`}>
                <div>
                  <div className="mt-4 pt-3.5 border-t border-dashed border-[rgba(28,25,23,0.14)] flex gap-2 items-end">
                    <Field
                      tone={T}
                      type="email"
                      value={draft}
                      onChange={setDraft}
                      className="flex-1"
                      inputClassName="h-[44px] rounded-[11px] bg-[#f6f1e6]/55 focus:bg-[#fffdf8]"
                    />
                    <Btn
                      tone={T}
                      variant="ink"
                      size="lg"
                      hotspot={false}
                      className="!h-[44px] !rounded-[11px]"
                      onClick={() => {
                        updateData("email", draft);
                        setEditing(false);
                      }}
                    >
                      Save
                    </Btn>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <Rise
            i={3}
            className="mt-auto bg-[#fffdf8] border-t border-[rgba(28,25,23,0.09)] px-5 pt-3.5 pb-5 shadow-[0_-8px_24px_-12px_rgba(28,25,23,0.08)]"
          >
            <Btn
              tone={T}
              variant="primary"
              full
              iconRight={<ArrowRight size={18} />}
              onClick={() => navigate("verified")}
              className="!h-[52px] !rounded-[14px] !text-[15px] shadow-[0_12px_26px_-10px_rgba(234,88,12,0.72)]"
            >
              Verify email
            </Btn>
          </Rise>
        </div>
      ) : (
        <>
          <Rise
            i={1}
            className="[&_input]:h-[52px] [&_input]:rounded-[11px] [&_input]:bg-[#f6f1e6]/55 [&_input]:focus:bg-[#fffdf8]"
          >
            <OtpDigits value={digits} onChange={setDigits} variant="light" interactive={ctx.interactive} />
          </Rise>

          <Rise i={2} className="mt-6">
            <Btn
              tone={T}
              variant="primary"
              full
              iconRight={<ArrowRight size={18} />}
              onClick={() => navigate("verified")}
              className="!h-[47px] !rounded-[11px] shadow-[0_12px_26px_-10px_rgba(234,88,12,0.72)]"
            >
              Verify email
            </Btn>
            <div className="mt-5 pt-4 border-t border-[rgba(28,25,23,0.08)] flex items-center justify-center gap-4 flex-wrap">
              <TextLink tone={T} hotspot={false}>
                Resend
              </TextLink>
              <span className="text-[rgba(28,25,23,0.3)]">·</span>
              <TextLink tone={T} strong hotspot={false} onClick={() => setEditing((v) => !v)}>
                Edit email
              </TextLink>
              <span className="text-[rgba(28,25,23,0.3)]">·</span>
              <TextLink tone={T} onClick={() => navigate("check-email")}>
                Use SMS instead
              </TextLink>
            </div>
          </Rise>

          <div className={`accordion ${editing ? "open" : ""}`}>
            <div>
              <div className="mt-5 flex gap-2 items-end">
                <Field
                  tone={T}
                  type="email"
                  value={draft}
                  onChange={setDraft}
                  className="flex-1"
                  inputClassName="h-[44px] rounded-[11px] bg-[#f6f1e6]/55 focus:bg-[#fffdf8]"
                />
                <Btn
                  tone={T}
                  variant="ink"
                  size="lg"
                  hotspot={false}
                  className="!h-[44px] !rounded-[11px]"
                  onClick={() => {
                    updateData("email", draft);
                    setEditing(false);
                  }}
                >
                  Save
                </Btn>
              </div>
            </div>
          </div>
        </>
      )}
    </RedesignedAuthShell>
  );
}

export function ConceptACheckEmailPrevious({ ctx }: { ctx: ScreenRenderContext }) {
  const { data, updateData, navigate, viewport } = ctx;
  const mobile = viewport === "mobile";
  const [otp, setOtp] = useState<string[]>(["", "", "", "", "", ""]);
  const lastFour = (data.mobile || "07700 904821").replace(/\s/g, "").slice(-4);

  return (
    <ConceptAAuthLayout viewport={viewport} data={data} stageMode="security">
      <Rise>
        <Badge tone={T} kind="accent" size={64}>
          <MailCheck size={30} />
        </Badge>
        <Display tone={T} mobile={mobile} className="mt-6">
          {"Check your\ninbox"}
        </Display>
        <Lede tone={T} className="mt-3">
          We sent a sign-in link to <strong className="text-[#1c1917]">{data.email}</strong>.
        </Lede>
      </Rise>

      <Rise i={1} className="mt-7 space-y-3">
        <Btn
          tone={T}
          variant="primary"
          full
          iconRight={<ArrowRight size={18} />}
          onClick={() => navigate("verified-prev")}
        >
          Open link (demo)
        </Btn>
        <Btn
          tone={T}
          variant="ghost"
          size="md"
          full
          hotspot={false}
          onClick={() => updateData("checkEmailShowPhone", !data.checkEmailShowPhone)}
        >
          {data.checkEmailShowPhone ? "Hide SMS code" : `Verify by SMS instead ····${lastFour}`}
        </Btn>
      </Rise>

      <div className={`accordion ${data.checkEmailShowPhone ? "open" : ""}`}>
        <div>
          <div className="mt-6 pt-6 border-t-2 border-dashed border-[rgba(28,25,23,0.2)] space-y-4">
            <OtpDigits value={otp} onChange={setOtp} variant="light" interactive={ctx.interactive} />
            <Btn tone={T} variant="ink" full onClick={() => navigate("verified-prev")}>
              Confirm SMS code
            </Btn>
          </div>
        </div>
      </div>

      <div className="mt-6">
        <BackLink tone={T} onClick={() => navigate("login-prev")}>
          Back to sign in
        </BackLink>
      </div>
    </ConceptAAuthLayout>
  );
}

export function ConceptACheckEmail({ ctx }: { ctx: ScreenRenderContext }) {
  const { data, updateData, navigate, viewport } = ctx;
  const mobile = viewport === "mobile";
  const [otp, setOtp] = useState<string[]>(["", "", "", "", "", ""]);
  const lastFour = (data.mobile || "07700 904821").replace(/\s/g, "").slice(-4);

  return (
    <RedesignedAuthShell
      mobile={mobile}
      reverse
      interactive={ctx.interactive}
      mobileHeroTitle={
        <div className="flex items-center gap-3.5">
          <div className="w-[50px] h-[50px] rounded-[15px] bg-[#ea580c] text-white flex items-center justify-center shrink-0 ring-4 ring-[#fff0e3] shadow-[0_8px_18px_-8px_rgba(234,88,12,0.55)]">
            <MailCheck size={23} />
          </div>
          <span>{"Check your\ninbox"}</span>
        </div>
      }
      mobileHeroLede={
        <>
          We sent a sign-in link to{" "}
          <span className="inline-block px-1.5 py-0.5 rounded-[6px] bg-[#fffdf8] border border-[rgba(28,25,23,0.09)] font-semibold text-[#1c1917]">
            {data.email}
          </span>
          .
        </>
      }
      showcaseHeadline={"Your books,\nlocked down."}
      showcaseLede="Every login is checked twice, so your quotes, jobs and payouts stay yours."
      showcaseCard={
        <SecurityTicketCard
          email={data.email}
          mobile={data.mobile}
          channel={data.checkEmailShowPhone ? "sms" : "email"}
        />
      }
      desktopHeader={
        <Rise className="mb-6">
          <div className="mb-5 flex justify-start">
            <BackLink tone={T} onClick={() => navigate("login")}>
              Back to sign in
            </BackLink>
          </div>
          <div className="flex items-center gap-4">
            <div className="w-[54px] h-[54px] rounded-[16px] bg-[#ea580c] text-white flex items-center justify-center shrink-0 ring-4 ring-[#fff0e3] shadow-[0_10px_22px_-10px_rgba(234,88,12,0.6)]">
              <MailCheck size={25} />
            </div>
            <Display tone={T} className="!text-[34px] !leading-[1.03] tracking-[-0.03em]">
              {"Check your\ninbox"}
            </Display>
          </div>
          <Lede tone={T} className="mt-4 !text-[14.5px] !leading-[1.6]">
            We sent a sign-in link to{" "}
            <span className="inline-block px-2 py-0.5 rounded-[7px] bg-[#f6f1e6] border border-[rgba(28,25,23,0.09)] font-semibold text-[#1c1917]">
              {data.email}
            </span>
            .
          </Lede>
        </Rise>
      }
    >
      {mobile ? (
        <div className="flex-1 flex flex-col">
          <div className="px-5 pb-5">
            <Rise i={1}>
              <div className="rounded-[18px] bg-[#fffdf8] border border-[rgba(28,25,23,0.09)] shadow-[0_6px_18px_-10px_rgba(28,25,23,0.1)] overflow-hidden">
                <button
                  type="button"
                  onClick={() => updateData("checkEmailShowPhone", !data.checkEmailShowPhone)}
                  className="w-full px-3.5 py-3.5 flex items-center justify-between gap-3 text-left cursor-pointer hover:bg-[#f6f1e6]/45 transition-colors"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="w-9 h-9 rounded-[10px] bg-[#f6f1e6] border border-[rgba(28,25,23,0.08)] text-[#ea580c] flex items-center justify-center shrink-0">
                      <MessageSquare size={17} />
                    </span>
                    <span className="text-[14px] font-semibold text-[#1c1917] truncate">
                      {data.checkEmailShowPhone ? "Hide SMS code" : `Verify by SMS instead ····${lastFour}`}
                    </span>
                  </div>
                  <ChevronDown
                    size={17}
                    className={`shrink-0 text-[rgba(28,25,23,0.48)] transition-transform duration-300 ${
                      data.checkEmailShowPhone ? "rotate-180 text-[#ea580c]" : ""
                    }`}
                  />
                </button>

                <div className={`accordion ${data.checkEmailShowPhone ? "open" : ""}`}>
                  <div>
                    <div className="px-3.5 pb-4 pt-3.5 border-t border-dashed border-[rgba(28,25,23,0.14)] bg-[#f6f1e6]/35 space-y-3.5 [&_input]:h-[52px] [&_input]:rounded-[12px] [&_input]:bg-[#fffdf8] [&_input]:focus:bg-[#fffdf8]">
                      <OtpDigits value={otp} onChange={setOtp} variant="light" interactive={ctx.interactive} />
                      <Btn
                        tone={T}
                        variant="ink"
                        full
                        className="!h-[48px] !rounded-[12px]"
                        onClick={() => navigate("verified")}
                      >
                        Confirm SMS code
                      </Btn>
                    </div>
                  </div>
                </div>
              </div>
            </Rise>
          </div>

          <Rise
            i={2}
            className="mt-auto bg-[#fffdf8] border-t border-[rgba(28,25,23,0.09)] px-5 pt-3.5 pb-5 shadow-[0_-8px_24px_-12px_rgba(28,25,23,0.08)]"
          >
            <Btn
              tone={T}
              variant="primary"
              full
              iconRight={<ArrowRight size={18} />}
              onClick={() => navigate("verified")}
              className="!h-[52px] !rounded-[14px] !text-[15px] shadow-[0_12px_26px_-10px_rgba(234,88,12,0.72)]"
            >
              Open link (demo)
            </Btn>
            <div className="mt-3 flex justify-start">
              <BackLink tone={T} onClick={() => navigate("login")}>
                Back to sign in
              </BackLink>
            </div>
          </Rise>
        </div>
      ) : (
        <>
          <Rise i={1}>
            <Btn
              tone={T}
              variant="primary"
              full
              iconRight={<ArrowRight size={18} />}
              onClick={() => navigate("verified")}
              className="!h-[49px] !rounded-[12px] shadow-[0_12px_26px_-10px_rgba(234,88,12,0.72)]"
            >
              Open link (demo)
            </Btn>
          </Rise>

          <Rise i={2} className="mt-5 pt-5 border-t border-[rgba(28,25,23,0.08)]">
            <div className="rounded-[14px] border border-[rgba(28,25,23,0.1)] bg-[#f6f1e6]/55 overflow-hidden transition-colors hover:bg-[#f6f1e6]/80">
              <button
                type="button"
                onClick={() => updateData("checkEmailShowPhone", !data.checkEmailShowPhone)}
                className="w-full px-3.5 py-3 flex items-center justify-between gap-3 text-left cursor-pointer"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="w-9 h-9 rounded-[10px] bg-[#fffdf8] border border-[rgba(28,25,23,0.08)] text-[#ea580c] flex items-center justify-center shrink-0 shadow-[0_2px_6px_rgba(28,25,23,0.05)]">
                    <MessageSquare size={17} />
                  </span>
                  <span className="text-[13.5px] font-semibold text-[#1c1917] truncate">
                    {data.checkEmailShowPhone ? "Hide SMS code" : `Verify by SMS instead ····${lastFour}`}
                  </span>
                </div>
                <ChevronDown
                  size={17}
                  className={`shrink-0 text-[rgba(28,25,23,0.48)] transition-transform duration-300 ${
                    data.checkEmailShowPhone ? "rotate-180 text-[#ea580c]" : ""
                  }`}
                />
              </button>

              <div className={`accordion ${data.checkEmailShowPhone ? "open" : ""}`}>
                <div>
                  <div className="px-3.5 pb-4 pt-3.5 border-t border-dashed border-[rgba(28,25,23,0.16)] bg-[#fffdf8]/75 space-y-3.5 [&_input]:h-[48px] [&_input]:rounded-[11px] [&_input]:bg-[#fffdf8] [&_input]:focus:bg-[#fffdf8]">
                    <OtpDigits value={otp} onChange={setOtp} variant="light" interactive={ctx.interactive} />
                    <Btn
                      tone={T}
                      variant="ink"
                      full
                      className="!h-[45px] !rounded-[11px]"
                      onClick={() => navigate("verified")}
                    >
                      Confirm SMS code
                    </Btn>
                  </div>
                </div>
              </div>
            </div>
          </Rise>
        </>
      )}
    </RedesignedAuthShell>
  );
}

export function ConceptAVerifiedPrevious({ ctx }: { ctx: ScreenRenderContext }) {
  const { data, navigate, viewport } = ctx;
  const mobile = viewport === "mobile";

  return (
    <ConceptAAuthLayout viewport={viewport} data={data} stageMode="business">
      <Rise>
        <Badge tone={T} kind="success" size={76}>
          <Check size={38} strokeWidth={3.5} />
        </Badge>
        <Display tone={T} mobile={mobile} className="mt-6">
          {"Email\nverified."}
        </Display>
        <Lede tone={T} className="mt-3">
          Two minutes of setup and you can send your first live quote.
        </Lede>
      </Rise>

      <Rise i={1} className="mt-7">
        <div className="flex items-center justify-between text-[12.5px] mb-2">
          <span className="text-[#c2410c]">Activation</span>
          <span className="text-[rgba(28,25,23,0.55)]">1 of 3 done</span>
        </div>
        <div className="h-2 rounded-full bg-[#ece5d4] overflow-hidden">
          <div className="grow-x h-full w-1/3 rounded-full bg-[#ea580c]" />
        </div>
      </Rise>

      <Rise i={2} className="mt-8">
        <Btn
          tone={T}
          variant="primary"
          full
          iconRight={<ArrowRight size={18} />}
          onClick={() => navigate("onboarding-business-prev")}
        >
          Start activation
        </Btn>
      </Rise>
    </ConceptAAuthLayout>
  );
}

export function ConceptAVerified({ ctx }: { ctx: ScreenRenderContext }) {
  const { data, navigate, viewport } = ctx;
  const mobile = viewport === "mobile";

  return (
    <RedesignedAuthShell
      mobile={mobile}
      interactive={ctx.interactive}
      mobileHeroTitle={
        <div className="flex items-center gap-3.5">
          <div className="w-[50px] h-[50px] rounded-[15px] bg-[#15803d] text-white flex items-center justify-center shrink-0 ring-4 ring-[#dcfce7] shadow-[0_8px_18px_-8px_rgba(21,128,61,0.55)]">
            <Check size={26} strokeWidth={3.2} />
          </div>
          <span>{"Email\nverified."}</span>
        </div>
      }
      mobileHeroLede="Two minutes of setup and you can send your first live quote."
      showcaseHeadline={"Your name on\nevery quote."}
      showcaseLede="This is the letterhead customers see on every quote, invoice and payment page."
      showcaseCard={<LetterheadTicketCard data={data} />}
      desktopHeader={
        <Rise className="mb-6">
          <div className="flex items-center gap-4">
            <div className="w-[56px] h-[56px] rounded-[16px] bg-[#15803d] text-white flex items-center justify-center shrink-0 ring-4 ring-[#dcfce7] shadow-[0_10px_22px_-10px_rgba(21,128,61,0.6)]">
              <Check size={28} strokeWidth={3.2} />
            </div>
            <Display tone={T} className="!text-[34px] !leading-[1.03] tracking-[-0.03em]">
              {"Email\nverified."}
            </Display>
          </div>
          <Lede tone={T} className="mt-4 !text-[14.5px]">
            Two minutes of setup and you can send your first live quote.
          </Lede>
        </Rise>
      }
    >
      {mobile ? (
        <div className="flex-1 flex flex-col">
          <div className="px-5 pb-5">
            <Rise i={1}>
              <div className="rounded-[18px] bg-[#fffdf8] border border-[rgba(28,25,23,0.09)] shadow-[0_6px_18px_-10px_rgba(28,25,23,0.1)] p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[13px] font-semibold text-[#c2410c]">Activation</span>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#f6f1e6] border border-[rgba(28,25,23,0.08)] text-[12px] font-medium text-[#1c1917]">
                    1 of 3 done
                  </span>
                </div>
                <div className="mt-3.5 grid grid-cols-3 gap-2">
                  <div className="h-2.5 rounded-full bg-[#e5dcc8] overflow-hidden">
                    <div className="grow-x h-full w-full rounded-full bg-[#ea580c]" />
                  </div>
                  <div className="h-2.5 rounded-full bg-[#e5dcc8]" />
                  <div className="h-2.5 rounded-full bg-[#e5dcc8]" />
                </div>
              </div>
            </Rise>
          </div>

          <Rise
            i={2}
            className="mt-auto bg-[#fffdf8] border-t border-[rgba(28,25,23,0.09)] px-5 py-4 shadow-[0_-8px_24px_-12px_rgba(28,25,23,0.08)]"
          >
            <Btn
              tone={T}
              variant="primary"
              full
              iconRight={<ArrowRight size={18} />}
              onClick={() => navigate("onboarding-business")}
              className="!h-[52px] !rounded-[14px] !text-[15px] shadow-[0_12px_26px_-10px_rgba(234,88,12,0.72)]"
            >
              Start activation
            </Btn>
          </Rise>
        </div>
      ) : (
        <>
          <Rise i={1}>
            <div className="rounded-[16px] bg-[#f6f1e6] border border-[rgba(28,25,23,0.09)] p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.65)]">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[13px] font-semibold text-[#c2410c]">Activation</span>
                <span className="px-2.5 py-0.5 rounded-full bg-[#fffdf8] border border-[rgba(28,25,23,0.08)] text-[12px] font-medium text-[#1c1917]">
                  1 of 3 done
                </span>
              </div>
              <div className="mt-3.5 grid grid-cols-3 gap-2">
                <div className="h-2.5 rounded-full bg-[#e5dcc8] overflow-hidden">
                  <div className="grow-x h-full w-full rounded-full bg-[#ea580c]" />
                </div>
                <div className="h-2.5 rounded-full bg-[#e5dcc8]" />
                <div className="h-2.5 rounded-full bg-[#e5dcc8]" />
              </div>
            </div>
          </Rise>

          <Rise i={2} className="mt-6">
            <Btn
              tone={T}
              variant="primary"
              full
              iconRight={<ArrowRight size={18} />}
              onClick={() => navigate("onboarding-business")}
              className="!h-[49px] !rounded-[12px] shadow-[0_12px_26px_-10px_rgba(234,88,12,0.72)]"
            >
              Start activation
            </Btn>
          </Rise>
        </>
      )}
    </RedesignedAuthShell>
  );
}

export function ConceptAForgotPasswordPrevious({ ctx }: { ctx: ScreenRenderContext }) {
  const { data, updateData, navigate, viewport } = ctx;
  const mobile = viewport === "mobile";

  return (
    <ConceptAAuthLayout viewport={viewport} data={data} stageMode="security">
      <Rise>
        <BackLink
          tone={T}
          onClick={() => {
            updateData("forgotSent", false);
            navigate("login-prev");
          }}
        />
      </Rise>

      <div key={data.forgotSent ? "sent" : "form"} className="proto-swap">
        {!data.forgotSent ? (
          <>
            <Rise i={1} className="mt-5">
              <Display tone={T} mobile={mobile}>
                {"Reset your\npassword"}
              </Display>
              <Lede tone={T} className="mt-3">
                Enter your email and we&apos;ll send a recovery link that works for one hour.
              </Lede>
            </Rise>
            <Rise i={2}>
              <form
                className="mt-7 space-y-5"
                onSubmit={(e) => {
                  e.preventDefault();
                  updateData("forgotSent", true);
                }}
              >
                <Field
                  tone={T}
                  label="Work email"
                  type="email"
                  value={data.email}
                  onChange={(v) => updateData("email", v)}
                  placeholder="dave@dharrisbuilders.co.uk"
                />
                <Btn tone={T} variant="ink" type="submit" full iconRight={<ArrowRight size={18} />}>
                  Send reset link
                </Btn>
              </form>
            </Rise>
          </>
        ) : (
          <Rise i={1} className="mt-5">
            <Badge tone={T} kind="success" size={72}>
              <MailCheck size={34} />
            </Badge>
            <Display tone={T} mobile={mobile} className="mt-6">
              {"Link on\nits way."}
            </Display>
            <Lede tone={T} className="mt-3">
              Sent to <strong className="text-[#1c1917]">{data.email}</strong>.
            </Lede>
            <Btn
              tone={T}
              variant="primary"
              full
              iconRight={<ArrowRight size={18} />}
              className="mt-7"
              onClick={() => {
                updateData("resetState", "form");
                navigate("reset-password-prev");
              }}
            >
              Open reset link
            </Btn>
          </Rise>
        )}
      </div>
    </ConceptAAuthLayout>
  );
}

export function ConceptAForgotPassword({ ctx }: { ctx: ScreenRenderContext }) {
  const { data, updateData, navigate, viewport } = ctx;
  const mobile = viewport === "mobile";

  const handleBack = () => {
    updateData("forgotSent", false);
    navigate("login");
  };

  return (
    <RedesignedAuthShell
      mobile={mobile}
      reverse
      interactive={ctx.interactive}
      mobileHeroTitle={
        <div key={data.forgotSent ? "sent-mtitle" : "form-mtitle"} className="proto-swap">
          {data.forgotSent ? (
            <div className="flex items-center gap-3.5">
              <div className="w-[50px] h-[50px] rounded-[15px] bg-[#15803d] text-white flex items-center justify-center shrink-0 ring-4 ring-[#dcfce7] shadow-[0_8px_18px_-8px_rgba(21,128,61,0.55)]">
                <MailCheck size={23} />
              </div>
              <span>{"Link on\nits way."}</span>
            </div>
          ) : (
            <div className="flex items-center gap-3.5">
              <div className="w-[50px] h-[50px] rounded-[15px] bg-[#ea580c] text-white flex items-center justify-center shrink-0 ring-4 ring-[#fff0e3] shadow-[0_8px_18px_-8px_rgba(234,88,12,0.55)]">
                <KeyRound size={23} />
              </div>
              <span>{"Reset your\npassword"}</span>
            </div>
          )}
        </div>
      }
      mobileHeroLede={
        <div key={data.forgotSent ? "sent-mlede" : "form-mlede"} className="proto-swap">
          {data.forgotSent ? (
            <>
              Sent to <strong className="text-[#1c1917]">{data.email}</strong>.
            </>
          ) : (
            "Enter your email and we'll send a recovery link that works for one hour."
          )}
        </div>
      }
      showcaseHeadline={"Your books,\nlocked down."}
      showcaseLede="Every login is checked twice, so your quotes, jobs and payouts stay yours."
      showcaseCard={<SecurityTicketCard email={data.email} mobile={data.mobile} channel="email" />}
      desktopHeader={
        <Rise className="mb-6">
          <div className="mb-5 flex justify-start">
            <BackLink tone={T} onClick={handleBack} />
          </div>
          <div key={data.forgotSent ? "sent-dhead" : "form-dhead"} className="proto-swap">
            {data.forgotSent ? (
              <>
                <div className="flex items-center gap-4">
                  <div className="w-[56px] h-[56px] rounded-[16px] bg-[#15803d] text-white flex items-center justify-center shrink-0 ring-4 ring-[#dcfce7] shadow-[0_10px_22px_-10px_rgba(21,128,61,0.6)]">
                    <MailCheck size={26} />
                  </div>
                  <Display tone={T} className="!text-[34px] !leading-[1.03] tracking-[-0.03em]">
                    {"Link on\nits way."}
                  </Display>
                </div>
                <Lede tone={T} className="mt-4 !text-[14.5px]">
                  Sent to <strong className="text-[#1c1917]">{data.email}</strong>.
                </Lede>
              </>
            ) : (
              <>
                <div className="flex items-center gap-4">
                  <div className="w-[56px] h-[56px] rounded-[16px] bg-[#ea580c] text-white flex items-center justify-center shrink-0 ring-4 ring-[#fff0e3] shadow-[0_10px_22px_-10px_rgba(234,88,12,0.6)]">
                    <KeyRound size={26} />
                  </div>
                  <Display tone={T} className="!text-[34px] !leading-[1.03] tracking-[-0.03em]">
                    {"Reset your\npassword"}
                  </Display>
                </div>
                <Lede tone={T} className="mt-4 !text-[14.5px]">
                  Enter your email and we&apos;ll send a recovery link that works for one hour.
                </Lede>
              </>
            )}
          </div>
        </Rise>
      }
    >
      {mobile ? (
        <div key={data.forgotSent ? "sent-mob" : "form-mob"} className="proto-swap flex-1 flex flex-col">
          {!data.forgotSent ? (
            <form
              className="flex-1 flex flex-col"
              onSubmit={(e) => {
                e.preventDefault();
                updateData("forgotSent", true);
              }}
            >
              <div className="px-5 pb-5">
                <div className="rounded-[20px] bg-[#fffdf8] border border-[rgba(28,25,23,0.09)] shadow-[0_4px_16px_-8px_rgba(28,25,23,0.1)] p-4">
                  <Field
                    tone={T}
                    label="Work email"
                    type="email"
                    value={data.email}
                    onChange={(v) => updateData("email", v)}
                    placeholder="dave@dharrisbuilders.co.uk"
                    inputClassName="h-[48px] rounded-[12px] bg-[#f6f1e6]/45 focus:bg-[#fffdf8]"
                  />
                </div>
              </div>

              <div className="mt-auto bg-[#fffdf8] border-t border-[rgba(28,25,23,0.09)] px-5 pt-3.5 pb-5 shadow-[0_-8px_24px_-12px_rgba(28,25,23,0.08)]">
                <Btn
                  tone={T}
                  variant="primary"
                  type="submit"
                  full
                  iconRight={<ArrowRight size={18} />}
                  className="!h-[52px] !rounded-[14px] !text-[15px] shadow-[0_12px_26px_-10px_rgba(234,88,12,0.72)]"
                >
                  Send reset link
                </Btn>
                <div className="mt-3 flex justify-start">
                  <BackLink tone={T} onClick={handleBack} />
                </div>
              </div>
            </form>
          ) : (
            <div className="mt-auto bg-[#fffdf8] border-t border-[rgba(28,25,23,0.09)] px-5 pt-3.5 pb-5 shadow-[0_-8px_24px_-12px_rgba(28,25,23,0.08)]">
              <Btn
                tone={T}
                variant="primary"
                full
                iconRight={<ArrowRight size={18} />}
                className="!h-[52px] !rounded-[14px] !text-[15px] shadow-[0_12px_26px_-10px_rgba(234,88,12,0.72)]"
                onClick={() => {
                  updateData("resetState", "form");
                  navigate("reset-password");
                }}
              >
                Open reset link
              </Btn>
              <div className="mt-3 flex justify-start">
                <BackLink tone={T} onClick={handleBack} />
              </div>
            </div>
          )}
        </div>
      ) : (
        <div key={data.forgotSent ? "sent-desk" : "form-desk"} className="proto-swap">
          {!data.forgotSent ? (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                updateData("forgotSent", true);
              }}
            >
              <div className="rounded-[16px] bg-[#f6f1e6] border border-[rgba(28,25,23,0.09)] p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.65)]">
                <Field
                  tone={T}
                  label="Work email"
                  type="email"
                  value={data.email}
                  onChange={(v) => updateData("email", v)}
                  placeholder="dave@dharrisbuilders.co.uk"
                  inputClassName="h-[46px] rounded-[11px] bg-[#fffdf8] focus:bg-[#fffdf8]"
                />
              </div>

              <Btn
                tone={T}
                variant="primary"
                type="submit"
                full
                iconRight={<ArrowRight size={18} />}
                className="mt-5 !h-[49px] !rounded-[12px] shadow-[0_12px_26px_-10px_rgba(234,88,12,0.72)]"
              >
                Send reset link
              </Btn>
            </form>
          ) : (
            <Btn
              tone={T}
              variant="primary"
              full
              iconRight={<ArrowRight size={18} />}
              className="!h-[49px] !rounded-[12px] shadow-[0_12px_26px_-10px_rgba(234,88,12,0.72)]"
              onClick={() => {
                updateData("resetState", "form");
                navigate("reset-password");
              }}
            >
              Open reset link
            </Btn>
          )}
        </div>
      )}
    </RedesignedAuthShell>
  );
}

export function ConceptAResetPasswordPrevious({ ctx }: { ctx: ScreenRenderContext }) {
  const { data, updateData, navigate, viewport } = ctx;
  const mobile = viewport === "mobile";
  const [pass, setPass] = useState("TradePact2026!");
  const [confirm, setConfirm] = useState("TradePact2026!");
  const [show, setShow] = useState(false);

  return (
    <ConceptAAuthLayout viewport={viewport} data={data} stageMode="security">
      {ctx.interactive && (
        <div className="mb-6">
          <div className="text-[12px] text-[rgba(28,25,23,0.45)] mb-1.5">
            Demo state
          </div>
          <Segmented
            tone={T}
            value={data.resetState}
            onChange={(v) => updateData("resetState", v)}
            options={[
              { value: "form", label: "Form" },
              { value: "expired", label: "Expired" },
              { value: "success", label: "Done" },
            ]}
          />
        </div>
      )}

      <div key={data.resetState} className="proto-swap">
        {data.resetState === "expired" ? (
          <Rise>
            <Badge tone={T} kind="danger" size={72}>
              <ShieldAlert size={34} />
            </Badge>
            <Display tone={T} mobile={mobile} className="mt-6">
              {"Link\nexpired."}
            </Display>
            <Lede tone={T} className="mt-3">
              Recovery links only work for one hour. Request a fresh one.
            </Lede>
            <Btn
              tone={T}
              variant="ink"
              full
              className="mt-7"
              onClick={() => {
                updateData("forgotSent", false);
                navigate("forgot-password-prev");
              }}
            >
              Request new link
            </Btn>
          </Rise>
        ) : data.resetState === "success" ? (
          <Rise>
            <Badge tone={T} kind="success" size={76}>
              <Check size={38} strokeWidth={3.5} />
            </Badge>
            <Display tone={T} mobile={mobile} className="mt-6">
              {"Password\nupdated."}
            </Display>
            <Lede tone={T} className="mt-3">
              You&apos;re all set. Sign in with your new password.
            </Lede>
            <Btn
              tone={T}
              variant="primary"
              full
              iconRight={<ArrowRight size={18} />}
              className="mt-7"
              onClick={() => navigate("login-prev")}
            >
              Sign in
            </Btn>
          </Rise>
        ) : (
          <>
            <Rise>
              <Display tone={T} mobile={mobile}>
                {"Set a new\npassword"}
              </Display>
              <Lede tone={T} className="mt-3">
                Pick something you don&apos;t use anywhere else.
              </Lede>
            </Rise>
            <Rise i={1}>
              <form
                className="mt-7 space-y-4"
                onSubmit={(e) => {
                  e.preventDefault();
                  updateData("resetState", "success");
                }}
              >
                <div>
                  <Field
                    tone={T}
                    label="New password"
                    type={show ? "text" : "password"}
                    value={pass}
                    onChange={setPass}
                    placeholder="New password"
                    suffix={<PassToggle show={show} onToggle={() => setShow((s) => !s)} />}
                  />
                  <StrengthMeter password={pass} />
                </div>
                <Field
                  tone={T}
                  label="Confirm password"
                  type={show ? "text" : "password"}
                  value={confirm}
                  onChange={setConfirm}
                  placeholder="Confirm password"
                />
                <Btn tone={T} variant="ink" type="submit" full iconRight={<ArrowRight size={18} />} className="!mt-6">
                  Save password
                </Btn>
              </form>
            </Rise>
          </>
        )}
      </div>
    </ConceptAAuthLayout>
  );
}

export function ConceptAResetPassword({ ctx }: { ctx: ScreenRenderContext }) {
  const { data, updateData, navigate, viewport } = ctx;
  const mobile = viewport === "mobile";
  const [pass, setPass] = useState("TradePact2026!");
  const [confirm, setConfirm] = useState("TradePact2026!");
  const [show, setShow] = useState(false);

  const switcherControl = ctx.interactive ? (
    <div className={mobile ? "px-5 pb-4" : "mb-5"}>
      <div className="text-[12px] text-[rgba(28,25,23,0.5)] mb-1.5">Demo state</div>
      <Segmented
        tone={T}
        accent
        value={data.resetState}
        onChange={(v) => updateData("resetState", v)}
        options={[
          { value: "form", label: "Form" },
          { value: "expired", label: "Expired" },
          { value: "success", label: "Done" },
        ]}
      />
    </div>
  ) : null;

  return (
    <RedesignedAuthShell
      mobile={mobile}
      interactive={ctx.interactive}
      mobileHeroTitle={
        <div key={`${data.resetState}-mtitle`} className="proto-swap">
          {data.resetState === "expired" ? (
            <div className="flex items-center gap-3.5">
              <div className="w-[50px] h-[50px] rounded-[15px] bg-[#dc2626] text-white flex items-center justify-center shrink-0 ring-4 ring-[#fee2e2] shadow-[0_8px_18px_-8px_rgba(220,38,38,0.55)]">
                <ShieldAlert size={24} />
              </div>
              <span>{"Link\nexpired."}</span>
            </div>
          ) : data.resetState === "success" ? (
            <div className="flex items-center gap-3.5">
              <div className="w-[50px] h-[50px] rounded-[15px] bg-[#15803d] text-white flex items-center justify-center shrink-0 ring-4 ring-[#dcfce7] shadow-[0_8px_18px_-8px_rgba(21,128,61,0.55)]">
                <Check size={26} strokeWidth={3.2} />
              </div>
              <span>{"Password\nupdated."}</span>
            </div>
          ) : (
            <div className="flex items-center gap-3.5">
              <div className="w-[50px] h-[50px] rounded-[15px] bg-[#ea580c] text-white flex items-center justify-center shrink-0 ring-4 ring-[#fff0e3] shadow-[0_8px_18px_-8px_rgba(234,88,12,0.55)]">
                <KeyRound size={23} />
              </div>
              <span>{"Set a new\npassword"}</span>
            </div>
          )}
        </div>
      }
      mobileHeroLede={
        <div key={`${data.resetState}-mlede`} className="proto-swap">
          {data.resetState === "expired"
            ? "Recovery links only work for one hour. Request a fresh one."
            : data.resetState === "success"
              ? "You're all set. Sign in with your new password."
              : "Pick something you don't use anywhere else."}
        </div>
      }
      showcaseHeadline={"Your books,\nlocked down."}
      showcaseLede="Every login is checked twice, so your quotes, jobs and payouts stay yours."
      showcaseCard={<SecurityTicketCard email={data.email} mobile={data.mobile} channel="email" />}
      desktopHeader={
        <>
          {switcherControl}
          <div key={`${data.resetState}-dhead`} className="proto-swap mb-5">
            {data.resetState === "expired" ? (
              <>
                <div className="flex items-center gap-4">
                  <div className="w-[56px] h-[56px] rounded-[16px] bg-[#dc2626] text-white flex items-center justify-center shrink-0 ring-4 ring-[#fee2e2] shadow-[0_10px_22px_-10px_rgba(220,38,38,0.6)]">
                    <ShieldAlert size={26} />
                  </div>
                  <Display tone={T} className="!text-[34px] !leading-[1.03] tracking-[-0.03em]">
                    {"Link\nexpired."}
                  </Display>
                </div>
                <Lede tone={T} className="mt-4 !text-[14.5px]">
                  Recovery links only work for one hour. Request a fresh one.
                </Lede>
              </>
            ) : data.resetState === "success" ? (
              <>
                <div className="flex items-center gap-4">
                  <div className="w-[56px] h-[56px] rounded-[16px] bg-[#15803d] text-white flex items-center justify-center shrink-0 ring-4 ring-[#dcfce7] shadow-[0_10px_22px_-10px_rgba(21,128,61,0.6)]">
                    <Check size={28} strokeWidth={3.2} />
                  </div>
                  <Display tone={T} className="!text-[34px] !leading-[1.03] tracking-[-0.03em]">
                    {"Password\nupdated."}
                  </Display>
                </div>
                <Lede tone={T} className="mt-4 !text-[14.5px]">
                  You&apos;re all set. Sign in with your new password.
                </Lede>
              </>
            ) : (
              <>
                <div className="flex items-center gap-4">
                  <div className="w-[56px] h-[56px] rounded-[16px] bg-[#ea580c] text-white flex items-center justify-center shrink-0 ring-4 ring-[#fff0e3] shadow-[0_10px_22px_-10px_rgba(234,88,12,0.6)]">
                    <KeyRound size={26} />
                  </div>
                  <Display tone={T} className="!text-[34px] !leading-[1.03] tracking-[-0.03em]">
                    {"Set a new\npassword"}
                  </Display>
                </div>
                <Lede tone={T} className="mt-4 !text-[14.5px]">
                  Pick something you don&apos;t use anywhere else.
                </Lede>
              </>
            )}
          </div>
        </>
      }
    >
      {mobile ? (
        <div className="flex-1 flex flex-col">
          {switcherControl}
          <div key={`${data.resetState}-mob`} className="proto-swap flex-1 flex flex-col">
            {data.resetState === "expired" ? (
              <div className="mt-auto bg-[#fffdf8] border-t border-[rgba(28,25,23,0.09)] px-5 py-4 shadow-[0_-8px_24px_-12px_rgba(28,25,23,0.08)]">
                <Btn
                  tone={T}
                  variant="ink"
                  full
                  className="!h-[52px] !rounded-[14px] !text-[15px] shadow-[0_12px_26px_-12px_rgba(28,25,23,0.5)]"
                  onClick={() => {
                    updateData("forgotSent", false);
                    navigate("forgot-password");
                  }}
                >
                  Request new link
                </Btn>
              </div>
            ) : data.resetState === "success" ? (
              <div className="mt-auto bg-[#fffdf8] border-t border-[rgba(28,25,23,0.09)] px-5 py-4 shadow-[0_-8px_24px_-12px_rgba(28,25,23,0.08)]">
                <Btn
                  tone={T}
                  variant="primary"
                  full
                  iconRight={<ArrowRight size={18} />}
                  className="!h-[52px] !rounded-[14px] !text-[15px] shadow-[0_12px_26px_-10px_rgba(234,88,12,0.72)]"
                  onClick={() => navigate("login")}
                >
                  Sign in
                </Btn>
              </div>
            ) : (
              <form
                className="flex-1 flex flex-col"
                onSubmit={(e) => {
                  e.preventDefault();
                  updateData("resetState", "success");
                }}
              >
                <div className="px-5 pb-5">
                  <div className="rounded-[20px] bg-[#fffdf8] border border-[rgba(28,25,23,0.09)] shadow-[0_4px_16px_-8px_rgba(28,25,23,0.1)] p-4 space-y-4">
                    <div>
                      <Field
                        tone={T}
                        label="New password"
                        type={show ? "text" : "password"}
                        value={pass}
                        onChange={setPass}
                        placeholder="New password"
                        inputClassName="h-[48px] rounded-[12px] bg-[#f6f1e6]/45 focus:bg-[#fffdf8]"
                        suffix={<PassToggle show={show} onToggle={() => setShow((s) => !s)} />}
                      />
                      <StrengthMeter password={pass} />
                    </div>
                    <Field
                      tone={T}
                      label="Confirm password"
                      type={show ? "text" : "password"}
                      value={confirm}
                      onChange={setConfirm}
                      placeholder="Confirm password"
                      inputClassName="h-[48px] rounded-[12px] bg-[#f6f1e6]/45 focus:bg-[#fffdf8]"
                    />
                  </div>
                </div>

                <div className="mt-auto bg-[#fffdf8] border-t border-[rgba(28,25,23,0.09)] px-5 py-4 shadow-[0_-8px_24px_-12px_rgba(28,25,23,0.08)]">
                  <Btn
                    tone={T}
                    variant="primary"
                    type="submit"
                    full
                    iconRight={<ArrowRight size={18} />}
                    className="!h-[52px] !rounded-[14px] !text-[15px] shadow-[0_12px_26px_-10px_rgba(234,88,12,0.72)]"
                  >
                    Save password
                  </Btn>
                </div>
              </form>
            )}
          </div>
        </div>
      ) : (
        <div key={`${data.resetState}-desk`} className="proto-swap">
          {data.resetState === "expired" ? (
            <Btn
              tone={T}
              variant="ink"
              full
              className="!h-[49px] !rounded-[12px] shadow-[0_12px_26px_-12px_rgba(28,25,23,0.45)]"
              onClick={() => {
                updateData("forgotSent", false);
                navigate("forgot-password");
              }}
            >
              Request new link
            </Btn>
          ) : data.resetState === "success" ? (
            <Btn
              tone={T}
              variant="primary"
              full
              iconRight={<ArrowRight size={18} />}
              className="!h-[49px] !rounded-[12px] shadow-[0_12px_26px_-10px_rgba(234,88,12,0.72)]"
              onClick={() => navigate("login")}
            >
              Sign in
            </Btn>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                updateData("resetState", "success");
              }}
            >
              <div className="rounded-[16px] bg-[#f6f1e6] border border-[rgba(28,25,23,0.09)] p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.65)] space-y-3.5">
                <div>
                  <Field
                    tone={T}
                    label="New password"
                    type={show ? "text" : "password"}
                    value={pass}
                    onChange={setPass}
                    placeholder="New password"
                    inputClassName="h-[46px] rounded-[11px] bg-[#fffdf8] focus:bg-[#fffdf8]"
                    suffix={<PassToggle show={show} onToggle={() => setShow((s) => !s)} />}
                  />
                  <StrengthMeter password={pass} />
                </div>
                <Field
                  tone={T}
                  label="Confirm password"
                  type={show ? "text" : "password"}
                  value={confirm}
                  onChange={setConfirm}
                  placeholder="Confirm password"
                  inputClassName="h-[46px] rounded-[11px] bg-[#fffdf8] focus:bg-[#fffdf8]"
                />
              </div>

              <Btn
                tone={T}
                variant="primary"
                type="submit"
                full
                iconRight={<ArrowRight size={18} />}
                className="mt-5 !h-[49px] !rounded-[12px] shadow-[0_12px_26px_-10px_rgba(234,88,12,0.72)]"
              >
                Save password
              </Btn>
            </form>
          )}
        </div>
      )}
    </RedesignedAuthShell>
  );
}
