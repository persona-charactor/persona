import type { ExploreStory } from '../../types/explore';
import { safeFetchJson } from '../fetchWithFallback';
import { createNormalizedStory } from '../normalizer';

interface WikipediaPage {
  title: string;
  extract?: string;
  thumbnail?: {
    source: string;
  };
  content_urls?: {
    desktop?: {
      page: string;
    };
  };
}

interface WikipediaEvent {
  text: string;
  year: number;
  pages?: WikipediaPage[];
}

interface WikipediaOnThisDayResponse {
  selected?: WikipediaEvent[];
  events?: WikipediaEvent[];
}

export async function fetchWikipediaHistoryStories(categoryId = 'today-in-history'): Promise<ExploreStory[]> {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');

  const url = `https://en.wikipedia.org/api/rest_v1/feed/onthisday/selected/${month}/${day}`;
  const data = await safeFetchJson<WikipediaOnThisDayResponse>(url, 8000);

  const events = data?.selected || data?.events || [];
  if (!Array.isArray(events) || events.length === 0) {
    return [];
  }

  return events.slice(0, 15).map((event, index) => {
    const primaryPage = event.pages?.[0];
    const pageUrl =
      primaryPage?.content_urls?.desktop?.page ||
      `https://en.wikipedia.org/wiki/${encodeURIComponent(primaryPage?.title || 'History')}`;

    const title = `${event.year}: ${event.text}`;
    const summary = primaryPage?.extract || event.text;

    return createNormalizedStory({
      id: `wiki-${event.year}-${index}`,
      categoryId,
      domain: 'knowledge',
      title,
      summary,
      source: 'Wikipedia',
      sourceUrl: pageUrl,
      imageUrl: primaryPage?.thumbnail?.source,
      publishedAt: new Date().toISOString(),
      author: 'Wikimedia Archive',
      tags: ['History', 'Today in History', String(event.year)],
      metrics: {
        year: event.year
      }
    });
  });
}
