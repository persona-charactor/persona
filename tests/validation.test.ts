import { describe, it, expect } from 'vitest';
import { safeJsonParse, validateStorageData } from '../src/core/utils/validation';
import { DEFAULT_STORAGE_DATA } from '../src/core/constants/defaults';

describe('validation utilities', () => {
  describe('safeJsonParse', () => {
    it('should parse valid JSON', () => {
      const result = safeJsonParse('{"a": 123}', { a: 0 });
      expect(result).toEqual({ a: 123 });
    });

    it('should return fallback on invalid JSON syntax', () => {
      const fallback = { a: 999 };
      const result = safeJsonParse('{invalid-json', fallback);
      expect(result).toBe(fallback);
    });

    it('should return fallback on empty or null input', () => {
      const fallback = { a: 999 };
      expect(safeJsonParse(null, fallback)).toBe(fallback);
      expect(safeJsonParse('', fallback)).toBe(fallback);
    });
  });

  describe('validateStorageData', () => {
    it('should return default storage data on null/empty/invalid input', () => {
      expect(validateStorageData(null)).toEqual(DEFAULT_STORAGE_DATA);
      expect(validateStorageData('not an object')).toEqual(DEFAULT_STORAGE_DATA);
    });

    it('should preserve valid fields and backfill missing fields', () => {
      const partial = {
        activePersonaId: 'custom-strategist'
      };
      const validated = validateStorageData(partial);
      expect(validated.activePersonaId).toBe('custom-strategist');
      expect(validated.version).toBe(DEFAULT_STORAGE_DATA.version);
      expect(validated.progression).toBeDefined();
      expect(validated.settings).toBeDefined();
    });
  });
});
