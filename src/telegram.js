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
  const config = getConfig();
  const url = buildTelegramUrl_('sendMessage', config.telegramToken);
  
  const payload = {
    chat_id: chatId,
    text: text,
    ...options
  };

  const params = {
    method: 'post',
    contentType: 'application/json',
    payload: JSON.stringify(payload)
  };

  try {
    const response = UrlFetchApp.fetch(url, params);
    return JSON.parse(response.getContentText());
  } catch (error) {
    Logger.log(`[Telegram Error] sendMessage failed: ${error.message}`);
    return null;
  }
}

/**
 * Sends a message in Markdown format.
 * @param {string|number} chatId - Destination chat ID
 * @param {string} markdownText - Text in Markdown format
 */
function sendMarkdown(chatId, markdownText) {
  return sendMessage(chatId, markdownText, { parse_mode: 'MarkdownV2' });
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

/**
 * Sets the webhook URL for the Telegram Bot.
 * Run this function manually from the GAS Editor after deploying as a Web App.
 *
 * @param {string} [webAppUrl] - Optional URL. If empty, it asks you to set it or retrieves the active script URL if possible.
 */
function setWebhook(webAppUrl) {
  const config = getConfig();
  // If webAppUrl isn't provided, you should pass your deployment URL here.
  // Example: setWebhook("https://script.google.com/macros/s/AKfyc.../exec")
  if (!webAppUrl) {
    Logger.log('[Telegram] Please provide the Web App URL to setWebhook.');
    return;
  }

  const url = buildTelegramUrl_('setWebhook', config.telegramToken);
  const response = UrlFetchApp.fetch(`${url}?url=${webAppUrl}`);
  Logger.log('[Telegram] setWebhook response: ' + response.getContentText());
}

