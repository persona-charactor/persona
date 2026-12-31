import { FOCUS_EXPIRY, reconcileExpiry } from './focusExpiry';
import type { FocusSession, FocusSettings } from '../core/types/focus';
import { APP_STORAGE_KEY } from '../core/constants/defaults';
import { isDomainBlocked, isFocusBlockingActive } from '../features/focus/utils/domainMatcher';
import { syncDeclarativeRules } from './focusBlocker';

// In-memory cache for ultra-fast synchronous lookup
let cachedSession: FocusSession | null = null;
let cachedSettings: FocusSettings | null = null;
let isCacheInitialized = false;

// Serialize events so a delayed update cannot reinstate rules after expiry.
let pending = Promise.resolve();
export function syncBackgroundState(): Promise<void> {
  pending = pending.then(async () => {
    if (typeof chrome === 'undefined' || !chrome.storage?.local) return;
    const result = await chrome.storage.local.get(APP_STORAGE_KEY);
    const state = result[APP_STORAGE_KEY];
    cachedSession = state?.focusSession ?? null;
    cachedSettings = state?.focusSettings ?? null;
    isCacheInitialized = true;
    if (chrome.alarms) {
      try {
        await reconcileExpiry(cachedSession, chrome.alarms);
      } catch (error) {
        console.error('[Persona] Focus alarm unavailable', error);
      }
    }
    await syncDeclarativeRules(cachedSession, cachedSettings);
  }).catch(error => {
    isCacheInitialized = false;
    console.error('[Persona] Focus synchronization failed', error);
  });
  return pending;
}

/**
 * Handle incoming navigation events
 */
export async function handleNavigation(
  details: chrome.webNavigation.WebNavigationParentedCallbackDetails
): Promise<boolean> {
  // Only intercept main frame top-level navigations
  if (details.frameId !== 0) return false;

  const targetUrl = details.url;
  if (!targetUrl || !/^https?:\/\//i.test(targetUrl)) return false;

  // Prevent redirect loops: never intercept our own extension URLs
  const extensionOrigin = typeof chrome !== 'undefined' && chrome.runtime?.getURL ? chrome.runtime.getURL('') : '';
  if (extensionOrigin && targetUrl.startsWith(extensionOrigin)) {
    return false;
  }

  // Ensure cache is initialized
  if (!isCacheInitialized) {
    await syncBackgroundState();
  }

  // Check if website distraction blocking is active
  if (!isFocusBlockingActive(cachedSession, cachedSettings || undefined)) {
    return false;
  }

  const blockedList = cachedSettings?.blockedDomains ?? [];
  if (!isDomainBlocked(targetUrl, blockedList)) {
    return false;
  }

  // Store last blocked attempt for the blocked.html UI to display accurate domain context
  if (typeof chrome !== 'undefined' && chrome.storage?.local) {
    try {
      const parsed = new URL(targetUrl);
      const domain = parsed.hostname.replace(/^www\./, '');
      chrome.storage.local.set({
        lastBlockedAttempt: {
          domain,
          timestamp: Date.now()
        }
      });
    } catch {
      // ignore parsing error
    }
  }

  // Ensure tab is redirected to the extension's blocked page
  if (typeof chrome !== 'undefined' && chrome.tabs && chrome.runtime?.getURL) {
    const blockedPageUrl = chrome.runtime.getURL('blocked.html');
    chrome.tabs.update(details.tabId, { url: blockedPageUrl });
    return true;
  }

  return false;
}

// Initialize background listeners in Chrome Extension environment
if (typeof chrome !== 'undefined' && chrome.runtime) {
  chrome.alarms?.onAlarm.addListener(alarm => {
    if (alarm.name === FOCUS_EXPIRY) void syncBackgroundState();
  });

  // 1. Initial sync and declarative rule setup
  syncBackgroundState();

  // 2. React to storage changes immediately
  if (chrome.storage?.onChanged) {
    chrome.storage.onChanged.addListener((changes, areaName) => {
      if (areaName === 'local' && changes[APP_STORAGE_KEY]) {
        syncBackgroundState();
      }
    });
  }

  // 3. Extension lifecycle hooks
  chrome.runtime.onInstalled.addListener(() => {
    syncBackgroundState();
  });

  chrome.runtime.onStartup.addListener(() => {
    syncBackgroundState();
  });

  // 4. Message listener for direct UI synchronization requests
  chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
    if (message && message.type === 'SYNC_FOCUS_RULES') {
      syncBackgroundState().then(() => sendResponse({ success: true }));
      return true;
    }
  });

  // 5. Intercept top-level navigations before page load begins
  if (chrome.webNavigation?.onBeforeNavigate) {
    chrome.webNavigation.onBeforeNavigate.addListener((details) => {
      handleNavigation(details).catch((err) => {
        console.error('[Persona Focus Shield] Error handling navigation:', err);
      });
    });
  }
}
