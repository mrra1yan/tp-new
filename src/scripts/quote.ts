import { showStatus } from './forms';
import { readSession } from './session';

function money(value: number) {
  return `£${value.toLocaleString('en-GB', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

export function initQuote(completeHref: string) {
  const data = readSession();
  const trader = document.querySelector('[data-quote-trader]');
  if (trader && data.tradingName) trader.textContent = data.tradingName;

  const subtotal = 2040;
  const rate = data.vatRegistered === 'yes' ? Number((data.vatRate || '20%').replace('%', '')) : 0;
  const vat = subtotal * (rate / 100);
  const total = subtotal + vat;
  const depositPct = data.deposit && data.deposit !== 'None' ? Number(data.deposit.replace('%', '')) : 0;
  const deposit = total * (depositPct / 100);

  const vatLabel = document.querySelector('[data-quote-vat-label]');
  const vatValue = document.querySelector('[data-quote-vat]');
  const depositLabel = document.querySelector('[data-quote-deposit-label]');
  const depositValue = document.querySelector('[data-quote-deposit]');
  const totalValue = document.querySelector('[data-quote-total]');
  if (vatLabel) vatLabel.textContent = `VAT (${rate}%)`;
  if (vatValue) vatValue.textContent = money(vat);
  if (depositLabel) depositLabel.textContent = depositPct ? `Deposit (${depositPct}%)` : 'Deposit';
  if (depositValue) depositValue.textContent = money(deposit);
  if (totalValue) totalValue.textContent = money(total);

  document.getElementById('quote-sms')?.addEventListener('click', () => {
    showStatus('quote-status', 'A text with this quote has been prepared for your mobile. No message was sent.');
  });
  document.getElementById('quote-email')?.addEventListener('click', () => {
    showStatus('quote-status', 'An email with this quote has been prepared. No email was sent.');
  });
  document.getElementById('quote-skip')?.addEventListener('click', () => {
    window.location.href = completeHref;
  });
}
