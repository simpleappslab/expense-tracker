import { buildFingerprint } from '../db/schema';
import { Transaction } from '../state/types';

/**
 * Platform-aware expense parser.
 * PRIVACY GUARANTEE: Raw SMS or email text is parsed in memory only and
 * NEVER persisted to disk or sent to any external server.
 *
 * - Android: Feed text from NotificationListenerService (Play Store friendly).
 * - iOS: Feed text from Apple Shortcut Automation ("When I receive a Message" -> App Intent).
 * - Both: Feed receipt text from client-side Gmail OAuth (`gmail.readonly` scope).
 */
export function parseRawExpenseText(
  rawText: string,
  source: 'sms' | 'email',
  fallbackDate = new Date().toISOString().slice(0, 10)
): Transaction | null {
  const amtMatch = rawText.match(/(?:INR|Rs\.?|₹)\s*([\d,]+(?:\.\d{1,2})?)/i);
  if (!amtMatch) return null;

  const amountINR = Math.round(parseFloat(amtMatch[1].replace(/,/g, '')));
  if (!amountINR || amountINR <= 0) return null;

  const isoDate = rawText.match(/(\d{4}-\d{2}-\d{2})/)?.[1];
  const dmy = rawText.match(/(\d{2})-(\d{2})-(\d{4})/);
  const date = isoDate ?? (dmy ? `${dmy[3]}-${dmy[2]}-${dmy[1]}` : fallbackDate);

  const merchMatch = rawText.match(/(?:at|to|towards)\s+([A-Za-z0-9 &*#-]{3,32})(?:\s+on|\.|,|$)/i);
  const merchant = merchMatch ? merchMatch[1].trim() : 'Parsed Merchant';

  // Smart routing rule
  const low = rawText.toLowerCase();
  let fundId: string | null = null;
  let category = 'Shopping';

  if (/tile|kajaria|furniture|pepperfry|hettich|laminate|plywood/.test(low)) {
    fundId = 'fund_reno';
    category = /tile|kajaria/.test(low) ? 'Tile & Flooring' : /furniture|pepperfry|sofa/.test(low) ? 'Furniture' : 'Laminates & Hardware';
  } else if (/school|tuition|nps|bus|book/.test(low)) {
    fundId = 'fund_edu';
    category = /bus|transport/.test(low) ? 'School Bus' : /tuition|fee/.test(low) ? 'Tuition Fees' : 'Books & Supplies';
  } else if (/zepto|blinkit|grocer|bigbasket/.test(low)) {
    category = 'Groceries';
  } else if (/bescom|electric|broadband|bill/.test(low)) {
    category = 'Utilities';
  } else if (/fuel|hpcl|ioc|petrol/.test(low)) {
    category = 'Fuel & Commute';
  }

  return {
    id: `tx_${Date.now()}`,
    date,
    merchant,
    amountINR,
    origCurrency: 'INR',
    origAmount: amountINR,
    fundId,
    category,
    source,
    fingerprint: buildFingerprint(merchant, amountINR, date)
  };
}
