/**
 * Utility functions to detect Chrome Extension runtime environment
 * and isolate platform-specific APIs.
 */

export function isChromeExtension(): boolean {
  try {
    return (
      typeof chrome !== 'undefined' &&
      typeof chrome.storage !== 'undefined' &&
      typeof chrome.storage.local !== 'undefined'
    );
  } catch {
    return false;
  }
}

export type PlatformType = 'chrome_extension' | 'web_browser';

export function getPlatformType(): PlatformType {
  return isChromeExtension() ? 'chrome_extension' : 'web_browser';
}
