# SplitLedger

Local-first, offline-capable personal expense tracker with separate big-ticket Fund tracking (e.g., Home Renovation, Child Education), real-time FX conversion, Insights with feedback memory, Reports with CSV export, AES-256-GCM encrypted vault backups, Google Drive Document Vault integration, and a built-in **Smart Document Scanner & OCR** engine.

## Repository Structure

```text
.
├── index.html          # Complete single-file web app (ready for GitHub Pages)
├── PRIVACY_POLICY.md   # Global privacy policy draft
├── .gitignore          # Node, Expo, env, and encrypted backup exclusions
└── mobile/             # React Native (Expo) starter project (TypeScript)
```

## Quick Start (Web App)

Open `index.html` directly in a browser, or deploy via **GitHub Pages** (`Settings → Pages → Deploy from branch → main / root`).

> **Note:** Live camera (`getUserMedia`) requires `https://` (GitHub Pages supports HTTPS automatically). On mobile browsers, **Snap Photo** also works via native camera capture.

## Quick Start (Mobile Starter)

```bash
cd mobile
npm install
npx expo start
```

## Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit: SplitLedger app with Document Scanner & OCR"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```
