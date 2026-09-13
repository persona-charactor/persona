import { describe, it, expect, beforeEach } from 'vitest';
import { ExploreService, type IExploreContentProvider } from '../src/features/explore/services/exploreService';
import { EXPLORE_CATEGORIES, EXPLORE_DOMAINS, DEFAULT_ENABLED_CATEGORIES } from '../src/features/explore/constants/categories';
import { parseRssOrAtom, cleanHtml } from '../src/features/explore/services/rssParser';
import {
  canonicalizeUrl,
  deduplicateAndSortStories,
  formatRelativeTime,
  estimateReadingTime,
  createNormalizedStory
} from '../src/features/explore/services/normalizer';
import { ExploreCacheManager } from '../src/features/explore/services/cacheManager';
import { validateStorageData } from '../src/core/utils/validation';
import { DEFAULT_STORAGE_DATA } from '../src/core/constants/defaults';
import type { ExploreStory } from '../src/features/explore/types/explore';

const TEST_RAW_XML = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:media="http://search.yahoo.com/mrss/" xmlns:dc="http://purl.org/dc/elements/1.1/">
  <channel>
    <title>BBC News - Technology</title>
    <link>https://www.bbc.co.uk/news/technology</link>
    <description>Technology news from BBC</description>
    <item>
      <title><![CDATA[New Quantum Processor Achieves 1000 Qubit Threshold - BBC News]]></title>
      <link>https://www.bbc.co.uk/news/articles/c94j309?utm_source=rss&amp;utm_medium=feed</link>
      <description><![CDATA[<p>Researchers have unveiled a commercial-scale quantum processor with error mitigation.</p>]]></description>
      <pubDate>Sun, 13 Sep 2026 12:00:00 GMT</pubDate>
      <media:thumbnail url="https://ichef.bbci.co.uk/news/1024/branded_news/quantum.jpg" />
      <dc:creator>Jane Doe</dc:creator>
    </item>
    <item>
      <title>Robotics Startup Unveils Autonomous Explorer</title>
      <link>https://www.bbc.co.uk/news/articles/c888888</link>
      <description>Autonomous field systems tested in alpine terrain.</description>
      <pubDate>Sun, 13 Sep 2026 09:30:00 GMT</pubDate>
    </item>
  </channel>
</rss>`;

class TestExploreProvider implements IExploreContentProvider {
  private storiesByCat: Record<string, ExploreStory[]>;

  constructor(storiesByCat: Record<string, ExploreStory[]>) {
    this.storiesByCat = storiesByCat;
  }

  async getCategoryStories(categoryId: string): Promise<ExploreStory[]> {
    if (categoryId === 'throw-error') {
      throw new Error('Simulated network failure');
    }
    return this.storiesByCat[categoryId] ? [...this.storiesByCat[categoryId]] : [];
  }
}

describe('Explore Subsystem & Real-Time Content Pipeline', () => {
  describe('1. Categories & Domains Specification', () => {
    it('should define all 5 required domains', () => {
      const domainIds = EXPLORE_DOMAINS.map((d) => d.id);
      expect(domainIds).toContain('technology');
      expect(domainIds).toContain('news');
      expect(domainIds).toContain('knowledge');
      expect(domainIds).toContain('entertainment');
      expect(domainIds).toContain('sports');
      expect(domainIds.length).toBe(5);
    });

    it('should register 22 distinct categories with required properties', () => {
      expect(EXPLORE_CATEGORIES.length).toBe(22);
      const ids = new Set();
      for (const cat of EXPLORE_CATEGORIES) {
        expect(cat.id).toBeDefined();
        expect(cat.name).toBeDefined();
        expect(cat.domain).toBeDefined();
        expect(ids.has(cat.id)).toBe(false);
        ids.add(cat.id);
      }
    });

    it('should have default enabled categories defined', () => {
      expect(DEFAULT_ENABLED_CATEGORIES.length).toBeGreaterThan(0);
      for (const id of DEFAULT_ENABLED_CATEGORIES) {
        expect(EXPLORE_CATEGORIES.some((c) => c.id === id)).toBe(true);
      }
    });
  });

  describe('2. RSS & Atom Parser', () => {
    it('should parse RSS XML items, extract CDATA, media thumbnail, and pubDate', () => {
      const items = parseRssOrAtom(TEST_RAW_XML);
      expect(items.length).toBe(2);

      const first = items[0]!;
      expect(first.title).toBe('New Quantum Processor Achieves 1000 Qubit Threshold - BBC News');
      expect(first.link).toBe('https://www.bbc.co.uk/news/articles/c94j309?utm_source=rss&utm_medium=feed');
      expect(first.description).toBe('Researchers have unveiled a commercial-scale quantum processor with error mitigation.');
      expect(first.imageUrl).toBe('https://ichef.bbci.co.uk/news/1024/branded_news/quantum.jpg');
      expect(first.author).toBe('Jane Doe');
      expect(first.pubDate).toBe('2026-09-13T12:00:00.000Z');
    });

    it('should safely clean HTML tags and unescape entities', () => {
      const raw = '<p>Breaking: &quot;AI Breakthrough&quot; &amp; <b>Robotics</b>! &#39;Quote&#39;</p>';
      expect(cleanHtml(raw)).toBe('Breaking: "AI Breakthrough" & Robotics! \'Quote\'');
    });
  });

  describe('3. Normalization, Canonicalization & Deduplication', () => {
    it('should strip tracking parameters to create canonical URLs', () => {
      const rawUrl = 'https://www.theverge.com/article?id=123&utm_source=newsletter&utm_medium=email&fbclid=xyz';
      expect(canonicalizeUrl(rawUrl)).toBe('https://www.theverge.com/article?id=123');
    });

    it('should deduplicate stories with identical canonical URLs or identical headlines', () => {
      const stories: ExploreStory[] = [
        createNormalizedStory({
          categoryId: 'technology',
          domain: 'technology',
          title: 'Quantum Processor Breakthrough',
          summary: 'Story 1',
          source: 'BBC News',
          sourceUrl: 'https://example.com/story-1?utm_source=twitter',
          publishedAt: '2026-09-13T12:00:00Z'
        }),
        createNormalizedStory({
          categoryId: 'technology',
          domain: 'technology',
          title: 'Quantum Processor Breakthrough', // Duplicate headline
          summary: 'Story 1 duplicate headline from another feed',
          source: 'Other News',
          sourceUrl: 'https://other.com/story-1-alt',
          publishedAt: '2026-09-13T11:00:00Z'
        }),
        createNormalizedStory({
          categoryId: 'technology',
          domain: 'technology',
          title: 'Different Story About Mars',
          summary: 'Story 2',
          source: 'NASA',
          sourceUrl: 'https://example.com/story-2',
          publishedAt: '2026-09-13T13:00:00Z'
        })
      ];

      const deduplicated = deduplicateAndSortStories(stories);
      expect(deduplicated.length).toBe(2);
      // Newest should appear first
      expect(deduplicated[0]!.title).toBe('Different Story About Mars');
      expect(deduplicated[1]!.title).toBe('Quantum Processor Breakthrough');
    });

    it('should compute reading time and relative time accurately', () => {
      expect(estimateReadingTime('one two three')).toBe(1);
      const nowIso = new Date().toISOString();
      expect(formatRelativeTime(nowIso)).toBe('Just now');
    });
  });

  describe('4. Short-Lived Cache Manager', () => {
    let cache: ExploreCacheManager;

    beforeEach(() => {
      cache = new ExploreCacheManager(500); // 500ms TTL for test
    });

    it('should store and return fresh stories', () => {
      const stories = [
        createNormalizedStory({
          categoryId: 'ai',
          domain: 'technology',
          title: 'AI model test',
          summary: 'summary',
          source: 'Source',
          sourceUrl: 'https://example.com/ai'
        })
      ];

      cache.set('ai', stories);
      const res = cache.get('ai');
      expect(res).not.toBeNull();
      expect(res?.isStale).toBe(false);
      expect(res?.stories.length).toBe(1);
    });

    it('should flag stale entries when TTL expires', async () => {
      const stories = [
        createNormalizedStory({
          categoryId: 'ai',
          domain: 'technology',
          title: 'AI model test',
          summary: 'summary',
          source: 'Source',
          sourceUrl: 'https://example.com/ai'
        })
      ];

      cache.set('ai', stories);
      await new Promise((r) => setTimeout(r, 600));

      const res = cache.get('ai');
      expect(res?.isStale).toBe(true);
    });

    it('should retrieve fallback stories marked with isCached: true', () => {
      const stories = [
        createNormalizedStory({
          categoryId: 'space',
          domain: 'knowledge',
          title: 'Space launch',
          summary: 'summary',
          source: 'Spaceflight',
          sourceUrl: 'https://example.com/space'
        })
      ];

      cache.set('space', stories);
      const fallback = cache.getFallback('space');
      expect(fallback).not.toBeNull();
      expect(fallback?.[0]?.isCached).toBe(true);
    });
  });

  describe('5. ExploreService Live Feed Aggregation & Filtering', () => {
    const mockDb: Record<string, ExploreStory[]> = {
      'ai': [
        createNormalizedStory({
          categoryId: 'ai',
          domain: 'technology',
          title: 'Neuromorphic Chip Advance',
          summary: 'Compute breakthrough in hardware AI models.',
          source: 'Ars Technica',
          sourceUrl: 'https://example.com/ai-1',
          publishedAt: '2026-09-13T14:00:00Z'
        })
      ],
      'anime': [
        createNormalizedStory({
          categoryId: 'anime',
          domain: 'entertainment',
          title: 'Frieren Season 2 Announced',
          summary: 'Official animation studio greenlights second season.',
          source: 'MyAnimeList',
          sourceUrl: 'https://myanimelist.net/anime/99999',
          publishedAt: '2026-09-13T15:00:00Z'
        })
      ],
      'github-trending': [
        createNormalizedStory({
          categoryId: 'github-trending',
          domain: 'technology',
          title: 'torvalds/linux: Linux Kernel source tree',
          summary: 'The mainline Linux kernel repository.',
          source: 'GitHub',
          sourceUrl: 'https://github.com/torvalds/linux',
          publishedAt: '2026-09-13T16:00:00Z',
          metrics: { stars: 175000, language: 'C' }
        })
      ]
    };

    const service = new ExploreService(new TestExploreProvider(mockDb));

    it('should aggregate "for-you" tab strictly from enabled categories', async () => {
      const feed = await service.getFeed('for-you', {
        enabledCategories: ['ai', 'anime']
      });

      expect(feed.featured).toBeDefined();
      expect(feed.featured?.title).toBe('Frieren Season 2 Announced'); // 15:00 is newer than 14:00
      expect(feed.stories.length).toBe(1);
      expect(feed.stories[0]!.title).toBe('Neuromorphic Chip Advance');
    });

    it('should filter stories by keyword search query across title or summary', async () => {
      const feed = await service.getFeed(
        'for-you',
        { enabledCategories: ['ai', 'anime', 'github-trending'] },
        'kernel'
      );
      expect(feed.featured?.title).toContain('Linux Kernel');
      expect(feed.stories.length).toBe(0);
    });

    it('should throw clear error when provider fails and no cache exists', async () => {
      const failingService = new ExploreService(new TestExploreProvider({}));
      await expect(
        failingService.getFeed('throw-error', { enabledCategories: ['throw-error'] })
      ).rejects.toThrow();
    });
  });

  describe('6. Storage & Defaults Validation', () => {
    it('should contain valid explorePreferences in default storage', () => {
      expect(DEFAULT_STORAGE_DATA.explorePreferences).toBeDefined();
      expect(DEFAULT_STORAGE_DATA.explorePreferences?.enabledCategories).toEqual(DEFAULT_ENABLED_CATEGORIES);
    });

    it('should validate and filter non-string items from explorePreferences', () => {
      const validated = validateStorageData({
        ...DEFAULT_STORAGE_DATA,
        explorePreferences: {
          enabledCategories: ['ai', 12345, null, undefined]
        }
      });
      expect(validated.explorePreferences?.enabledCategories).toEqual(['ai']);
    });

    it('should fallback to defaults when explorePreferences is missing or corrupt', () => {
      const validated = validateStorageData({
        ...DEFAULT_STORAGE_DATA,
        explorePreferences: null as unknown as undefined
      });
      expect(validated.explorePreferences?.enabledCategories).toEqual(DEFAULT_ENABLED_CATEGORIES);
    });
  });
});
