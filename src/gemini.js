/**
 * gemini.js
 * =========
 * Wrapper for the Google Gemini AI API.
 */

/**
 * Processes a natural language message to extract transaction data.
 *
 * Example input: "lunch 21k"
 * Example output:
 * {
 *   intent: "record_transaction",
 *   type: "expense",
 *   category: "Food",
 *   amount: 21000,
 *   note: "lunch",
 *   date: "2025-03-29"
 * }
 *
 * @param {string} userMessage - User's input message
 * @returns {Object} Encapsulated transaction data
 */
function processMessage(userMessage) {
  // TODO Phase 3: Implement Gemini API call with system prompt
  Logger.log(`[Gemini] processMessage: "${userMessage}"`);
}

/**
 * Analyzes financial data and generates natural language reports.
 *
 * @param {Array} transactions - Array of transaction data from Google Sheets
 * @param {string} query - User's inquiry (e.g., "coffee expenses this week")
 * @returns {string} Natural language report text
 */
function analyzeFinances(transactions, query) {
  // TODO Phase 5: Implement financial analysis with Gemini
  Logger.log(`[Gemini] analyzeFinances: "${query}"`);
}

/**
 * Sends a prompt to the Gemini API and returns the text response.
 * @param {string} prompt - Full prompt text
 * @param {string} modelName - Gemini model identifier
 * @returns {string} Gemini's text response
 * @private
 */
function callGeminiApi_(prompt, modelName) {
  // TODO Phase 3: Implement UrlFetchApp.fetch to Gemini API
  Logger.log(`[Gemini] callGeminiApi_ with model: ${modelName}`);
}

/**
 * Retrieves the system prompt for transaction extraction.
 * @returns {string} System prompt text
 * @private
 */
function getTransactionSystemPrompt_() {
  // TODO Phase 3: Define detailed system prompt instructions
  return '';
}
