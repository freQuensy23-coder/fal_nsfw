/**
 * FAL Safety Modifier - Background Script
 *
 * Provides debugging and logging capabilities for monitoring
 * requests to fal.ai API endpoints.
 *
 * @license MIT
 */

(function() {
  'use strict';

  const TARGET_URL_PATTERN = '*://*.fal.ai/api/trpc/creator.executeRun*';

  /**
   * Listener for webRequest events to log safety checker related requests.
   * This is primarily for debugging purposes.
   */
  function onBeforeRequest(details) {
    if (details.method !== 'POST' || !details.requestBody || !details.requestBody.raw) {
      return {};
    }

    try {
      const decoder = new TextDecoder('utf-8');
      const rawData = details.requestBody.raw[0];

      if (rawData && rawData.bytes) {
        const body = decoder.decode(rawData.bytes);

        if (body.includes('enable_safety_checker')) {
          console.log('[FAL Modifier] Detected safety_checker parameter in request to:', details.url);
        }
      }
    } catch (error) {
      // Silently ignore decoding errors
    }

    return {};
  }

  // Register the webRequest listener
  browser.webRequest.onBeforeRequest.addListener(
    onBeforeRequest,
    { urls: [TARGET_URL_PATTERN] },
    ['requestBody']
  );

  console.log('[FAL Modifier] Background script initialized');
})();
