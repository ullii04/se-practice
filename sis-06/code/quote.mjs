import { validRequest } from './validation.mjs';

export function quote(pages, mode, rateCardReady) {
  if (!validRequest(pages, mode) || typeof rateCardReady !== 'boolean') return { status: 'invalid_input', totalCents: null };
  if (!rateCardReady) return { status: 'rate_unavailable', totalCents: null };
  return { status: 'quoted', totalCents: Number(pages) * (mode === 'mono' ? 12 : 35) };
}
