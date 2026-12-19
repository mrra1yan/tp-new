export type ScreenId =
  | "login-prev"
  | "signup-prev"
  | "two-factor-prev"
  | "login"
  | "signup"
  | "two-factor"
  | "verify-email-prev"
  | "check-email-prev"
  | "verified-prev"
  | "forgot-password-prev"
  | "reset-password-prev"
  | "verify-email"
  | "check-email"
  | "verified"
  | "forgot-password"
  | "reset-password"
  | "onboarding-business-prev"
  | "onboarding-tax-prev"
  | "onboarding-payments-prev"
  | "onboarding-terms-prev"
  | "first-quote-prev"
  | "onboarding-business"
  | "onboarding-tax"
  | "onboarding-payments"
  | "onboarding-terms"
  | "first-quote"
  | "dashboard-ready";

export type ConceptId = "A" | "B";
export type ConceptViewMode = "A" | "B" | "compare";
export type ViewportMode = "desktop" | "mobile";
export type SectionId = "auth-prev" | "auth" | "recovery-prev" | "recovery" | "onboarding-prev" | "onboarding";

export interface ScreenDefinition {
  id: ScreenId;
  code: string;
  title: string;
  shortTitle: string;
  section: SectionId;
  route: string;
  subtitle: string;
  uxHighlightsA: string[];
  uxHighlightsB: string[];
  nextHints: { label: string; target: ScreenId }[];
}

export interface SectionDefinition {
  id: SectionId;
  index: string;
  title: string;
  description: string;
  screens: ScreenId[];
}

export interface FlowConnector {
  id: string;
  from: ScreenId;
  to: ScreenId;
  label?: string;
  dashed?: boolean;
}

export const SECTIONS: SectionDefinition[] = [
  {
    id: "auth-prev",
    index: "01",
    title: "Core Authentication · Previous",
    description: "Previous version — sign in, 14-day trial registration, and two-factor verification.",
    screens: ["login-prev", "signup-prev", "two-factor-prev"],
  },
  {
    id: "auth",
    index: "02",
    title: "Core Authentication · Redesigned",
    description: "New version — redesigned Site Sheet sign in, 14-day trial registration, and two-factor verification.",
    screens: ["login", "signup", "two-factor"],
  },
  {
    id: "recovery-prev",
    index: "03",
    title: "Verification & Recovery · Previous",
    description: "Previous version — email OTP, magic-link fallback with SMS, confirmation, and password reset.",
    screens: ["verify-email-prev", "check-email-prev", "verified-prev", "forgot-password-prev", "reset-password-prev"],
  },
  {
    id: "recovery",
    index: "04",
    title: "Verification & Recovery · Redesigned",
    description: "New version — email OTP, magic-link fallback with SMS, confirmation, and password reset.",
    screens: ["verify-email", "check-email", "verified", "forgot-password", "reset-password"],
  },
  {
    id: "onboarding-prev",
    index: "05",
    title: "Onboarding & First Quote · Previous",
    description: "Previous version — 4-step business setup leading directly into the interactive first quote demo.",
    screens: [
      "onboarding-business-prev",
      "onboarding-tax-prev",
      "onboarding-payments-prev",
      "onboarding-terms-prev",
      "first-quote-prev",
    ],
  },
  {
    id: "onboarding",
    index: "06",
    title: "Onboarding & First Quote · Redesigned",
    description: "New version — 4-step business setup leading directly into the interactive first quote demo.",
    screens: [
      "onboarding-business",
      "onboarding-tax",
      "onboarding-payments",
      "onboarding-terms",
      "first-quote",
    ],
  },
];

export const SCREENS: Record<ScreenId, ScreenDefinition> = {
  "login-prev": {
    id: "login-prev",
    code: "A-01 (Old)",
    title: "Sign In (Previous)",
    shortTitle: "Sign In (Old)",
    section: "auth-prev",
    route: "/auth",
    subtitle: "Previous Site Sheet layout — returning tradespeople with email/password or Google & Apple SSO.",
    uxHighlightsA: [
      "Plain cream header with one 'Start free trial' button. Nothing competes with the form.",
      "Left side is one small card showing a live settlement (signed, 25% deposit, £0 fee) so the value is clear at a glance.",
      "Chunky outlined fields with an orange focus ring, plus a tactile ink Sign in button.",
    ],
    uxHighlightsB: [
      "One white focus card on a plain white page. No background noise.",
      "One orange button. Everything else on the card stays quiet so sign-in is the only thing to do.",
    ],
    nextHints: [
      { label: "Sign In (Normal)", target: "dashboard-ready" },
      { label: "Sign In (2FA On)", target: "two-factor-prev" },
      { label: "Forgot Password", target: "forgot-password-prev" },
      { label: "Start Free Trial", target: "signup-prev" },
    ],
  },
  "signup-prev": {
    id: "signup-prev",
    code: "A-02 (Old)",
    title: "Sign Up (Previous)",
    shortTitle: "Sign Up (Old)",
    section: "auth-prev",
    route: "/auth?mode=signup",
    subtitle: "14-day free trial registration with no credit card required.",
    uxHighlightsA: [
      "Same quiet side card keeps the value in view while the form stays open, with no boxes around fields.",
      "Eyebrow states '14-day free trial · No card' before any field is asked for.",
      "Password strength is a bold three-state bar rather than a rules list.",
    ],
    uxHighlightsB: [
      "Two-beat signup: 1) name and email, 2) mobile and password. Never more than three fields at once.",
      "Progress pips under the heading tell people they're nearly done.",
      "Google and Apple pills sit above the email stack for one-tap signup.",
    ],
    nextHints: [
      { label: "Create Account → OTP", target: "verify-email-prev" },
      { label: "Magic Link Path", target: "check-email-prev" },
      { label: "Google / Apple SSO", target: "onboarding-business-prev" },
    ],
  },
  "two-factor-prev": {
    id: "two-factor-prev",
    code: "A-03 (Old)",
    title: "Two-Factor Auth (Previous)",
    shortTitle: "2FA Code (Old)",
    section: "auth-prev",
    route: "/auth (2FA)",
    subtitle: "Email or SMS 6-digit security verification after password check.",
    uxHighlightsA: [
      "Segmented SMS / Email switcher with the masked number shown in the heading copy.",
      "62px DM Mono OTP tiles with paste support, auto-advance and backspace navigation.",
      "Left sheet explains what 'two checks' means: calm, not scary.",
    ],
    uxHighlightsB: [
      "Large OTP tiles with an orange outline on the active digit, built for one-handed entry on site.",
      "Back link and resend sit below the primary action so nothing competes with Verify.",
    ],
    nextHints: [
      { label: "Confirm Code → App", target: "dashboard-ready" },
      { label: "Back to Sign In", target: "login-prev" },
    ],
  },
  login: {
    id: "login",
    code: "A-01",
    title: "Sign In",
    shortTitle: "Sign In",
    section: "auth",
    route: "/auth",
    subtitle: "Returning tradespeople with email/password or Google & Apple SSO.",
    uxHighlightsA: [
      "Plain cream header with one 'Start free trial' button. Nothing competes with the form.",
      "Left side is one small card showing a live settlement (signed, 25% deposit, £0 fee) so the value is clear at a glance.",
      "Chunky 56px outlined fields with a hard orange focus underline, plus a tactile ink Sign in button.",
    ],
    uxHighlightsB: [
      "One white focus card on a plain white page. No background noise.",
      "One orange button. Everything else on the card stays quiet so sign-in is the only thing to do.",
    ],
    nextHints: [
      { label: "Sign In (Normal)", target: "dashboard-ready" },
      { label: "Sign In (2FA On)", target: "two-factor" },
      { label: "Forgot Password", target: "forgot-password" },
      { label: "Start Free Trial", target: "signup" },
    ],
  },
  signup: {
    id: "signup",
    code: "A-02",
    title: "Sign Up",
    shortTitle: "Sign Up",
    section: "auth",
    route: "/auth?mode=signup",
    subtitle: "14-day free trial registration with no credit card required.",
    uxHighlightsA: [
      "Same quiet side card keeps the value in view while the form stays open, with no boxes around fields.",
      "Eyebrow states '14-day free trial · No card' before any field is asked for.",
      "Password strength is a bold three-state bar rather than a rules list.",
    ],
    uxHighlightsB: [
      "Two-beat signup: 1) name and email, 2) mobile and password. Never more than three fields at once.",
      "Progress pips under the heading tell people they're nearly done.",
      "Google and Apple pills sit above the email stack for one-tap signup.",
    ],
    nextHints: [
      { label: "Create Account → OTP", target: "verify-email" },
      { label: "Magic Link Path", target: "check-email" },
      { label: "Google / Apple SSO", target: "onboarding-business" },
    ],
  },
  "two-factor": {
    id: "two-factor",
    code: "A-03",
    title: "Two-Factor Auth",
    shortTitle: "2FA Code",
    section: "auth",
    route: "/auth (2FA)",
    subtitle: "Email or SMS 6-digit security verification after password check.",
    uxHighlightsA: [
      "Segmented SMS / Email switcher with the masked number shown in the heading copy.",
      "62px DM Mono OTP tiles with paste support, auto-advance and backspace navigation.",
      "Left sheet explains what 'two checks' means: calm, not scary.",
    ],
    uxHighlightsB: [
      "Large OTP tiles with an orange outline on the active digit, built for one-handed entry on site.",
      "Back link and resend sit below the primary action so nothing competes with Verify.",
    ],
    nextHints: [
      { label: "Confirm Code → App", target: "dashboard-ready" },
      { label: "Back to Sign In", target: "login" },
    ],
  },
  "verify-email-prev": {
    id: "verify-email-prev",
    code: "V-01 (Old)",
    title: "Verify Email (Previous)",
    shortTitle: "Verify OTP (Old)",
    section: "recovery-prev",
    route: "/verify-email",
    subtitle: "Previous layout — 6-digit inbox code right after signing up, with inline email edit.",
    uxHighlightsA: [
      "Recipient email is bolded in the lede, with inline 'Edit email' that slides open under the form.",
      "SMS fallback is a visible text link, not buried in a menu.",
      "Demo shortcut 'Fill demo code' lets reviewers test verification in one click.",
    ],
    uxHighlightsB: [
      "Single-purpose card: heading, six tiles, one button.",
      "Typo-fix drawer updates the email without restarting signup.",
    ],
    nextHints: [
      { label: "Confirm Code → Verified", target: "verified-prev" },
      { label: "Try Magic Link Flow", target: "check-email-prev" },
    ],
  },
  "check-email-prev": {
    id: "check-email-prev",
    code: "V-02 (Old)",
    title: "Check Inbox + SMS (Previous)",
    shortTitle: "Check Inbox (Old)",
    section: "recovery-prev",
    route: "/auth/check-email",
    subtitle: "Previous layout — magic-link email confirmation with expandable SMS 6-digit fallback.",
    uxHighlightsA: [
      "Primary 'Open link' action first; the SMS code reveals itself below a dashed tear line only on demand.",
      "Orange mail badge tells you at a glance that something was sent.",
    ],
    uxHighlightsB: [
      "Two clear routes: email link or phone code, separated by whitespace not borders.",
      "OTP area expands smoothly when SMS is chosen, with a back-to-sign-in escape hatch.",
    ],
    nextHints: [
      { label: "Simulate Link Click", target: "verified-prev" },
      { label: "Back to Auth", target: "login-prev" },
    ],
  },
  "verified-prev": {
    id: "verified-prev",
    code: "V-03 (Old)",
    title: "Email Verified (Previous)",
    shortTitle: "Verified (Old)",
    section: "recovery-prev",
    route: "/auth/verified",
    subtitle: "Previous layout — celebratory handoff state redirecting straight into Onboarding.",
    uxHighlightsA: [
      "Soft green success badge, then a slim 'Activation 1 of 3' progress bar.",
      "Single 'Start activation' button: the next step is obvious.",
    ],
    uxHighlightsB: [
      "Green success badge and a slim orange activation bar.",
      "Sets the 2-minute expectation before the user begins setup.",
    ],
    nextHints: [{ label: "Start Onboarding", target: "onboarding-business-prev" }],
  },
  "forgot-password-prev": {
    id: "forgot-password-prev",
    code: "R-01 (Old)",
    title: "Forgot Password (Previous)",
    shortTitle: "Forgot Pass (Old)",
    section: "recovery-prev",
    route: "/auth/forgot-password",
    subtitle: "Previous layout — account recovery email request + helpful sent state with UK phone support.",
    uxHighlightsA: [
      "Heading and one field only. The sent state swaps in a green mail badge and a clear 'Open reset link' action.",
      "Back link resets the state so reviewers can re-run the flow.",
    ],
    uxHighlightsB: [
      "Focused single-field card that transitions into a 'Link on its way' state.",
      "Prototype action opens the reset screen to test the whole recovery loop.",
    ],
    nextHints: [
      { label: "Open Reset Link", target: "reset-password-prev" },
      { label: "Back to Sign In", target: "login-prev" },
    ],
  },
  "reset-password-prev": {
    id: "reset-password-prev",
    code: "R-02 (Old)",
    title: "Reset Password (Previous)",
    shortTitle: "Reset Pass (Old)",
    section: "recovery-prev",
    route: "/auth/reset-password",
    subtitle: "Previous layout — create a new strong password, plus Expired Link & Updated states.",
    uxHighlightsA: [
      "Demo-state switcher (Form / Expired / Done) lets reviewers inspect every state quickly.",
      "Strength meter with three-colour bar; expired state offers a one-tap fresh link.",
    ],
    uxHighlightsB: [
      "Dark states for form, expired (red badge) and success (green badge).",
      "Show/hide toggle controls both password fields at once.",
    ],
    nextHints: [
      { label: "Update → Sign In", target: "login-prev" },
      { label: "Expired → Request New", target: "forgot-password-prev" },
    ],
  },
  "verify-email": {
    id: "verify-email",
    code: "V-01",
    title: "Verify Email (OTP)",
    shortTitle: "Verify OTP",
    section: "recovery",
    route: "/verify-email",
    subtitle: "6-digit inbox code right after signing up, with inline email edit.",
    uxHighlightsA: [
      "Recipient email is bolded in the lede, with inline 'Edit email' that slides open under the form.",
      "SMS fallback is a visible text link, not buried in a menu.",
      "Demo shortcut 'Fill demo code' lets reviewers test verification in one click.",
    ],
    uxHighlightsB: [
      "Single-purpose card: heading, six tiles, one button.",
      "Typo-fix drawer updates the email without restarting signup.",
    ],
    nextHints: [
      { label: "Confirm Code → Verified", target: "verified" },
      { label: "Try Magic Link Flow", target: "check-email" },
    ],
  },
  "check-email": {
    id: "check-email",
    code: "V-02",
    title: "Check Inbox + SMS",
    shortTitle: "Check Inbox",
    section: "recovery",
    route: "/auth/check-email",
    subtitle: "Magic-link email confirmation with expandable SMS 6-digit fallback.",
    uxHighlightsA: [
      "Primary 'Open link' action first; the SMS code reveals itself below a dashed tear line only on demand.",
      "Orange mail badge tells you at a glance that something was sent.",
    ],
    uxHighlightsB: [
      "Two clear routes: email link or phone code, separated by whitespace not borders.",
      "OTP area expands smoothly when SMS is chosen, with a back-to-sign-in escape hatch.",
    ],
    nextHints: [
      { label: "Simulate Link Click", target: "verified" },
      { label: "Back to Auth", target: "login" },
    ],
  },
  verified: {
    id: "verified",
    code: "V-03",
    title: "Email Verified",
    shortTitle: "Verified",
    section: "recovery",
    route: "/auth/verified",
    subtitle: "Celebratory handoff state redirecting straight into Onboarding.",
    uxHighlightsA: [
      "Soft green success badge, then a slim 'Activation 1 of 3' progress bar.",
      "Single 'Start activation' button: the next step is obvious.",
    ],
    uxHighlightsB: [
      "Green success badge and a slim orange activation bar.",
      "Sets the 2-minute expectation before the user begins setup.",
    ],
    nextHints: [{ label: "Start Onboarding", target: "onboarding-business" }],
  },
  "forgot-password": {
    id: "forgot-password",
    code: "R-01",
    title: "Forgot Password",
    shortTitle: "Forgot Pass",
    section: "recovery",
    route: "/auth/forgot-password",
    subtitle: "Account recovery email request + helpful sent state with UK phone support.",
    uxHighlightsA: [
      "Heading and one field only. The sent state swaps in a green mail badge and a clear 'Open reset link' action.",
      "Back link resets the state so reviewers can re-run the flow.",
    ],
    uxHighlightsB: [
      "Focused single-field card that transitions into a 'Link on its way' state.",
      "Prototype action opens the reset screen to test the whole recovery loop.",
    ],
    nextHints: [
      { label: "Open Reset Link", target: "reset-password" },
      { label: "Back to Sign In", target: "login" },
    ],
  },
  "reset-password": {
    id: "reset-password",
    code: "R-02",
    title: "Reset Password",
    shortTitle: "Reset Pass",
    section: "recovery",
    route: "/auth/reset-password",
    subtitle: "Create a new strong password, plus Expired Link & Updated states.",
    uxHighlightsA: [
      "Demo-state switcher (Form / Expired / Done) lets reviewers inspect every state quickly.",
      "Strength meter with three-colour bar; expired state offers a one-tap fresh link.",
    ],
    uxHighlightsB: [
      "Dark states for form, expired (red badge) and success (green badge).",
      "Show/hide toggle controls both password fields at once.",
    ],
    nextHints: [
      { label: "Update → Sign In", target: "login" },
      { label: "Expired → Request New", target: "forgot-password" },
    ],
  },
  "onboarding-business-prev": {
    id: "onboarding-business-prev",
    code: "O-01 (Old)",
    title: "Step 1 · Your Business (Previous)",
    shortTitle: "1. Business (Old)",
    section: "onboarding-prev",
    route: "/onboarding (1/4)",
    subtitle: "Previous layout — trading name, business structure, UK trade, contact info, and postcode lookup.",
    uxHighlightsA: [
      "Step ribbon in the masthead (01–04, clickable) with a sticky orange 'Continue' action bar.",
      "Right-hand 'Quote letterhead' sheet updates character by character: initials, trading name, trade, address, quote URL.",
      "Question-style heading ('What's your business called?') replaces form-style labels.",
    ],
    uxHighlightsB: [
      "One question per screen with a 3×2 icon trade grid, plus a searchable 'all UK trades' dropdown.",
      "Thin progress line at the top, a simple Back and Continue bar at the bottom, and one step counter.",
    ],
    nextHints: [
      { label: "Continue → Tax", target: "onboarding-tax-prev" },
      { label: "Skip to Dashboard", target: "dashboard-ready" },
    ],
  },
  "onboarding-tax-prev": {
    id: "onboarding-tax-prev",
    code: "O-02 (Old)",
    title: "Step 2 · Tax & CIS (Previous)",
    shortTitle: "2. Tax & CIS (Old)",
    section: "onboarding-prev",
    route: "/onboarding (2/4)",
    subtitle: "Previous layout — VAT registration, default quote VAT rate, and CIS subcontractor tools.",
    uxHighlightsA: [
      "Big Yes / No tiles for VAT and CIS replace tiny toggles. Selected tile lifts with a hard orange shadow.",
      "VAT number and 0 / 5 / 20% rate appear only when VAT is 'Yes'.",
      "Tax-engine sheet recalculates the client total as you choose.",
    ],
    uxHighlightsB: [
      "Giant Yes / No tiles, with a live 'Sample quote · live maths' panel (£3,200 + VAT = total).",
      "CIS question sits underneath, so the one big decision stays at the top.",
    ],
    nextHints: [
      { label: "Continue → Payments", target: "onboarding-payments-prev" },
      { label: "Back to Business", target: "onboarding-business-prev" },
    ],
  },
  "onboarding-payments-prev": {
    id: "onboarding-payments-prev",
    code: "O-03 (Old)",
    title: "Step 3 · Payments & Bank (Previous)",
    shortTitle: "3. Payments (Old)",
    section: "onboarding-prev",
    route: "/onboarding (3/4)",
    subtitle: "Previous layout — default deposit percentage and direct UK bank transfer details.",
    uxHighlightsA: [
      "Segmented deposit control (None · 10 · 25 · 33 · 50%) with the £ figure shown on the right-hand sheet.",
      "Sort code auto-formats in DM Mono; the sheet shows a Customer bank → your bank flow.",
    ],
    uxHighlightsB: [
      "Five big deposit tiles show the £ amount for a sample job, with a deposit-vs-balance bar that animates.",
      "Bank details sit below the decision, so the choice comes first.",
    ],
    nextHints: [
      { label: "Continue → Terms", target: "onboarding-terms-prev" },
      { label: "Back to Tax", target: "onboarding-tax-prev" },
    ],
  },
  "onboarding-terms-prev": {
    id: "onboarding-terms-prev",
    code: "O-04 (Old)",
    title: "Step 4 · Terms & Conditions (Previous)",
    shortTitle: "4. Terms (Old)",
    section: "onboarding-prev",
    route: "/onboarding (4/4)",
    subtitle: "Previous layout — upload existing T&Cs PDF or paste text to auto-generate a clean PDF.",
    uxHighlightsA: [
      "Upload and Paste tiles with a green 'sealed' file card when attached.",
      "Right-hand contract gate shows the PDF and the 'client agrees before signing' rule.",
      "'I'll add terms later' keeps momentum without pressure.",
    ],
    uxHighlightsB: [
      "Two large option tiles (Upload / Paste) with a clear skip link.",
      "'Finish setup' leads straight into the first-quote demo.",
    ],
    nextHints: [
      { label: "Finish → First Quote", target: "first-quote-prev" },
      { label: "Back to Payments", target: "onboarding-payments-prev" },
    ],
  },
  "first-quote-prev": {
    id: "first-quote-prev",
    code: "O-05 (Old)",
    title: "First Quote Quick Demo (Previous)",
    shortTitle: "First Quote (Old)",
    section: "onboarding-prev",
    route: "/onboarding/first-quote",
    subtitle: "Previous layout — send yourself a real example quote to experience what clients sign.",
    uxHighlightsA: [
      "Interactive quote card on the left: tap to sign and a small green 'Signed' tag appears.",
      "Primary 'Text demo to my phone' with an email alternative; sent state confirms where it went.",
    ],
    uxHighlightsB: [
      "Cream quote card sits on the white page, personalised with your name, VAT and deposit.",
      "Sign it, then send yourself a real demo by text or email.",
    ],
    nextHints: [
      { label: "Go to Dashboard", target: "dashboard-ready" },
      { label: "Back to Terms", target: "onboarding-terms-prev" },
    ],
  },
  "onboarding-business": {
    id: "onboarding-business",
    code: "O-01",
    title: "Step 1 · Your Business",
    shortTitle: "1. Business",
    section: "onboarding",
    route: "/onboarding (1/4)",
    subtitle: "Trading name, business structure, UK trade, contact info, and postcode lookup.",
    uxHighlightsA: [
      "Step ribbon in the masthead (01–04, clickable) with a sticky orange 'Continue' action bar.",
      "Right-hand 'Quote letterhead' sheet updates character by character: initials, trading name, trade, address, quote URL.",
      "Question-style heading ('What's your business called?') replaces form-style labels.",
    ],
    uxHighlightsB: [
      "One question per screen with a 3×2 icon trade grid, plus a searchable 'all UK trades' dropdown.",
      "Thin progress line at the top, a simple Back and Continue bar at the bottom, and one step counter.",
    ],
    nextHints: [
      { label: "Continue → Tax", target: "onboarding-tax" },
      { label: "Skip to Dashboard", target: "dashboard-ready" },
    ],
  },
  "onboarding-tax": {
    id: "onboarding-tax",
    code: "O-02",
    title: "Step 2 · Tax & CIS",
    shortTitle: "2. Tax & CIS",
    section: "onboarding",
    route: "/onboarding (2/4)",
    subtitle: "VAT registration, default quote VAT rate, and CIS subcontractor tools.",
    uxHighlightsA: [
      "Big Yes / No tiles for VAT and CIS replace tiny toggles. Selected tile lifts with a hard orange shadow.",
      "VAT number and 0 / 5 / 20% rate appear only when VAT is 'Yes'.",
      "Tax-engine sheet recalculates the client total as you choose.",
    ],
    uxHighlightsB: [
      "Giant Yes / No tiles, with a live 'Sample quote · live maths' panel (£3,200 + VAT = total).",
      "CIS question sits underneath, so the one big decision stays at the top.",
    ],
    nextHints: [
      { label: "Continue → Payments", target: "onboarding-payments" },
      { label: "Back to Business", target: "onboarding-business" },
    ],
  },
  "onboarding-payments": {
    id: "onboarding-payments",
    code: "O-03",
    title: "Step 3 · Payments & Bank",
    shortTitle: "3. Payments",
    section: "onboarding",
    route: "/onboarding (3/4)",
    subtitle: "Default deposit percentage and direct UK bank transfer details.",
    uxHighlightsA: [
      "Segmented deposit control (None · 10 · 25 · 33 · 50%) with the £ figure shown on the right-hand sheet.",
      "Sort code auto-formats in DM Mono; the sheet shows a Customer bank → your bank flow.",
    ],
    uxHighlightsB: [
      "Five big deposit tiles show the £ amount for a sample job, with a deposit-vs-balance bar that animates.",
      "Bank details sit below the decision, so the choice comes first.",
    ],
    nextHints: [
      { label: "Continue → Terms", target: "onboarding-terms" },
      { label: "Back to Tax", target: "onboarding-tax" },
    ],
  },
  "onboarding-terms": {
    id: "onboarding-terms",
    code: "O-04",
    title: "Step 4 · Terms & Conditions",
    shortTitle: "4. Terms",
    section: "onboarding",
    route: "/onboarding (4/4)",
    subtitle: "Upload existing T&Cs PDF or paste text to auto-generate a clean PDF.",
    uxHighlightsA: [
      "Upload and Paste tiles with a green 'sealed' file card when attached.",
      "Right-hand contract gate shows the PDF and the 'client agrees before signing' rule.",
      "'I'll add terms later' keeps momentum without pressure.",
    ],
    uxHighlightsB: [
      "Two large option tiles (Upload / Paste) with a clear skip link.",
      "'Finish setup' leads straight into the first-quote demo.",
    ],
    nextHints: [
      { label: "Finish → First Quote", target: "first-quote" },
      { label: "Back to Payments", target: "onboarding-payments" },
    ],
  },
  "first-quote": {
    id: "first-quote",
    code: "O-05",
    title: "First Quote Quick Demo",
    shortTitle: "First Quote",
    section: "onboarding",
    route: "/onboarding/first-quote",
    subtitle: "Send yourself a real example quote to experience what clients sign.",
    uxHighlightsA: [
      "Interactive quote card on the left: tap to sign and a small green 'Signed' tag appears.",
      "Primary 'Text demo to my phone' with an email alternative; sent state confirms where it went.",
    ],
    uxHighlightsB: [
      "Cream quote card sits on the white page, personalised with your name, VAT and deposit.",
      "Sign it, then send yourself a real demo by text or email.",
    ],
    nextHints: [
      { label: "Go to Dashboard", target: "dashboard-ready" },
      { label: "Back to Terms", target: "onboarding-terms" },
    ],
  },
  "dashboard-ready": {
    id: "dashboard-ready",
    code: "END",
    title: "Dashboard Ready",
    shortTitle: "Dashboard",
    section: "onboarding",
    route: "/dashboard",
    subtitle: "Prototype destination confirming completed Auth / Onboarding flow.",
    uxHighlightsA: [
      "Clean handoff state to verify end-to-end prototype completion.",
    ],
    uxHighlightsB: [
      "Clean handoff state to verify end-to-end prototype completion.",
    ],
    nextHints: [
      { label: "Restart from Sign In", target: "login" },
      { label: "Restart from Sign Up", target: "signup" },
    ],
  },
};

export const CANVAS_SCREEN_IDS: ScreenId[] = [
  "login-prev",
  "signup-prev",
  "two-factor-prev",
  "login",
  "signup",
  "two-factor",
  "verify-email-prev",
  "check-email-prev",
  "verified-prev",
  "forgot-password-prev",
  "reset-password-prev",
  "verify-email",
  "check-email",
  "verified",
  "forgot-password",
  "reset-password",
  "onboarding-business-prev",
  "onboarding-tax-prev",
  "onboarding-payments-prev",
  "onboarding-terms-prev",
  "first-quote-prev",
  "onboarding-business",
  "onboarding-tax",
  "onboarding-payments",
  "onboarding-terms",
  "first-quote",
];

export const FLOW_CONNECTORS: FlowConnector[] = [
  { id: "c-login-prev-2fa", from: "login-prev", to: "two-factor-prev", label: "2FA required", dashed: true },
  { id: "c-login-prev-signup", from: "login-prev", to: "signup-prev", label: "Free trial" },
  { id: "c-signup-prev-verify", from: "signup-prev", to: "verify-email-prev", label: "6-digit OTP" },
  { id: "c-verify-prev-verified", from: "verify-email-prev", to: "verified-prev", label: "Confirmed" },
  { id: "c-check-prev-verified", from: "check-email-prev", to: "verified-prev", label: "Link / SMS", dashed: true },
  { id: "c-login-prev-forgot", from: "login-prev", to: "forgot-password-prev", label: "Forgot?", dashed: true },
  { id: "c-forgot-prev-reset", from: "forgot-password-prev", to: "reset-password-prev", label: "Reset link" },
  { id: "c-login-2fa", from: "login", to: "two-factor", label: "2FA required", dashed: true },
  { id: "c-login-signup", from: "login", to: "signup", label: "Free trial" },
  { id: "c-signup-verify", from: "signup", to: "verify-email", label: "6-digit OTP" },
  { id: "c-verify-verified", from: "verify-email", to: "verified", label: "Confirmed" },
  { id: "c-check-verified", from: "check-email", to: "verified", label: "Link / SMS", dashed: true },
  { id: "c-login-forgot", from: "login", to: "forgot-password", label: "Forgot?", dashed: true },
  { id: "c-forgot-reset", from: "forgot-password", to: "reset-password", label: "Reset link" },
  { id: "c-verified-prev-ob1", from: "verified-prev", to: "onboarding-business-prev", label: "Auto-redirect" },
  { id: "c-ob1-prev-ob2", from: "onboarding-business-prev", to: "onboarding-tax-prev", label: "Step 2" },
  { id: "c-ob2-prev-ob3", from: "onboarding-tax-prev", to: "onboarding-payments-prev", label: "Step 3" },
  { id: "c-ob3-prev-ob4", from: "onboarding-payments-prev", to: "onboarding-terms-prev", label: "Step 4" },
  { id: "c-ob4-prev-demo", from: "onboarding-terms-prev", to: "first-quote-prev", label: "Finish" },
  { id: "c-verified-ob1", from: "verified", to: "onboarding-business", label: "Auto-redirect" },
  { id: "c-ob1-ob2", from: "onboarding-business", to: "onboarding-tax", label: "Step 2" },
  { id: "c-ob2-ob3", from: "onboarding-tax", to: "onboarding-payments", label: "Step 3" },
  { id: "c-ob3-ob4", from: "onboarding-payments", to: "onboarding-terms", label: "Step 4" },
  { id: "c-ob4-demo", from: "onboarding-terms", to: "first-quote", label: "Finish" },
];
