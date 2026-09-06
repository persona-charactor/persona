import { describe, it, expect } from 'vitest';
import { isDirectUrl, buildSearchUrl } from '../src/features/dashboard/components/SearchBar';

describe('SearchBar utilities', () => {
  describe('isDirectUrl', () => {
    it('should identify valid URLs with protocol', () => {
      expect(isDirectUrl('https://google.com')).toBe(true);
      expect(isDirectUrl('http://localhost:3000')).toBe(true);
    });

    it('should identify plain domain names as URLs', () => {
      expect(isDirectUrl('github.com')).toBe(true);
      expect(isDirectUrl('sub.domain.co.uk')).toBe(true);
      expect(isDirectUrl('news.ycombinator.com/item?id=123')).toBe(true);
    });

    it('should identify search phrases as not direct URLs', () => {
      expect(isDirectUrl('how to build a chrome extension')).toBe(false);
      expect(isDirectUrl('batman quotes')).toBe(false);
      expect(isDirectUrl('stoic philosophy daily reps')).toBe(false);
    });
  });

  describe('buildSearchUrl', () => {
    it('should construct direct URLs properly', () => {
      expect(buildSearchUrl('github.com')).toBe('https://github.com');
      expect(buildSearchUrl('https://news.ycombinator.com')).toBe('https://news.ycombinator.com');
    });

    it('should construct search engine query URLs', () => {
      expect(buildSearchUrl('react 19 tutorial', 'google')).toBe(
        'https://www.google.com/search?q=react%2019%20tutorial'
      );
      expect(buildSearchUrl('tactical focus', 'duckduckgo')).toBe(
        'https://duckduckgo.com/?q=tactical%20focus'
      );
      expect(buildSearchUrl('ronin principles', 'brave')).toBe(
        'https://search.brave.com/search?q=ronin%20principles'
      );
    });

    it('should return empty string for blank queries', () => {
      expect(buildSearchUrl('   ')).toBe('');
    });
  });
});
