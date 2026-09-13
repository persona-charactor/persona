import type { ExploreStory, ExploreDomain } from '../../types/explore';
import { safeFetchText } from '../fetchWithFallback';
import { parseRssOrAtom } from '../rssParser';
import { createNormalizedStory } from '../normalizer';

interface RssFeedConfig {
  url: string;
  source: string;
  domain: ExploreDomain;
}

export const RSS_CATEGORY_MAP: Record<string, RssFeedConfig> = {
  'latest-news': {
    url: 'https://feeds.bbci.co.uk/news/rss.xml',
    source: 'BBC News',
    domain: 'news'
  },
  'world-news': {
    url: 'https://feeds.bbci.co.uk/news/world/rss.xml',
    source: 'BBC World',
    domain: 'news'
  },
  'india-news': {
    url: 'https://feeds.feedburner.com/ndtvnews-top-stories',
    source: 'NDTV News',
    domain: 'news'
  },
  'business': {
    url: 'https://feeds.bbci.co.uk/news/business/rss.xml',
    source: 'BBC Business',
    domain: 'news'
  },
  'politics': {
    url: 'https://feeds.bbci.co.uk/news/politics/rss.xml',
    source: 'BBC Politics',
    domain: 'news'
  },
  'technology': {
    url: 'https://feeds.arstechnica.com/arstechnica/index',
    source: 'Ars Technica',
    domain: 'technology'
  },
  'science': {
    url: 'https://phys.org/rss-feed/',
    source: 'Phys.org',
    domain: 'knowledge'
  },
  'movies': {
    url: 'https://deadline.com/v/film/feed/',
    source: 'Deadline',
    domain: 'entertainment'
  },
  'music': {
    url: 'https://pitchfork.com/feed/feed-news/rss',
    source: 'Pitchfork',
    domain: 'entertainment'
  },
  'sports': {
    url: 'https://feeds.bbci.co.uk/sport/rss.xml',
    source: 'BBC Sport',
    domain: 'sports'
  },
  'cricket': {
    url: 'https://feeds.bbci.co.uk/sport/cricket/rss.xml',
    source: 'BBC Cricket',
    domain: 'sports'
  },
  'football': {
    url: 'https://feeds.bbci.co.uk/sport/football/rss.xml',
    source: 'BBC Football',
    domain: 'sports'
  },
  'f1': {
    url: 'https://www.autosport.com/rss/f1/news/',
    source: 'Autosport F1',
    domain: 'sports'
  },
  'history': {
    url: 'https://www.historyextra.com/feed/',
    source: 'History Extra',
    domain: 'knowledge'
  }
};

export async function fetchRssCategoryStories(categoryId: string): Promise<ExploreStory[]> {
  const config = RSS_CATEGORY_MAP[categoryId];
  if (!config) {
    return [];
  }

  const xmlText = await safeFetchText(config.url, 8000);
  const items = parseRssOrAtom(xmlText);

  return items.slice(0, 15).map((item, index) => {
    return createNormalizedStory({
      id: `rss-${categoryId}-${index}`,
      categoryId,
      domain: config.domain,
      title: item.title,
      summary: item.description,
      source: config.source,
      sourceUrl: item.link,
      imageUrl: item.imageUrl,
      publishedAt: item.pubDate,
      author: item.author || config.source,
      tags: [config.domain, categoryId]
    });
  });
}
