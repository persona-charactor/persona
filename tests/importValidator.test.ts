import { describe, it, expect } from 'vitest';
import { validateImportPayload, isSafeUrl } from '../src/core/profile/importValidator';
import { DEFAULT_PREFERENCES, DEFAULT_PROFILE } from '../src/core/constants/defaults';

describe('importValidator', () => {
  describe('isSafeUrl', () => {
    it('should accept valid http and https urls', () => {
      expect(isSafeUrl('https://github.com')).toBe(true);
      expect(isSafeUrl('http://localhost:3000')).toBe(true);
      expect(isSafeUrl('github.com')).toBe(true);
    });

    it('should reject dangerous script schemes', () => {
      expect(isSafeUrl('javascript:alert(1)')).toBe(false);
      expect(isSafeUrl('data:text/html,<script>alert(1)</script>')).toBe(false);
      expect(isSafeUrl('vbscript:msgbox(1)')).toBe(false);
    });
  });

  describe('validateImportPayload', () => {
    it('should reject non-string or empty input', () => {
      expect(validateImportPayload('').success).toBe(false);
      // @ts-expect-error - testing null input
      expect(validateImportPayload(null).success).toBe(false);
    });

    it('should reject malformed JSON', () => {
      const res = validateImportPayload('{ "bad": json }');
      expect(res.success).toBe(false);
      expect(res.error).toContain('Malformed JSON');
    });

    it('should reject unsupported version numbers', () => {
      const res = validateImportPayload(JSON.stringify({ exportVersion: 99 }));
      expect(res.success).toBe(false);
      expect(res.error).toContain('Unsupported backup version');
    });

    it('should successfully validate a well-formed export payload', () => {
      const validPayload = {
        exportVersion: 1,
        exportedAt: '2026-09-06T12:00:00Z',
        profile: { ...DEFAULT_PROFILE, activePersonaId: 'stoic' },
        activePersonaId: 'stoic',
        preferences: DEFAULT_PREFERENCES,
        quickLinks: [{ id: 'ql-1', title: 'GitHub', url: 'https://github.com' }],
        missions: [
          {
            id: 'm-1',
            title: 'Deep focus',
            category: 'focus',
            completed: false,
            createdAt: '2026-09-06T10:00:00Z',
            xpReward: 50,
            personaId: 'stoic'
          }
        ],
        progression: {
          totalXp: 500,
          level: 3,
          currentStreak: 2,
          longestStreak: 5
        }
      };

      const res = validateImportPayload(JSON.stringify(validPayload));
      expect(res.success).toBe(true);
      expect(res.data?.profile.activePersonaId).toBe('stoic');
      expect(res.data?.progression.totalXp).toBe(500);
      expect(res.data?.quickLinks).toHaveLength(1);
    });

    it('should filter out unsafe links during import', () => {
      const payloadWithMaliciousLink = {
        exportVersion: 1,
        profile: DEFAULT_PROFILE,
        activePersonaId: 'vigilante',
        preferences: DEFAULT_PREFERENCES,
        quickLinks: [
          { id: 'ql-1', title: 'Safe', url: 'https://example.com' },
          { id: 'ql-2', title: 'Malicious', url: 'javascript:alert(document.cookie)' }
        ]
      };

      const res = validateImportPayload(JSON.stringify(payloadWithMaliciousLink));
      expect(res.success).toBe(true);
      expect(res.data?.quickLinks).toHaveLength(1);
      expect(res.data?.quickLinks[0]!.title).toBe('Safe');
    });

    it('should sanitize negative or out-of-bound progression values', () => {
      const payloadWithExtremeProgression = {
        exportVersion: 1,
        profile: DEFAULT_PROFILE,
        activePersonaId: 'vigilante',
        preferences: DEFAULT_PREFERENCES,
        progression: {
          totalXp: -500,
          level: -2,
          currentStreak: -10,
          longestStreak: -20
        }
      };

      const res = validateImportPayload(JSON.stringify(payloadWithExtremeProgression));
      expect(res.success).toBe(true);
      expect(res.data?.progression.totalXp).toBe(0);
      expect(res.data?.progression.level).toBe(1);
      expect(res.data?.progression.currentStreak).toBe(0);
      expect(res.data?.progression.longestStreak).toBe(0);
    });
  });
});
