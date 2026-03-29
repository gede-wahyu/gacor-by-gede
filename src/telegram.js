/**
 * telegram.js
 * ===========
 * Helper functions for communicating with the Telegram Bot API.
 */

/**
 * Sends a text message to a specific Telegram chat.
 * @param {string|number} chatId - Destination chat ID
 * @param {string} text - Message text
 * @param {Object} [options={}] - Additional options (parse_mode, reply_markup, etc.)
 * @returns {Object} Telegram API response
 */
function sendMessage(chatId, text, options = {}) {
  // TODO Phase 2: Implement UrlFetchApp.fetch to Telegram API
  Logger.log(`[Telegram] sendMessage to ${chatId}: ${text}`);
}

/**
 * Sends a message in Markdown format.
 * @param {string|number} chatId - Destination chat ID
 * @param {string} markdownText - Text in Markdown format
 */
function sendMarkdown(chatId, markdownText) {
  // TODO Phase 2: Call sendMessage with parse_mode: 'MarkdownV2'
  Logger.log(`[Telegram] sendMarkdown to ${chatId}`);
}

/**
 * Retrieves chat or user information from Telegram.
 * @param {string|number} chatId - Chat ID to check
 * @returns {Object} Chat information from Telegram API
 */
function getChat(chatId) {
  // TODO Phase 2: Implement getChat
  Logger.log(`[Telegram] getChat: ${chatId}`);
}

/**
 * Builds the Telegram Bot API endpoint URL.
 * @param {string} method - API method name
 * @param {string} token - Bot token
 * @returns {string} Fully qualified URL
 * @private
 */
function buildTelegramUrl_(method, token) {
  return `https://api.telegram.org/bot${token}/${method}`;
}
