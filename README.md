# 💸 Gacor by Gede — Cashflow AI Bot

Telegram bot for automatic financial tracking and analysis using Gemini AI and Google Sheets.

## ✨ Features (Roadmap)

- 📝 **Transaction Tracking** via natural language — "lunch 21k", "salary received 5M"
- 📊 **Financial Reporting** — "how much did I spend on coffee this week?"
- 🧠 **AI-Powered Analysis** — automatic categorization and financial insights
- 🖼️ **Receipt Scanning** — upload receipts for AI parsing (coming soon)
- ✏️ **Transaction Management** — correction of recorded logs

## 🏗️ Technology Stack

| Component | Technology |
|---|---|
| Orchestrator | Google Apps Script (GAS) |
| Bot Interface | Telegram Bot API |
| AI Engine | Google Gemini AI (AI Studio) |
| Database | Google Sheets |
| Local Dev | CLASP |

## 📁 Directory Structure

```
gacor-by-gede/
├── src/
│   ├── appsscript.json # GAS manifest
│   ├── config.js       # Configuration & secret management
│   ├── main.js         # Entry point (doPost webhook)
│   ├── telegram.js     # Telegram Bot API helper
│   ├── gemini.js       # Gemini AI integration
│   ├── sheets.js       # Google Sheets database layer
│   └── handler.js      # Core router & orchestrator
├── .clasp.json         # CLASP configuration
├── package.json        # NPM scripts & dependencies
└── .gitignore          # Version control ignore rules
```

## 🚀 Development Setup

### Prerequisites

- Node.js >= 18
- `@google/clasp` installed globally: `npm install -g @google/clasp`
- Google Account with Google Apps Script access

### 1. Clone & Install

```bash
git clone https://github.com/[username]/gacor-by-gede.git
cd gacor-by-gede
npm install
```

### 2. CLASP Authentication

```bash
npm run login
```

### 3. Link Script

The `.clasp.json` file is already pre-configured with the corresponding `scriptId`.

```bash
npm run pull   # Sync from GAS to local
npm run push   # Sync from local to GAS
```

### 4. Configure Credentials

> ⚠️ **IMPORTANT**: Never hardcode credentials in source files.

In GAS Editor: Project Settings → Script Properties, add:

| Property | Description |
|---|---|
| `TELEGRAM_BOT_TOKEN` | Token from @BotFather |
| `GEMINI_API_KEY` | API Key from Google AI Studio |
| `SPREADSHEET_ID` | Google Sheet ID (from URL) |

### 5. Deployment

1. **Deploy** → New deployment in the GAS Editor.
2. Select **Web app**.
3. Set **Execute as** to `Me`.
4. Set **Who has access** to `Anyone`.
5. Copy the generated Web App URL.

### 6. Set Telegram Webhook

```
https://api.telegram.org/bot[TOKEN]/setWebhook?url=[WEBAPP_URL]
```

## 🔧 NPM Scripts

```bash
npm run push    # Push code to GAS
npm run pull    # Pull code from GAS  
npm run deploy  # Create a new deployment
npm run login   # Authenticate CLASP
```

## 📋 Roadmap Phases

- [x] **Phase 1**: Project Boilerplate & Structure
- [ ] **Phase 2**: Telegram Webhook & Echo Bot
- [ ] **Phase 3**: Gemini AI Integration
- [ ] **Phase 4**: Google Sheets Database Integration
- [ ] **Phase 5**: Advanced Analysis & Reports
- [ ] **Phase 6**: UX Polishing & Extra Features

## 🔐 Security

- Sensitive credentials reside in **GAS Script Properties**.
- `.gitignore` prevents leaks of `.clasprc.json` and local environments.
- Source code remains API-key agnostic.

## 📄 License

MIT
