import * as SQLite from 'expo-sqlite';
import { Transaction } from '../state/types';

/**
 * Local-first encrypted SQLite database schema (configure SQLCipher in native build
 * via expo-sqlite useSQLCipher: true in app.json for production MASVS-STORAGE compliance).
 */
export async function openDatabase() {
  const db = await SQLite.openDatabaseAsync('splitledger.db');
  await db.execAsync(`
    PRAGMA journal_mode = WAL;

    CREATE TABLE IF NOT EXISTS settings (
      key TEXT PRIMARY KEY NOT NULL,
      value TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS funds (
      id TEXT PRIMARY KEY NOT NULL,
      name TEXT NOT NULL,
      subtitle TEXT,
      budget_inr REAL NOT NULL,
      color TEXT NOT NULL,
      include_in_monthly INTEGER NOT NULL DEFAULT 0,
      subcategories_json TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS transactions (
      id TEXT PRIMARY KEY NOT NULL,
      date TEXT NOT NULL,
      merchant TEXT NOT NULL,
      amount_inr REAL NOT NULL,
      orig_currency TEXT NOT NULL,
      orig_amount REAL NOT NULL,
      fund_id TEXT,
      category TEXT NOT NULL,
      source TEXT NOT NULL,
      fingerprint TEXT NOT NULL UNIQUE
    );

    CREATE TABLE IF NOT EXISTS insight_prefs (
      merchant_key TEXT PRIMARY KEY NOT NULL,
      pref TEXT NOT NULL CHECK(pref IN ('like', 'dislike')),
      updated_at TEXT NOT NULL
    );
  `);
  return db;
}

/**
 * Deterministic silent deduplication fingerprint:
 * normalized merchant prefix + rounded amount bucket + YYYY-MM-DD date.
 */
export function buildFingerprint(merchant: string, amountINR: number, date: string): string {
  const norm = merchant.toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 6);
  const amtBucket = Math.round(amountINR);
  return `${date}|${amtBucket}|${norm}`;
}

export async function insertTransactionDeduped(
  db: SQLite.SQLiteDatabase,
  tx: Transaction
): Promise<'inserted' | 'duplicate'> {
  const result = await db.runAsync(
    `INSERT OR IGNORE INTO transactions
      (id, date, merchant, amount_inr, orig_currency, orig_amount, fund_id, category, source, fingerprint)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    tx.id,
    tx.date,
    tx.merchant,
    tx.amountINR,
    tx.origCurrency,
    tx.origAmount,
    tx.fundId,
    tx.category,
    tx.source,
    tx.fingerprint
  );
  return result.changes > 0 ? 'inserted' : 'duplicate';
}
