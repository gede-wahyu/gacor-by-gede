/**
 * sheets.js
 * =========
 * CRUD operations for Google Sheets acting as the cashflow database.
 *
 * "Transactions" Sheet Structure:
 * | Column | Header    | Description                         |
 * |--------|-----------|-------------------------------------|
 * | A      | timestamp | ISO 8601 creation time              |
 * | B      | date      | Transaction date (YYYY-MM-DD)      |
 * | C      | type      | "income" or "expense"               |
 * | D      | category  | Category name                       |
 * | E      | amount    | Numeric amount (IDR)                |
 * | F      | note      | User remarks                        |
 * | G      | user_id   | Telegram user identifier            |
 * | H      | username  | Telegram username                   |
 */

/**
 * Appends a new transaction record to the "Transactions" sheet.
 * @param {Object} transaction - Parsed transaction data
 * @param {Object} user - Telegram user details { id, username }
 * @returns {number} The added row index
 */
function saveTransaction(transaction, user) {
  // TODO Phase 4: Implement record insertion into Transactions sheet
  Logger.log(`[Sheets] saveTransaction: ${JSON.stringify(transaction)}`);
}

/**
 * Retrieves transactions within a specific date range.
 * @param {string} startDate - Range start date (YYYY-MM-DD)
 * @param {string} endDate - Range end date (YYYY-MM-DD)
 * @param {string|number} [userId] - User filter (optional)
 * @returns {Array<Object>} Transaction records
 */
function getTransactionsByDateRange(startDate, endDate, userId) {
  // TODO Phase 4: Implement data retrieval and filtering
  Logger.log(`[Sheets] getTransactionsByDateRange: ${startDate} — ${endDate}`);
  return [];
}

/**
 * Fetches the most recent transaction for a user (for editing).
 * @param {string|number} userId - Telegram user ID
 * @returns {Object|null} Recent transaction data or null
 */
function getLastTransaction(userId) {
  // TODO Phase 4: Implement retrieval of the last entry for a user
  Logger.log(`[Sheets] getLastTransaction for user: ${userId}`);
  return null;
}

/**
 * Updates a transaction entry at a specific row.
 * @param {number} rowNumber - Excel-style row numeric identifier
 * @param {Object} updates - Updated field-value pairs
 * @returns {boolean} Success status
 */
function updateTransaction(rowNumber, updates) {
  // TODO Phase 4: Implement cell updates in the sheet
  Logger.log(`[Sheets] updateTransaction row ${rowNumber}`);
  return false;
}

/**
 * Returns a list of all available transaction categories from the "Master" sheet.
 * @returns {Array<{category: string, type: string}>} Available categories
 */
function getCategories() {
  // TODO Phase 4: Implement reading from the Master sheet
  Logger.log('[Sheets] getCategories');
  return [];
}

/**
 * Adds a new entry to the "Master" sheet if it does not already exist.
 * @param {string} category - Category name
 * @param {string} type - "income" | "expense"
 * @returns {boolean} True if added, false if it existed
 */
function addCategoryIfNotExists(category, type) {
  // TODO Phase 4: Implement duplicate check and insertion
  Logger.log(`[Sheets] addCategoryIfNotExists: ${category} (${type})`);
  return false;
}

/**
 * Obtains the active Spreadsheet instance.
 * @returns {Spreadsheet} Spreadsheet object
 * @private
 */
function getSpreadsheet_() {
  const config = getConfig();
  return SpreadsheetApp.openById(config.spreadsheetId);
}
