import { describe, it, expect } from 'vitest';
import { extractDomain, getFaviconUrl } from '../src/features/quicklinks/utils/favicon';
import { normalizeUrl } from '../src/features/quicklinks/hooks/useQuickLinks';

describe('Quick Links utilities', () => {
  describe('extractDomain', () => {
    it('should extract domain from full URL', () => {
      expect(extractDomain('https://github.com/features/actions')).toBe('github.com');
      expect(extractDomain('http://sub.domain.org/path?q=1')).toBe('sub.domain.org');
    });

    it('should extract domain from protocol-less input', () => {
      expect(extractDomain('youtube.com/watch')).toBe('youtube.com');
    });
  });

  describe('normalizeUrl', () => {
    it('should prepend https:// if missing protocol', () => {
      expect(normalizeUrl('github.com')).toBe('https://github.com');
    });

    it('should preserve existing http or https protocol', () => {
      expect(normalizeUrl('https://example.org')).toBe('https://example.org');
      expect(normalizeUrl('http://localhost:8080')).toBe('http://localhost:8080');
    });
  });

  describe('getFaviconUrl', () => {
    it('should produce valid Google favicon URL with domain', () => {
      const url = getFaviconUrl('https://news.ycombinator.com');
      expect(url).toContain('https://www.google.com/s2/favicons?domain=news.ycombinator.com');
      expect(url).toContain('sz=64');
    });
  });
});
