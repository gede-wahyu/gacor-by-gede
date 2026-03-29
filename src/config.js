/**
 * config.js
 * =========
 * Configuration and global constants for Cashflow AI Bot.
 * Uses Google Apps Script Script Properties as Secret Manager.
 *
 * Required Script Properties:
 * - TELEGRAM_BOT_TOKEN: Bot token from @BotFather
 * - GEMINI_API_KEY: API Key from Google AI Studio
 * - SPREADSHEET_ID: ID of the Google Sheet used as database
 */

/**
 * Retrieves configuration from Script Properties.
 * @returns {Object} Configuration object
 */
function getConfig() {
  const props = PropertiesService.getScriptProperties();

  return {
    telegramToken: props.getProperty('TELEGRAM_BOT_TOKEN'),
    geminiApiKey: props.getProperty('GEMINI_API_KEY'),
    spreadsheetId: props.getProperty('SPREADSHEET_ID'),

    sheets: {
      transactions: 'Transactions',
      master: 'Master',
    },

    geminiModel: 'gemini-2.0-flash',
    geminiModelFallback: 'gemini-1.5-flash',
  };
}

/**
 * Validates that all required configuration properties are set.
 * Throws an error if any required property is missing.
 */
function validateConfig() {
  const config = getConfig();
  const required = [
    ['telegramToken', 'TELEGRAM_BOT_TOKEN'],
    ['geminiApiKey', 'GEMINI_API_KEY'],
    ['spreadsheetId', 'SPREADSHEET_ID'],
  ];

  const missing = required
    .filter(([key]) => !config[key])
    .map(([, propName]) => propName);

  if (missing.length > 0) {
    throw new Error(`[Config] Missing required Script Properties: ${missing.join(', ')}`);
  }

  return config;
}
