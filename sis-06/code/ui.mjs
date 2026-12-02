import { quote } from './quote.mjs';

const form = document.querySelector('form');
const result = document.querySelector('output');
const messages = {
  invalid_input: 'Enter 1–100 pages and select a print mode.',
  rate_unavailable: 'The rate card is unavailable. Try again later.',
};

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(form);
  const { status, totalCents } = quote(data.get('pages'), data.get('mode'), data.has('rateCardReady'));
  const message = messages[status] ?? 'Quote calculated.';
  result.textContent = [status, totalCents ?? '—', message].join(' · ');
});
