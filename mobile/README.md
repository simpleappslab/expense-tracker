# SplitLedger Mobile (iPhone & Android — React Native / Expo)

Starter local-first expense manager scaffold implementing:
- **Option 3 One-Glance KPI & Roll-In Ribbon** with privacy blur toggle
- **Horizontal Snap-Scroll Chart Tiles** (Regular Categories, Bucket Split, Fund Sub-Categories, 3-Month Trend)
- **Floating Liquid Glass Icon-Only Dock** (`Overview`, `Funds` with `layers` icon, `Insights`, `Reports`, `Settings`)
- **Silent Inbuilt Deduplication** (`src/db/schema.ts` — `buildFingerprint()`)
- **Live FX Conversion** (`src/services/fx.ts`) with offline cached fallback
- **Privacy-First Parsing** (`src/services/ingestion.ts` — discards raw SMS/email bodies after extraction)
- **Hardware-Backed Keychain / Keystore & Biometrics** (`src/services/security.ts`)

## Quick Start
```bash
npm install
npx expo start
```

## Production Build & Security Checks (OWASP MASVS)
1. Enable **SQLCipher** in native config (`expo-sqlite` config plugin with `useSQLCipher: true`).
2. Add **iOS Shortcut Automation**: `When I receive a Message containing "debited" or "spent"` → invoke SplitLedger App Intent with message text.
3. Add **Android NotificationListenerService** module for Play Store–compliant transaction detection (avoiding restricted `READ_SMS` permission unless sideloading).
4. Run **MobSF / `mobsfscan`** in CI on every `.apk` / `.aab` / `.ipa` build:
   ```bash
   docker run -it --rm -p 8000:8000 opensecurity/mobile-security-framework-mobsf:latest
   ```
5. Review `PRIVACY_POLICY.md` and replace placeholder legal entity/contact fields before publishing.
