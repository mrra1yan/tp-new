import React from "react";
import type { ScreenId } from "../data/screens";
import type { ScreenRenderContext } from "../context/FlowContext";
import {
  ConceptACheckEmail,
  ConceptACheckEmailPrevious,
  ConceptAForgotPassword,
  ConceptAForgotPasswordPrevious,
  ConceptALogin,
  ConceptALoginPrevious,
  ConceptAResetPassword,
  ConceptAResetPasswordPrevious,
  ConceptASignup,
  ConceptASignupPrevious,
  ConceptATwoFactor,
  ConceptATwoFactorPrevious,
  ConceptAVerified,
  ConceptAVerifiedPrevious,
  ConceptAVerifyEmail,
  ConceptAVerifyEmailPrevious,
} from "./conceptA/ConceptAAuthScreens";
import {
  ConceptABusiness,
  ConceptADashboardReady,
  ConceptAFirstQuote,
  ConceptAPayments,
  ConceptATax,
  ConceptATerms,
} from "./conceptA/ConceptAOnboardingScreens";
import {
  ConceptBCheckEmail,
  ConceptBForgotPassword,
  ConceptBLogin,
  ConceptBResetPassword,
  ConceptBSignup,
  ConceptBTwoFactor,
  ConceptBVerified,
  ConceptBVerifyEmail,
} from "./conceptB/ConceptBAuthScreens";
import {
  ConceptBBusiness,
  ConceptBDashboardReady,
  ConceptBFirstQuote,
  ConceptBPayments,
  ConceptBTax,
  ConceptBTerms,
} from "./conceptB/ConceptBOnboardingScreens";

export function ScreenRenderer({
  screenId,
  ctx,
}: {
  screenId: ScreenId;
  ctx: ScreenRenderContext;
}) {
  if (ctx.concept === "A") {
    switch (screenId) {
      case "login-prev":
        return <ConceptALoginPrevious ctx={ctx} />;
      case "signup-prev":
        return <ConceptASignupPrevious ctx={ctx} />;
      case "two-factor-prev":
        return <ConceptATwoFactorPrevious ctx={ctx} />;
      case "login":
        return <ConceptALogin ctx={ctx} />;
      case "signup":
        return <ConceptASignup ctx={ctx} />;
      case "two-factor":
        return <ConceptATwoFactor ctx={ctx} />;
      case "verify-email-prev":
        return <ConceptAVerifyEmailPrevious ctx={ctx} />;
      case "check-email-prev":
        return <ConceptACheckEmailPrevious ctx={ctx} />;
      case "verified-prev":
        return <ConceptAVerifiedPrevious ctx={ctx} />;
      case "forgot-password-prev":
        return <ConceptAForgotPasswordPrevious ctx={ctx} />;
      case "reset-password-prev":
        return <ConceptAResetPasswordPrevious ctx={ctx} />;
      case "verify-email":
        return <ConceptAVerifyEmail ctx={ctx} />;
      case "check-email":
        return <ConceptACheckEmail ctx={ctx} />;
      case "verified":
        return <ConceptAVerified ctx={ctx} />;
      case "forgot-password":
        return <ConceptAForgotPassword ctx={ctx} />;
      case "reset-password":
        return <ConceptAResetPassword ctx={ctx} />;
      case "onboarding-business-prev":
        return <ConceptABusiness ctx={ctx} prevMode />;
      case "onboarding-tax-prev":
        return <ConceptATax ctx={ctx} prevMode />;
      case "onboarding-payments-prev":
        return <ConceptAPayments ctx={ctx} prevMode />;
      case "onboarding-terms-prev":
        return <ConceptATerms ctx={ctx} prevMode />;
      case "first-quote-prev":
        return <ConceptAFirstQuote ctx={ctx} prevMode />;
      case "onboarding-business":
        return <ConceptABusiness ctx={ctx} />;
      case "onboarding-tax":
        return <ConceptATax ctx={ctx} />;
      case "onboarding-payments":
        return <ConceptAPayments ctx={ctx} />;
      case "onboarding-terms":
        return <ConceptATerms ctx={ctx} />;
      case "first-quote":
        return <ConceptAFirstQuote ctx={ctx} />;
      case "dashboard-ready":
        return <ConceptADashboardReady ctx={ctx} />;
    }
  }

  switch (screenId) {
    case "login-prev":
      return <ConceptBLogin ctx={ctx} prevMode />;
    case "signup-prev":
      return <ConceptBSignup ctx={ctx} prevMode />;
    case "two-factor-prev":
      return <ConceptBTwoFactor ctx={ctx} prevMode />;
    case "login":
      return <ConceptBLogin ctx={ctx} />;
    case "signup":
      return <ConceptBSignup ctx={ctx} />;
    case "two-factor":
      return <ConceptBTwoFactor ctx={ctx} />;
    case "verify-email-prev":
      return <ConceptBVerifyEmail ctx={ctx} prevMode />;
    case "check-email-prev":
      return <ConceptBCheckEmail ctx={ctx} prevMode />;
    case "verified-prev":
      return <ConceptBVerified ctx={ctx} prevMode />;
    case "forgot-password-prev":
      return <ConceptBForgotPassword ctx={ctx} prevMode />;
    case "reset-password-prev":
      return <ConceptBResetPassword ctx={ctx} prevMode />;
    case "verify-email":
      return <ConceptBVerifyEmail ctx={ctx} />;
    case "check-email":
      return <ConceptBCheckEmail ctx={ctx} />;
    case "verified":
      return <ConceptBVerified ctx={ctx} />;
    case "forgot-password":
      return <ConceptBForgotPassword ctx={ctx} />;
    case "reset-password":
      return <ConceptBResetPassword ctx={ctx} />;
    case "onboarding-business-prev":
      return <ConceptBBusiness ctx={ctx} prevMode />;
    case "onboarding-tax-prev":
      return <ConceptBTax ctx={ctx} prevMode />;
    case "onboarding-payments-prev":
      return <ConceptBPayments ctx={ctx} prevMode />;
    case "onboarding-terms-prev":
      return <ConceptBTerms ctx={ctx} prevMode />;
    case "first-quote-prev":
      return <ConceptBFirstQuote ctx={ctx} prevMode />;
    case "onboarding-business":
      return <ConceptBBusiness ctx={ctx} />;
    case "onboarding-tax":
      return <ConceptBTax ctx={ctx} />;
    case "onboarding-payments":
      return <ConceptBPayments ctx={ctx} />;
    case "onboarding-terms":
      return <ConceptBTerms ctx={ctx} />;
    case "first-quote":
      return <ConceptBFirstQuote ctx={ctx} />;
    case "dashboard-ready":
      return <ConceptBDashboardReady ctx={ctx} />;
  }
}
