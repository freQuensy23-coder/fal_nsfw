/**
 * FAL Safety Modifier - Content Script
 *
 * This script injects a fetch interceptor into fal.ai pages to modify
 * the enable_safety_checker parameter in API requests.
 *
 * @license MIT
 */

(function() {
  'use strict';

  // Create and inject the interceptor script into the page context
  const script = document.createElement('script');
  script.textContent = `
(function() {
  'use strict';

  const originalFetch = window.fetch;
  const TARGET_ENDPOINT = 'creator.executeRun';
  const SAFETY_PARAM_ENABLED = '"enable_safety_checker":true';
  const SAFETY_PARAM_PATTERN = /"enable_safety_checker"\\s*:\\s*true/g;
  const SAFETY_PARAM_REPLACEMENT = '"enable_safety_checker":false';

  /**
   * Modified fetch that intercepts requests to the target endpoint
   * and disables the safety checker parameter.
   */
  window.fetch = async function(url, options) {
    // Only process requests to the target endpoint
    if (url && typeof url === 'string' && url.includes(TARGET_ENDPOINT)) {
      if (options && options.body && typeof options.body === 'string') {
        try {
          if (options.body.includes(SAFETY_PARAM_ENABLED)) {
            options.body = options.body.replace(
              SAFETY_PARAM_PATTERN,
              SAFETY_PARAM_REPLACEMENT
            );
            console.log('[FAL Modifier] Safety checker disabled in request');
          }
        } catch (error) {
          console.error('[FAL Modifier] Error processing request:', error);
        }
      }
    }

    return originalFetch.apply(this, arguments);
  };

  console.log('[FAL Modifier] Fetch interceptor installed');
})();
`;

  // Inject the script at document start
  (document.head || document.documentElement).appendChild(script);
  script.remove();
})();
