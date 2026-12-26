export function setError(id: string, message: string) {
  const field = document.getElementById(id) as HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement | null;
  const error = document.getElementById(`${id}-error`);
  if (field) field.setAttribute('aria-invalid', message ? 'true' : 'false');
  if (error) {
    error.hidden = !message;
    error.textContent = message;
  }
}

export function clearErrors(form: HTMLFormElement) {
  form.querySelectorAll('[aria-invalid]').forEach((el) => el.setAttribute('aria-invalid', 'false'));
  form.querySelectorAll<HTMLElement>('[data-error-for], .field-error').forEach((el) => {
    el.hidden = true;
    el.textContent = '';
  });
}

export function isEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export function passwordScore(value: string) {
  let score = 0;
  if (value.length >= 8) score += 1;
  if (/[A-Z]/.test(value) && /[a-z]/.test(value)) score += 1;
  if (/\d/.test(value)) score += 1;
  if (/[^A-Za-z0-9]/.test(value)) score += 1;
  return score;
}

export function strengthLabel(score: number) {
  return ['Too short', 'Weak', 'Fair', 'Good', 'Strong'][score] ?? 'Too short';
}

export function bindPasswordToggles(root: ParentNode = document) {
  root.querySelectorAll<HTMLButtonElement>('[data-password-toggle]').forEach((button) => {
    button.addEventListener('click', () => {
      const wrap = button.closest('.input-wrap');
      const input = wrap?.querySelector<HTMLInputElement>('[data-password-input]');
      if (!input) return;
      const show = input.type === 'password';
      input.type = show ? 'text' : 'password';
      button.setAttribute('aria-pressed', String(show));
      button.setAttribute('aria-label', show ? 'Hide password' : 'Show password');
      button.querySelector<HTMLElement>('[data-eye-show]')!.hidden = show;
      button.querySelector<HTMLElement>('[data-eye-hide]')!.hidden = !show;
    });
  });
}

export function bindStrengthMeters(root: ParentNode = document) {
  root.querySelectorAll<HTMLElement>('[data-strength-for]').forEach((meter) => {
    const input = document.getElementById(meter.dataset.strengthFor || '') as HTMLInputElement | null;
    if (!input) return;
    const update = () => {
      const score = passwordScore(input.value);
      meter.hidden = input.value.length === 0;
      meter.dataset.score = String(score);
      const label = meter.querySelector('.strength-label');
      if (label) label.textContent = `Password strength: ${strengthLabel(score)}`;
    };
    input.addEventListener('input', update);
    update();
  });
}

export function bindOtp(root: ParentNode = document) {
  root.querySelectorAll<HTMLElement>('[data-otp]').forEach((group) => {
    const digits = [...group.querySelectorAll<HTMLInputElement>('[data-otp-digit]')];
    const hidden = group.parentElement?.querySelector<HTMLInputElement>('[data-otp-value]');

    const sync = () => {
      if (hidden) hidden.value = digits.map((d) => d.value).join('');
    };

    digits.forEach((digit, index) => {
      digit.addEventListener('input', () => {
        digit.value = digit.value.replace(/\D/g, '').slice(0, 1);
        sync();
        if (digit.value && digits[index + 1]) digits[index + 1].focus();
      });
      digit.addEventListener('keydown', (event) => {
        if (event.key === 'Backspace' && !digit.value && digits[index - 1]) {
          digits[index - 1].focus();
        }
      });
      digit.addEventListener('paste', (event) => {
        event.preventDefault();
        const text = event.clipboardData?.getData('text').replace(/\D/g, '').slice(0, 6) ?? '';
        text.split('').forEach((char, i) => {
          if (digits[i]) digits[i].value = char;
        });
        sync();
        digits[Math.min(text.length, 5)]?.focus();
      });
    });
  });
}

export function otpValue(form: HTMLFormElement) {
  return (form.querySelector<HTMLInputElement>('[data-otp-value]')?.value || '').trim();
}

export function setBusy(button: HTMLButtonElement | null, busy: boolean, label?: string) {
  if (!button) return;
  button.disabled = busy;
  button.setAttribute('aria-busy', String(busy));
  if (label) button.textContent = label;
}

export function showStatus(id: string, message: string) {
  const el = document.getElementById(id);
  if (!el) return;
  el.hidden = false;
  const text = el.querySelector('[data-status-text]') || el;
  text.textContent = message;
}
