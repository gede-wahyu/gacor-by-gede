# Cashflow AI Bot — Implementation Plan

## Description
This project aims to build a Telegram bot using Google Apps Script (GAS) and Gemini AI to process natural language for expense tracking and financial analysis. Data is stored in Google Sheets, and the development workflow is managed via CLASP.

## Technology Stack

| Component | Technology |
|---|---|
| Orchestrator | Google Apps Script (GAS) |
| Interaction | Telegram Bot API |
| AI Engine | Google Gemini AI (AI Studio API) |
| Database | Google Sheets |
| Local Dev | CLASP (Command Line Apps Script) |
| Version Control | Git + GitHub |

---

## Development Phases

### 🏗️ PHASE 1 — Project Setup & Structure (Done)
Establishing a solid project foundation and development workflow.

#### Deliverables:
1. Initialize Git repository with a robust `.gitignore`.
2. Configure `.clasp.json` (rootDir set to `./src`).
3. Set up `appsscript.json` (timezone: Asia/Jakarta, urlFetchWhitelist).
4. Create `src/` modular structure:
   - `config.js`: Configuration & Secret management.
   - `main.js`: `doPost()` webhook entry point.
   - `telegram.js`: Telegram API helper.
   - `gemini.js`: Gemini AI integration.
   - `sheets.js`: Google Sheets CRUD layer.
   - `handler.js`: Intent routing logic.
5. Setup `package.json` with CLASP scripts (`push`, `pull`, `deploy`).
6. Create project documentation (`README.md`).

---

### 🤖 PHASE 2 — Webhook & Echo Bot
Validate Telegram ↔ GAS connectivity before AI integration.

- Implement `doPost()` to receive Telegram updates.
- Parse message payload (`text`, `chat.id`).
- Implement basic echo reply logic.
- Verify connectivity using real Telegram messages or webhook simulation.

---

### 🧠 PHASE 3 — Gemini AI Integration
Leveraging LLM for natural language transaction extraction.

- Configure Gemini API calls with specific system prompts.
- Prompt Engineering: Extract `type` (income/expense), `category`, `amount`, `note`, and `date`.
- Ensure structured JSON response from Gemini.
- Implement error handling and model fallbacks.

---

### 📊 PHASE 4 — Google Sheets Database Layer
Implementing CRUD operations for financial records.

- Define Sheet schema: `Transactions` (timestamp, date, type, category, amount, note, user_id, username).
- Setup `Master` sheet for dynamic category mapping.
- Implement record insertion from Gemini-parsed data.
- Implement data retrieval for reporting.

---

### 📈 PHASE 5 — Analysis & Financial Reporting
Processing complex queries like "summarize coffee expenses this week".

- Intent Detection: Differentiate between `record_transaction` and `query_report`.
- Query sheet data based on filters (date range, category).
- Utilize Gemini to summarize data into natural language insights.
- Format informative and user-friendly responses.

---

### ✨ PHASE 6 — Polishing & Advanced Features
Enhancing user experience and adding sophisticated tools.

- Transaction editing (modify last record).
- Vision Integration: Parse transactions from receipt images via Gemini Vision.
- Dynamic categories (automatic creation if recognized by AI).
- Multi-user support and personal financial summaries.
- Enhanced error handling and usage logs.

---

## Target Directory Structure

```
gacor-by-gede/
├── src/
│   ├── appsscript.json  # GAS Manifest
│   ├── config.js        # Configuration & Constants
│   ├── main.js          # Webhook Entry Point
│   ├── telegram.js      # Telegram API Wrapper
│   ├── gemini.js        # Gemini AI Wrapper
│   ├── sheets.js        # Google Sheets CRUD
│   └── handler.js       # Core Routing logic
├── .clasp.json          # CLASP configuration
├── package.json         # Build scripts
├── .gitignore           # Version control ignores
└── README.md            # Project documentation
```

## Verification Plan

### Connectivity
- `clasp push` succeeds without manifest errors.
- Webhook URL returns `status: ok` when hit with a dummy payload.
- Bot responds to `/start` command.

### Data Accuracy
- Natural language "lunch 21k" correctly maps to expense/food/21000.
- Data is correctly appended to the intended Google Sheet row.

### AI Reasoning
- Gemini correctly summarizes weekly expenses across different categories.
- Fallback models are triggered if the primary model reaches rate limits.
