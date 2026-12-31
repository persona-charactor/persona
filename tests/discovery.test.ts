import { describe, it, expect } from 'vitest';
import { RSS_CATEGORY_MAP, publisherMatches, fundingHeadline } from '../src/features/explore/services/providers/rssProviders';
import { ExploreService } from '../src/features/explore/services/exploreService';
import { createNormalizedStory, deduplicateAndSortStories } from '../src/features/explore/services/normalizer';
import { parseRssOrAtom } from '../src/features/explore/services/rssParser';

const item = (title: string, sourceUrl: string) => createNormalizedStory({
  categoryId: 'world-news', domain: 'news', source: 'BBC World', title, sourceUrl, summary: ''
});

describe('Discovery integrity', () => {
  it('checks HTTPS publisher domains independently of headline accuracy', () => {
    expect(publisherMatches('world-news', 'https://www.bbc.com/news')).toBe(true);
    expect(publisherMatches('latest-news', 'https://news.bbc.co.uk/story')).toBe(true);
    for (const url of ['http://bbc.com', 'https://bbc.com.example.org', 'https://user@bbc.com', 'invalid']) {
      expect(publisherMatches('world-news', url)).toBe(false);
    }
    expect(publisherMatches('startup-funding', 'https://techcrunch.com/round')).toBe(true);
  });

  it('matches fundraising coverage without accepting ordinary launches', () => {
    expect(RSS_CATEGORY_MAP["startup-funding"]?.url).toBe("https://techcrunch.com/tag/funding/feed/");
    expect(fundingHeadline('Robotics startup closes Series B')).toBe(true);
    expect(fundingHeadline('Startup raises $8 million')).toBe(true);
    expect(fundingHeadline('New app launches today')).toBe(false);
  });

  it('does not represent undated news as breaking', () => {
    const entries = parseRssOrAtom('<rss><channel><item><title>Story</title><link>https://www.bbc.com/news</link></item></channel></rss>');
    expect(entries[0]?.pubDate).toBe('');
    expect(item('Story', 'https://www.bbc.com/news').publishedRelative).toBe('Date unavailable');
  });

  it('preserves distinct multilingual titles and rejects non-web links', () => {
    const stories = [item('ગુજરાત', 'https://example.org/a'), item('भारत', 'https://example.org/b'), item('Other', 'file:///local')];
    expect(deduplicateAndSortStories(stories)).toHaveLength(2);
  });

  it('loads the seventh preference even when another source fails', async () => {
    const service = new ExploreService({ async getCategoryStories(id) {
      if (id === 'ai') throw new Error('offline');
      return id === 'world-news' ? [item('World', 'https://bbc.com/news')] : [];
    } });
    const feed = await service.getFeed('for-you', { enabledCategories: ['ai','anime','movies','music','space','sports','world-news'] });
    expect(feed.featured?.title).toBe('World');
  });

  it('ranks new GitHub projects by stars in the dedicated tab', async () => {
    const service = new ExploreService({ async getCategoryStories() {
      return [2, 500].map(stars => ({ ...item(String(stars), 'https://github.com/example/' + stars), metrics: { stars } }));
    } });
    expect((await service.getFeed('github-trending')).featured?.metrics?.stars).toBe(500);
  });
});
