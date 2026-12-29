# Privacy Policy — SplitLedger

**Effective Date:** 28 December 2026  
**Controller / Data Fiduciary:** [Developer / Company Name]  
**Contact / Grievance Officer / DPO:** [Name] — [privacy@yourdomain.com]  
**Jurisdiction:** India (with global disclosures for EU/EEA, UK, US, China, Brazil, Japan, and Singapore users)

> *Note: This is a store-ready template draft. Replace bracketed placeholders (`[...]`) and have qualified legal counsel review it before publishing on the Apple App Store or Google Play Store.*

## 1. Offline-First Architecture & Data Minimization
SplitLedger is designed as a **local-first, offline-capable** personal expense manager. By default:
- All transactions, funds, categories, and insight preferences (`👍` / `👎`) are stored **only on your device** in an encrypted local database.
- SplitLedger contains **zero third-party advertising SDKs, behavioral trackers, or data brokers**.
- We do **not** sell or share personal financial information.

## 2. Information We Process
| Data Category | Purpose | Storage Location |
| --- | --- | --- |
| **Expense Entries & Budgets** (merchant, amount, date, category, custom funds) | Track monthly spending, funds, and reports | Encrypted on-device only (unless you enable optional E2EE sync) |
| **Email Receipts (Optional)** via `gmail.readonly` OAuth | Parse transaction amount, date, and merchant locally | OAuth token in Keychain/Keystore; **raw email bodies are discarded immediately after parsing** |
| **SMS / Notification Text (Optional)** via Android Notification Listener or iOS Shortcuts Bridge | Auto-detect bank/UPI debits locally | **Raw message text is discarded immediately after parsing**; only a hashed deduplication fingerprint is stored |
| **Currency Conversion Requests** | Convert overseas/Travel expenses into your base currency | HTTPS request to `open.er-api.com` (currency codes only; no personal identifiers or expense amounts sent) |
| **Optional Multi-Device Cloud Sync** | Sync encrypted data across your own devices | Client-side AES-256-GCM ciphertext only (zero-knowledge) |

## 3. Consent & Legal Basis by Jurisdiction
SplitLedger stores consent preferences **per user and per jurisdiction** rather than relying on a single global flag:
- **India (DPDP Act 2023 & Rules 2025):** Processing of optional SMS/email auto-detection and cloud sync relies on **free, specific, informed, unambiguous opt-in consent**. You may withdraw consent at any time in **Settings**. Grievance Officer contact is listed above.
- **EU/EEA & UK (GDPR / UK GDPR):** Lawful basis is **consent** (Art. 6(1)(a)) and **contract performance** (Art. 6(1)(b)). Data transfers outside the EEA/UK (only if you enable cloud sync) use Standard Contractual Clauses (SCCs) or adequacy decisions.
- **United States (CCPA/CPRA & State Laws):** We do **not** "sell" or "share" personal information for cross-context behavioral advertising.
- **Brazil (LGPD), Japan (APPI), Singapore (PDPA):** Processed solely for the disclosed personal finance tracking purposes with full revocation, access, and correction rights.
- **China (PIPL):** Any optional cross-border cloud sync requires separate explicit opt-in consent and applicable security assessment safeguards.

## 4. Children's Privacy
SplitLedger is **intended for adults only** (18+ in India; 16+ in the EU/EEA and California). Although users may track **Child Education** expenses (e.g., school fees, books, transport), those entries are entered and managed solely by a parent or guardian. We do **not** knowingly collect accounts or personal data directly from children, and we perform **zero** behavioral monitoring or targeted advertising.

## 5. Your Privacy Rights (Data Subject Requests)
Because your data resides on your device, you can exercise your rights immediately inside **Settings**:
- **Access & Portability:** Export all records anytime via **CSV** or encrypted **`.slvault.json`** backup.
- **Correction:** Edit any expense, fund, or preference directly in the app.
- **Erasure (Right to Delete):** Clear local data or revoke cloud sync / Gmail OAuth access permanently inside Settings.
- For server-side requests (if optional sync is used), email `[privacy@yourdomain.com]`. We respond within statutory timelines (e.g., within 30 days under GDPR, 45 days under CPRA).

## 6. Security Safeguards
- Encryption at rest using **SQLCipher (AES-256)** with keys protected by **iOS Keychain / Android Keystore**.
- Optional **Face ID / Touch ID / BiometricPrompt** lock bound to secure storage access.
- Transport security using **TLS 1.2+/1.3** with OS certificate validation.
- Passphrase-encrypted transfer backups using **AES-256-GCM (PBKDF2-SHA256)**.
- Plaintext OS cloud backups are disabled (`android:allowBackup="false"`).

## 7. Data Breach Notification
In the unlikely event of a security incident affecting optional synced ciphertext or account metadata, we will notify affected users and relevant regulators (such as the Data Protection Board of India or EU supervisory authorities) within applicable statutory deadlines (e.g., 72 hours under GDPR).

## 8. App Store Disclosures Summary
- **Apple App Privacy Nutrition Labels:** Financial Info (on-device / optional E2EE sync, *Not Used for Tracking*), Email/SMS parsed ephemerally on-device (*Not Linked to You* when offline).
- **Google Play Data Safety Form:** Data encrypted in transit & at rest; users can request/execute deletion in-app; no data shared with third parties for ads.

## 9. Changes to This Policy
We will update this policy and notify users in-app before any material change to data practices.
