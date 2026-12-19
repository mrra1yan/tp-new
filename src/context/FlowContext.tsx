import React, { createContext, useCallback, useContext, useState } from "react";
import type { ConceptId, ScreenId, ViewportMode } from "../data/screens";

export interface PrototypeData {
  // Auth
  firstName: string;
  lastName: string;
  email: string;
  mobile: string;
  password: string;
  rememberMe: boolean;
  simulate2fa: boolean;
  twoFaChannel: "email" | "sms";
  forgotSent: boolean;
  resetState: "form" | "expired" | "success";
  checkEmailShowPhone: boolean;
  // Onboarding
  tradingName: string;
  businessType: string;
  primaryTrade: string;
  customTrade: string;
  businessPhone: string;
  businessEmail: string;
  address: string;
  city: string;
  postcode: string;
  vatRegistered: boolean | null;
  vatNumber: string;
  vatRate: "0%" | "5%" | "20%";
  hiresSubbies: boolean;
  depositAmount: "None" | "10%" | "25%" | "33%" | "50%";
  accountName: string;
  sortCode: string;
  accountNumber: string;
  termsFilename: string;
  termsTitle: string;
  termsPasted: string;
  demoSentChannel: "sms" | "email" | null;
  onboardingStyle: "1" | "2" | "3" | "4";
}

export const INITIAL_PROTOTYPE_DATA: PrototypeData = {
  firstName: "Dave",
  lastName: "Harris",
  email: "dave@dharrisbuilders.co.uk",
  mobile: "07700 904821",
  password: "",
  rememberMe: true,
  simulate2fa: false,
  twoFaChannel: "sms",
  forgotSent: false,
  resetState: "form",
  checkEmailShowPhone: false,
  tradingName: "D. Harris Builders Ltd",
  businessType: "Limited company",
  primaryTrade: "General Builder",
  customTrade: "",
  businessPhone: "07700 904821",
  businessEmail: "dave@dharrisbuilders.co.uk",
  address: "14 Millhouse Lane",
  city: "Sheffield",
  postcode: "S10 4LP",
  vatRegistered: true,
  vatNumber: "GB 384 9201 44",
  vatRate: "20%",
  hiresSubbies: true,
  depositAmount: "25%",
  accountName: "D Harris Builders Ltd",
  sortCode: "20-45-18",
  accountNumber: "48291034",
  termsFilename: "",
  termsTitle: "Terms and Conditions",
  termsPasted: "",
  demoSentChannel: null,
  onboardingStyle: "1",
};

export interface ScreenRenderContext {
  interactive: boolean;
  viewport: ViewportMode;
  data: PrototypeData;
  updateData: <K extends keyof PrototypeData>(key: K, value: PrototypeData[K]) => void;
  navigate: (screen: ScreenId) => void;
  concept: ConceptId;
}

export type NavDirection = "forward" | "back" | "swap";

const FLOW_RANK: Record<ScreenId, number> = {
  "login-prev": 0,
  login: 0,
  "signup-prev": 1,
  signup: 1,
  "two-factor-prev": 2,
  "two-factor": 2,
  "forgot-password-prev": 2,
  "forgot-password": 2,
  "reset-password-prev": 3,
  "reset-password": 3,
  "verify-email-prev": 3,
  "verify-email": 3,
  "check-email-prev": 4,
  "check-email": 4,
  "verified-prev": 5,
  verified: 5,
  "onboarding-business-prev": 6,
  "onboarding-business": 6,
  "onboarding-tax-prev": 7,
  "onboarding-tax": 7,
  "onboarding-payments-prev": 8,
  "onboarding-payments": 8,
  "onboarding-terms-prev": 9,
  "onboarding-terms": 9,
  "first-quote-prev": 10,
  "first-quote": 10,
  "dashboard-ready": 11,
};

interface FlowContextValue {
  data: PrototypeData;
  updateData: <K extends keyof PrototypeData>(key: K, value: PrototypeData[K]) => void;
  resetData: () => void;
  fillBlankDraft: () => void;
  currentScreen: ScreenId;
  navDir: NavDirection;
  history: ScreenId[];
  navigate: (screen: ScreenId) => void;
  goBack: () => void;
}

const FlowContext = createContext<FlowContextValue | null>(null);

export function FlowProvider({
  children,
  initialScreen = "login",
}: {
  children: React.ReactNode;
  initialScreen?: ScreenId;
}) {
  const [data, setData] = useState<PrototypeData>(INITIAL_PROTOTYPE_DATA);
  const [currentScreen, setCurrentScreen] = useState<ScreenId>(initialScreen);
  const [navDir, setNavDir] = useState<NavDirection>("swap");
  const [history, setHistory] = useState<ScreenId[]>([initialScreen]);

  const updateData = useCallback(<K extends keyof PrototypeData>(key: K, value: PrototypeData[K]) => {
    setData((prev) => ({ ...prev, [key]: value }));
  }, []);

  const navigate = useCallback((screen: ScreenId) => {
    setCurrentScreen((prevScreen) => {
      if (prevScreen !== screen) {
        setNavDir(FLOW_RANK[screen] < FLOW_RANK[prevScreen] ? "back" : "forward");
      }
      return screen;
    });
    setHistory((prev) => (prev[prev.length - 1] === screen ? prev : [...prev.slice(-15), screen]));
  }, []);

  const goBack = useCallback(() => {
    setHistory((prev) => {
      if (prev.length <= 1) return prev;
      const next = prev.slice(0, -1);
      setNavDir("back");
      setCurrentScreen(next[next.length - 1]);
      return next;
    });
  }, []);

  const resetData = useCallback(() => {
    setData(INITIAL_PROTOTYPE_DATA);
  }, []);

  const fillBlankDraft = useCallback(() => {
    setData({
      ...INITIAL_PROTOTYPE_DATA,
      firstName: "",
      lastName: "",
      email: "",
      mobile: "",
      password: "",
      tradingName: "",
      businessPhone: "",
      businessEmail: "",
      address: "",
      city: "",
      postcode: "",
      vatRegistered: null,
      vatNumber: "",
      accountName: "",
      sortCode: "",
      accountNumber: "",
      termsFilename: "",
      termsPasted: "",
      demoSentChannel: null,
      forgotSent: false,
      resetState: "form",
    });
  }, []);

  return (
    <FlowContext.Provider
      value={{ data, updateData, resetData, fillBlankDraft, currentScreen, navDir, history, navigate, goBack }}
    >
      {children}
    </FlowContext.Provider>
  );
}

export function useFlow() {
  const ctx = useContext(FlowContext);
  if (!ctx) throw new Error("useFlow must be used within FlowProvider");
  return ctx;
}
