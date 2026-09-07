/**
 * Safely resolves an asset path within both Chrome Extension (MV3) runtime and Vite dev server.
 *
 * In Chrome extension mode:
 * Resolves to chrome-extension://<extension-id>/characters/...
 *
 * In Vite dev mode or testing:
 * Resolves to ./characters/... or /characters/...
 */
export function getAssetUrl(relativePath: string): string {
  if (!relativePath) return '';

  // If already an absolute or data URL, return as-is
  if (relativePath.startsWith('http://') || relativePath.startsWith('https://') || relativePath.startsWith('data:')) {
    return relativePath;
  }

  const cleanPath = relativePath.startsWith('/') ? relativePath.slice(1) : relativePath;

  // Check if running inside Chrome extension context
  try {
    if (
      typeof chrome !== 'undefined' &&
      chrome.runtime &&
      typeof chrome.runtime.getURL === 'function'
    ) {
      const url = chrome.runtime.getURL(cleanPath);
      if (url && url.startsWith('chrome-extension://')) {
        return url;
      }
    }
  } catch {
    // Fall back to relative path in dev or test environments
  }

  // Vite base path is './' in production, or '/' in dev
  return `./${cleanPath}`;
}
