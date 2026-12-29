export type CurrencyCode = 'INR' | 'USD' | 'EUR' | 'GBP' | 'SGD' | 'AED' | 'JPY' | 'THB';

export type InsightPref = 'like' | 'dislike';

export interface Fund {
  id: string;
  name: string;
  subtitle: string;
  budgetINR: number;
  color: string;
  includeInMonthly: boolean;
  subcategories: string[];
}

export interface Transaction {
  id: string;
  date: string; // YYYY-MM-DD
  merchant: string;
  amountINR: number;
  origCurrency: CurrencyCode;
  origAmount: number;
  fundId: string | null; // null => regular monthly category
  category: string;
  source: 'manual' | 'sms' | 'email';
  fingerprint: string;
}

export const REGULAR_CATEGORIES = [
  'Groceries',
  'Dining',
  'Utilities',
  'Fuel & Commute',
  'Shopping',
  'Healthcare',
  'Travel'
];

export const CURRENCY_SYMBOLS: Record<CurrencyCode, string> = {
  INR: '₹',
  USD: '$',
  EUR: '€',
  GBP: '£',
  SGD: 'S$',
  AED: 'AED ',
  JPY: '¥',
  THB: '฿'
};
