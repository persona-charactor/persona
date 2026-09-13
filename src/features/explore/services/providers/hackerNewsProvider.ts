import type { ExploreStory, ExploreDomain } from '../../types/explore';
import { safeFetchJson } from '../fetchWithFallback';
import { createNormalizedStory } from '../normalizer';

interface HNHit {
  objectID: string;
  title: string;
  url: string | null;
  author: string;
  points: number | null;
  num_comments: number | null;
  created_at: string;
  story_text: string | null;
}

interface HNResponse {
  hits: HNHit[];
}

export async function fetchHackerNewsStories(
  categoryId: string,
  domain: ExploreDomain,
  query: string
): Promise<ExploreStory[]> {
  const url = `https://hn.algolia.com/api/v1/search_by_date?tags=story&hitsPerPage=15&query=${encodeURIComponent(query)}`;
  const data = await safeFetchJson<HNResponse>(url, 8000);

  if (!data || !Array.isArray(data.hits)) {
    return [];
  }

  return data.hits.map((hit) => {
    let sourceName = 'Hacker News';
    if (hit.url) {
      try {
        sourceName = new URL(hit.url).hostname.replace(/^www\./, '');
      } catch {
        sourceName = 'Web';
      }
    }

    const storyUrl = hit.url || `https://news.ycombinator.com/item?id=${hit.objectID}`;
    const summary = hit.story_text
      ? hit.story_text.slice(0, 250) + (hit.story_text.length > 250 ? '...' : '')
      : `Trending discussion by ${hit.author}. Points: ${hit.points || 0}, Comments: ${hit.num_comments || 0}.`;

    return createNormalizedStory({
      id: `hn-${hit.objectID}`,
      categoryId,
      domain,
      title: hit.title,
      summary,
      source: sourceName,
      sourceUrl: storyUrl,
      publishedAt: hit.created_at,
      author: hit.author,
      tags: [query.toUpperCase(), 'Hacker News'],
      metrics: {
        points: hit.points || 0,
        comments: hit.num_comments || 0
      }
    });
  });
}
