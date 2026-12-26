import { DEMO_OTP } from '../data/config';
import {
  bindOtp,
  bindPasswordToggles,
  bindStrengthMeters,
  clearErrors,
  isEmail,
  otpValue,
  passwordScore,
  setBusy,
  setError,
  showStatus,
} from './forms';
import { writeSession } from './session';

function viewFromUrl() {
  const params = new URLSearchParams(window.location.search);
  return params.get('view') || 'login';
}

function setView(view: string) {
  document.querySelectorAll<HTMLElement>('[data-auth-view]').forEach((panel) => {
    panel.hidden = panel.dataset.authView !== view;
  });
  const url = new URL(window.location.href);
  if (view === 'login') url.searchParams.delete('view');
  else url.searchParams.set('view', view);
  history.replaceState({}, '', url);
}

function requireEmail(id: string) {
  const input = document.getElementById(id) as HTMLInputElement | null;
  const value = input?.value.trim() || '';
  if (!value) {
    setError(id, 'Enter your email address.');
    return '';
  }
  if (!isEmail(value)) {
    setError(id, 'Enter a valid email address.');
    return '';
  }
  return value;
}

export function initAuthPage() {
  bindPasswordToggles();
  bindStrengthMeters();
  bindOtp();
  setView(viewFromUrl());

  document.querySelectorAll<HTMLElement>('[data-auth-goto]').forEach((el) => {
    el.addEventListener('click', (event) => {
      event.preventDefault();
      setView(el.dataset.authGoto || 'login');
    });
  });

  const loginForm = document.getElementById('login-form') as HTMLFormElement | null;
  loginForm?.addEventListener('submit', (event) => {
    event.preventDefault();
    clearErrors(loginForm);
    const email = requireEmail('login-email');
    const password = (document.getElementById('login-password') as HTMLInputElement).value;
    if (!password) setError('login-password', 'Enter your password.');
    if (!email || !password) return;
    writeSession({ email });
    window.location.href = '/auth?view=2fa';
  });

  const signupForm = document.getElementById('signup-form') as HTMLFormElement | null;
  signupForm?.addEventListener('submit', (event) => {
    event.preventDefault();
    clearErrors(signupForm);
    const first = (document.getElementById('first-name') as HTMLInputElement).value.trim();
    const last = (document.getElementById('last-name') as HTMLInputElement).value.trim();
    const email = requireEmail('signup-email');
    const mobile = (document.getElementById('signup-mobile') as HTMLInputElement).value.trim();
    const password = (document.getElementById('signup-password') as HTMLInputElement).value;
    const consent = (document.getElementById('signup-consent') as HTMLInputElement).checked;
    if (!first) setError('first-name', 'Enter your first name.');
    if (!last) setError('last-name', 'Enter your last name.');
    if (!mobile) setError('signup-mobile', 'Enter your mobile number.');
    if (password.length < 8) setError('signup-password', 'Use at least 8 characters.');
    if (!consent) {
      const error = document.getElementById('signup-consent-error');
      if (error) {
        error.hidden = false;
        error.textContent = 'Please agree to the Terms & Conditions and Privacy Policy.';
      }
    }
    if (!first || !last || !email || !mobile || password.length < 8 || !consent) return;
    writeSession({ email, firstName: first, lastName: last, mobile });
    setView('otp');
  });

  const otpForm = document.getElementById('otp-form') as HTMLFormElement | null;
  otpForm?.addEventListener('submit', (event) => {
    event.preventDefault();
    const code = otpValue(otpForm);
    if (code.length !== 6) {
      setError('otp', 'Enter the 6-digit code.');
      return;
    }
    if (code !== DEMO_OTP) {
      setError('otp', 'That code is not correct. Use 123456 for this prototype.');
      return;
    }
    window.location.href = '/auth/verified';
  });

  document.getElementById('otp-resend')?.addEventListener('click', () => {
    showStatus('otp-status', 'A new code has been sent to your email.');
  });

  document.getElementById('otp-change-email')?.addEventListener('click', () => {
    setView('signup');
  });

  const twoFaForm = document.getElementById('twofa-form') as HTMLFormElement | null;
  const sendCode = document.getElementById('twofa-send') as HTMLButtonElement | null;
  sendCode?.addEventListener('click', () => {
    const channel = document.querySelector<HTMLButtonElement>('[data-tabs="twofa"] .tab[aria-selected="true"]')?.dataset.tab;
    showStatus('twofa-status', channel === 'sms' ? 'A code has been sent by SMS.' : 'A code has been sent to your email.');
  });

  document.querySelectorAll<HTMLButtonElement>('[data-tabs="twofa"] .tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      document.querySelectorAll<HTMLButtonElement>('[data-tabs="twofa"] .tab').forEach((other) => {
        other.setAttribute('aria-selected', String(other === tab));
      });
    });
  });

  twoFaForm?.addEventListener('submit', (event) => {
    event.preventDefault();
    const code = otpValue(twoFaForm);
    if (code !== DEMO_OTP) {
      setError('twofa-otp', 'Enter the 6-digit code. Use 123456 for this prototype.');
      return;
    }
    window.location.href = '/onboarding';
  });

  document.getElementById('twofa-resend')?.addEventListener('click', () => {
    showStatus('twofa-status', 'A new code has been sent.');
  });
}

export function initForgotPassword() {
  const form = document.getElementById('forgot-form') as HTMLFormElement | null;
  form?.addEventListener('submit', (event) => {
    event.preventDefault();
    clearErrors(form);
    const email = requireEmail('forgot-email');
    if (!email) return;
    writeSession({ email });
    const button = form.querySelector('button[type="submit"]') as HTMLButtonElement;
    setBusy(button, true, 'Sending…');
    window.setTimeout(() => {
      window.location.href = '/auth/check-email?from=reset';
    }, 500);
  });
}

export function initResetPassword() {
  bindPasswordToggles();
  bindStrengthMeters();
  const form = document.getElementById('reset-form') as HTMLFormElement | null;
  form?.addEventListener('submit', (event) => {
    event.preventDefault();
    clearErrors(form);
    const password = (document.getElementById('new-password') as HTMLInputElement).value;
    const confirm = (document.getElementById('confirm-password') as HTMLInputElement).value;
    if (password.length < 8) setError('new-password', 'Use at least 8 characters.');
    if (password !== confirm) setError('confirm-password', 'Passwords do not match.');
    if (password.length < 8 || password !== confirm) return;
    window.location.href = '/auth';
  });
}

export function initCheckEmail() {
  bindOtp();
  const params = new URLSearchParams(window.location.search);
  const phoneBlock = document.getElementById('phone-verify');
  if (new URLSearchParams(window.location.search).get('phone') === '1' && phoneBlock) {
    phoneBlock.hidden = false;
  }
  document.getElementById('verify-phone')?.addEventListener('click', () => {
    if (phoneBlock) phoneBlock.hidden = false;
  });
  document.getElementById('resend-email')?.addEventListener('click', () => {
    showStatus('check-status', 'Verification email sent again.');
  });
  const smsForm = document.getElementById('sms-form') as HTMLFormElement | null;
  smsForm?.addEventListener('submit', (event) => {
    event.preventDefault();
    if (otpValue(smsForm) !== DEMO_OTP) {
      setError('sms-otp', 'Enter the 6-digit code. Use 123456 for this prototype.');
      return;
    }
    window.location.href = params.get('from') === 'reset' ? '/auth/reset-password' : '/auth/verified';
  });
  document.getElementById('open-magic-link')?.addEventListener('click', () => {
    window.location.href = params.get('from') === 'reset' ? '/auth/reset-password' : '/auth/confirm?state=success';
  });
}

export function initVerified() {
  window.setTimeout(() => {
    window.location.href = '/onboarding';
  }, 2200);
}

export function initVerifyEmail() {
  bindOtp();
  const form = document.getElementById('verify-email-form') as HTMLFormElement | null;
  form?.addEventListener('submit', (event) => {
    event.preventDefault();
    if (otpValue(form) !== DEMO_OTP) {
      setError('verify-otp', 'Enter the 6-digit code. Use 123456 for this prototype.');
      return;
    }
    window.location.href = '/auth/verified';
  });
  document.getElementById('verify-resend')?.addEventListener('click', () => {
    showStatus('verify-status', 'A new code has been sent.');
  });
}

export function initCallback(kind: 'confirm' | 'oauth' | 'mobile') {
  const params = new URLSearchParams(window.location.search);
  const forced = params.get('state');
  const processing = document.getElementById('callback-processing');
  const success = document.getElementById('callback-success');
  const error = document.getElementById('callback-error');

  const show = (state: string) => {
    if (processing) processing.hidden = state !== 'processing';
    if (success) success.hidden = state !== 'success';
    if (error) error.hidden = state !== 'error';
  };

  if (forced === 'error' || forced === 'success' || forced === 'processing') {
    show(forced);
    if (forced === 'success') {
      window.setTimeout(() => {
        window.location.href = kind === 'mobile' ? '/mobile/onboarding' : '/onboarding';
      }, 1400);
    }
    return;
  }

  show('processing');
  window.setTimeout(() => {
    show('success');
    window.setTimeout(() => {
      window.location.href = kind === 'mobile' ? '/mobile/onboarding' : '/onboarding';
    }, 1200);
  }, 1100);
}

export function initMobileLogin() {
  bindPasswordToggles();
  const form = document.getElementById('mobile-login-form') as HTMLFormElement | null;
  form?.addEventListener('submit', (event) => {
    event.preventDefault();
    clearErrors(form);
    const email = requireEmail('mobile-email');
    const password = (document.getElementById('mobile-password') as HTMLInputElement).value;
    if (!password) setError('mobile-password', 'Enter your password.');
    if (!email || !password) return;
    writeSession({ email });
    window.location.href = '/mobile/(auth)/two-factor';
  });
}

export function initMobileForgot() {
  const form = document.getElementById('mobile-forgot-form') as HTMLFormElement | null;
  form?.addEventListener('submit', (event) => {
    event.preventDefault();
    clearErrors(form);
    if (!requireEmail('mobile-forgot-email')) return;
    window.location.href = '/mobile/(auth)/reset-password';
  });
}

export function initMobileReset() {
  bindPasswordToggles();
  const form = document.getElementById('mobile-reset-form') as HTMLFormElement | null;
  form?.addEventListener('submit', (event) => {
    event.preventDefault();
    clearErrors(form);
    const password = (document.getElementById('mobile-new-password') as HTMLInputElement).value;
    const confirm = (document.getElementById('mobile-confirm-password') as HTMLInputElement).value;
    if (password.length < 8) setError('mobile-new-password', 'Use at least 8 characters.');
    if (password !== confirm) setError('mobile-confirm-password', 'Passwords do not match.');
    if (password.length < 8 || password !== confirm) return;
    window.location.href = '/mobile/(auth)/login';
  });
}

export function initMobileTwoFactor() {
  bindOtp();
  const form = document.getElementById('mobile-2fa-form') as HTMLFormElement | null;
  form?.addEventListener('submit', (event) => {
    event.preventDefault();
    if (otpValue(form) !== DEMO_OTP) {
      setError('mobile-2fa-otp', 'Enter the 6-digit code. Use 123456 for this prototype.');
      return;
    }
    window.location.href = '/mobile/onboarding';
  });
  document.getElementById('mobile-2fa-resend')?.addEventListener('click', () => {
    showStatus('mobile-2fa-status', 'A new code has been sent.');
  });
}

export function initMobileVerify() {
  bindOtp();
  const form = document.getElementById('mobile-verify-form') as HTMLFormElement | null;
  form?.addEventListener('submit', (event) => {
    event.preventDefault();
    if (otpValue(form) !== DEMO_OTP) {
      setError('mobile-verify-otp', 'Enter the 6-digit code. Use 123456 for this prototype.');
      return;
    }
    window.location.href = '/mobile/onboarding';
  });
  document.getElementById('mobile-verify-resend')?.addEventListener('click', () => {
    showStatus('mobile-verify-status', 'A new code has been sent.');
  });
}

void passwordScore;
