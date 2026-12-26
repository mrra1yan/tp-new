import { UK_MOCK_ADDRESSES } from '../data/trades';
import { clearErrors, setError, showStatus } from './forms';
import { readSession, writeSession } from './session';

function currentStep() {
  const step = Number(new URLSearchParams(window.location.search).get('step') || '1');
  return Math.min(4, Math.max(1, step || 1));
}

const ASIDE = [
  ['Tell us about your business', 'These details appear on every quote you send.'],
  ['Tax', 'VAT choices shape how totals are shown on the quote.'],
  ['Add your bank details', 'Bank details stay optional until you want to get paid.'],
  ['Your terms & conditions', 'Upload a PDF or paste the terms your clients already know.'],
];

function showStep(step: number) {
  document.querySelectorAll<HTMLElement>('[data-onboard-step]').forEach((panel) => {
    panel.hidden = Number(panel.dataset.onboardStep) !== step;
  });
  const asideStep = document.querySelector('[data-aside-step]');
  const asideTitle = document.querySelector('[data-aside-title]');
  const asideCopy = document.querySelector('[data-aside-copy]');
  if (asideStep) asideStep.textContent = `Step ${step} of 4`;
  if (asideTitle) asideTitle.textContent = ASIDE[step - 1][0];
  if (asideCopy) asideCopy.textContent = ASIDE[step - 1][1];
  document.querySelectorAll<HTMLElement>('.step').forEach((item, index) => {
    item.classList.toggle('is-current', index + 1 === step);
    item.classList.toggle('is-done', index + 1 < step);
    if (index + 1 === step) item.setAttribute('aria-current', 'step');
    else item.removeAttribute('aria-current');
  });
}

function go(step: number, base: string) {
  const url = new URL(window.location.href);
  url.pathname = base;
  url.searchParams.set('step', String(step));
  window.location.href = url.toString();
}

function fillFromSession() {
  const data = readSession();
  const map: Record<string, string | undefined> = {
    'trading-name': data.tradingName,
    'business-type': data.businessType,
    'primary-trade': data.trade,
    'custom-trade': data.customTrade,
    'business-phone': data.phone,
    'business-email': data.businessEmail,
    'address-line1': data.addressLine1,
    'address-city': data.city,
    'address-postcode': data.postcode,
    'vat-number': data.vatNumber,
    'account-name': data.accountName,
    'sort-code': data.sortCode,
    'account-number': data.accountNumber,
    'terms-title': data.termsTitle,
    'terms-text': data.termsText,
  };
  Object.entries(map).forEach(([id, value]) => {
    const el = document.getElementById(id) as HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement | null;
    if (el && value) el.value = value;
  });
  if (data.vatRegistered) {
    const radio = document.querySelector<HTMLInputElement>(`input[name="vatRegistered"][value="${data.vatRegistered}"]`);
    if (radio) radio.checked = true;
  }
  if (data.vatRate) {
    const radio = document.querySelector<HTMLInputElement>(`input[name="vatRate"][value="${data.vatRate}"]`);
    if (radio) radio.checked = true;
  }
  if (data.subcontractors) {
    const radio = document.querySelector<HTMLInputElement>(`input[name="subcontractors"][value="${data.subcontractors}"]`);
    if (radio) radio.checked = true;
  }
  if (data.deposit) {
    const radio = document.querySelector<HTMLInputElement>(`input[name="deposit"][value="${data.deposit}"]`);
    if (radio) radio.checked = true;
  }
}

function bindAddressSearch() {
  const input = document.getElementById('address-search') as HTMLInputElement | null;
  const list = document.getElementById('address-results');
  if (!input || !list) return;

  const render = () => {
    const q = input.value.trim().toLowerCase();
    const matches = UK_MOCK_ADDRESSES.filter((item) => item.label.toLowerCase().includes(q));
    list.innerHTML = '';
    if (!q || matches.length === 0) {
      list.hidden = true;
      return;
    }
    matches.forEach((item) => {
      const li = document.createElement('li');
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = item.label;
      button.addEventListener('click', () => {
        (document.getElementById('address-line1') as HTMLInputElement).value = item.line1;
        (document.getElementById('address-city') as HTMLInputElement).value = item.city;
        (document.getElementById('address-postcode') as HTMLInputElement).value = item.postcode;
        input.value = item.label;
        list.hidden = true;
      });
      li.appendChild(button);
      list.appendChild(li);
    });
    list.hidden = false;
  };

  input.addEventListener('input', render);
  input.addEventListener('focus', render);
}

function bindConditional() {
  const trade = document.getElementById('primary-trade') as HTMLSelectElement | null;
  const custom = document.getElementById('custom-trade-field');
  const syncTrade = () => {
    if (custom) custom.hidden = trade?.value !== 'Other';
  };
  trade?.addEventListener('change', syncTrade);
  syncTrade();

  const vatFields = document.getElementById('vat-number-field');
  const syncVat = () => {
    const yes = document.querySelector<HTMLInputElement>('input[name="vatRegistered"]:checked')?.value === 'yes';
    if (vatFields) vatFields.hidden = !yes;
  };
  document.querySelectorAll('input[name="vatRegistered"]').forEach((el) => el.addEventListener('change', syncVat));
  syncVat();
}

function formatSortCode(value: string) {
  const digits = value.replace(/\D/g, '').slice(0, 6);
  return digits.replace(/(\d{2})(?=\d)/g, '$1-').replace(/-$/, '');
}

function bindBank() {
  const sort = document.getElementById('sort-code') as HTMLInputElement | null;
  const account = document.getElementById('account-number') as HTMLInputElement | null;
  sort?.addEventListener('input', () => {
    sort.value = formatSortCode(sort.value);
  });
  account?.addEventListener('input', () => {
    account.value = account.value.replace(/\D/g, '').slice(0, 8);
  });

  document.getElementById('stripe-setup')?.addEventListener('click', () => {
    writeSession({ stripeReady: true });
    showStatus('stripe-status', 'Card and Pay by Bank setup is ready for this prototype.');
    const button = document.getElementById('stripe-setup') as HTMLButtonElement | null;
    if (button) button.textContent = 'Card and Pay by Bank ready';
  });
}

function bindTerms() {
  const input = document.querySelector<HTMLInputElement>('[data-file-input]');
  const preview = document.querySelector<HTMLElement>('[data-file-preview]');
  input?.addEventListener('change', () => {
    const file = input.files?.[0];
    setError('tcs-file', '');
    if (!file) return;
    const isPdf = file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf');
    if (!isPdf) {
      input.value = '';
      if (preview) preview.hidden = true;
      setError('tcs-file', 'Upload a PDF file only.');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      input.value = '';
      if (preview) preview.hidden = true;
      setError('tcs-file', 'That file is larger than 5MB.');
      return;
    }
    if (preview) {
      preview.hidden = false;
      const name = preview.querySelector('[data-file-name]');
      const size = preview.querySelector('[data-file-size]');
      if (name) name.textContent = file.name;
      if (size) size.textContent = `${(file.size / 1024).toFixed(1)} KB`;
    }
    writeSession({ termsFileName: file.name });
  });

  document.getElementById('save-terms-pdf')?.addEventListener('click', () => {
    const text = (document.getElementById('terms-text') as HTMLTextAreaElement).value.trim();
    const title = (document.getElementById('terms-title') as HTMLInputElement).value.trim() || 'Terms and conditions';
    if (!text) {
      setError('terms-text', 'Paste your terms before saving them as a PDF.');
      return;
    }
    writeSession({ termsTitle: title, termsText: text, termsFileName: `${title}.pdf` });
    showStatus('terms-status', `Saved “${title}” as a PDF for this prototype.`);
  });
}

function validateStep(step: number) {
  if (step === 1) {
    const trading = (document.getElementById('trading-name') as HTMLInputElement).value.trim();
    const line1 = (document.getElementById('address-line1') as HTMLInputElement).value.trim();
    const postcode = (document.getElementById('address-postcode') as HTMLInputElement).value.trim();
    if (!trading) setError('trading-name', 'Enter your trading name.');
    if (!line1) setError('address-line1', 'Enter the business address.');
    if (!postcode) setError('address-postcode', 'Enter the postcode.');
    if (!trading || !line1 || !postcode) return false;
    writeSession({
      tradingName: trading,
      businessType: (document.getElementById('business-type') as HTMLSelectElement).value,
      trade: (document.getElementById('primary-trade') as HTMLSelectElement).value,
      customTrade: (document.getElementById('custom-trade') as HTMLInputElement).value.trim(),
      phone: (document.getElementById('business-phone') as HTMLInputElement).value.trim(),
      businessEmail: (document.getElementById('business-email') as HTMLInputElement).value.trim(),
      addressLine1: line1,
      city: (document.getElementById('address-city') as HTMLInputElement).value.trim(),
      postcode,
    });
    return true;
  }

  if (step === 2) {
    writeSession({
      vatRegistered: document.querySelector<HTMLInputElement>('input[name="vatRegistered"]:checked')?.value,
      vatNumber: (document.getElementById('vat-number') as HTMLInputElement | null)?.value.trim(),
      vatRate: document.querySelector<HTMLInputElement>('input[name="vatRate"]:checked')?.value,
      subcontractors: document.querySelector<HTMLInputElement>('input[name="subcontractors"]:checked')?.value,
    });
    return true;
  }

  if (step === 3) {
    const accountName = (document.getElementById('account-name') as HTMLInputElement).value.trim();
    const sortCode = (document.getElementById('sort-code') as HTMLInputElement).value.trim();
    const accountNumber = (document.getElementById('account-number') as HTMLInputElement).value.trim();
    const anyBank = Boolean(accountName || sortCode || accountNumber);
    if (anyBank) {
      if (!/^\d{2}-\d{2}-\d{2}$/.test(sortCode)) setError('sort-code', 'Enter a sort code in the format 00-00-00.');
      if (!/^\d{8}$/.test(accountNumber)) setError('account-number', 'Enter an 8-digit account number.');
      if (!/^\d{2}-\d{2}-\d{2}$/.test(sortCode) || !/^\d{8}$/.test(accountNumber)) return false;
    }
    writeSession({
      deposit: document.querySelector<HTMLInputElement>('input[name="deposit"]:checked')?.value,
      accountName,
      sortCode,
      accountNumber,
    });
    return true;
  }

  writeSession({
    termsTitle: (document.getElementById('terms-title') as HTMLInputElement).value.trim(),
    termsText: (document.getElementById('terms-text') as HTMLTextAreaElement).value.trim(),
  });
  return true;
}

export function initOnboarding(options: { base: string; skipHref: string; finishHref: string }) {
  const step = currentStep();
  showStep(step);
  fillFromSession();
  bindAddressSearch();
  bindConditional();
  bindBank();
  bindTerms();

  document.querySelectorAll<HTMLFormElement>('[data-onboard-form]').forEach((form) => {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      clearErrors(form);
      const thisStep = Number(form.dataset.onboardForm);
      if (!validateStep(thisStep)) return;
      if (thisStep < 4) go(thisStep + 1, options.base);
      else window.location.href = options.finishHref;
    });
  });

  document.querySelectorAll<HTMLElement>('[data-onboard-back]').forEach((button) => {
    button.addEventListener('click', () => go(Math.max(1, step - 1), options.base));
  });

  document.querySelectorAll<HTMLElement>('[data-onboard-skip]').forEach((button) => {
    button.addEventListener('click', () => {
      window.location.href = options.skipHref;
    });
  });
}
