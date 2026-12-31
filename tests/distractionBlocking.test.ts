import { describe, it, expect, beforeEach } from 'vitest';
import { LocalStorageAdapter } from '../src/core/storage/storageService';
import { validateStorageData } from '../src/core/utils/validation';
import type { FocusSession, FocusSettings } from '../src/core/types/focus';
import {
  normalizeDomain,
  isDomainBlocked,
  isFocusBlockingActive
} from '../src/features/focus/utils/domainMatcher';
import { buildDeclarativeRules, FOCUS_RULE_BASE_ID } from '../src/background/focusBlocker';

describe('Phase 13: Focus Mode Website Distraction Blocking', () => {
  describe('Domain Normalization (normalizeDomain)', () => {
    it('should normalize bare domains', () => {
      expect(normalizeDomain('youtube.com')).toBe('youtube.com');
      expect(normalizeDomain('reddit.com')).toBe('reddit.com');
      expect(normalizeDomain('x.com')).toBe('x.com');
    });

    it('should normalize full URLs with protocol and path', () => {
      expect(normalizeDomain('https://youtube.com')).toBe('youtube.com');
      expect(normalizeDomain('http://instagram.com/')).toBe('instagram.com');
      expect(normalizeDomain('https://www.youtube.com/watch?v=dQw4w9WgXcQ')).toBe('youtube.com');
      expect(normalizeDomain('https://reddit.com/r/programming')).toBe('reddit.com');
    });

    it('should strip www. prefix for canonical root matching', () => {
      expect(normalizeDomain('www.youtube.com')).toBe('youtube.com');
      expect(normalizeDomain('http://www.facebook.com')).toBe('facebook.com');
    });

    it('should handle case insensitivity and trailing dots', () => {
      expect(normalizeDomain('YOUTUBE.COM')).toBe('youtube.com');
      expect(normalizeDomain('Reddit.Com.')).toBe('reddit.com');
    });

    it('should preserve valid subdomains that are not www', () => {
      expect(normalizeDomain('music.youtube.com')).toBe('music.youtube.com');
      expect(normalizeDomain('old.reddit.com/r/news')).toBe('old.reddit.com');
      expect(normalizeDomain('sub.example.co.uk')).toBe('sub.example.co.uk');
    });

    it('should reject invalid, empty, or internal URLs', () => {
      expect(normalizeDomain('')).toBeNull();
      expect(normalizeDomain('   ')).toBeNull();
      expect(normalizeDomain('not a domain')).toBeNull();
      expect(normalizeDomain('singleword')).toBeNull();
      expect(normalizeDomain('chrome://extensions')).toBeNull();
      expect(normalizeDomain('chrome-extension://abcdef/index.html')).toBeNull();
      expect(normalizeDomain('about:blank')).toBeNull();
      expect(normalizeDomain('javascript:alert(1)')).toBeNull();
    });
  });

  describe('Domain Matching & False-Positive Prevention (isDomainBlocked)', () => {
    const blockedList = ['youtube.com', 'reddit.com', 'music.apple.com'];

    it('should match exact domains', () => {
      expect(isDomainBlocked('https://youtube.com', blockedList)).toBe(true);
      expect(isDomainBlocked('http://reddit.com/r/all', blockedList)).toBe(true);
    });

    it('should match subdomains of blocked roots', () => {
      expect(isDomainBlocked('https://www.youtube.com', blockedList)).toBe(true);
      expect(isDomainBlocked('https://music.youtube.com/listen', blockedList)).toBe(true);
      expect(isDomainBlocked('https://old.reddit.com', blockedList)).toBe(true);
      expect(isDomainBlocked('https://sub.old.reddit.com', blockedList)).toBe(true);
    });

    it('should NOT block unrelated domains (prevent false positives)', () => {
      expect(isDomainBlocked('https://notyoutube.com', blockedList)).toBe(false);
      expect(isDomainBlocked('https://youtube-example.com', blockedList)).toBe(false);
      expect(isDomainBlocked('https://myreddit.com', blockedList)).toBe(false);
      expect(isDomainBlocked('https://google.com', blockedList)).toBe(false);
      expect(isDomainBlocked('https://github.com', blockedList)).toBe(false);
    });

    it('should respect specific subdomain blocking without blocking parent domain', () => {
      // music.apple.com is in blockedList, but apple.com is not
      expect(isDomainBlocked('https://music.apple.com', blockedList)).toBe(true);
      expect(isDomainBlocked('https://apple.com', blockedList)).toBe(false);
      expect(isDomainBlocked('https://developer.apple.com', blockedList)).toBe(false);
    });

    it('should never block special browser URLs or non-HTTP protocols', () => {
      expect(isDomainBlocked('chrome://settings', blockedList)).toBe(false);
      expect(isDomainBlocked('chrome-extension://xyz/blocked.html', blockedList)).toBe(false);
      expect(isDomainBlocked('about:blank', blockedList)).toBe(false);
      expect(isDomainBlocked('file:///C:/test.html', blockedList)).toBe(false);
    });

    it('should return false for empty blocked lists or invalid URLs', () => {
      expect(isDomainBlocked('https://youtube.com', [])).toBe(false);
      expect(isDomainBlocked('not-a-valid-url', blockedList)).toBe(false);
    });
  });

  describe('Focus Session Blocking State (isFocusBlockingActive)', () => {
    const now = Date.now();
    const settings: FocusSettings = {
      blockedDomains: ['youtube.com'],
      blockingEnabled: true
    };

    it('should return false if no session exists', () => {
      expect(isFocusBlockingActive(null, settings)).toBe(false);
    });

    it('should return true when session is running and not expired', () => {
      const runningSession: FocusSession = {
        id: 's1',
        durationMinutes: 25,
        status: 'running',
        startedAt: now,
        endAt: now + 25 * 60 * 1000,
        remainingMs: 25 * 60 * 1000,
        personaId: 'batman'
      };
      expect(isFocusBlockingActive(runningSession, settings)).toBe(true);
    });

    it('should return false when running session has expired', () => {
      const expiredSession: FocusSession = {
        id: 's2',
        durationMinutes: 25,
        status: 'running',
        startedAt: now - 30 * 60 * 1000,
        endAt: now - 5 * 60 * 1000, // ended 5 mins ago
        remainingMs: 0,
        personaId: 'batman'
      };
      expect(isFocusBlockingActive(expiredSession, settings)).toBe(false);
    });

    it('should return true when session is paused (websites remain blocked during pause)', () => {
      const pausedSession: FocusSession = {
        id: 's3',
        durationMinutes: 25,
        status: 'paused',
        startedAt: now,
        endAt: now + 20 * 60 * 1000,
        pausedAt: now,
        remainingMs: 20 * 60 * 1000,
        personaId: 'batman'
      };
      expect(isFocusBlockingActive(pausedSession, settings)).toBe(true);
    });

    it('should return false when session is completed or ended', () => {
      const completedSession: FocusSession = {
        id: 's4',
        durationMinutes: 25,
        status: 'completed',
        startedAt: now - 25 * 60 * 1000,
        endAt: now,
        completedAt: now,
        remainingMs: 0,
        personaId: 'batman'
      };
      expect(isFocusBlockingActive(completedSession, settings)).toBe(false);

      const endedSession: FocusSession = {
        ...completedSession,
        status: 'ended'
      };
      expect(isFocusBlockingActive(endedSession, settings)).toBe(false);
    });

    it('should return false when blockingEnabled is turned off in settings', () => {
      const runningSession: FocusSession = {
        id: 's5',
        durationMinutes: 25,
        status: 'running',
        startedAt: now,
        endAt: now + 25 * 60 * 1000,
        remainingMs: 25 * 60 * 1000,
        personaId: 'batman'
      };
      const disabledSettings: FocusSettings = {
        blockedDomains: ['youtube.com'],
        blockingEnabled: false
      };
      expect(isFocusBlockingActive(runningSession, disabledSettings)).toBe(false);
    });
  });

  describe('Storage & Schema Integration', () => {
    let adapter: LocalStorageAdapter;

    beforeEach(async () => {
      adapter = new LocalStorageAdapter();
      await adapter.clear();
    });

    it('should persist and retrieve focusSettings', async () => {
      const customSettings: FocusSettings = {
        blockedDomains: ['youtube.com', 'reddit.com', 'x.com'],
        blockingEnabled: true
      };

      await adapter.set('focusSettings', customSettings);
      const retrieved = await adapter.get('focusSettings');

      expect(retrieved).toEqual(customSettings);
      expect(retrieved?.blockedDomains).toHaveLength(3);
      expect(retrieved?.blockingEnabled).toBe(true);
    });

    it('should normalize and preserve focusSettings in validateStorageData', () => {
      const valid = validateStorageData({
        focusSettings: {
          blockedDomains: ['youtube.com', 'instagram.com'],
          blockingEnabled: false
        }
      });
      expect(valid.focusSettings?.blockedDomains).toEqual(['youtube.com', 'instagram.com']);
      expect(valid.focusSettings?.blockingEnabled).toBe(false);

      // Fallback for corrupted/missing data
      const fallback = validateStorageData({ focusSettings: null });
      expect(fallback.focusSettings?.blockedDomains).toEqual([]);
      expect(fallback.focusSettings?.blockingEnabled).toBe(true);
    });
  });

  describe('DeclarativeNetRequest Rule Generation (buildDeclarativeRules)', () => {
    it('should generate valid DNR dynamic rules with deterministic IDs', () => {
      const rules = buildDeclarativeRules(['youtube.com', 'reddit.com', 'x.com']);

      expect(rules).toHaveLength(3);
      expect(rules[0]!.id).toBe(FOCUS_RULE_BASE_ID);
      expect(rules[1]!.id).toBe(FOCUS_RULE_BASE_ID + 1);
      expect(rules[2]!.id).toBe(FOCUS_RULE_BASE_ID + 2);

      // Verify Rule 1 (YouTube)
      expect(rules[0]!.condition.urlFilter).toBe('||youtube.com^');
      expect(rules[0]!.action.type).toBe('redirect');
      expect(rules[0]!.action.redirect?.extensionPath).toBe('/blocked.html');
      expect(rules[0]!.condition.resourceTypes).toContain('main_frame');
    });

    it('should cleanly strip whitespace and lowercase domains for DNR rules', () => {
      const rules = buildDeclarativeRules(['  Instagram.Com  ']);

      expect(rules).toHaveLength(1);
      expect(rules[0]!.condition.urlFilter).toBe('||instagram.com^');
    });
  });
});
