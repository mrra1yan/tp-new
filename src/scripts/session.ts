import { PROTOTYPE_STORAGE_KEY } from '../data/config';

export type PrototypeSession = {
  email?: string;
  firstName?: string;
  lastName?: string;
  mobile?: string;
  tradingName?: string;
  businessType?: string;
  trade?: string;
  customTrade?: string;
  phone?: string;
  businessEmail?: string;
  addressLine1?: string;
  city?: string;
  postcode?: string;
  vatRegistered?: string;
  vatNumber?: string;
  vatRate?: string;
  subcontractors?: string;
  deposit?: string;
  accountName?: string;
  sortCode?: string;
  accountNumber?: string;
  stripeReady?: boolean;
  termsTitle?: string;
  termsText?: string;
  termsFileName?: string;
};

export function readSession(): PrototypeSession {
  try {
    return JSON.parse(sessionStorage.getItem(PROTOTYPE_STORAGE_KEY) || '{}') as PrototypeSession;
  } catch {
    return {};
  }
}

export function writeSession(patch: Partial<PrototypeSession>) {
  const next = { ...readSession(), ...patch };
  sessionStorage.setItem(PROTOTYPE_STORAGE_KEY, JSON.stringify(next));
  return next;
}
