/**
 * main.js
 * =======
 * Main entry point for Google Apps Script.
 * Function `doPost(e)` is the webhook handler called by Telegram.
 */

/**
 * Primary webhook handler called via HTTP POST from Telegram.
 * @param {Object} e - GAS event object containing request body
 * @returns {TextOutput} 200 OK response to Telegram
 */
function doPost(e) {
  try {
    const update = JSON.parse(e.postData.contents);
    Logger.log('[doPost] Received update: ' + JSON.stringify(update));

    // TODO Phase 2: Implement routeUpdate(update) in handler.js and call it here.

  } catch (error) {
    Logger.log('[doPost] Error: ' + error.message);
  }

  return ContentService
    .createTextOutput(JSON.stringify({ status: 'ok' }))
    .setMimeType(ContentService.MimeType.JSON);
}

/**
 * Utility function for manual testing from the GAS Editor.
 */
function testDoPost() {
  const mockUpdate = {
    update_id: 1,
    message: {
      message_id: 1,
      chat: { id: 123456789, type: 'private' },
      from: { id: 123456789, first_name: 'Test', username: 'testuser' },
      text: 'lunch 21k',
      date: Math.floor(Date.now() / 1000),
    },
  };

  const mockEvent = {
    postData: {
      contents: JSON.stringify(mockUpdate),
    },
  };

  doPost(mockEvent);
}
