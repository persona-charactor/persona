import type { FocusSession, FocusSettings } from '../core/types/focus';
import { isFocusBlockingActive, isDomainBlocked } from '../features/focus/utils/domainMatcher';

export const FOCUS_RULE_BASE_ID = 10000;
export const MAX_FOCUS_RULES = 5000;

/**
 * Builds declarativeNetRequest dynamic rules for a list of blocked domains.
 * Uses urlFilter: `||${domain}^` to match the domain and all its subdomains.
 * E.g. `||youtube.com` matches `youtube.com`, `www.youtube.com`, `music.youtube.com`.
 * Does NOT match `notyoutube.com` or `youtube-example.com`.
 */
export function buildDeclarativeRules(blockedDomains: string[]): chrome.declarativeNetRequest.Rule[] {
  return blockedDomains.map((domain, index) => {
    const cleanDomain = domain.toLowerCase().trim();
    return {
      id: FOCUS_RULE_BASE_ID + index,
      priority: 1,
      action: {
        type: 'redirect' as chrome.declarativeNetRequest.RuleActionType,
        redirect: {
          extensionPath: '/blocked.html'
        }
      },
      condition: {
        urlFilter: `||${cleanDomain}^`,
        resourceTypes: [
          'main_frame' as chrome.declarativeNetRequest.ResourceType,
          'sub_frame' as chrome.declarativeNetRequest.ResourceType
        ]
      }
    };
  });
}

/**
 * Synchronizes declarativeNetRequest dynamic rules based on active focus session and blocked domains.
 */
export async function syncDeclarativeRules(
  session: FocusSession | null,
  settings: FocusSettings | null
): Promise<{ active: boolean; ruleCount: number }> {
  if (typeof chrome === 'undefined' || !chrome.declarativeNetRequest) {
    return { active: false, ruleCount: 0 };
  }

  try {
    // 1. Fetch current dynamic rules to identify existing focus rules
    const existingRules = await chrome.declarativeNetRequest.getDynamicRules();
    const existingFocusRuleIds = existingRules
      .filter((r) => r.id >= FOCUS_RULE_BASE_ID && r.id < FOCUS_RULE_BASE_ID + MAX_FOCUS_RULES)
      .map((r) => r.id);

    const isActive = isFocusBlockingActive(session, settings || undefined);
    const blockedDomains = settings?.blockedDomains ?? [];

    if (isActive && blockedDomains.length > 0) {
      // 2. Build new rules
      const addRules = buildDeclarativeRules(blockedDomains);

      // 3. Atomically update dynamic rules
      await chrome.declarativeNetRequest.updateDynamicRules({
        removeRuleIds: existingFocusRuleIds,
        addRules
      });

      // 4. Also inspect open tabs and redirect any currently open tabs on blocked sites
      if (chrome.tabs && chrome.tabs.query) {
        chrome.tabs.query({}, (tabs) => {
          for (const tab of tabs) {
            if (tab.id && tab.url && isDomainBlocked(tab.url, blockedDomains)) {
              const blockedUrl = chrome.runtime.getURL('blocked.html');
              chrome.tabs.update(tab.id, { url: blockedUrl });
            }
          }
        });
      }

      return { active: true, ruleCount: addRules.length };
    } else {
      // 5. Deactivate rules when focus mode is not active
      if (existingFocusRuleIds.length > 0) {
        await chrome.declarativeNetRequest.updateDynamicRules({
          removeRuleIds: existingFocusRuleIds,
          addRules: []
        });
      }

      return { active: false, ruleCount: 0 };
    }
  } catch (err) {
    console.error('[Persona Focus Shield] Failed to sync declarative rules:', err);
    return { active: false, ruleCount: 0 };
  }
}
