import React, { useState } from "react";
import { ArrowRight, Check, Eye, EyeOff, MailCheck, ShieldAlert } from "lucide-react";
import type { ScreenRenderContext } from "../../context/FlowContext";
import { ConceptBAuthLayout } from "./ConceptBShell";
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
  TextLink,
} from "../../components/ui";

const T = "night" as const;

function H({ mobile, children }: { mobile: boolean; children: React.ReactNode }) {
  return (
    <Display tone={T} mobile={mobile} size={mobile ? "lg" : "md"} className="mt-3">
      {children}
    </Display>
  );
}

function PassToggle({ show, onToggle }: { show: boolean; onToggle: () => void }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={show ? "Hide password" : "Show password"}
      className="h-9 w-9 rounded-full flex items-center justify-center text-[rgba(28,25,23,0.55)] hover:text-[#1c1917] hover:bg-[rgba(28,25,23,0.1)] cursor-pointer"
    >
      {show ? <Eye size={18} /> : <EyeOff size={18} />}
    </button>
  );
}

export function ConceptBLogin({ ctx, prevMode = false }: { ctx: ScreenRenderContext; prevMode?: boolean }) {
  const { data, updateData, navigate, viewport } = ctx;
  const mobile = viewport === "mobile";
  const [showPass, setShowPass] = useState(false);

  return (
    <ConceptBAuthLayout
      viewport={viewport}
      action={{ label: "Start free trial", kind: "primary", onClick: () => navigate(prevMode ? "signup-prev" : "signup") }}
    >
      <Rise>
        <H mobile={mobile}>Sign in to TradePact</H>
        <Lede tone={T} className="mt-2.5">
          Your quotes, jobs and payouts, right where you left them.
        </Lede>
      </Rise>

      <Rise i={1} className="mt-7">
        <OAuthButtons
          variant="dark"
          onGoogle={() => navigate("dashboard-ready")}
          onApple={() => navigate("dashboard-ready")}
        />
      </Rise>
      <Rise i={2} className="my-6">
        <OrDivider tone={T}>or email</OrDivider>
      </Rise>

      <Rise i={3}>
        <form
          className="space-y-4"
          onSubmit={(e) => {
            e.preventDefault();
            navigate(data.simulate2fa ? (prevMode ? "two-factor-prev" : "two-factor") : "dashboard-ready");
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
              <TextLink tone={T} strong onClick={() => navigate(prevMode ? "forgot-password-prev" : "forgot-password")}>
                Forgot?
              </TextLink>
            }
            type={showPass ? "text" : "password"}
            value={data.password}
            onChange={(v) => updateData("password", v)}
            placeholder="Enter your password"
            suffix={<PassToggle show={showPass} onToggle={() => setShowPass((s) => !s)} />}
          />
          <Btn tone={T} variant="primary" type="submit" full iconRight={<ArrowRight size={19} />} className="!mt-6">
            Sign in
          </Btn>
          <LegalConsent variant="dark" align="center" />
        </form>
      </Rise>
    </ConceptBAuthLayout>
  );
}

export function ConceptBSignup({ ctx, prevMode = false }: { ctx: ScreenRenderContext; prevMode?: boolean }) {
  const { data, updateData, navigate, viewport } = ctx;
  const mobile = viewport === "mobile";
  const [showPass, setShowPass] = useState(false);
  // 2-beat signup: 1) who you are  2) how we reach you + password
  const [beat, setBeat] = useState<1 | 2>(1);

  return (
    <ConceptBAuthLayout
      viewport={viewport}
      action={{ label: "Sign in", onClick: () => navigate(prevMode ? "login-prev" : "login") }}
    >
      <Rise>
        <H mobile={mobile}>{beat === 1 ? "Let's get you set up" : "Nearly there"}</H>
        <div className="mt-4 flex items-center gap-2">
          {[1, 2].map((n) => (
            <span
              key={n}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                n === beat ? "w-10 bg-[#ea580c] " : n < beat ? "w-6 bg-[#f6f1e6]/80" : "w-6 bg-[rgba(28,25,23,0.18)]"
              }`}
            />
          ))}
          <span className="money ml-2 text-[11.5px] text-[rgba(28,25,23,0.45)]">
            {beat} of 2
          </span>
        </div>
      </Rise>

      {beat === 1 ? (
        <div key="beat-1" className="mt-6 tab-slide-left tab-no-rise">
          <OAuthButtons
            variant="dark"
            onGoogle={() => navigate(prevMode ? "onboarding-business-prev" : "onboarding-business")}
            onApple={() => navigate(prevMode ? "onboarding-business-prev" : "onboarding-business")}
          />
          <div className="my-5">
            <OrDivider tone={T}>or email</OrDivider>
          </div>
          <form
            className="space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              setBeat(2);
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
            <Btn tone={T} variant="primary" type="submit" full iconRight={<ArrowRight size={19} />} className="!mt-6">
              Continue
            </Btn>
          </form>
        </div>
      ) : (
        <div key="beat-2" className="mt-6 tab-slide-right tab-no-rise">
          <form
            className="space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              if (data.email) updateData("businessEmail", data.email);
              if (data.mobile) updateData("businessPhone", data.mobile);
              navigate(prevMode ? "verify-email-prev" : "verify-email");
            }}
          >
            <Field
              tone={T}
              label="UK mobile"
              type="tel"
              prefix="+44"
              mono
              value={data.mobile}
              onChange={(v) => updateData("mobile", v)}
              placeholder="07700 900000"
              hint="We text a code to confirm it's you."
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
              <StrengthMeter variant="dark" password={data.password || "Builder2026!"} />
            </div>
            <Btn tone={T} variant="primary" type="submit" full iconRight={<ArrowRight size={19} />} className="!mt-6">
              Start free trial
            </Btn>
            <div className="flex items-center justify-between">
              <TextLink tone={T} hotspot={false} onClick={() => setBeat(1)}>
                ← Back
              </TextLink>
              <LegalConsent variant="dark" align="left" />
            </div>
          </form>
        </div>
      )}
    </ConceptBAuthLayout>
  );
}

export function ConceptBTwoFactor({ ctx, prevMode = false }: { ctx: ScreenRenderContext; prevMode?: boolean }) {
  const { data, updateData, navigate, viewport } = ctx;
  const mobile = viewport === "mobile";
  const [digits, setDigits] = useState<string[]>(["4", "8", "2", "", "", ""]);
  const lastFour = (data.mobile || "07700 904821").replace(/\s/g, "").slice(-4);

  return (
    <ConceptBAuthLayout viewport={viewport}>
      <Rise>
        <BackLink tone={T} onClick={() => navigate(prevMode ? "login-prev" : "login")} />
        <H mobile={mobile}>Enter your security code</H>
        <Lede tone={T} className="mt-2.5">
          Sent to{" "}
          <strong className="text-[#1c1917]">
            {data.twoFaChannel === "sms" ? `phone ending ${lastFour}` : data.email}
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
        <OtpDigits value={digits} onChange={setDigits} variant="dark" interactive={ctx.interactive} />
      </Rise>
      <Rise i={3} className="mt-7">
        <Btn tone={T} variant="primary" full iconRight={<ArrowRight size={19} />} onClick={() => navigate("dashboard-ready")}>
          Verify &amp; sign in
        </Btn>
        <div className="mt-4 text-center">
          <TextLink tone={T} hotspot={false}>
            Didn&apos;t get it? Resend code
          </TextLink>
        </div>
      </Rise>
    </ConceptBAuthLayout>
  );
}

export function ConceptBVerifyEmail({ ctx, prevMode = false }: { ctx: ScreenRenderContext; prevMode?: boolean }) {
  const { data, updateData, navigate, viewport } = ctx;
  const mobile = viewport === "mobile";
  const [digits, setDigits] = useState<string[]>(["4", "8", "2", "9", "", ""]);
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(data.email || "dave@dharrisbuilders.co.uk");

  return (
    <ConceptBAuthLayout viewport={viewport}>
      <Rise>
        <H mobile={mobile}>Confirm your email</H>
        <Lede tone={T} className="mt-2.5">
          We sent a 6-digit code to <strong className="text-[#1c1917]">{data.email}</strong>.
        </Lede>
      </Rise>
      <Rise i={1} className="mt-7">
        <OtpDigits value={digits} onChange={setDigits} variant="dark" interactive={ctx.interactive} />
      </Rise>
      <Rise i={2} className="mt-7">
        <Btn
          tone={T}
          variant="primary"
          full
          iconRight={<ArrowRight size={19} />}
          onClick={() => navigate(prevMode ? "verified-prev" : "verified")}
        >
          Verify email
        </Btn>
        <div className="mt-5 flex items-center justify-center gap-4 flex-wrap">
          <TextLink tone={T} hotspot={false}>
            Resend
          </TextLink>
          <span className="text-[rgba(28,25,23,0.25)]">·</span>
          <TextLink tone={T} strong hotspot={false} onClick={() => setEditing((v) => !v)}>
            Edit email
          </TextLink>
          <span className="text-[rgba(28,25,23,0.25)]">·</span>
          <TextLink tone={T} onClick={() => navigate(prevMode ? "check-email-prev" : "check-email")}>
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
    </ConceptBAuthLayout>
  );
}

export function ConceptBCheckEmail({ ctx, prevMode = false }: { ctx: ScreenRenderContext; prevMode?: boolean }) {
  const { data, updateData, navigate, viewport } = ctx;
  const mobile = viewport === "mobile";
  const [otp, setOtp] = useState<string[]>(["", "", "", "", "", ""]);
  const lastFour = (data.mobile || "07700 904821").replace(/\s/g, "").slice(-4);

  return (
    <ConceptBAuthLayout viewport={viewport}>
      <Rise>
        <Badge tone={T} kind="accent" size={64}>
          <MailCheck size={30} />
        </Badge>
        <H mobile={mobile}>Check your inbox</H>
        <Lede tone={T} className="mt-2.5">
          We sent a sign-in link to <strong className="text-[#1c1917]">{data.email}</strong>.
        </Lede>
      </Rise>
      <Rise i={1} className="mt-7 space-y-3">
        <Btn
          tone={T}
          variant="primary"
          full
          iconRight={<ArrowRight size={19} />}
          onClick={() => navigate(prevMode ? "verified-prev" : "verified")}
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
          <div className="mt-6 pt-6 border-t border-[rgba(28,25,23,0.1)] space-y-4">
            <OtpDigits value={otp} onChange={setOtp} variant="dark" interactive={ctx.interactive} />
            <Btn tone={T} variant="ink" full onClick={() => navigate(prevMode ? "verified-prev" : "verified")}>
              Confirm SMS code
            </Btn>
          </div>
        </div>
      </div>
      <div className="mt-6">
        <BackLink tone={T} onClick={() => navigate(prevMode ? "login-prev" : "login")}>
          Back to sign in
        </BackLink>
      </div>
    </ConceptBAuthLayout>
  );
}

export function ConceptBVerified({ ctx, prevMode = false }: { ctx: ScreenRenderContext; prevMode?: boolean }) {
  const { navigate, viewport } = ctx;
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
        <H mobile={mobile}>Email verified</H>
        <Lede tone={T} className="mt-2.5">
          Two minutes of setup and you can send your first live quote.
        </Lede>
      </Rise>
      <Rise i={1} className="mt-7">
        <div className="flex items-center justify-between text-[12.5px] mb-2.5">
          <span className="text-[#c2410c]">Activation</span>
          <span className="text-[rgba(28,25,23,0.5)]">1 of 3 done</span>
        </div>
        <div className="h-2 rounded-full bg-[rgba(28,25,23,0.1)] overflow-hidden">
          <div className="grow-x h-full w-1/3 rounded-full bg-[#ea580c]" />
        </div>
      </Rise>
      <Rise i={2} className="mt-8">
        <Btn tone={T} variant="primary" full iconRight={<ArrowRight size={19} />} onClick={() => navigate(prevMode ? "onboarding-business-prev" : "onboarding-business")}>
          Start activation
        </Btn>
      </Rise>
    </ConceptBAuthLayout>
  );
}

export function ConceptBForgotPassword({ ctx, prevMode = false }: { ctx: ScreenRenderContext; prevMode?: boolean }) {
  const { data, updateData, navigate, viewport } = ctx;
  const mobile = viewport === "mobile";

  return (
    <ConceptBAuthLayout viewport={viewport}>
      <Rise>
        <BackLink
          tone={T}
          onClick={() => {
            updateData("forgotSent", false);
            navigate(prevMode ? "login-prev" : "login");
          }}
        />
      </Rise>
      <div key={data.forgotSent ? "sent" : "form"} className="proto-swap">
        {!data.forgotSent ? (
          <>
            <Rise i={1}>
              <H mobile={mobile}>Reset your password</H>
              <Lede tone={T} className="mt-2.5">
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
                <Btn tone={T} variant="primary" type="submit" full iconRight={<ArrowRight size={19} />}>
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
            <H mobile={mobile}>Link on its way</H>
            <Lede tone={T} className="mt-2.5">
              Sent to <strong className="text-[#1c1917]">{data.email}</strong>.
            </Lede>
            <Btn
              tone={T}
              variant="primary"
              full
              iconRight={<ArrowRight size={19} />}
              className="mt-7"
              onClick={() => {
                updateData("resetState", "form");
                navigate(prevMode ? "reset-password-prev" : "reset-password");
              }}
            >
              Open reset link
            </Btn>
          </Rise>
        )}
      </div>
    </ConceptBAuthLayout>
  );
}

export function ConceptBResetPassword({ ctx, prevMode = false }: { ctx: ScreenRenderContext; prevMode?: boolean }) {
  const { data, updateData, navigate, viewport } = ctx;
  const mobile = viewport === "mobile";
  const [pass, setPass] = useState("TradePact2026!");
  const [confirm, setConfirm] = useState("TradePact2026!");
  const [show, setShow] = useState(false);

  return (
    <ConceptBAuthLayout viewport={viewport}>
      {ctx.interactive && (
        <div className="mb-6">
          <div className="text-[12px] text-[rgba(28,25,23,0.4)] mb-1.5">Demo state</div>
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
            <H mobile={mobile}>Link expired</H>
            <Lede tone={T} className="mt-2.5">
              Recovery links only work for one hour. Request a fresh one.
            </Lede>
            <Btn
              tone={T}
              variant="primary"
              full
              className="mt-7"
              onClick={() => {
                updateData("forgotSent", false);
                navigate(prevMode ? "forgot-password-prev" : "forgot-password");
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
            <H mobile={mobile}>Password updated</H>
            <Lede tone={T} className="mt-2.5">
              You&apos;re all set. Sign in with your new password.
            </Lede>
            <Btn
              tone={T}
              variant="primary"
              full
              iconRight={<ArrowRight size={19} />}
              className="mt-7"
              onClick={() => navigate(prevMode ? "login-prev" : "login")}
            >
              Sign in
            </Btn>
          </Rise>
        ) : (
          <>
            <Rise>
              <H mobile={mobile}>Set a new password</H>
              <Lede tone={T} className="mt-2.5">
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
                  <StrengthMeter variant="dark" password={pass} />
                </div>
                <Field
                  tone={T}
                  label="Confirm password"
                  type={show ? "text" : "password"}
                  value={confirm}
                  onChange={setConfirm}
                  placeholder="Confirm password"
                />
                <Btn tone={T} variant="primary" type="submit" full iconRight={<ArrowRight size={19} />} className="!mt-6">
                  Save password
                </Btn>
              </form>
            </Rise>
          </>
        )}
      </div>
    </ConceptBAuthLayout>
  );
}
