/**
 * handler.js
 * ==========
 * Primary router engine overseeing message processing workflows.
 * Orchestrates intents and delegates to appropriate modules.
 */

/**
 * Main application router called from doPost(e).
 * Parses intents and executes the corresponding workflow.
 * @param {Object} update - Telegram update object
 */
function routeUpdate(update) {
  if (!update.message || !update.message.text) {
    Logger.log('[Handler] Non-text message received. Ignoring.');
    return;
  }

  const message = update.message;
  const chatId = message.chat.id;
  const userId = message.from.id;
  const username = message.from.username || message.from.first_name;
  const text = message.text.trim();

  Logger.log(`[Handler] Incoming from ${username} (${userId}): "${text}"`);

  // Phase 2: Handle commands (/start, /help)
  if (text.startsWith('/start')) {
    const welcomeMsg = `Hello ${username}! 👋\nWelcome to Cashflow AI Bot.\n\nSend me a natural language message like "lunch 21k" to record an expense.`;
    sendMessage(chatId, welcomeMsg);
    return;
  }

  // Phase 2: Echo bot functionality for general text
  // Later (Phase 3 & 4) this will be replaced with Gemini integration
  const echoMsg = `[Echo] I received your message:\n_"${text}"_\n\n_AI parsing will be implemented in Phase 3._`;
  sendMarkdown(chatId, echoMsg);

  // TODO Phase 3: Call processMessage(text) from gemini.js
  // TODO Phase 4: Based on intent, invoke saveTransaction() or report query routines
}

/**
 * Formats a successful transaction confirmation message.
 * @param {Object} transaction - Transaction data
 * @returns {string} User-facing confirmation text
 */
function formatTransactionConfirmation(transaction) {
  // TODO Phase 4: Create localized, user-friendly confirmation templates
  return `✅ Transaction recorded!\n${JSON.stringify(transaction)}`;
}

/**
 * Formats user-facing error notifications.
 * @param {string} errorMessage - Technical error detail
 * @returns {string} Friendly error response
 */
function formatErrorMessage(errorMessage) {
  Logger.log(`[Handler] Error: ${errorMessage}`);
  return '⚠️ Sorry, an error occurred. Please try again.';
}
