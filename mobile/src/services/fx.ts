import { CurrencyCode } from '../state/types';

export const FALLBACK_TO_INR: Record<CurrencyCode, number> = {
  INR: 1,
  USD: 84.5,
  EUR: 89.2,
  GBP: 106.8,
  SGD: 62.9,
  AED: 23.0,
  JPY: 0.54,
  THB: 2.45
};

/**
 * Fetches live FX rates over HTTPS (TLS 1.2+).
 * Falls back cleanly to cached offline rates when offline.
 */
export async function fetchLiveRatesToINR(): Promise<{
  rates: Record<CurrencyCode, number>;
  live: boolean;
}> {
  try {
    const res = await fetch('https://open.er-api.com/v6/latest/INR');
    if (!res.ok) throw new Error('FX endpoint returned non-200');
    const data = await res.json();
    const rates: Record<CurrencyCode, number> = { ...FALLBACK_TO_INR };
    if (data?.rates) {
      (Object.keys(FALLBACK_TO_INR) as CurrencyCode[]).forEach(code => {
        if (code === 'INR') rates.INR = 1;
        else if (data.rates[code]) rates[code] = 1 / data.rates[code];
      });
      return { rates, live: true };
    }
  } catch {
    // Offline fallback
  }
  return { rates: { ...FALLBACK_TO_INR }, live: false };
}

export function convertToINR(
  amount: number,
  from: CurrencyCode,
  ratesToINR: Record<CurrencyCode, number>
): number {
  return amount * (ratesToINR[from] || 1);
}
