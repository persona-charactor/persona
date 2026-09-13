import { useState, useEffect, useCallback } from 'react';
import { getStorageService } from '../../../core/storage/storageService';
import type { FocusSettings } from '../../../core/types/focus';
import { DEFAULT_FOCUS_SETTINGS } from '../../../core/types/focus';
import { normalizeDomain } from '../utils/domainMatcher';

function notifyBackgroundRulesSync() {
  if (typeof chrome !== 'undefined' && chrome.runtime?.sendMessage) {
    try {
      chrome.runtime.sendMessage({ type: 'SYNC_FOCUS_RULES' }, () => {
        if (chrome.runtime.lastError) {
          // ignore
        }
      });
    } catch {
      // ignore
    }
  }
}

export interface UseBlockedWebsitesReturn {
  blockedDomains: string[];
  blockingEnabled: boolean;
  isLoading: boolean;
  addWebsite: (input: string) => Promise<{ success: boolean; error?: string; domain?: string }>;
  removeWebsite: (domain: string) => Promise<void>;
  toggleBlocking: (enabled?: boolean) => Promise<void>;
}

export function useBlockedWebsites(): UseBlockedWebsitesReturn {
  const [settings, setSettings] = useState<FocusSettings>(DEFAULT_FOCUS_SETTINGS);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const storage = getStorageService();

  useEffect(() => {
    let isMounted = true;

    async function loadSettings() {
      try {
        const stored = await storage.get('focusSettings');
        if (isMounted) {
          setSettings(stored || DEFAULT_FOCUS_SETTINGS);
        }
      } catch (err) {
        console.error('[useBlockedWebsites] Failed to load focus settings:', err);
      } finally {
        if (isMounted) setIsLoading(false);
      }
    }

    loadSettings();

    const unsubscribe = storage.subscribe((changes) => {
      if (changes.focusSettings !== undefined && isMounted) {
        setSettings(changes.focusSettings || DEFAULT_FOCUS_SETTINGS);
      }
    });

    return () => {
      isMounted = false;
      unsubscribe();
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const addWebsite = useCallback(
    async (input: string): Promise<{ success: boolean; error?: string; domain?: string }> => {
      const domain = normalizeDomain(input);
      if (!domain) {
        return {
          success: false,
          error: 'Please enter a valid domain (e.g. youtube.com).'
        };
      }

      if (settings.blockedDomains.includes(domain)) {
        return {
          success: false,
          error: `${domain} is already blocked.`
        };
      }

      const updated: FocusSettings = {
        ...settings,
        blockedDomains: [...settings.blockedDomains, domain]
      };

      setSettings(updated);
      await storage.set('focusSettings', updated);
      notifyBackgroundRulesSync();

      return { success: true, domain };
    },
    [settings, storage]
  );

  const removeWebsite = useCallback(
    async (domainToRemove: string) => {
      const updated: FocusSettings = {
        ...settings,
        blockedDomains: settings.blockedDomains.filter((d) => d !== domainToRemove)
      };

      setSettings(updated);
      await storage.set('focusSettings', updated);
      notifyBackgroundRulesSync();
    },
    [settings, storage]
  );

  const toggleBlocking = useCallback(
    async (enabled?: boolean) => {
      const nextValue = enabled !== undefined ? enabled : !settings.blockingEnabled;
      const updated: FocusSettings = {
        ...settings,
        blockingEnabled: nextValue
      };

      setSettings(updated);
      await storage.set('focusSettings', updated);
      notifyBackgroundRulesSync();
    },
    [settings, storage]
  );

  return {
    blockedDomains: settings.blockedDomains,
    blockingEnabled: settings.blockingEnabled,
    isLoading,
    addWebsite,
    removeWebsite,
    toggleBlocking
  };
}
